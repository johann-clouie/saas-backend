import { RegisterUserUseCase } from '../../../src/application/use-cases/auth/RegisterUserUseCase';
import { CreateUserDTO } from '../../../src/application/dto/UserDTO';
import { IUserRepository } from '../../../src/domain/repositories/IRepositories';
import { User } from '../../../src/domain/entities/User';
import { ValidationError, ConflictError } from '../../../src/shared/errors/AppError';

describe('RegisterUserUseCase', () => {
  let registerUserUseCase: RegisterUserUseCase;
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

    registerUserUseCase = new RegisterUserUseCase(mockUserRepository);
  });

  describe('Successful registration', () => {
    it('should register a new user', async () => {
      const dto = new CreateUserDTO('test@example.com', 'Password123', 'John', 'Doe');

      mockUserRepository.findByEmail.mockResolvedValue(null);
      mockUserRepository.save.mockImplementation((user) => Promise.resolve(user));

      const result = await registerUserUseCase.execute(dto);

      expect(result.email).toBe('test@example.com');
      expect(result.firstName).toBe('John');
      expect(result.lastName).toBe('Doe');
      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith('test@example.com');
      expect(mockUserRepository.save).toHaveBeenCalled();
    });
  });

  describe('Validation errors', () => {
    it('should reject invalid email', async () => {
      const dto = new CreateUserDTO('invalid.email', 'Password123', 'John', 'Doe');

      await expect(registerUserUseCase.execute(dto)).rejects.toThrow(ValidationError);
    });

    it('should reject weak password', async () => {
      const dto = new CreateUserDTO('test@example.com', 'weak', 'John', 'Doe');

      await expect(registerUserUseCase.execute(dto)).rejects.toThrow(ValidationError);
    });
  });

  describe('Conflict handling', () => {
    it('should reject if user already exists', async () => {
      const dto = new CreateUserDTO('test@example.com', 'Password123', 'John', 'Doe');
      const existingUser = new User('test@example.com', 'hash', 'Jane', 'Smith');

      mockUserRepository.findByEmail.mockResolvedValue(existingUser);

      await expect(registerUserUseCase.execute(dto)).rejects.toThrow(ConflictError);
      expect(mockUserRepository.save).not.toHaveBeenCalled();
    });
  });
});
