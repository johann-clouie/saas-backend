import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import 'reflect-metadata';
import dotenv from 'dotenv';
import { createDataSource } from './infrastructure/database/connection';
import { TypeORMUserRepository } from './infrastructure/database/repositories/TypeORMUserRepository';
import { TypeORMSubscriptionRepository } from './infrastructure/database/repositories/TypeORMSubscriptionRepository';
import { createRoutes } from './infrastructure/http/routes';
import { errorHandlingMiddleware } from './infrastructure/http/middleware/auth';

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 3000;
const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize database and start server
const startServer = async () => {
  try {
    // Create data source
    const AppDataSource = createDataSource();
    await AppDataSource.initialize();
    console.log('Database connection established');

    // Get repositories
    const userRepository = new TypeORMUserRepository(AppDataSource.getRepository(require('./infrastructure/database/entities/User').User));
    const subscriptionRepository = new TypeORMSubscriptionRepository(
      AppDataSource.getRepository(require('./infrastructure/database/entities/Subscription').Subscription)
    );

    // Setup routes
    const routes = createRoutes(userRepository, subscriptionRepository);
    app.use('/api', routes);

    // Error handling middleware
    app.use(errorHandlingMiddleware);

    // 404 handler
    app.use((req, res) => {
      res.status(404).json({
        success: false,
        message: 'Route not found',
        code: 'NOT_FOUND',
      });
    });

    // Start listening
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;
