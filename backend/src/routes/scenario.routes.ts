import { Router, Request, Response } from 'express';
import logger from '../utils/logger';

const router = Router();

// Create a new scenario
router.post('/create', async (req: Request, res: Response) => {
    try {
        const { name, description, parameters } = req.body;
        const userId = (req as any).user.id;

        // Mock scenario creation - in production, save to database
        const scenario = {
            id: Date.now(),
            userId,
            name,
            description,
            parameters,
            status: 'pending',
            createdAt: new Date()
        };

        res.json({
            message: 'Scenario created successfully',
            scenario
        });
    } catch (error: any) {
        logger.error('Error creating scenario:', error);
        res.status(500).json({ error: 'Failed to create scenario' });
    }
});

// Run a scenario simulation
router.post('/:id/run', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const userId = (req as any).user.id;

        // Mock scenario simulation
        const results = {
            scenarioId: id,
            status: 'completed',
            results: {
                energyCost: {
                    baseline: 145.50,
                    projected: 128.30,
                    savings: 17.20,
                    savingsPercent: 11.8
                },
                carbonEmissions: {
                    baseline: 85.5,
                    projected: 62.3,
                    reduction: 23.2,
                    reductionPercent: 27.1
                },
                revenue: {
                    baseline: 234.50,
                    projected: 298.75,
                    increase: 64.25,
                    increasePercent: 27.4
                },
                roi: {
                    investmentRequired: 2500,
                    paybackPeriod: '14 months',
                    annualReturn: '21.5%'
                }
            },
            completedAt: new Date()
        };

        res.json(results);
    } catch (error: any) {
        logger.error('Error running scenario:', error);
        res.status(500).json({ error: 'Failed to run scenario simulation' });
    }
});

// Get user scenarios
router.get('/user/:userId', async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;

        // Mock scenarios - in production, fetch from database
        const scenarios = [
            {
                id: 1,
                name: 'Add 2kW Battery Storage',
                description: 'Evaluate impact of adding battery storage',
                status: 'completed',
                createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
                results: {
                    savings: '$17.20/month',
                    carbonReduction: '23.2 kg/month'
                }
            },
            {
                id: 2,
                name: 'Switch to 100% Solar',
                description: 'Impact of sourcing all energy from solar',
                status: 'completed',
                createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
                results: {
                    savings: '$12.50/month',
                    carbonReduction: '45.8 kg/month'
                }
            }
        ];

        res.json({ scenarios });
    } catch (error: any) {
        logger.error('Error fetching scenarios:', error);
        res.status(500).json({ error: 'Failed to fetch scenarios' });
    }
});

// Get scenario details
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        // Mock scenario details
        const scenario = {
            id,
            name: 'Add 2kW Battery Storage',
            description: 'Evaluate the financial and environmental impact of adding a 2kW battery storage system',
            parameters: {
                batteryCapacity: '2 kW',
                batteryEfficiency: '95%',
                installationCost: '$2,500',
                lifespan: '10 years'
            },
            status: 'completed',
            results: {
                energyCost: {
                    baseline: 145.50,
                    projected: 128.30,
                    savings: 17.20
                },
                carbonEmissions: {
                    baseline: 85.5,
                    projected: 62.3,
                    reduction: 23.2
                }
            },
            createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
            completedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 + 5000)
        };

        res.json({ scenario });
    } catch (error: any) {
        logger.error('Error fetching scenario details:', error);
        res.status(500).json({ error: 'Failed to fetch scenario details' });
    }
});

// Delete a scenario
router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const userId = (req as any).user.id;

        // In production, delete from database
        res.json({ message: 'Scenario deleted successfully' });
    } catch (error: any) {
        logger.error('Error deleting scenario:', error);
        res.status(500).json({ error: 'Failed to delete scenario' });
    }
});

// Compare scenarios
router.post('/compare', async (req: Request, res: Response) => {
    try {
        const { scenarioIds } = req.body;

        // Mock comparison data
        const comparison = {
            scenarios: scenarioIds,
            metrics: {
                costSavings: [17.20, 12.50],
                carbonReduction: [23.2, 45.8],
                roi: ['21.5%', '18.2%'],
                paybackPeriod: ['14 months', '18 months']
            },
            recommendation: 'Scenario 1 offers better ROI, while Scenario 2 provides greater carbon reduction'
        };

        res.json(comparison);
    } catch (error: any) {
        logger.error('Error comparing scenarios:', error);
        res.status(500).json({ error: 'Failed to compare scenarios' });
    }
});

export default router;
