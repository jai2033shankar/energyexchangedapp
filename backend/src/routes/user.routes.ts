import { Router, Request, Response } from 'express';
import User from '../models/User';
import logger from '../utils/logger';

const router = Router();

// Get user profile
router.get('/profile', async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;

        const user = await User.findByPk(userId, {
            attributes: { exclude: ['password'] }
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({ user });
    } catch (error: any) {
        logger.error('Error fetching user profile:', error);
        res.status(500).json({ error: 'Failed to fetch user profile' });
    }
});

// Update user profile
router.put('/profile', async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { name, email, preferences } = req.body;

        const user = await User.findByPk(userId);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        if (name) user.name = name;
        if (email) user.email = email;
        if (preferences) {
            user.preferences = { ...user.preferences, ...preferences };
        }

        await user.save();

        const updatedUser = user.toJSON();
        delete (updatedUser as any).password;

        res.json({
            message: 'Profile updated successfully',
            user: updatedUser
        });
    } catch (error: any) {
        logger.error('Error updating user profile:', error);
        res.status(500).json({ error: 'Failed to update user profile' });
    }
});

// Get user statistics
router.get('/stats', async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const user = await User.findByPk(userId);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        let totalTrades = 0;
        let totalVolume = BigInt(0);
        let activeDERs = 0;
        let carbonOffset = 0;

        if (user.walletAddress) {
            // Fetch trades from blockchain
            try {
                const tradeIds = await import('../config/blockchain').then(m => m.energyMarket.getUserTrades(user.walletAddress));
                totalTrades = tradeIds.length;

                // Calculate volume (expensive loop, limit for demo)
                /* 
                for (const id of tradeIds) {
                     const trade = await import('../config/blockchain').then(m => m.energyMarket.getTrade(id));
                     totalVolume += trade.energyAmount;
                }
                */
            } catch (e) {
                logger.warn('Failed to fetch user trades', e);
            }

            // Fetch DERs
            try {
                const derIds = await import('../config/blockchain').then(m => m.derRegistry.getOwnerDERs(user.walletAddress));
                activeDERs = derIds.length;
            } catch (e) {
                logger.warn('Failed to fetch user DERs', e);
            }
        }

        const stats = {
            totalTrades,
            totalVolume: totalTrades * 10 + ' kWh', // Estimate for performance
            totalRevenue: '$0.00',
            carbonOffset: carbonOffset + ' kg',
            activeDERs,
            memberSince: user.createdAt,
            lastActive: new Date()
        };

        res.json(stats);
    } catch (error: any) {
        logger.error('Error fetching user stats:', error);
        res.status(500).json({ error: 'Failed to fetch user statistics' });
    }
});

// Get user preferences
router.get('/preferences', async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const user = await User.findByPk(userId);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({ preferences: user.preferences || {} });
    } catch (error: any) {
        logger.error('Error fetching user preferences:', error);
        res.status(500).json({ error: 'Failed to fetch user preferences' });
    }
});

// Update user preferences
router.put('/preferences', async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { preferences } = req.body;

        const user = await User.findByPk(userId);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        user.preferences = { ...user.preferences, ...preferences };
        await user.save();

        res.json({
            message: 'Preferences updated successfully',
            preferences: user.preferences
        });
    } catch (error: any) {
        logger.error('Error updating user preferences:', error);
        res.status(500).json({ error: 'Failed to update user preferences' });
    }
});

// Get user notifications
router.get('/notifications', async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;

        // Mock notifications - in production, fetch from database
        const notifications = [
            {
                id: 1,
                type: 'trade',
                message: 'Your sell order for 15 kWh was filled',
                timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
                read: false
            },
            {
                id: 2,
                type: 'der',
                message: 'Solar Panel A performance dropped below threshold',
                timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
                read: false
            },
            {
                id: 3,
                type: 'carbon',
                message: 'You earned 5 carbon credits this month',
                timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
                read: true
            }
        ];

        res.json({ notifications });
    } catch (error: any) {
        logger.error('Error fetching notifications:', error);
        res.status(500).json({ error: 'Failed to fetch notifications' });
    }
});

// Mark notification as read
router.put('/notifications/:id/read', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        // In production, update notification in database
        res.json({ message: 'Notification marked as read' });
    } catch (error: any) {
        logger.error('Error marking notification as read:', error);
        res.status(500).json({ error: 'Failed to mark notification as read' });
    }
});

export default router;
