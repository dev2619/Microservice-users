import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UserRepository } from '../../domain/repositories/user.repository';
import { User } from '../../domain/entities/user.entity';
import * as bcrypt from 'bcrypt';
import { CacheService } from '../../infrastructure/services/cache.service';
import { UserAlreadyExistsException } from '../../presentation/filters/user-already-exists.exception';

@Injectable()
export class RegisterUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly cacheService: CacheService,
  ) {}

  async execute(createUserDto: CreateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(createUserDto.email);
    if (existingUser) {
      throw new UserAlreadyExistsException(`User with email ${createUserDto.email} already exists`);
    }
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);
    const user = new User();
    user.email = createUserDto.email;
    user.password = hashedPassword;

    const savedUser = await this.userRepository.save(user);

    await this.cacheService.del(`user:${savedUser.id}`);

    return savedUser;
  }
}
