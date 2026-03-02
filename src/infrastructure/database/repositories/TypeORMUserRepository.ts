import { Repository } from 'typeorm';
import { User } from '../../domain/entities/User';
import { IUserRepository } from '../../domain/repositories/IRepositories';
import { User as UserEntity } from '../database/entities/User';

export class TypeORMUserRepository implements IUserRepository {
  constructor(private userRepository: Repository<UserEntity>) {}

  async save(user: User): Promise<User> {
    const userEntity = {
      id: user.getId(),
      email: user.getEmail(),
      passwordHash: user.getPasswordHash(),
      firstName: user.getFirstName(),
      lastName: user.getLastName(),
      isActive: user.isUserActive(),
      subscriptionPlan: user.getSubscriptionPlan(),
      createdAt: user.getCreatedAt(),
      updatedAt: user.getUpdatedAt(),
    };

    await this.userRepository.save(userEntity);
    return user;
  }

  async findById(id: string): Promise<User | null> {
    const userEntity = await this.userRepository.findOne({ where: { id } });
    if (!userEntity) return null;
    return this.mapToDomain(userEntity);
  }

  async findByEmail(email: string): Promise<User | null> {
    const userEntity = await this.userRepository.findOne({ where: { email } });
    if (!userEntity) return null;
    return this.mapToDomain(userEntity);
  }

  async findAll(): Promise<User[]> {
    const userEntities = await this.userRepository.find();
    return userEntities.map(entity => this.mapToDomain(entity));
  }

  async update(user: User): Promise<User> {
    const userEntity = {
      id: user.getId(),
      email: user.getEmail(),
      passwordHash: user.getPasswordHash(),
      firstName: user.getFirstName(),
      lastName: user.getLastName(),
      isActive: user.isUserActive(),
      subscriptionPlan: user.getSubscriptionPlan(),
      updatedAt: user.getUpdatedAt(),
    };

    await this.userRepository.update({ id: user.getId() }, userEntity);
    return user;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.userRepository.delete(id);
    return result.affected ? result.affected > 0 : false;
  }

  private mapToDomain(userEntity: UserEntity): User {
    const user = new User(
      userEntity.email,
      userEntity.passwordHash,
      userEntity.firstName,
      userEntity.lastName
    );
    user.setId(userEntity.id);
    user.setCreatedAt(userEntity.createdAt);
    user.setUpdatedAt(userEntity.updatedAt);
    return user;
  }
}
