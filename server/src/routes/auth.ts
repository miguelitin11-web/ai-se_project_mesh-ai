import { Router } from 'express';
import { getCurrentUser } from '../controllers/auth.js';
import { login } from '../controllers/auth.js';
import { register } from '../controllers/auth.js';
import { authMiddleware } from '../middleware/auth.js';
import { loginLimiter, registerLimiter } from '../middleware/rateLimiter.js';

const authRouter = Router();

authRouter.get('/me', authMiddleware, getCurrentUser);

authRouter.post('/register', registerLimiter, register);
authRouter.post('/login', loginLimiter, login);
export { authRouter};