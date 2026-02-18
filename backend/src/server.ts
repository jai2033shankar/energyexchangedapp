import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import { sequelize } from './config/database';
import { initBlockchain } from './config/blockchain';
import logger from './utils/logger';

// Import routes
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import derRoutes from './routes/der.routes';
import tradeRoutes from './routes/trade.routes';
import marketRoutes from './routes/market.routes';
import carbonRoutes from './routes/carbon.routes';
import scenarioRoutes from './routes/scenario.routes';
import traceabilityRoutes from './routes/traceability.routes';

// Load environment variables
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3001;
const WS_PORT = process.env.WS_PORT || 3002;

// Middleware
app.use(helmet());
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('combined', { stream: { write: (message) => logger.info(message.trim()) } }));

// Health check
app.get('/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/ders', derRoutes);
app.use('/api/trades', tradeRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/carbon', carbonRoutes);
app.use('/api/scenarios', scenarioRoutes);
app.use('/api/traceability', traceabilityRoutes);

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    logger.error('Error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// 404 handler
app.use((req: Request, res: Response) => {
    res.status(404).json({ error: 'Route not found' });
});

// Create HTTP server
const server = createServer(app);

// WebSocket server for real-time updates
const wss = new WebSocketServer({ port: Number(WS_PORT) });

wss.on('connection', (ws) => {
    logger.info('New WebSocket connection established');

    ws.on('message', (message) => {
        logger.info('Received WebSocket message:', message.toString());
    });

    ws.on('close', () => {
        logger.info('WebSocket connection closed');
    });
});

// Broadcast function for real-time updates
export const broadcast = (data: any) => {
    wss.clients.forEach((client) => {
        if (client.readyState === 1) { // OPEN
            client.send(JSON.stringify(data));
        }
    });
};

// Initialize database and blockchain, then start server
async function startServer() {
    try {
        // Test database connection
        await sequelize.authenticate();
        logger.info('✅ Database connection established');

        // Sync database models (use { force: true } to drop and recreate tables)
        await sequelize.sync({ alter: true });
        logger.info('✅ Database models synchronized');

        // Initialize blockchain connection
        await initBlockchain(broadcast);
        logger.info('✅ Blockchain connection established');

        // Start HTTP server
        server.listen(PORT, () => {
            logger.info(`🚀 HTTP Server running on port ${PORT}`);
            logger.info(`🔌 WebSocket Server running on port ${WS_PORT}`);
            logger.info(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
        });
    } catch (error) {
        logger.error('Failed to start server:', error);
        process.exit(1);
    }
}

// Handle graceful shutdown
process.on('SIGTERM', async () => {
    logger.info('SIGTERM received, shutting down gracefully');
    server.close(() => {
        logger.info('HTTP server closed');
    });
    wss.close(() => {
        logger.info('WebSocket server closed');
    });
    await sequelize.close();
    process.exit(0);
});

startServer();

export default app;
