import { config } from 'dotenv';

config();

export const env = {
  // Server
  PORT: parseInt(process.env.PORT || '3000', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',

  // Database
  DATABASE_URL: process.env.DATABASE_URL || 'postgresql://letwrk_user:letwrk_password@localhost:5432/letwrk_db',

  // JWT
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET || 'your_access_secret_change_in_production',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'your_refresh_secret_change_in_production',
  JWT_ACCESS_EXPIRES_IN: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || '7d',

  // Redis
  REDIS_URL: process.env.REDIS_URL || 'redis://:letwrk_redis_password@localhost:6379',
  REDIS_CHAT_PREFIX: process.env.REDIS_CHAT_PREFIX || 'letwrk:chat:',
  REDIS_CACHE_PREFIX: process.env.REDIS_CACHE_PREFIX || 'letwrk:cache:',
  REDIS_RATELIMIT_PREFIX: process.env.REDIS_RATELIMIT_PREFIX || 'letwrk:ratelimit:',
  REDIS_TOKEN_PREFIX: process.env.REDIS_TOKEN_PREFIX || 'letwrk:token:',

  // AI Service
  AI_SERVICE_BASE_URL: process.env.AI_SERVICE_BASE_URL || 'http://localhost:8000',
  AI_SERVICE_INTERNAL_SECRET: process.env.AI_SERVICE_INTERNAL_SECRET || 'letwrk_internal_secret_change_in_production',
} as const;
