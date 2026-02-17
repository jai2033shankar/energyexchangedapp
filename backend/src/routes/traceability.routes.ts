import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => res.json({ message: 'Traceability routes' }));

export default router;
