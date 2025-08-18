import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { config } from 'dotenv';

// Entidades y Repositorios
import { User } from '../../domain/entities/user.entity';
import { UserRepository } from '../../infrastructure/repositories/user.repository';

// Servicios y Controladores
import { UserService } from '../../application/services/user.service';
import { UserController } from '../controllers/user.controller';

// Estrategias de Autenticación
import { JwtStrategy } from '../strategies/jwt.strategy';

config();

@Module({
  imports: [
    // Importa la entidad User para que TypeORM la reconozca
    TypeOrmModule.forFeature([User]),

    // Configuración de Passport para la estrategia JWT
    PassportModule.register({ defaultStrategy: 'jwt' }),

    // Configuración del módulo JWT
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1h' }, // El token expira en 1 hora
    }),
  ],
  // Controladores que pertenecen a este módulo
  controllers: [UserController],

  // Proveedores de servicios y repositorios
  providers: [
    UserService,
    JwtStrategy, // La estrategia JWT para validar tokens
    {
      // Aquí está la clave:
      // Cuando alguien pida 'IUserRepository' (el token),
      // NestJS le entregará una instancia de 'UserRepository' (la clase concreta).
      provide: 'IUserRepository',
      useClass: UserRepository,
    },
  ],
  // Exporta PassportModule para que otros módulos puedan usarlo si es necesario
  exports: [PassportModule],
})
export class UserModule {}
