import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => res.json({ message: 'Market routes' }));

export default router;
