import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  // No es necesario añadir lógica adicional aquí.
  // La clase AuthGuard('jwt') se encarga automáticamente de utilizar
  // la JwtStrategy que registramos en el módulo de usuario.
  // Si el token es válido, permite el acceso. Si no, lanza una excepción 401 Unauthorized.
}
