// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title DERRegistry
 * @dev Registry for Distributed Energy Resources (solar panels, batteries, EVs, etc.)
 */
contract DERRegistry is AccessControl, ReentrancyGuard {
    bytes32 public constant OPERATOR_ROLE = keccak256("OPERATOR_ROLE");
    bytes32 public constant VERIFIER_ROLE = keccak256("VERIFIER_ROLE");

    enum DERType { SOLAR, WIND, BATTERY, EV, HYDRO, BIOMASS, OTHER }
    enum DERStatus { PENDING, ACTIVE, INACTIVE, DECOMMISSIONED }

    struct DER {
        uint256 derId;
        address owner;
        DERType derType;
        string name;
        uint256 capacity; // in watts (scaled by 1e18)
        uint256 currentOutput; // in watts (scaled by 1e18)
        DERStatus status;
        uint256 registrationTime;
        uint256 lastUpdateTime;
        string location; // GPS coordinates or address
        bool isVerified;
        string metadata; // JSON string for additional data
    }

    struct PerformanceMetrics {
        uint256 totalEnergyProduced; // in kWh (scaled by 1e18)
        uint256 totalEnergyConsumed; // in kWh (scaled by 1e18)
        uint256 uptime; // percentage (scaled by 1e2, e.g., 9550 = 95.50%)
        uint256 efficiency; // percentage (scaled by 1e2)
        uint256 lastMaintenanceTime;
    }

    // State variables
    uint256 private nextDerId;
    mapping(uint256 => DER) public ders;
    mapping(uint256 => PerformanceMetrics) public performance;
    mapping(address => uint256[]) public ownerDERs;
    mapping(DERType => uint256[]) public dersByType;

    // Events
    event DERRegistered(
        uint256 indexed derId,
        address indexed owner,
        DERType derType,
        uint256 capacity,
        string name
    );
    
    event DERUpdated(uint256 indexed derId, uint256 currentOutput, DERStatus status);
    event DERVerified(uint256 indexed derId, address indexed verifier);
    event DERDecommissioned(uint256 indexed derId);
    event PerformanceUpdated(uint256 indexed derId, uint256 totalProduced, uint256 totalConsumed);

    constructor() {
        nextDerId = 1;
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(OPERATOR_ROLE, msg.sender);
        _grantRole(VERIFIER_ROLE, msg.sender);
    }

    /**
     * @dev Register a new DER
     */
    function registerDER(
        DERType _derType,
        string memory _name,
        uint256 _capacity,
        string memory _location,
        string memory _metadata
    ) external nonReentrant returns (uint256) {
        require(_capacity > 0, "Invalid capacity");
        require(bytes(_name).length > 0, "Name required");
        
        uint256 derId = nextDerId++;
        
        ders[derId] = DER({
            derId: derId,
            owner: msg.sender,
            derType: _derType,
            name: _name,
            capacity: _capacity,
            currentOutput: 0,
            status: DERStatus.PENDING,
            registrationTime: block.timestamp,
            lastUpdateTime: block.timestamp,
            location: _location,
            isVerified: false,
            metadata: _metadata
        });
        
        performance[derId] = PerformanceMetrics({
            totalEnergyProduced: 0,
            totalEnergyConsumed: 0,
            uptime: 0,
            efficiency: 0,
            lastMaintenanceTime: block.timestamp
        });
        
        ownerDERs[msg.sender].push(derId);
        dersByType[_derType].push(derId);
        
        emit DERRegistered(derId, msg.sender, _derType, _capacity, _name);
        
        return derId;
    }

    /**
     * @dev Update DER output and status
     */
    function updateDER(
        uint256 _derId,
        uint256 _currentOutput,
        DERStatus _status
    ) external {
        DER storage der = ders[_derId];
        require(der.owner == msg.sender || hasRole(OPERATOR_ROLE, msg.sender), "Not authorized");
        require(_currentOutput <= der.capacity, "Output exceeds capacity");
        
        der.currentOutput = _currentOutput;
        der.status = _status;
        der.lastUpdateTime = block.timestamp;
        
        emit DERUpdated(_derId, _currentOutput, _status);
    }

    /**
     * @dev Verify a DER (verifier only)
     */
    function verifyDER(uint256 _derId) external onlyRole(VERIFIER_ROLE) {
        DER storage der = ders[_derId];
        require(!der.isVerified, "Already verified");
        
        der.isVerified = true;
        der.status = DERStatus.ACTIVE;
        
        emit DERVerified(_derId, msg.sender);
    }

    /**
     * @dev Update performance metrics
     */
    function updatePerformance(
        uint256 _derId,
        uint256 _energyProduced,
        uint256 _energyConsumed,
        uint256 _uptime,
        uint256 _efficiency
    ) external {
        DER storage der = ders[_derId];
        require(der.owner == msg.sender || hasRole(OPERATOR_ROLE, msg.sender), "Not authorized");
        
        PerformanceMetrics storage metrics = performance[_derId];
        metrics.totalEnergyProduced += _energyProduced;
        metrics.totalEnergyConsumed += _energyConsumed;
        metrics.uptime = _uptime;
        metrics.efficiency = _efficiency;
        
        emit PerformanceUpdated(_derId, metrics.totalEnergyProduced, metrics.totalEnergyConsumed);
    }

    /**
     * @dev Record maintenance
     */
    function recordMaintenance(uint256 _derId) external {
        DER storage der = ders[_derId];
        require(der.owner == msg.sender, "Not owner");
        
        performance[_derId].lastMaintenanceTime = block.timestamp;
    }

    /**
     * @dev Decommission a DER
     */
    function decommissionDER(uint256 _derId) external {
        DER storage der = ders[_derId];
        require(der.owner == msg.sender, "Not owner");
        
        der.status = DERStatus.DECOMMISSIONED;
        
        emit DERDecommissioned(_derId);
    }

    /**
     * @dev Get DER details
     */
    function getDER(uint256 _derId) external view returns (DER memory) {
        return ders[_derId];
    }

    /**
     * @dev Get DER performance
     */
    function getPerformance(uint256 _derId) external view returns (PerformanceMetrics memory) {
        return performance[_derId];
    }

    /**
     * @dev Get owner's DERs
     */
    function getOwnerDERs(address _owner) external view returns (uint256[] memory) {
        return ownerDERs[_owner];
    }

    /**
     * @dev Get DERs by type
     */
    function getDERsByType(DERType _derType) external view returns (uint256[] memory) {
        return dersByType[_derType];
    }

    /**
     * @dev Get total capacity by type
     */
    function getTotalCapacityByType(DERType _derType) external view returns (uint256) {
        uint256[] memory derIds = dersByType[_derType];
        uint256 totalCapacity = 0;
        
        for (uint256 i = 0; i < derIds.length; i++) {
            DER memory der = ders[derIds[i]];
            if (der.status == DERStatus.ACTIVE) {
                totalCapacity += der.capacity;
            }
        }
        
        return totalCapacity;
    }

    /**
     * @dev Get total current output by type
     */
    function getTotalOutputByType(DERType _derType) external view returns (uint256) {
        uint256[] memory derIds = dersByType[_derType];
        uint256 totalOutput = 0;
        
        for (uint256 i = 0; i < derIds.length; i++) {
            DER memory der = ders[derIds[i]];
            if (der.status == DERStatus.ACTIVE) {
                totalOutput += der.currentOutput;
            }
        }
        
        return totalOutput;
    }
}
