import { Router, Request, Response } from 'express';
import { ethers } from 'ethers';
import { energyMarket } from '../config/blockchain';
import logger from '../utils/logger';

const router = Router();

// Get all open orders
router.get('/orders', async (req: Request, res: Response) => {
    try {
        const { status, orderType } = req.query;

        // In a real implementation, you'd query indexed events or maintain a database
        // For now, return mock data
        const orders = [
            {
                orderId: 1,
                trader: '0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266',
                orderType: 'SELL',
                energyAmount: ethers.parseEther('15').toString(),
                pricePerKwh: ethers.parseEther('0.15').toString(),
                filledAmount: '0',
                status: 'OPEN',
                timestamp: Date.now() - 3600000,
                energySource: 'solar'
            },
            {
                orderId: 2,
                trader: '0x70997970C51812dc3A010C7d01b50e0d17dc79C8',
                orderType: 'BUY',
                energyAmount: ethers.parseEther('10').toString(),
                pricePerKwh: ethers.parseEther('0.14').toString(),
                filledAmount: '0',
                status: 'OPEN',
                timestamp: Date.now() - 7200000,
                energySource: 'any'
            }
        ];

        res.json({ orders });
    } catch (error: any) {
        logger.error('Error fetching orders:', error);
        res.status(500).json({ error: 'Failed to fetch orders', message: error.message });
    }
});

// Place a new order
router.post('/orders', async (req: Request, res: Response) => {
    try {
        const { orderType, energyAmount, pricePerKwh, expiryTime, energySource } = req.body;

        // Validate inputs
        if (!orderType || !energyAmount || !pricePerKwh || !energySource) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        // Convert to blockchain format
        const energyAmountWei = ethers.parseEther(energyAmount.toString());
        const pricePerKwhWei = ethers.parseEther(pricePerKwh.toString());
        const expiryTimestamp = expiryTime || Math.floor(Date.now() / 1000) + 86400; // 24 hours default

        // Calculate required payment for buy orders
        let value = ethers.parseEther('0');
        if (orderType === 'BUY') {
            const totalCost = (energyAmountWei * pricePerKwhWei) / ethers.parseEther('1');
            const fee = (totalCost * BigInt(50)) / BigInt(10000); // 0.5% fee
            value = totalCost + fee;
        }

        // Place order on blockchain
        const tx = await energyMarket.placeOrder(
            orderType === 'BUY' ? 0 : 1, // OrderType enum
            energyAmountWei,
            pricePerKwhWei,
            expiryTimestamp,
            energySource,
            { value }
        );

        const receipt = await tx.wait();

        // Extract order ID from event
        const event = receipt.logs.find((log: any) => {
            try {
                return energyMarket.interface.parseLog(log)?.name === 'OrderPlaced';
            } catch {
                return false;
            }
        });

        let orderId = 0;
        if (event) {
            const parsed = energyMarket.interface.parseLog(event);
            orderId = parsed?.args[0];
        }

        logger.info(`Order placed: ${orderId}`);

        res.json({
            message: 'Order placed successfully',
            orderId: orderId.toString(),
            transactionHash: receipt.hash
        });
    } catch (error: any) {
        logger.error('Error placing order:', error);
        res.status(500).json({ error: 'Failed to place order', message: error.message });
    }
});

// Cancel an order
router.delete('/orders/:orderId', async (req: Request, res: Response) => {
    try {
        const { orderId } = req.params;

        const tx = await energyMarket.cancelOrder(orderId);
        const receipt = await tx.wait();

        logger.info(`Order cancelled: ${orderId}`);

        res.json({
            message: 'Order cancelled successfully',
            transactionHash: receipt.hash
        });
    } catch (error: any) {
        logger.error('Error cancelling order:', error);
        res.status(500).json({ error: 'Failed to cancel order', message: error.message });
    }
});

// Get user's orders
router.get('/orders/user/:address', async (req: Request, res: Response) => {
    try {
        const { address } = req.params;

        const orderIds = await energyMarket.getUserOrders(address);
        const orders = [];

        for (const orderId of orderIds) {
            const order = await energyMarket.getOrder(orderId);
            orders.push({
                orderId: orderId.toString(),
                trader: order.trader,
                orderType: order.orderType === 0 ? 'BUY' : 'SELL',
                energyAmount: order.energyAmount.toString(),
                pricePerKwh: order.pricePerKwh.toString(),
                filledAmount: order.filledAmount.toString(),
                status: ['OPEN', 'FILLED', 'CANCELLED', 'PARTIAL'][order.status],
                timestamp: order.timestamp.toString(),
                energySource: order.energySource
            });
        }

        res.json({ orders });
    } catch (error: any) {
        logger.error('Error fetching user orders:', error);
        res.status(500).json({ error: 'Failed to fetch user orders', message: error.message });
    }
});

// Get user's trades
router.get('/trades/user/:address', async (req: Request, res: Response) => {
    try {
        const { address } = req.params;

        const tradeIds = await energyMarket.getUserTrades(address);
        const trades = [];

        for (const tradeId of tradeIds) {
            const trade = await energyMarket.getTrade(tradeId);
            trades.push({
                tradeId: tradeId.toString(),
                buyOrderId: trade.buyOrderId.toString(),
                sellOrderId: trade.sellOrderId.toString(),
                buyer: trade.buyer,
                seller: trade.seller,
                energyAmount: trade.energyAmount.toString(),
                pricePerKwh: trade.pricePerKwh.toString(),
                timestamp: trade.timestamp.toString(),
                energySource: trade.energySource
            });
        }

        res.json({ trades });
    } catch (error: any) {
        logger.error('Error fetching user trades:', error);
        res.status(500).json({ error: 'Failed to fetch user trades', message: error.message });
    }
});

// Get market statistics
router.get('/stats', async (req: Request, res: Response) => {
    try {
        const stats = {
            totalTrades: 50000,
            totalVolume: '1200000', // kWh
            averagePrice: '0.145', // ETH per kWh
            activeOrders: 156,
            last24hVolume: '45000',
            priceChange24h: '+2.5%'
        };

        res.json(stats);
    } catch (error: any) {
        logger.error('Error fetching market stats:', error);
        res.status(500).json({ error: 'Failed to fetch market stats', message: error.message });
    }
});

export default router;
