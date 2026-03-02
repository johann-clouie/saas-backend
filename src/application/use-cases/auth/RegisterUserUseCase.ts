import { User } from '../../../domain/entities/User';
import { IUserRepository } from '../../../domain/repositories/IRepositories';
import { CreateUserDTO, UserResponseDTO } from '../../dto/UserDTO';
import { PasswordHandler, Validator } from '../../../shared/utils/helpers';
import { ValidationError, ConflictError } from '../../../shared/errors/AppError';

export class RegisterUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(dto: CreateUserDTO): Promise<UserResponseDTO> {
    // Validation
    if (!Validator.isValidEmail(dto.email)) {
      throw new ValidationError('Invalid email format');
    }

    if (!Validator.isStrongPassword(dto.password)) {
      throw new ValidationError('Password must be at least 8 characters');
    }

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new ConflictError('User with this email already exists');
    }

    // Hash password
    const passwordHash = await PasswordHandler.hashPassword(dto.password);

    // Create user
    const user = new User(dto.email, passwordHash, dto.firstName, dto.lastName);

    // Save to repository
    const savedUser = await this.userRepository.save(user);

    // Return DTO
    return new UserResponseDTO(
      savedUser.getId(),
      savedUser.getEmail(),
      savedUser.getFirstName(),
      savedUser.getLastName(),
      savedUser.isUserActive(),
      savedUser.getSubscriptionPlan(),
      savedUser.getCreatedAt(),
      savedUser.getUpdatedAt()
    );
  }
}
