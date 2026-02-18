import { Router, Request, Response } from 'express';
import { tradeTraceability } from '../config/blockchain';
import logger from '../utils/logger';

const router = Router();

// Get trace by ID
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const trace = await tradeTraceability.getTrace(id);

        // Format the response
        const formattedTrace = {
            traceId: trace.traceId.toString(),
            tradeId: trace.tradeId.toString(),
            producer: trace.producer,
            consumer: trace.consumer,
            energyAmount: trace.energyAmount.toString(),
            energySource: trace.energySource,
            productionTime: trace.productionTime.toString(),
            tradeTime: trace.tradeTime.toString(),
            deliveryTime: trace.deliveryTime.toString(),
            productionLocation: trace.productionLocation,
            consumptionLocation: trace.consumptionLocation,
            derId: trace.derId.toString(),
            dataHash: trace.dataHash,
            metadata: trace.metadata
        };

        res.json({ trace: formattedTrace });
    } catch (error: any) {
        logger.error('Error fetching trace:', error);
        res.status(500).json({ error: 'Failed to fetch trace', message: error.message });
    }
});

// Get traces by Trade ID
router.get('/trade/:tradeId', async (req: Request, res: Response) => {
    try {
        const { tradeId } = req.params;
        const traceIds = await tradeTraceability.getTradeTraces(tradeId);

        const traces = [];
        for (const id of traceIds) {
            const trace = await tradeTraceability.getTrace(id);
            traces.push({
                traceId: trace.traceId.toString(),
                tradeId: trace.tradeId.toString(),
                producer: trace.producer,
                consumer: trace.consumer,
                energyAmount: trace.energyAmount.toString(),
                energySource: trace.energySource,
                timestamp: trace.tradeTime.toString()
            });
        }

        res.json({ traces });
    } catch (error: any) {
        logger.error('Error fetching trade traces:', error);
        res.status(500).json({ error: 'Failed to fetch trade traces', message: error.message });
    }
});

// Get traces by User Address
router.get('/user/:address', async (req: Request, res: Response) => {
    try {
        const { address } = req.params;
        const traceIds = await tradeTraceability.getUserTraces(address);

        const traces = [];
        for (const id of traceIds) {
            const trace = await tradeTraceability.getTrace(id);
            traces.push({
                traceId: trace.traceId.toString(),
                tradeId: trace.tradeId.toString(),
                producer: trace.producer,
                consumer: trace.consumer,
                energyAmount: trace.energyAmount.toString(),
                energySource: trace.energySource,
                timestamp: trace.tradeTime.toString()
            });
        }

        res.json({ traces });
    } catch (error: any) {
        logger.error('Error fetching user traces:', error);
        res.status(500).json({ error: 'Failed to fetch user traces', message: error.message });
    }
});

// Get Provenance Chain
router.get('/chain/:tradeId', async (req: Request, res: Response) => {
    try {
        const { tradeId } = req.params;
        const result = await tradeTraceability.getProvenanceChain(tradeId);

        const traces = result[0].map((trace: any) => ({
            traceId: trace.traceId.toString(),
            producer: trace.producer,
            consumer: trace.consumer,
            energyAmount: trace.energyAmount.toString(),
            energySource: trace.energySource,
            timestamp: trace.tradeTime.toString()
        }));

        const disputes = result[1].map((dispute: any) => ({
            disputeId: dispute.disputeId.toString(),
            initiator: dispute.initiator,
            reason: dispute.reason,
            timestamp: dispute.timestamp.toString(),
            resolved: dispute.isResolved,
            resolution: dispute.resolution
        }));

        res.json({ traces, disputes });
    } catch (error: any) {
        logger.error('Error fetching provenance chain:', error);
        res.status(500).json({ error: 'Failed to fetch provenance chain', message: error.message });
    }
});

export default router;
