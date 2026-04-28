import { Router } from 'express';

const router = Router();

router.get('/protected', (_req, res) => {
  return res.json({ message: 'Protected admin page API response' });
});

export default router;
