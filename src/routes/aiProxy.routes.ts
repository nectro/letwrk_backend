import { Router } from 'express';
import { aiProxyController } from '../controllers/aiProxy.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
import { rateLimitMiddleware } from '../middlewares/rateLimitMiddleware';

const router = Router();

router.use(authMiddleware); // All routes require authentication

router.post(
  '/chat',
  rateLimitMiddleware({
    windowMs: 60 * 1000, // 1 minute
    maxRequests: 10,
    keyGenerator: (req) => `ai:${req.userId || req.ip}`,
  }),
  aiProxyController.chat.bind(aiProxyController)
);

export default router;
