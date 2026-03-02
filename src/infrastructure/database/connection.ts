import { DataSource, Repository } from 'typeorm';
import { User as UserEntity } from './entities/User';
import { Subscription as SubscriptionEntity } from './entities/Subscription';

export const createDataSource = (): DataSource => {
  return new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || 'saas_dev',
    entities: [UserEntity, SubscriptionEntity],
    migrations: ['src/infrastructure/database/migrations/*.ts'],
    synchronize: false,
    logging: process.env.NODE_ENV === 'development',
  });
};

export const getRepositories = async (dataSource: DataSource) => {
  return {
    userRepository: dataSource.getRepository(UserEntity),
    subscriptionRepository: dataSource.getRepository(SubscriptionEntity),
  };
};
