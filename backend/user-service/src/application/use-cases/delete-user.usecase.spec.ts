import { Test, TestingModule } from '@nestjs/testing';
import { DeleteUserUseCase } from './delete-user.usecase';
import { IUserRepository } from '../interfaces/user-repository.interface';
import { ModuleMetadata } from '@nestjs/common';

const moduleMetadata: ModuleMetadata = {
  providers: [
    DeleteUserUseCase,
    {
      provide: 'IUserRepository',
      useValue: {
        findById: jest.fn(),
        delete: jest.fn(),
      },
    },
  ],
};

describe('DeleteUserUseCase', () => {
  let deleteUserUseCase: DeleteUserUseCase;
  let userRepository: IUserRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule(moduleMetadata).compile();

    deleteUserUseCase = module.get<DeleteUserUseCase>(DeleteUserUseCase);
    userRepository = module.get<IUserRepository>('IUserRepository');
  });

  it('should delete a user if found', async () => {
    jest
      .spyOn(userRepository, 'findById')
      .mockResolvedValue({ id: '1', email: 'test@example.com' } as any);
    jest.spyOn(userRepository, 'delete').mockResolvedValue();

    await deleteUserUseCase.execute('1');

    expect(userRepository.findById).toHaveBeenCalledWith('1');
    expect(userRepository.delete).toHaveBeenCalledWith('1');
  });

  it('should throw an error if user not found', async () => {
    jest.spyOn(userRepository, 'findById').mockResolvedValue(null);

    await expect(deleteUserUseCase.execute('1')).rejects.toThrow('User not found');
  });
});
