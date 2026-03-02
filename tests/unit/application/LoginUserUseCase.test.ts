import { LoginUserUseCase } from '../../../src/application/use-cases/auth/LoginUserUseCase';
import { LoginDTO } from '../../../src/application/dto/UserDTO';
import { IUserRepository } from '../../../src/domain/repositories/IRepositories';
import { User } from '../../../src/domain/entities/User';
import { UnauthorizedError } from '../../../src/shared/errors/AppError';
import { PasswordHandler } from '../../../src/shared/utils/helpers';

describe('LoginUserUseCase', () => {
  let loginUserUseCase: LoginUserUseCase;
  let mockUserRepository: jest.Mocked<IUserRepository>;

  beforeEach(() => {
    mockUserRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findByEmail: jest.fn(),
      findAll: jest.fn(),
      delete: jest.fn(),
      update: jest.fn(),
    };

    loginUserUseCase = new LoginUserUseCase(mockUserRepository);
  });

  describe('Successful login', () => {
    it('should login user with correct credentials', async () => {
      const email = 'test@example.com';
      const password = 'Password123';
      const passwordHash = await PasswordHandler.hashPassword(password);

      const user = new User(email, passwordHash, 'John', 'Doe');
      const dto = new LoginDTO(email, password);

      mockUserRepository.findByEmail.mockResolvedValue(user);

      const result = await loginUserUseCase.execute(dto);

      expect(result.token).toBeTruthy();
      expect(result.user.email).toBe(email);
      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(email);
    });
  });

  describe('Authentication errors', () => {
    it('should reject non-existent user', async () => {
      const dto = new LoginDTO('nonexistent@example.com', 'Password123');
      mockUserRepository.findByEmail.mockResolvedValue(null);

      await expect(loginUserUseCase.execute(dto)).rejects.toThrow(UnauthorizedError);
    });

    it('should reject incorrect password', async () => {
      const email = 'test@example.com';
      const correctPassword = 'Password123';
      const wrongPassword = 'WrongPassword';

      const passwordHash = await PasswordHandler.hashPassword(correctPassword);
      const user = new User(email, passwordHash, 'John', 'Doe');
      const dto = new LoginDTO(email, wrongPassword);

      mockUserRepository.findByEmail.mockResolvedValue(user);

      await expect(loginUserUseCase.execute(dto)).rejects.toThrow(UnauthorizedError);
    });
  });
});
