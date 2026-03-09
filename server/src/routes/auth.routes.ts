import { Router } from 'express';
import { register, login, getMe } from '../controllers/auth.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

// Helpful response when user opens URL in browser (GET instead of POST)
router.get('/register', (_req, res) => {
  res.status(405).json({
    message: 'Use POST to register. Example: POST /api/auth/register with body { "name", "email", "password" }',
  });
});
router.get('/login', (_req, res) => {
  res.status(405).json({
    message: 'Use POST to login. Example: POST /api/auth/login with body { "email", "password" }',
  });
});

router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticate, getMe);

export default router;

