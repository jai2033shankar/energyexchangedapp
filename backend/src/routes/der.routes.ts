import { Router, Request, Response } from 'express';
import { ethers } from 'ethers';
import { derRegistry } from '../config/blockchain';
import logger from '../utils/logger';

const router = Router();

// Register a new DER
router.post('/register', async (req: Request, res: Response) => {
    try {
        const { derType, name, capacity, location, metadata } = req.body;

        if (!derType || !name || !capacity) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const capacityWei = ethers.parseEther(capacity.toString());

        const tx = await derRegistry.registerDER(
            derType, // 0=SOLAR, 1=WIND, 2=BATTERY, etc.
            name,
            capacityWei,
            location || '',
            metadata || ''
        );

        const receipt = await tx.wait();

        // Extract DER ID from event
        const event = receipt.logs.find((log: any) => {
            try {
                return derRegistry.interface.parseLog(log)?.name === 'DERRegistered';
            } catch {
                return false;
            }
        });

        let derId = 0;
        if (event) {
            const parsed = derRegistry.interface.parseLog(event);
            derId = parsed?.args[0];
        }

        logger.info(`DER registered: ${derId}`);

        res.json({
            message: 'DER registered successfully',
            derId: derId.toString(),
            transactionHash: receipt.hash
        });
    } catch (error: any) {
        logger.error('Error registering DER:', error);
        res.status(500).json({ error: 'Failed to register DER', message: error.message });
    }
});

// Get user's DERs
router.get('/user/:address', async (req: Request, res: Response) => {
    try {
        const { address } = req.params;

        const derIds = await derRegistry.getOwnerDERs(address);
        const ders = [];

        for (const derId of derIds) {
            const der = await derRegistry.getDER(derId);
            const performance = await derRegistry.getPerformance(derId);

            ders.push({
                derId: derId.toString(),
                owner: der.owner,
                derType: ['SOLAR', 'WIND', 'BATTERY', 'EV', 'HYDRO', 'BIOMASS', 'OTHER'][der.derType],
                name: der.name,
                capacity: ethers.formatEther(der.capacity),
                currentOutput: ethers.formatEther(der.currentOutput),
                status: ['PENDING', 'ACTIVE', 'INACTIVE', 'DECOMMISSIONED'][der.status],
                location: der.location,
                isVerified: der.isVerified,
                performance: {
                    totalEnergyProduced: ethers.formatEther(performance.totalEnergyProduced),
                    totalEnergyConsumed: ethers.formatEther(performance.totalEnergyConsumed),
                    uptime: performance.uptime.toString(),
                    efficiency: performance.efficiency.toString()
                }
            });
        }

        res.json({ ders });
    } catch (error: any) {
        logger.error('Error fetching user DERs:', error);
        res.status(500).json({ error: 'Failed to fetch DERs', message: error.message });
    }
});

// Update DER output and status
router.put('/:derId', async (req: Request, res: Response) => {
    try {
        const { derId } = req.params;
        const { currentOutput, status } = req.body;

        const currentOutputWei = ethers.parseEther(currentOutput.toString());
        const statusEnum = ['PENDING', 'ACTIVE', 'INACTIVE', 'DECOMMISSIONED'].indexOf(status);

        const tx = await derRegistry.updateDER(derId, currentOutputWei, statusEnum);
        const receipt = await tx.wait();

        logger.info(`DER updated: ${derId}`);

        res.json({
            message: 'DER updated successfully',
            transactionHash: receipt.hash
        });
    } catch (error: any) {
        logger.error('Error updating DER:', error);
        res.status(500).json({ error: 'Failed to update DER', message: error.message });
    }
});

// Update DER performance
router.post('/:derId/performance', async (req: Request, res: Response) => {
    try {
        const { derId } = req.params;
        const { energyProduced, energyConsumed, uptime, efficiency } = req.body;

        const energyProducedWei = ethers.parseEther(energyProduced.toString());
        const energyConsumedWei = ethers.parseEther(energyConsumed.toString());

        const tx = await derRegistry.updatePerformance(
            derId,
            energyProducedWei,
            energyConsumedWei,
            uptime,
            efficiency
        );

        const receipt = await tx.wait();

        logger.info(`DER performance updated: ${derId}`);

        res.json({
            message: 'Performance updated successfully',
            transactionHash: receipt.hash
        });
    } catch (error: any) {
        logger.error('Error updating performance:', error);
        res.status(500).json({ error: 'Failed to update performance', message: error.message });
    }
});

// Get DER statistics by type
router.get('/stats/type/:derType', async (req: Request, res: Response) => {
    try {
        const { derType } = req.params;
        const derTypeEnum = ['SOLAR', 'WIND', 'BATTERY', 'EV', 'HYDRO', 'BIOMASS', 'OTHER'].indexOf(derType);

        const totalCapacity = await derRegistry.getTotalCapacityByType(derTypeEnum);
        const totalOutput = await derRegistry.getTotalOutputByType(derTypeEnum);

        res.json({
            derType,
            totalCapacity: ethers.formatEther(totalCapacity),
            totalOutput: ethers.formatEther(totalOutput),
            utilizationRate: totalCapacity > 0
                ? ((Number(totalOutput) / Number(totalCapacity)) * 100).toFixed(2) + '%'
                : '0%'
        });
    } catch (error: any) {
        logger.error('Error fetching DER stats:', error);
        res.status(500).json({ error: 'Failed to fetch DER stats', message: error.message });
    }
});

export default router;
