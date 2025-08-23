import { UserService } from './user.service';
import { IUserRepository } from '../interfaces/user-repository.interface';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from '../dto/create-user.dto';
import { LoginUserDto } from '../dto/login-user.dto';
import { User } from '../../domain/entities/user.entity';

describe('UserService', () => {
  let userService: UserService;
  let userRepository: jest.Mocked<IUserRepository>;
  let jwtService: jest.Mocked<JwtService>;

  beforeEach(() => {
    userRepository = {
      create: jest.fn(),
      findByEmail: jest.fn(),
      findById: jest.fn(),
      delete: jest.fn(),
    };

    jwtService = {
      sign: jest.fn(),
    } as any;

    userService = new UserService(userRepository, jwtService);
  });

  it('should register a user', async () => {
    const createUserDto: CreateUserDto = {
      email: 'test@example.com',
      password: 'password',
      name: 'Test User',
    };
    const user: User = { id: '1', email: 'test@example.com', password: 'hashedPassword' } as User;

    userRepository.create.mockResolvedValue(user);

    const result = await userService.register(createUserDto);

    expect(userRepository.create).toHaveBeenCalledWith(createUserDto);
    expect(result).toEqual(user);
  });

  it('should login a user with valid credentials', async () => {
    const loginUserDto: LoginUserDto = { email: 'test@example.com', password: 'password' };
    const user: User = {
      id: '1',
      email: 'test@example.com',
      password: 'hashedPassword',
      validatePassword: jest.fn().mockResolvedValue(true),
    } as any;
    const token = 'jwt-token';

    userRepository.findByEmail.mockResolvedValue(user);
    jwtService.sign.mockReturnValue(token);

    const result = await userService.login(loginUserDto);

    expect(userRepository.findByEmail).toHaveBeenCalledWith(loginUserDto.email);
    expect(user.validatePassword).toHaveBeenCalledWith(loginUserDto.password);
    expect(jwtService.sign).toHaveBeenCalledWith({ email: user.email, sub: user.id });
    expect(result).toEqual({ access_token: token });
  });

  it('should throw an error if login credentials are invalid', async () => {
    const loginUserDto: LoginUserDto = { email: 'test@example.com', password: 'password' };

    userRepository.findByEmail.mockResolvedValue(null);

    await expect(userService.login(loginUserDto)).rejects.toThrow('Invalid credentials');
  });

  it('should find a user by ID', async () => {
    const user: User = { id: '1', email: 'test@example.com', password: 'hashedPassword' } as User;

    userRepository.findById.mockResolvedValue(user);

    const result = await userService.findById('1');

    expect(userRepository.findById).toHaveBeenCalledWith('1');
    expect(result).toEqual(user);
  });
});
