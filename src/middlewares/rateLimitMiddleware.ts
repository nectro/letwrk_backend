import { Request, Response, NextFunction } from 'express';
import { rateLimitService } from '../services/rateLimit.service';

export interface RateLimitOptions {
  windowMs: number; // Time window in milliseconds
  maxRequests: number; // Maximum requests per window
  keyGenerator?: (req: Request) => string; // Custom key generator
}

export const rateLimitMiddleware = (options: RateLimitOptions) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const key = options.keyGenerator
        ? options.keyGenerator(req)
        : req.userId || req.ip || 'anonymous';

      const isAllowed = await rateLimitService.checkRateLimit(
        key,
        options.maxRequests,
        options.windowMs
      );

      if (!isAllowed) {
        res.status(429).json({
          success: false,
          error: {
            message: 'Too many requests, please try again later',
          },
        });
        return;
      }

      next();
    } catch (error) {
      // On error, allow the request but log it
      console.error('Rate limit error:', error);
      next();
    }
  };
};
