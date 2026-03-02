import { Router } from 'express';
import { createAuthController } from '../controllers/AuthController';
import { createUserController } from '../controllers/UserController';
import { createSubscriptionController } from '../controllers/SubscriptionController';
import { authMiddleware } from '../middleware/auth';
import { IUserRepository, ISubscriptionRepository } from '../../../domain/repositories/IRepositories';

export const createRoutes = (
  userRepository: IUserRepository,
  subscriptionRepository: ISubscriptionRepository
): Router => {
  const router = Router();

  const authController = createAuthController(userRepository);
  const userController = createUserController(userRepository);
  const subscriptionController = createSubscriptionController(subscriptionRepository);

  // Auth routes
  router.post('/auth/register', authController.register);
  router.post('/auth/login', authController.login);

  // User routes (protected)
  router.get('/users/profile', authMiddleware, userController.getProfile);

  // Subscription routes (protected)
  router.post('/subscriptions', authMiddleware, subscriptionController.create);

  // Health check
  router.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  return router;
};
