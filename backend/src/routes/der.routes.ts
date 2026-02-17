import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => res.json({ message: 'DER routes' }));

export default router;
