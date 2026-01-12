import { getRedisClient } from '../config/redis';
import { env } from '../config/env';
import { logger } from '../utils/logger';

class CacheService {
  private redis = getRedisClient();
  private prefix = env.REDIS_CACHE_PREFIX;

  async get<T>(key: string): Promise<T | null> {
    try {
      const data = await this.redis.get(`${this.prefix}${key}`);
      if (!data) return null;
      return JSON.parse(data) as T;
    } catch (error) {
      logger.error(`Cache get error for key: ${key}`, error);
      return null;
    }
  }

  async set(key: string, value: unknown, ttlSeconds: number = 60): Promise<void> {
    try {
      await this.redis.setex(
        `${this.prefix}${key}`,
        ttlSeconds,
        JSON.stringify(value)
      );
    } catch (error) {
      logger.error(`Cache set error for key: ${key}`, error);
    }
  }

  async delete(key: string): Promise<void> {
    try {
      await this.redis.del(`${this.prefix}${key}`);
    } catch (error) {
      logger.error(`Cache delete error for key: ${key}`, error);
    }
  }

  async deletePattern(pattern: string): Promise<void> {
    try {
      const keys = await this.redis.keys(`${this.prefix}${pattern}`);
      if (keys.length > 0) {
        await this.redis.del(...keys);
      }
    } catch (error) {
      logger.error(`Cache deletePattern error for pattern: ${pattern}`, error);
    }
  }

  async invalidateProject(projectId: string): Promise<void> {
    await Promise.all([
      this.deletePattern(`project:${projectId}:*`),
      this.delete(`project:${projectId}:board`),
      this.delete(`project:${projectId}:columns`),
      this.delete(`project:${projectId}:tasks`),
    ]);
  }
}

export const cacheService = new CacheService();
