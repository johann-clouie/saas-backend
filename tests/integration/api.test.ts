import express, { Express } from 'express';
import { createAuthController } from '../../../src/infrastructure/http/controllers/AuthController';
import { createUserController } from '../../../src/infrastructure/http/controllers/UserController';
import { createRoutes } from '../../../src/infrastructure/http/routes';
import { errorHandlingMiddleware, authMiddleware } from '../../../src/infrastructure/http/middleware/auth';
import { IUserRepository, ISubscriptionRepository } from '../../../src/domain/repositories/IRepositories';
import { User } from '../../../src/domain/entities/User';
import { Subscription } from '../../../src/domain/entities/Subscription';
import { PasswordHandler } from '../../../src/shared/utils/helpers';

describe('API Integration Tests', () => {
  let app: Express;
  let mockUserRepository: jest.Mocked<IUserRepository>;
  let mockSubscriptionRepository: jest.Mocked<ISubscriptionRepository>;

  beforeEach(() => {
    mockUserRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findByEmail: jest.fn(),
      findAll: jest.fn(),
      delete: jest.fn(),
      update: jest.fn(),
    };

    mockSubscriptionRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findByUserId: jest.fn(),
      findActiveByUserId: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    app = express();
    app.use(express.json());

    const routes = createRoutes(mockUserRepository, mockSubscriptionRepository);
    app.use('/api', routes);
    app.use(errorHandlingMiddleware);
  });

  describe('Health Check', () => {
    it('should return health status', async () => {
      const response = await fetch('http://localhost/api/health', {
        method: 'GET',
      });

      expect(response.status).toBe(200);
    });
  });

  describe('Authentication Middleware', () => {
    it('should reject request without token', async () => {
      const response = await fetch('http://localhost/api/users/profile', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      expect(response.status).toBe(401);
    });

    it('should reject request with invalid token', async () => {
      const response = await fetch('http://localhost/api/users/profile', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer invalid.token.here',
        },
      });

      expect(response.status).toBe(401);
    });
  });
});
