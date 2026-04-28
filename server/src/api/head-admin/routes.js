import { Router } from 'express';
import { findHeadAdminByCredentials, findUserByEmail, markUserActive } from '../../config/db.js';
import { signSessionToken } from '../../services/jwt.js';
import { verifyGoogleTokenAndGetUser } from '../../services/googleAuth.js';

const router = Router();

router.post('/profile/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await findHeadAdminByCredentials(email, password);

  if (!user) {
    return res.status(401).json({ message: 'Invalid head admin credentials' });
  }

  const token = signSessionToken(user);
  return res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
});

router.post('/users/login', async (req, res) => {
  try {
    const googleUser = await verifyGoogleTokenAndGetUser(req.body.googleUser);
    const user = await findUserByEmail(googleUser.email);

    if (!user || !['Admin', 'Manager'].includes(user.role)) {
      return res.status(403).json({ message: 'User is not allowed to log in' });
    }

    const approved = user.status === 'PendingValidation' || user.status === 'Active';
    if (!approved) {
      return res.status(403).json({ message: 'Validation not approved' });
    }

    const activeUser = await markUserActive(user.id);
    return res.json({
      user: {
        id: activeUser.id,
        email: activeUser.email,
        role: activeUser.role,
        status: activeUser.status,
      },
    });
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
});

router.get('/protected', (_req, res) => {
  return res.json({ message: 'Protected head-admin page API response' });
});

export default router;
