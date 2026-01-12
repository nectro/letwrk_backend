import { getRedisClient } from '../config/redis';
import { env } from '../config/env';
import { logger } from '../utils/logger';

class RateLimitService {
  private redis = getRedisClient();
  private prefix = env.REDIS_RATELIMIT_PREFIX;

  async checkRateLimit(
    key: string,
    maxRequests: number,
    windowMs: number
  ): Promise<boolean> {
    try {
      const redisKey = `${this.prefix}${key}`;
      const current = await this.redis.incr(redisKey);

      if (current === 1) {
        // First request in window, set expiry
        await this.redis.pexpire(redisKey, windowMs);
      }

      return current <= maxRequests;
    } catch (error) {
      logger.error(`Rate limit check error for key: ${key}`, error);
      // On error, allow the request
      return true;
    }
  }

  async resetRateLimit(key: string): Promise<void> {
    try {
      await this.redis.del(`${this.prefix}${key}`);
    } catch (error) {
      logger.error(`Rate limit reset error for key: ${key}`, error);
    }
  }

  async getRemainingRequests(key: string): Promise<number> {
    try {
      const current = await this.redis.get(`${this.prefix}${key}`);
      return current ? parseInt(current, 10) : 0;
    } catch (error) {
      logger.error(`Rate limit get remaining error for key: ${key}`, error);
      return 0;
    }
  }
}

export const rateLimitService = new RateLimitService();
