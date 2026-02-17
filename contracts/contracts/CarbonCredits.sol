// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title CarbonCredits
 * @dev ERC20 token for carbon credits with emissions tracking
 */
contract CarbonCredits is ERC20, AccessControl, ReentrancyGuard {
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
    bytes32 public constant VERIFIER_ROLE = keccak256("VERIFIER_ROLE");

    struct EmissionRecord {
        uint256 recordId;
        address entity;
        uint256 emissionsAmount; // in kg CO2e (scaled by 1e18)
        uint256 timestamp;
        string source; // "solar", "wind", "coal", "gas", etc.
        bool isOffset;
        string metadata;
    }

    struct OffsetRecord {
        uint256 offsetId;
        address offsetter;
        uint256 creditsUsed;
        uint256 emissionsOffset; // in kg CO2e
        uint256 timestamp;
        string project; // Offset project details
    }

    // Carbon intensity factors (kg CO2e per kWh, scaled by 1e18)
    mapping(string => uint256) public carbonIntensity;
    
    // Emission records
    uint256 private nextRecordId;
    uint256 private nextOffsetId;
    mapping(uint256 => EmissionRecord) public emissions;
    mapping(uint256 => OffsetRecord) public offsets;
    mapping(address => uint256[]) public entityEmissions;
    mapping(address => uint256[]) public entityOffsets;
    
    // Total emissions tracking
    uint256 public totalEmissions;
    uint256 public totalOffsetsApplied;

    // Events
    event EmissionRecorded(
        uint256 indexed recordId,
        address indexed entity,
        uint256 emissionsAmount,
        string source
    );
    
    event CarbonCreditsIssued(address indexed to, uint256 amount, string reason);
    event EmissionsOffset(uint256 indexed offsetId, address indexed offsetter, uint256 creditsUsed);
    event CarbonIntensityUpdated(string source, uint256 intensity);

    constructor() ERC20("Carbon Credit Token", "CCT") {
        nextRecordId = 1;
        nextOffsetId = 1;
        
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(MINTER_ROLE, msg.sender);
        _grantRole(VERIFIER_ROLE, msg.sender);
        
        // Initialize carbon intensity factors (kg CO2e per kWh)
        carbonIntensity["solar"] = 48 * 1e15; // 0.048 kg CO2e/kWh
        carbonIntensity["wind"] = 11 * 1e15; // 0.011 kg CO2e/kWh
        carbonIntensity["hydro"] = 24 * 1e15; // 0.024 kg CO2e/kWh
        carbonIntensity["nuclear"] = 12 * 1e15; // 0.012 kg CO2e/kWh
        carbonIntensity["coal"] = 820 * 1e15; // 0.820 kg CO2e/kWh
        carbonIntensity["gas"] = 490 * 1e15; // 0.490 kg CO2e/kWh
        carbonIntensity["grid"] = 500 * 1e15; // 0.500 kg CO2e/kWh (average)
    }

    /**
     * @dev Record carbon emissions
     */
    function recordEmissions(
        address _entity,
        uint256 _energyAmount, // in kWh (scaled by 1e18)
        string memory _source,
        string memory _metadata
    ) external onlyRole(VERIFIER_ROLE) returns (uint256) {
        uint256 intensity = carbonIntensity[_source];
        require(intensity > 0, "Unknown energy source");
        
        uint256 emissionsAmount = (_energyAmount * intensity) / 1e18;
        
        uint256 recordId = nextRecordId++;
        
        emissions[recordId] = EmissionRecord({
            recordId: recordId,
            entity: _entity,
            emissionsAmount: emissionsAmount,
            timestamp: block.timestamp,
            source: _source,
            isOffset: false,
            metadata: _metadata
        });
        
        entityEmissions[_entity].push(recordId);
        totalEmissions += emissionsAmount;
        
        emit EmissionRecorded(recordId, _entity, emissionsAmount, _source);
        
        return recordId;
    }

    /**
     * @dev Issue carbon credits for renewable energy production
     */
    function issueCredits(
        address _to,
        uint256 _energyAmount, // in kWh (scaled by 1e18)
        string memory _source,
        string memory _reason
    ) external onlyRole(MINTER_ROLE) {
        require(_isRenewable(_source), "Not renewable source");
        
        // Calculate credits: 1 credit per kWh of renewable energy
        uint256 credits = _energyAmount;
        
        _mint(_to, credits);
        
        emit CarbonCreditsIssued(_to, credits, _reason);
    }

    /**
     * @dev Offset emissions using carbon credits
     */
    function offsetEmissions(
        uint256 _creditsToUse,
        string memory _project
    ) external nonReentrant {
        require(balanceOf(msg.sender) >= _creditsToUse, "Insufficient credits");
        
        // Burn credits
        _burn(msg.sender, _creditsToUse);
        
        // Calculate emissions offset (1 credit = 1 kg CO2e offset)
        uint256 emissionsOffset = _creditsToUse;
        
        uint256 offsetId = nextOffsetId++;
        
        offsets[offsetId] = OffsetRecord({
            offsetId: offsetId,
            offsetter: msg.sender,
            creditsUsed: _creditsToUse,
            emissionsOffset: emissionsOffset,
            timestamp: block.timestamp,
            project: _project
        });
        
        entityOffsets[msg.sender].push(offsetId);
        totalOffsetsApplied += emissionsOffset;
        
        emit EmissionsOffset(offsetId, msg.sender, _creditsToUse);
    }

    /**
     * @dev Calculate total emissions for an entity
     */
    function getTotalEmissions(address _entity) external view returns (uint256) {
        uint256[] memory recordIds = entityEmissions[_entity];
        uint256 total = 0;
        
        for (uint256 i = 0; i < recordIds.length; i++) {
            total += emissions[recordIds[i]].emissionsAmount;
        }
        
        return total;
    }

    /**
     * @dev Calculate total offsets for an entity
     */
    function getTotalOffsets(address _entity) external view returns (uint256) {
        uint256[] memory offsetIds = entityOffsets[_entity];
        uint256 total = 0;
        
        for (uint256 i = 0; i < offsetIds.length; i++) {
            total += offsets[offsetIds[i]].emissionsOffset;
        }
        
        return total;
    }

    /**
     * @dev Calculate net emissions (emissions - offsets)
     */
    function getNetEmissions(address _entity) external view returns (uint256) {
        uint256[] memory recordIds = entityEmissions[_entity];
        uint256 totalEmitted = 0;
        
        for (uint256 i = 0; i < recordIds.length; i++) {
            totalEmitted += emissions[recordIds[i]].emissionsAmount;
        }
        
        uint256[] memory offsetIds = entityOffsets[_entity];
        uint256 totalOffset = 0;
        
        for (uint256 i = 0; i < offsetIds.length; i++) {
            totalOffset += offsets[offsetIds[i]].emissionsOffset;
        }
        
        return totalEmitted > totalOffset ? totalEmitted - totalOffset : 0;
    }

    /**
     * @dev Get entity's emission records
     */
    function getEntityEmissions(address _entity) external view returns (uint256[] memory) {
        return entityEmissions[_entity];
    }

    /**
     * @dev Get entity's offset records
     */
    function getEntityOffsets(address _entity) external view returns (uint256[] memory) {
        return entityOffsets[_entity];
    }

    /**
     * @dev Update carbon intensity factor (admin only)
     */
    function updateCarbonIntensity(
        string memory _source,
        uint256 _intensity
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        carbonIntensity[_source] = _intensity;
        emit CarbonIntensityUpdated(_source, _intensity);
    }

    /**
     * @dev Check if energy source is renewable
     */
    function _isRenewable(string memory _source) private pure returns (bool) {
        return (
            keccak256(bytes(_source)) == keccak256(bytes("solar")) ||
            keccak256(bytes(_source)) == keccak256(bytes("wind")) ||
            keccak256(bytes(_source)) == keccak256(bytes("hydro")) ||
            keccak256(bytes(_source)) == keccak256(bytes("biomass"))
        );
    }

    /**
     * @dev Get carbon intensity for a source
     */
    function getCarbonIntensity(string memory _source) external view returns (uint256) {
        return carbonIntensity[_source];
    }
}
