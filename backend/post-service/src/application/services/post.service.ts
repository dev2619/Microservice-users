import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Cache } from 'cache-manager';
import { Repository } from 'typeorm';
import { Post } from '../../domain/entities/post.entity';
import { CreatePostDto } from '../../presentation/dto/create-post.dto';

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
    @Inject(CACHE_MANAGER)
    private readonly cacheManager: Cache,
  ) {}

  async createPost(createPostDto: CreatePostDto): Promise<Post> {
    const post = this.postRepository.create(createPostDto);
    const savedPost = await this.postRepository.save(post);

    // Cache the new post
    await this.cacheManager.set(`post:${savedPost.id}`, savedPost, 3600);
    return savedPost;
  }

  async getPost(id: number): Promise<Post | null> {
    // Check cache first
    const cachedPost = await this.cacheManager.get<Post>(`post:${id}`);
    if (cachedPost) {
      return cachedPost;
    }

    const post = await this.postRepository.findOne({ where: { id } });
    if (post) {
      // Cache the post
      await this.cacheManager.set(`post:${id}`, post, 3600);
    }
    return post;
  }

  async deletePost(id: number): Promise<void> {
    await this.postRepository.delete(id);
    // Remove from cache
    await this.cacheManager.del(`post:${id}`);
  }
}
