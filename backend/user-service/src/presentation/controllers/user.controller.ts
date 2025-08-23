import { Controller, Post, Body, Get, Param, UseGuards } from '@nestjs/common';
import { UserService } from '../../application/services/user.service';
import { CreateUserDto } from '../../application/dto/create-user.dto';
import { LoginUserDto } from '../../application/dto/login-user.dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { CacheService } from '../../infrastructure/services/cache.service';

@Controller('users')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly cacheService: CacheService,
  ) {}

  @Post('register')
  async register(@Body() createUserDto: CreateUserDto) {
    const user = await this.userService.register(createUserDto);
    await this.cacheService.set(`user:${user.id}`, user, 3600); // Cache por 1 hora
    return user;
  }

  @Post('login')
  async login(@Body() loginUserDto: LoginUserDto) {
    const result = await this.userService.login(loginUserDto);
    await this.cacheService.set(`jwt:${result.access_token}`, loginUserDto.email, 3600); // Cache por 1 hora
    return result;
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async findOne(@Param('id') id: string) {
    let user = await this.cacheService.get(`user:${id}`);
    if (!user) {
      user = await this.userService.findById(id);
      await this.cacheService.set(`user:${id}`, user, 3600); // Cache por 1 hora
    }
    return user;
  }

  // Endpoint de salud
  @Get('health')
  healthCheck() {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }
}
