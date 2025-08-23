import { CreateUserDto } from '../dto/create-user.dto';
import { User } from '../../domain/entities/user.entity';

export interface IUserRepository {
  /**
   * Crea un nuevo usuario en la base de datos.
   * @param createUserDto - Los datos para crear el usuario.
   * @returns La entidad del usuario creado.
   */
  create(createUserDto: CreateUserDto): Promise<User>;

  /**
   * Busca un usuario por su dirección de correo electrónico.
   * @param email - El email del usuario a buscar.
   * @returns La entidad del usuario o null si no se encuentra.
   */
  findByEmail(email: string): Promise<User | null>;

  /**
   * Busca un usuario por su ID.
   * @param id - El ID del usuario a buscar.
   * @returns La entidad del usuario o null si no se encuentra.
   */
  findById(id: string): Promise<User | null>;

  /**
   * Elimina un usuario por su ID.
   * @param id - El ID del usuario a eliminar.
   * @returns Una promesa que resuelve cuando el usuario ha sido eliminado.
   */
  delete(id: string): Promise<void>;
}
