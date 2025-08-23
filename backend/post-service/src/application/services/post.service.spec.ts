import { Test, TestingModule } from '@nestjs/testing';
import { PostService } from './post.service';
import { Repository } from 'typeorm';
import { Post } from '../../domain/entities/post.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

const mockPostRepository = {
  create: jest.fn(),
  save: jest.fn(),
  findOne: jest.fn(),
  delete: jest.fn(),
};

const mockCacheManager = {
  get: jest.fn(),
  set: jest.fn((key, value, options) => Promise.resolve()),
  del: jest.fn(),
};

describe('PostService', () => {
  let service: PostService;
  let repository: jest.Mocked<Repository<Post>>;
  let cacheManager: jest.Mocked<Cache>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PostService,
        {
          provide: getRepositoryToken(Post),
          useValue: mockPostRepository,
        },
        {
          provide: CACHE_MANAGER,
          useValue: mockCacheManager,
        },
      ],
    }).compile();

    service = module.get<PostService>(PostService);
    repository = module.get(getRepositoryToken(Post));
    cacheManager = module.get(CACHE_MANAGER);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createPost', () => {
    it('should create and cache a post', async () => {
      const createPostDto = { title: 'Test', content: 'Content', authorId: 1 };
      const savedPost = { id: 1, ...createPostDto };

      repository.create.mockReturnValue(savedPost);
      repository.save.mockResolvedValue(savedPost);

      const result = await service.createPost(createPostDto);

      expect(repository.create).toHaveBeenCalledWith(createPostDto);
      expect(repository.save).toHaveBeenCalledWith(savedPost);
      expect(cacheManager.set).toHaveBeenCalledWith('post:1', savedPost, 3600);
      expect(result).toEqual(savedPost);
    });
  });

  describe('getPost', () => {
    it('should return a cached post if available', async () => {
      const cachedPost = { id: 1, title: 'Cached', content: 'Content', authorId: 1 };
      cacheManager.get.mockResolvedValue(cachedPost);

      const result = await service.getPost(1);

      expect(cacheManager.get).toHaveBeenCalledWith('post:1');
      expect(result).toEqual(cachedPost);
    });

    it('should fetch, cache, and return a post if not cached', async () => {
      const post = { id: 1, title: 'Test', content: 'Content', authorId: 1 };
      cacheManager.get.mockResolvedValue(null);
      repository.findOne.mockResolvedValue(post);

      const result = await service.getPost(1);

      expect(cacheManager.get).toHaveBeenCalledWith('post:1');
      expect(repository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
      expect(cacheManager.set).toHaveBeenCalledWith('post:1', post, 3600);
      expect(result).toEqual(post);
    });
  });

  describe('deletePost', () => {
    it('should delete a post and remove it from cache', async () => {
      await service.deletePost(1);

      expect(repository.delete).toHaveBeenCalledWith(1);
      expect(cacheManager.del).toHaveBeenCalledWith('post:1');
    });
  });
});
