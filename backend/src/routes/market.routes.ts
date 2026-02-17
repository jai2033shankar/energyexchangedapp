import { Router, Request, Response } from 'express';
import { ethers } from 'ethers';
import { contracts } from '../config/blockchain';
import logger from '../utils/logger';

const router = Router();

// Get market statistics
router.get('/stats', async (req: Request, res: Response) => {
    try {
        const energyMarket = contracts.energyMarket;

        // Get total volume, active orders, etc.
        const totalVolume = await energyMarket.totalVolume();
        const totalTrades = await energyMarket.totalTrades();
        const activeOrders = await energyMarket.getActiveOrdersCount();

        res.json({
            totalVolume: ethers.formatEther(totalVolume),
            totalTrades: totalTrades.toString(),
            activeOrders: activeOrders.toString(),
            timestamp: Date.now()
        });
    } catch (error: any) {
        logger.error('Error fetching market stats:', error);
        res.status(500).json({ error: 'Failed to fetch market statistics' });
    }
});

// Get market prices
router.get('/prices', async (req: Request, res: Response) => {
    try {
        const { energySource } = req.query;

        const energyMarket = contracts.energyMarket;

        // Get current market price for energy source
        const price = await energyMarket.getCurrentPrice(energySource || 'any');

        res.json({
            energySource: energySource || 'any',
            price: ethers.formatEther(price),
            timestamp: Date.now()
        });
    } catch (error: any) {
        logger.error('Error fetching market prices:', error);
        res.status(500).json({ error: 'Failed to fetch market prices' });
    }
});

// Get order book depth
router.get('/depth', async (req: Request, res: Response) => {
    try {
        const energyMarket = contracts.energyMarket;

        // Get buy and sell orders
        const buyOrders = await energyMarket.getBuyOrders(20); // Top 20
        const sellOrders = await energyMarket.getSellOrders(20); // Top 20

        const formattedBuyOrders = buyOrders.map((order: any) => ({
            orderId: order.orderId.toString(),
            price: ethers.formatEther(order.pricePerKwh),
            amount: ethers.formatEther(order.energyAmount),
            filled: ethers.formatEther(order.filledAmount)
        }));

        const formattedSellOrders = sellOrders.map((order: any) => ({
            orderId: order.orderId.toString(),
            price: ethers.formatEther(order.pricePerKwh),
            amount: ethers.formatEther(order.energyAmount),
            filled: ethers.formatEther(order.filledAmount)
        }));

        res.json({
            buyOrders: formattedBuyOrders,
            sellOrders: formattedSellOrders,
            timestamp: Date.now()
        });
    } catch (error: any) {
        logger.error('Error fetching order book depth:', error);
        res.status(500).json({ error: 'Failed to fetch order book depth' });
    }
});

// Get market trends
router.get('/trends', async (req: Request, res: Response) => {
    try {
        const { period = '24h' } = req.query;

        // Mock trend data - in production, this would query historical data
        const trends = {
            period,
            avgPrice: '0.145',
            volume: '12500',
            trades: '342',
            priceChange: '+3.2%',
            volumeChange: '+12.5%',
            hourlyData: [
                { time: '00:00', price: 0.14, volume: 450 },
                { time: '04:00', price: 0.142, volume: 520 },
                { time: '08:00', price: 0.148, volume: 680 },
                { time: '12:00', price: 0.15, volume: 750 },
                { time: '16:00', price: 0.146, volume: 620 },
                { time: '20:00', price: 0.145, volume: 580 },
            ]
        };

        res.json(trends);
    } catch (error: any) {
        logger.error('Error fetching market trends:', error);
        res.status(500).json({ error: 'Failed to fetch market trends' });
    }
});

// Get market liquidity
router.get('/liquidity', async (req: Request, res: Response) => {
    try {
        const energyMarket = contracts.energyMarket;

        const totalLiquidity = await energyMarket.getTotalLiquidity();
        const availableLiquidity = await energyMarket.getAvailableLiquidity();

        res.json({
            total: ethers.formatEther(totalLiquidity),
            available: ethers.formatEther(availableLiquidity),
            utilized: ((Number(totalLiquidity - availableLiquidity) / Number(totalLiquidity)) * 100).toFixed(2) + '%',
            timestamp: Date.now()
        });
    } catch (error: any) {
        logger.error('Error fetching market liquidity:', error);
        res.status(500).json({ error: 'Failed to fetch market liquidity' });
    }
});

export default router;
