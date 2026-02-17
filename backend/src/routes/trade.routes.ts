import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => res.json({ message: 'Trade routes' }));

export default router;
