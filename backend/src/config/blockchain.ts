import { ethers } from 'ethers';
import dotenv from 'dotenv';
import logger from '../utils/logger';

// Import contract ABIs (will be generated after compilation)
import EnergyMarketABI from '../../../contracts/artifacts/contracts/EnergyMarket.sol/EnergyMarket.json';
import DERRegistryABI from '../../../contracts/artifacts/contracts/DERRegistry.sol/DERRegistry.json';
import CarbonCreditsABI from '../../../contracts/artifacts/contracts/CarbonCredits.sol/CarbonCredits.json';
import TradeTraceabilityABI from '../../../contracts/artifacts/contracts/TradeTraceability.sol/TradeTraceability.json';
import GovernanceABI from '../../../contracts/artifacts/contracts/Governance.sol/Governance.json';

dotenv.config();

let provider: ethers.JsonRpcProvider;
let signer: ethers.Wallet;
let energyMarket: ethers.Contract;
let derRegistry: ethers.Contract;
let carbonCredits: ethers.Contract;
let tradeTraceability: ethers.Contract;
let governance: ethers.Contract;

export async function initBlockchain() {
    try {
        // Connect to blockchain
        const rpcUrl = process.env.BLOCKCHAIN_RPC_URL || 'http://127.0.0.1:8545';
        provider = new ethers.JsonRpcProvider(rpcUrl);

        // Create signer
        const privateKey = process.env.PRIVATE_KEY;
        if (!privateKey) {
            throw new Error('PRIVATE_KEY not set in environment variables');
        }
        signer = new ethers.Wallet(privateKey, provider);

        // Initialize contract instances
        energyMarket = new ethers.Contract(
            process.env.ENERGY_MARKET_ADDRESS || '',
            EnergyMarketABI.abi,
            signer
        );

        derRegistry = new ethers.Contract(
            process.env.DER_REGISTRY_ADDRESS || '',
            DERRegistryABI.abi,
            signer
        );

        carbonCredits = new ethers.Contract(
            process.env.CARBON_CREDITS_ADDRESS || '',
            CarbonCreditsABI.abi,
            signer
        );

        tradeTraceability = new ethers.Contract(
            process.env.TRADE_TRACEABILITY_ADDRESS || '',
            TradeTraceabilityABI.abi,
            signer
        );

        governance = new ethers.Contract(
            process.env.GOVERNANCE_ADDRESS || '',
            GovernanceABI.abi,
            signer
        );

        // Set up event listeners
        setupEventListeners();

        logger.info('Blockchain initialized successfully');
    } catch (error) {
        logger.error('Failed to initialize blockchain:', error);
        throw error;
    }
}

function setupEventListeners() {
    // Listen to EnergyMarket events
    energyMarket.on('OrderPlaced', (orderId, trader, orderType, energyAmount, pricePerKwh, energySource) => {
        logger.info('OrderPlaced event:', { orderId: orderId.toString(), trader, orderType, energyAmount: energyAmount.toString(), pricePerKwh: pricePerKwh.toString(), energySource });
        // Broadcast to WebSocket clients
        // broadcast({ type: 'ORDER_PLACED', data: { orderId, trader, orderType, energyAmount, pricePerKwh, energySource } });
    });

    energyMarket.on('TradeExecuted', (tradeId, buyOrderId, sellOrderId, buyer, seller, energyAmount, pricePerKwh, energySource) => {
        logger.info('TradeExecuted event:', { tradeId: tradeId.toString(), buyer, seller, energyAmount: energyAmount.toString(), pricePerKwh: pricePerKwh.toString(), energySource });
        // Broadcast to WebSocket clients
        // broadcast({ type: 'TRADE_EXECUTED', data: { tradeId, buyOrderId, sellOrderId, buyer, seller, energyAmount, pricePerKwh, energySource } });
    });

    // Listen to DERRegistry events
    derRegistry.on('DERRegistered', (derId, owner, derType, capacity, name) => {
        logger.info('DERRegistered event:', { derId: derId.toString(), owner, derType, capacity: capacity.toString(), name });
    });

    // Listen to CarbonCredits events
    carbonCredits.on('EmissionRecorded', (recordId, entity, emissionsAmount, source) => {
        logger.info('EmissionRecorded event:', { recordId: recordId.toString(), entity, emissionsAmount: emissionsAmount.toString(), source });
    });
}

export {
    provider,
    signer,
    energyMarket,
    derRegistry,
    carbonCredits,
    tradeTraceability,
    governance
};
