import { Router } from 'express';

const router = Router();

router.get('/protected', (_req, res) => {
  return res.json({ message: 'Manager API placeholder response' });
});

export default router;
