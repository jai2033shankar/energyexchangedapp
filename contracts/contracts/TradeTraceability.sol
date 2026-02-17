// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

/**
 * @title TradeTraceability
 * @dev Immutable record of all energy trades for end-to-end provenance tracking
 */
contract TradeTraceability is AccessControl {
    bytes32 public constant RECORDER_ROLE = keccak256("RECORDER_ROLE");

    struct TraceRecord {
        uint256 traceId;
        uint256 tradeId; // Reference to EnergyMarket trade
        address producer;
        address consumer;
        uint256 energyAmount;
        string energySource;
        uint256 productionTime;
        uint256 tradeTime;
        uint256 deliveryTime;
        string productionLocation;
        string consumptionLocation;
        uint256 derId; // Reference to DER
        bytes32 dataHash; // Hash of off-chain data
        string metadata;
    }

    struct DisputeRecord {
        uint256 disputeId;
        uint256 traceId;
        address initiator;
        string reason;
        uint256 timestamp;
        bool isResolved;
        string resolution;
        uint256 resolutionTime;
    }

    // State variables
    uint256 private nextTraceId;
    uint256 private nextDisputeId;
    mapping(uint256 => TraceRecord) public traces;
    mapping(uint256 => DisputeRecord) public disputes;
    mapping(uint256 => uint256[]) public tradeTraces; // tradeId => traceIds
    mapping(address => uint256[]) public userTraces;
    mapping(uint256 => uint256[]) public traceDisputes; // traceId => disputeIds

    // Events
    event TraceRecorded(
        uint256 indexed traceId,
        uint256 indexed tradeId,
        address indexed producer,
        address consumer,
        uint256 energyAmount,
        string energySource
    );
    
    event DisputeRaised(
        uint256 indexed disputeId,
        uint256 indexed traceId,
        address indexed initiator,
        string reason
    );
    
    event DisputeResolved(uint256 indexed disputeId, string resolution);

    constructor() {
        nextTraceId = 1;
        nextDisputeId = 1;
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(RECORDER_ROLE, msg.sender);
    }

    /**
     * @dev Record a trade trace
     */
    function recordTrace(
        uint256 _tradeId,
        address _producer,
        address _consumer,
        uint256 _energyAmount,
        string memory _energySource,
        uint256 _productionTime,
        uint256 _tradeTime,
        string memory _productionLocation,
        string memory _consumptionLocation,
        uint256 _derId,
        bytes32 _dataHash,
        string memory _metadata
    ) external onlyRole(RECORDER_ROLE) returns (uint256) {
        uint256 traceId = nextTraceId++;
        
        traces[traceId] = TraceRecord({
            traceId: traceId,
            tradeId: _tradeId,
            producer: _producer,
            consumer: _consumer,
            energyAmount: _energyAmount,
            energySource: _energySource,
            productionTime: _productionTime,
            tradeTime: _tradeTime,
            deliveryTime: 0, // Set later
            productionLocation: _productionLocation,
            consumptionLocation: _consumptionLocation,
            derId: _derId,
            dataHash: _dataHash,
            metadata: _metadata
        });
        
        tradeTraces[_tradeId].push(traceId);
        userTraces[_producer].push(traceId);
        userTraces[_consumer].push(traceId);
        
        emit TraceRecorded(traceId, _tradeId, _producer, _consumer, _energyAmount, _energySource);
        
        return traceId;
    }

    /**
     * @dev Update delivery time
     */
    function recordDelivery(uint256 _traceId) external onlyRole(RECORDER_ROLE) {
        require(traces[_traceId].deliveryTime == 0, "Already delivered");
        traces[_traceId].deliveryTime = block.timestamp;
    }

    /**
     * @dev Raise a dispute
     */
    function raiseDispute(
        uint256 _traceId,
        string memory _reason
    ) external returns (uint256) {
        TraceRecord memory trace = traces[_traceId];
        require(
            msg.sender == trace.producer || msg.sender == trace.consumer,
            "Not authorized"
        );
        
        uint256 disputeId = nextDisputeId++;
        
        disputes[disputeId] = DisputeRecord({
            disputeId: disputeId,
            traceId: _traceId,
            initiator: msg.sender,
            reason: _reason,
            timestamp: block.timestamp,
            isResolved: false,
            resolution: "",
            resolutionTime: 0
        });
        
        traceDisputes[_traceId].push(disputeId);
        
        emit DisputeRaised(disputeId, _traceId, msg.sender, _reason);
        
        return disputeId;
    }

    /**
     * @dev Resolve a dispute (admin only)
     */
    function resolveDispute(
        uint256 _disputeId,
        string memory _resolution
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        DisputeRecord storage dispute = disputes[_disputeId];
        require(!dispute.isResolved, "Already resolved");
        
        dispute.isResolved = true;
        dispute.resolution = _resolution;
        dispute.resolutionTime = block.timestamp;
        
        emit DisputeResolved(_disputeId, _resolution);
    }

    /**
     * @dev Get trace details
     */
    function getTrace(uint256 _traceId) external view returns (TraceRecord memory) {
        return traces[_traceId];
    }

    /**
     * @dev Get all traces for a trade
     */
    function getTradeTraces(uint256 _tradeId) external view returns (uint256[] memory) {
        return tradeTraces[_tradeId];
    }

    /**
     * @dev Get all traces for a user
     */
    function getUserTraces(address _user) external view returns (uint256[] memory) {
        return userTraces[_user];
    }

    /**
     * @dev Get disputes for a trace
     */
    function getTraceDisputes(uint256 _traceId) external view returns (uint256[] memory) {
        return traceDisputes[_traceId];
    }

    /**
     * @dev Verify data hash
     */
    function verifyDataHash(uint256 _traceId, bytes32 _dataHash) external view returns (bool) {
        return traces[_traceId].dataHash == _dataHash;
    }

    /**
     * @dev Get complete provenance chain for a trade
     */
    function getProvenanceChain(uint256 _tradeId) external view returns (
        TraceRecord[] memory traceRecords,
        DisputeRecord[] memory disputeRecords
    ) {
        uint256[] memory traceIds = tradeTraces[_tradeId];
        traceRecords = new TraceRecord[](traceIds.length);
        
        uint256 totalDisputes = 0;
        for (uint256 i = 0; i < traceIds.length; i++) {
            traceRecords[i] = traces[traceIds[i]];
            totalDisputes += traceDisputes[traceIds[i]].length;
        }
        
        disputeRecords = new DisputeRecord[](totalDisputes);
        uint256 disputeIndex = 0;
        
        for (uint256 i = 0; i < traceIds.length; i++) {
            uint256[] memory disputeIds = traceDisputes[traceIds[i]];
            for (uint256 j = 0; j < disputeIds.length; j++) {
                disputeRecords[disputeIndex++] = disputes[disputeIds[j]];
            }
        }
        
        return (traceRecords, disputeRecords);
    }
}
