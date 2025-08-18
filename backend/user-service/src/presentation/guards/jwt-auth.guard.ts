import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CacheService } from '../../infrastructure/services/cache.service';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private readonly cacheService: CacheService) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization?.split(' ')[1];

    if (!token) {
      throw new UnauthorizedException('No hay token proporcionado');
    }

    const cachedToken = await this.cacheService.get(`jwt:${token}`);
    if (!cachedToken) {
      throw new UnauthorizedException('Token inválido o expirado');
    }

    return super.canActivate(context) as Promise<boolean>;
  }
}
