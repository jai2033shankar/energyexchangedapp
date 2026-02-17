// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";

/**
 * @title EnergyMarket
 * @dev Core marketplace contract for peer-to-peer energy trading
 * Implements automated market maker (AMM) and order matching
 */
contract EnergyMarket is AccessControl, ReentrancyGuard, Pausable {
    bytes32 public constant OPERATOR_ROLE = keccak256("OPERATOR_ROLE");
    bytes32 public constant REGULATOR_ROLE = keccak256("REGULATOR_ROLE");

    // Order types
    enum OrderType { BUY, SELL }
    enum OrderStatus { OPEN, FILLED, CANCELLED, PARTIAL }

    // Order structure
    struct Order {
        uint256 orderId;
        address trader;
        OrderType orderType;
        uint256 energyAmount; // in kWh (scaled by 1e18)
        uint256 pricePerKwh; // in wei per kWh
        uint256 filledAmount;
        OrderStatus status;
        uint256 timestamp;
        uint256 expiryTime;
        string energySource; // "solar", "wind", "grid", etc.
    }

    // Trade structure
    struct Trade {
        uint256 tradeId;
        uint256 buyOrderId;
        uint256 sellOrderId;
        address buyer;
        address seller;
        uint256 energyAmount;
        uint256 pricePerKwh;
        uint256 timestamp;
        string energySource;
    }

    // Market parameters
    uint256 public gridBuyPrice; // Price grid pays for energy (wei per kWh)
    uint256 public gridSellPrice; // Price grid charges for energy (wei per kWh)
    uint256 public tradingFeePercent; // Fee in basis points (e.g., 50 = 0.5%)
    uint256 public minOrderSize; // Minimum order size in kWh
    
    // State variables
    uint256 private nextOrderId;
    uint256 private nextTradeId;
    mapping(uint256 => Order) public orders;
    mapping(uint256 => Trade) public trades;
    mapping(address => uint256[]) public userOrders;
    mapping(address => uint256[]) public userTrades;
    
    // Order books (simple array-based for demo, would use more efficient structure in production)
    uint256[] public buyOrders;
    uint256[] public sellOrders;

    // Events
    event OrderPlaced(
        uint256 indexed orderId,
        address indexed trader,
        OrderType orderType,
        uint256 energyAmount,
        uint256 pricePerKwh,
        string energySource
    );
    
    event OrderCancelled(uint256 indexed orderId, address indexed trader);
    
    event TradeExecuted(
        uint256 indexed tradeId,
        uint256 buyOrderId,
        uint256 sellOrderId,
        address indexed buyer,
        address indexed seller,
        uint256 energyAmount,
        uint256 pricePerKwh,
        string energySource
    );
    
    event MarketParametersUpdated(
        uint256 gridBuyPrice,
        uint256 gridSellPrice,
        uint256 tradingFeePercent
    );

    constructor(
        uint256 _gridBuyPrice,
        uint256 _gridSellPrice,
        uint256 _tradingFeePercent
    ) {
        require(_gridSellPrice > _gridBuyPrice, "Invalid grid prices");
        require(_tradingFeePercent <= 1000, "Fee too high"); // Max 10%
        
        gridBuyPrice = _gridBuyPrice;
        gridSellPrice = _gridSellPrice;
        tradingFeePercent = _tradingFeePercent;
        minOrderSize = 1e18; // 1 kWh minimum
        
        nextOrderId = 1;
        nextTradeId = 1;
        
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(OPERATOR_ROLE, msg.sender);
    }

    /**
     * @dev Place a new order in the market
     */
    function placeOrder(
        OrderType _orderType,
        uint256 _energyAmount,
        uint256 _pricePerKwh,
        uint256 _expiryTime,
        string memory _energySource
    ) external payable whenNotPaused nonReentrant returns (uint256) {
        require(_energyAmount >= minOrderSize, "Order too small");
        require(_pricePerKwh > 0, "Invalid price");
        require(_expiryTime > block.timestamp, "Invalid expiry");
        
        // For buy orders, require payment
        if (_orderType == OrderType.BUY) {
            uint256 totalCost = (_energyAmount * _pricePerKwh) / 1e18;
            uint256 fee = (totalCost * tradingFeePercent) / 10000;
            require(msg.value >= totalCost + fee, "Insufficient payment");
        }
        
        uint256 orderId = nextOrderId++;
        
        orders[orderId] = Order({
            orderId: orderId,
            trader: msg.sender,
            orderType: _orderType,
            energyAmount: _energyAmount,
            pricePerKwh: _pricePerKwh,
            filledAmount: 0,
            status: OrderStatus.OPEN,
            timestamp: block.timestamp,
            expiryTime: _expiryTime,
            energySource: _energySource
        });
        
        userOrders[msg.sender].push(orderId);
        
        if (_orderType == OrderType.BUY) {
            buyOrders.push(orderId);
        } else {
            sellOrders.push(orderId);
        }
        
        emit OrderPlaced(orderId, msg.sender, _orderType, _energyAmount, _pricePerKwh, _energySource);
        
        // Try to match order immediately
        _matchOrders(orderId);
        
        return orderId;
    }

    /**
     * @dev Cancel an open order
     */
    function cancelOrder(uint256 _orderId) external nonReentrant {
        Order storage order = orders[_orderId];
        require(order.trader == msg.sender, "Not order owner");
        require(order.status == OrderStatus.OPEN || order.status == OrderStatus.PARTIAL, "Cannot cancel");
        
        order.status = OrderStatus.CANCELLED;
        
        // Refund remaining amount for buy orders
        if (order.orderType == OrderType.BUY) {
            uint256 remainingAmount = order.energyAmount - order.filledAmount;
            uint256 refund = (remainingAmount * order.pricePerKwh) / 1e18;
            uint256 fee = (refund * tradingFeePercent) / 10000;
            
            payable(msg.sender).transfer(refund + fee);
        }
        
        emit OrderCancelled(_orderId, msg.sender);
    }

    /**
     * @dev Internal function to match orders
     */
    function _matchOrders(uint256 _newOrderId) private {
        Order storage newOrder = orders[_newOrderId];
        
        if (newOrder.orderType == OrderType.BUY) {
            _matchBuyOrder(_newOrderId);
        } else {
            _matchSellOrder(_newOrderId);
        }
    }

    /**
     * @dev Match a buy order with sell orders
     */
    function _matchBuyOrder(uint256 _buyOrderId) private {
        Order storage buyOrder = orders[_buyOrderId];
        
        for (uint256 i = 0; i < sellOrders.length && buyOrder.status != OrderStatus.FILLED; i++) {
            uint256 sellOrderId = sellOrders[i];
            Order storage sellOrder = orders[sellOrderId];
            
            // Check if orders can be matched
            if (sellOrder.status != OrderStatus.OPEN && sellOrder.status != OrderStatus.PARTIAL) continue;
            if (sellOrder.pricePerKwh > buyOrder.pricePerKwh) continue;
            if (sellOrder.expiryTime < block.timestamp) continue;
            
            // Calculate trade amount
            uint256 buyRemaining = buyOrder.energyAmount - buyOrder.filledAmount;
            uint256 sellRemaining = sellOrder.energyAmount - sellOrder.filledAmount;
            uint256 tradeAmount = buyRemaining < sellRemaining ? buyRemaining : sellRemaining;
            
            // Execute trade
            _executeTrade(_buyOrderId, sellOrderId, tradeAmount, sellOrder.pricePerKwh, sellOrder.energySource);
        }
    }

    /**
     * @dev Match a sell order with buy orders
     */
    function _matchSellOrder(uint256 _sellOrderId) private {
        Order storage sellOrder = orders[_sellOrderId];
        
        for (uint256 i = 0; i < buyOrders.length && sellOrder.status != OrderStatus.FILLED; i++) {
            uint256 buyOrderId = buyOrders[i];
            Order storage buyOrder = orders[buyOrderId];
            
            // Check if orders can be matched
            if (buyOrder.status != OrderStatus.OPEN && buyOrder.status != OrderStatus.PARTIAL) continue;
            if (buyOrder.pricePerKwh < sellOrder.pricePerKwh) continue;
            if (buyOrder.expiryTime < block.timestamp) continue;
            
            // Calculate trade amount
            uint256 buyRemaining = buyOrder.energyAmount - buyOrder.filledAmount;
            uint256 sellRemaining = sellOrder.energyAmount - sellOrder.filledAmount;
            uint256 tradeAmount = buyRemaining < sellRemaining ? buyRemaining : sellRemaining;
            
            // Execute trade
            _executeTrade(buyOrderId, _sellOrderId, tradeAmount, sellOrder.pricePerKwh, sellOrder.energySource);
        }
    }

    /**
     * @dev Execute a trade between matched orders
     */
    function _executeTrade(
        uint256 _buyOrderId,
        uint256 _sellOrderId,
        uint256 _tradeAmount,
        uint256 _pricePerKwh,
        string memory _energySource
    ) private {
        Order storage buyOrder = orders[_buyOrderId];
        Order storage sellOrder = orders[_sellOrderId];
        
        // Update order filled amounts
        buyOrder.filledAmount += _tradeAmount;
        sellOrder.filledAmount += _tradeAmount;
        
        // Update order statuses
        if (buyOrder.filledAmount == buyOrder.energyAmount) {
            buyOrder.status = OrderStatus.FILLED;
        } else {
            buyOrder.status = OrderStatus.PARTIAL;
        }
        
        if (sellOrder.filledAmount == sellOrder.energyAmount) {
            sellOrder.status = OrderStatus.FILLED;
        } else {
            sellOrder.status = OrderStatus.PARTIAL;
        }
        
        // Calculate payment
        uint256 totalCost = (_tradeAmount * _pricePerKwh) / 1e18;
        uint256 fee = (totalCost * tradingFeePercent) / 10000;
        uint256 sellerPayment = totalCost - fee;
        
        // Transfer payment to seller
        payable(sellOrder.trader).transfer(sellerPayment);
        
        // Create trade record
        uint256 tradeId = nextTradeId++;
        trades[tradeId] = Trade({
            tradeId: tradeId,
            buyOrderId: _buyOrderId,
            sellOrderId: _sellOrderId,
            buyer: buyOrder.trader,
            seller: sellOrder.trader,
            energyAmount: _tradeAmount,
            pricePerKwh: _pricePerKwh,
            timestamp: block.timestamp,
            energySource: _energySource
        });
        
        userTrades[buyOrder.trader].push(tradeId);
        userTrades[sellOrder.trader].push(tradeId);
        
        emit TradeExecuted(
            tradeId,
            _buyOrderId,
            _sellOrderId,
            buyOrder.trader,
            sellOrder.trader,
            _tradeAmount,
            _pricePerKwh,
            _energySource
        );
    }

    /**
     * @dev Get user's orders
     */
    function getUserOrders(address _user) external view returns (uint256[] memory) {
        return userOrders[_user];
    }

    /**
     * @dev Get user's trades
     */
    function getUserTrades(address _user) external view returns (uint256[] memory) {
        return userTrades[_user];
    }

    /**
     * @dev Get order details
     */
    function getOrder(uint256 _orderId) external view returns (Order memory) {
        return orders[_orderId];
    }

    /**
     * @dev Get trade details
     */
    function getTrade(uint256 _tradeId) external view returns (Trade memory) {
        return trades[_tradeId];
    }

    /**
     * @dev Update market parameters (admin only)
     */
    function updateMarketParameters(
        uint256 _gridBuyPrice,
        uint256 _gridSellPrice,
        uint256 _tradingFeePercent
    ) external onlyRole(OPERATOR_ROLE) {
        require(_gridSellPrice > _gridBuyPrice, "Invalid grid prices");
        require(_tradingFeePercent <= 1000, "Fee too high");
        
        gridBuyPrice = _gridBuyPrice;
        gridSellPrice = _gridSellPrice;
        tradingFeePercent = _tradingFeePercent;
        
        emit MarketParametersUpdated(_gridBuyPrice, _gridSellPrice, _tradingFeePercent);
    }

    /**
     * @dev Pause trading (emergency)
     */
    function pause() external onlyRole(OPERATOR_ROLE) {
        _pause();
    }

    /**
     * @dev Unpause trading
     */
    function unpause() external onlyRole(OPERATOR_ROLE) {
        _unpause();
    }

    /**
     * @dev Withdraw accumulated fees (admin only)
     */
    function withdrawFees(address payable _to) external onlyRole(DEFAULT_ADMIN_ROLE) {
        uint256 balance = address(this).balance;
        _to.transfer(balance);
    }

    receive() external payable {}
}
