import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { PostController } from './infrastructure/controllers/post.controller';
import { PostService } from './application/services/post.service';

@Module({
  imports: [HttpModule],
  controllers: [PostController],
  providers: [PostService],
})
export class AppModule {}

export class PostController {
  // Correct the export and ensure alignment with AppModule
}
