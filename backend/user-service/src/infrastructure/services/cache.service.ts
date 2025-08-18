import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Injectable, Inject } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { Redis } from 'ioredis';

@Injectable()
export class CacheService {
  private readonly redisClient: Redis;

  constructor(@Inject(CACHE_MANAGER) private readonly cacheManager: Cache) {
    this.redisClient = this.cacheManager.store.getClient();
  }

  async get(key: string): Promise<any> {
    const data = await this.redisClient.get(key);
    return data ? JSON.parse(data) : null;
  }

  async set(key: string, value: any, ttl?: number): Promise<void> {
    await this.redisClient.set(key, JSON.stringify(value), 'EX', ttl || 3600);
  }

  async del(key: string): Promise<void> {
    await this.redisClient.del(key);
  }

  async increment(key: string): Promise<number> {
    return this.redisClient.incr(key);
  }

  async expire(key: string, ttl: number): Promise<void> {
    await this.redisClient.expire(key, ttl);
  }
}
