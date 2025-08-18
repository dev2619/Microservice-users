import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from './infrastructure/database/typeorm.config';
import { UserModule } from './presentation/modules/user.module';

@Module({
  imports: [
    // Configuración global de la conexión a la base de datos
    TypeOrmModule.forRoot(typeOrmConfig),
    // Importa el módulo que acabamos de crear
    UserModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
