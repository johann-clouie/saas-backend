import { IUserRepository } from '../../../domain/repositories/IRepositories';
import { LoginDTO, LoginResponseDTO, UserResponseDTO } from '../../dto/UserDTO';
import { PasswordHandler, JwtHandler } from '../../../shared/utils/helpers';
import { UnauthorizedError } from '../../../shared/errors/AppError';

export class LoginUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(dto: LoginDTO): Promise<LoginResponseDTO> {
    // Find user by email
    const user = await this.userRepository.findByEmail(dto.email);
    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    // Verify password
    const isPasswordValid = await PasswordHandler.comparePassword(
      dto.password,
      user.getPasswordHash()
    );
    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    // Generate token
    const token = JwtHandler.generateToken(
      { userId: user.getId(), email: user.getEmail() },
      process.env.JWT_EXPIRATION || '24h'
    );

    // Return response
    const userDTO = new UserResponseDTO(
      user.getId(),
      user.getEmail(),
      user.getFirstName(),
      user.getLastName(),
      user.isUserActive(),
      user.getSubscriptionPlan(),
      user.getCreatedAt(),
      user.getUpdatedAt()
    );

    return new LoginResponseDTO(token, userDTO);
  }
}
