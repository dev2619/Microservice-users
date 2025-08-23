import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostController } from './presentation/controllers/post.controller';
import { PostService } from './application/services/post.service';
import { Post } from './domain/entities/post.entity';
import { PostRepository } from './infrastructure/repositories/post.repository';
import { CacheModule } from '@nestjs/cache-manager';
import * as redisStore from 'cache-manager-redis-store';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      entities: [Post],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([PostRepository]),
    CacheModule.register({
      store: redisStore,
      url: process.env.REDIS_URL,
    }),
  ],
  controllers: [PostController],
  providers: [PostService],
})
export class AppModule {}
