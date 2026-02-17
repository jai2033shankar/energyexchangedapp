import { Router, Request, Response } from 'express';
import { ethers } from 'ethers';
import { carbonCredits } from '../config/blockchain';
import logger from '../utils/logger';

const router = Router();

// Get user's carbon emissions
router.get('/emissions/:address', async (req: Request, res: Response) => {
    try {
        const { address } = req.params;

        const totalEmissions = await carbonCredits.getTotalEmissions(address);
        const totalOffsets = await carbonCredits.getTotalOffsets(address);
        const netEmissions = await carbonCredits.getNetEmissions(address);
        const balance = await carbonCredits.balanceOf(address);

        res.json({
            totalEmissions: ethers.formatEther(totalEmissions),
            totalOffsets: ethers.formatEther(totalOffsets),
            netEmissions: ethers.formatEther(netEmissions),
            carbonCredits: ethers.formatEther(balance),
            unit: 'kg CO2e'
        });
    } catch (error: any) {
        logger.error('Error fetching emissions:', error);
        res.status(500).json({ error: 'Failed to fetch emissions', message: error.message });
    }
});

// Get emission records for user
router.get('/emissions/:address/records', async (req: Request, res: Response) => {
    try {
        const { address } = req.params;

        const recordIds = await carbonCredits.getEntityEmissions(address);
        const records = [];

        for (const recordId of recordIds) {
            const record = await carbonCredits.emissions(recordId);
            records.push({
                recordId: recordId.toString(),
                emissionsAmount: ethers.formatEther(record.emissionsAmount),
                source: record.source,
                timestamp: new Date(Number(record.timestamp) * 1000).toISOString(),
                isOffset: record.isOffset
            });
        }

        res.json({ records });
    } catch (error: any) {
        logger.error('Error fetching emission records:', error);
        res.status(500).json({ error: 'Failed to fetch emission records', message: error.message });
    }
});

// Offset emissions with carbon credits
router.post('/offset', async (req: Request, res: Response) => {
    try {
        const { creditsToUse, project } = req.body;

        if (!creditsToUse || !project) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const creditsWei = ethers.parseEther(creditsToUse.toString());

        const tx = await carbonCredits.offsetEmissions(creditsWei, project);
        const receipt = await tx.wait();

        logger.info(`Emissions offset: ${creditsToUse} credits`);

        res.json({
            message: 'Emissions offset successfully',
            creditsUsed: creditsToUse,
            transactionHash: receipt.hash
        });
    } catch (error: any) {
        logger.error('Error offsetting emissions:', error);
        res.status(500).json({ error: 'Failed to offset emissions', message: error.message });
    }
});

// Get carbon intensity factors
router.get('/intensity/:source', async (req: Request, res: Response) => {
    try {
        const { source } = req.params;

        const intensity = await carbonCredits.getCarbonIntensity(source);

        res.json({
            source,
            intensity: ethers.formatEther(intensity),
            unit: 'kg CO2e per kWh'
        });
    } catch (error: any) {
        logger.error('Error fetching carbon intensity:', error);
        res.status(500).json({ error: 'Failed to fetch carbon intensity', message: error.message });
    }
});

// Get all carbon intensity factors
router.get('/intensity', async (req: Request, res: Response) => {
    try {
        const sources = ['solar', 'wind', 'hydro', 'nuclear', 'coal', 'gas', 'grid'];
        const intensities: any = {};

        for (const source of sources) {
            const intensity = await carbonCredits.getCarbonIntensity(source);
            intensities[source] = ethers.formatEther(intensity);
        }

        res.json({ intensities, unit: 'kg CO2e per kWh' });
    } catch (error: any) {
        logger.error('Error fetching carbon intensities:', error);
        res.status(500).json({ error: 'Failed to fetch carbon intensities', message: error.message });
    }
});

// Calculate emissions for energy consumption
router.post('/calculate', async (req: Request, res: Response) => {
    try {
        const { energyAmount, source } = req.body;

        if (!energyAmount || !source) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const intensity = await carbonCredits.getCarbonIntensity(source);
        const energyWei = ethers.parseEther(energyAmount.toString());

        const emissions = (energyWei * intensity) / ethers.parseEther('1');

        res.json({
            energyAmount,
            source,
            emissions: ethers.formatEther(emissions),
            unit: 'kg CO2e'
        });
    } catch (error: any) {
        logger.error('Error calculating emissions:', error);
        res.status(500).json({ error: 'Failed to calculate emissions', message: error.message });
    }
});

export default router;
