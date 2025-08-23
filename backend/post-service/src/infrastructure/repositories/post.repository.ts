import { EntityRepository, Repository } from 'typeorm';
import { Post } from '../../domain/entities/post.entity';

@EntityRepository(Post)
export class PostRepository extends Repository<Post> {}
