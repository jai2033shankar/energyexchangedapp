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

let broadcast: (data: any) => void;

export async function initBlockchain(broadcastCallback?: (data: any) => void) {
    if (broadcastCallback) {
        broadcast = broadcastCallback;
    }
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
        if (broadcast) {
            broadcast({ type: 'ORDER_PLACED', data: { orderId: orderId.toString(), trader, orderType: orderType === 0 ? 'BUY' : 'SELL', energyAmount: energyAmount.toString(), pricePerKwh: pricePerKwh.toString(), energySource } });
        }
    });

    energyMarket.on('TradeExecuted', async (tradeId, buyOrderId, sellOrderId, buyer, seller, energyAmount, pricePerKwh, energySource) => {
        logger.info('TradeExecuted event:', { tradeId: tradeId.toString(), buyer, seller, energyAmount: energyAmount.toString(), pricePerKwh: pricePerKwh.toString(), energySource });

        // Broadcast to WebSocket clients
        if (broadcast) {
            broadcast({ type: 'TRADE_EXECUTED', data: { tradeId: tradeId.toString(), buyOrderId: buyOrderId.toString(), sellOrderId: sellOrderId.toString(), buyer, seller, energyAmount: energyAmount.toString(), pricePerKwh: pricePerKwh.toString(), energySource } });
        }

        // Record trace automatically (simulating IoT/Oracle data)
        try {
            // Find seller's DER for details
            // In a real app, the order would specify the DER ID
            let derId = 0;
            let location = "Unknown";
            let co2e = 0;

            try {
                const derIds = await derRegistry.getOwnerDERs(seller);
                for (const id of derIds) {
                    const der = await derRegistry.getDER(id);
                    // Simple matching by type name (case insensitive)
                    if (der.status === 1 && // ACTIVE
                        (der.derType === 0 && energySource.toLowerCase() === 'solar' ||
                            der.derType === 1 && energySource.toLowerCase() === 'wind')) {
                        derId = Number(id);
                        location = der.location;
                        break;
                    }
                }
            } catch (err) {
                logger.warn('Failed to fetch seller DER details', err);
            }

            // Create trace record
            const tx = await tradeTraceability.recordTrace(
                tradeId,
                seller,
                buyer,
                energyAmount,
                energySource,
                Math.floor(Date.now() / 1000) - 3600, // Production time (1 hour ago)
                Math.floor(Date.now() / 1000), // Trade time
                location,
                "Grid Connection Point", // Consumption location
                derId,
                ethers.keccak256(ethers.toUtf8Bytes(Date.now().toString())), // Mock data hash
                JSON.stringify({ note: "Automated trace recording" })
            );

            logger.info(`Trace recorded for trade ${tradeId}: ${tx.hash}`);

        } catch (error) {
            logger.error('Failed to record trace:', error);
        }
    });

    // Listen to DERRegistry events
    derRegistry.on('DERRegistered', (derId, owner, derType, capacity, name) => {
        logger.info('DERRegistered event:', { derId: derId.toString(), owner, derType, capacity: capacity.toString(), name });
        if (broadcast) {
            broadcast({ type: 'DER_REGISTERED', data: { derId: derId.toString(), owner, derType, capacity: capacity.toString(), name } });
        }
    });

    // Listen to CarbonCredits events
    carbonCredits.on('EmissionRecorded', (recordId, entity, emissionsAmount, source) => {
        logger.info('EmissionRecorded event:', { recordId: recordId.toString(), entity, emissionsAmount: emissionsAmount.toString(), source });
        if (broadcast) {
            broadcast({ type: 'EMISSION_RECORDED', data: { recordId: recordId.toString(), entity, emissionsAmount: emissionsAmount.toString(), source } });
        }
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
