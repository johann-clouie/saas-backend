import { Repository } from 'typeorm';
import { Subscription } from '../../domain/entities/Subscription';
import { ISubscriptionRepository } from '../../domain/repositories/IRepositories';
import { Subscription as SubscriptionEntity } from '../database/entities/Subscription';

export class TypeORMSubscriptionRepository implements ISubscriptionRepository {
  constructor(private subscriptionRepository: Repository<SubscriptionEntity>) {}

  async save(subscription: Subscription): Promise<Subscription> {
    const subscriptionEntity = {
      id: subscription.getId(),
      userId: subscription.getUserId(),
      plan: subscription.getPlan(),
      status: subscription.getStatus(),
      startDate: subscription.getStartDate(),
      endDate: subscription.getEndDate(),
      renewalDate: subscription.getRenewalDate(),
      createdAt: subscription.getCreatedAt(),
      updatedAt: subscription.getUpdatedAt(),
    };

    await this.subscriptionRepository.save(subscriptionEntity);
    return subscription;
  }

  async findById(id: string): Promise<Subscription | null> {
    const subscriptionEntity = await this.subscriptionRepository.findOne({ where: { id } });
    if (!subscriptionEntity) return null;
    return this.mapToDomain(subscriptionEntity);
  }

  async findByUserId(userId: string): Promise<Subscription | null> {
    const subscriptionEntity = await this.subscriptionRepository.findOne({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
    if (!subscriptionEntity) return null;
    return this.mapToDomain(subscriptionEntity);
  }

  async findActiveByUserId(userId: string): Promise<Subscription | null> {
    const subscriptionEntity = await this.subscriptionRepository.findOne({
      where: { userId, status: 'ACTIVE' },
    });
    if (!subscriptionEntity) return null;
    return this.mapToDomain(subscriptionEntity);
  }

  async update(subscription: Subscription): Promise<Subscription> {
    const subscriptionEntity = {
      status: subscription.getStatus(),
      endDate: subscription.getEndDate(),
      renewalDate: subscription.getRenewalDate(),
      updatedAt: subscription.getUpdatedAt(),
    };

    await this.subscriptionRepository.update({ id: subscription.getId() }, subscriptionEntity);
    return subscription;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.subscriptionRepository.delete(id);
    return result.affected ? result.affected > 0 : false;
  }

  private mapToDomain(subscriptionEntity: SubscriptionEntity): Subscription {
    const subscription = new Subscription(
      subscriptionEntity.userId,
      subscriptionEntity.plan,
      subscriptionEntity.startDate,
      subscriptionEntity.endDate
    );
    subscription.setId(subscriptionEntity.id);
    subscription.setCreatedAt(subscriptionEntity.createdAt);
    subscription.setUpdatedAt(subscriptionEntity.updatedAt);
    return subscription;
  }
}
