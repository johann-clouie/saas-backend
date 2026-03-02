import { ISubscriptionRepository } from '../../../domain/repositories/IRepositories';
import { CreateSubscriptionDTO, SubscriptionResponseDTO } from '../../dto/SubscriptionDTO';
import { Subscription } from '../../../domain/entities/Subscription';
import { ValidationError } from '../../../shared/errors/AppError';

export class CreateSubscriptionUseCase {
  constructor(private subscriptionRepository: ISubscriptionRepository) {}

  async execute(dto: CreateSubscriptionDTO): Promise<SubscriptionResponseDTO> {
    // Validation
    if (dto.startDate >= dto.endDate) {
      throw new ValidationError('Start date must be before end date');
    }

    // Create subscription
    const subscription = new Subscription(
      dto.userId,
      dto.plan,
      dto.startDate,
      dto.endDate
    );

    // Save to repository
    const savedSubscription = await this.subscriptionRepository.save(subscription);

    // Return DTO
    return new SubscriptionResponseDTO(
      savedSubscription.getId(),
      savedSubscription.getUserId(),
      savedSubscription.getPlan(),
      savedSubscription.getStatus(),
      savedSubscription.getStartDate(),
      savedSubscription.getEndDate(),
      savedSubscription.getRenewalDate(),
      savedSubscription.getCreatedAt(),
      savedSubscription.getUpdatedAt()
    );
  }
}
