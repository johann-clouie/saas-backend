import { IUserRepository } from '../../../domain/repositories/IRepositories';
import { UserResponseDTO } from '../../dto/UserDTO';
import { NotFoundError } from '../../../shared/errors/AppError';

export class GetUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(userId: string): Promise<UserResponseDTO> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundError('User not found');
    }

    return new UserResponseDTO(
      user.getId(),
      user.getEmail(),
      user.getFirstName(),
      user.getLastName(),
      user.isUserActive(),
      user.getSubscriptionPlan(),
      user.getCreatedAt(),
      user.getUpdatedAt()
    );
  }
}
