# SaaS Backend

A production-ready SaaS backend project demonstrating clean architecture, domain-driven design, and professional development practices with TypeScript, Express.js, and TypeORM.

## 🏗️ Architecture Overview

This project follows **Clean Architecture** principles with clear separation of concerns:

```
src/
├── domain/                 # Enterprise business rules
│   ├── entities/          # Core business entities (User, Subscription)
│   └── repositories/      # Repository interfaces (abstractions)
│
├── application/           # Application business rules
│   ├── use-cases/        # Business logic (RegisterUser, Login, etc.)
│   ├── dto/              # Data Transfer Objects
│   └── services/         # Application services
│
├── infrastructure/        # Framework & external services
│   ├── database/         # Database layer (TypeORM)
│   │   ├── entities/     # ORM entities
│   │   └── repositories/ # Repository implementations
│   ├── http/             # HTTP layer (Express)
│   │   ├── controllers/  # API controllers
│   │   ├── middleware/   # Custom middleware
│   │   └── routes/       # Route definitions
│   └── config/           # Configuration
│
└── shared/                # Shared utilities
    ├── errors/           # Custom error classes
    └── utils/            # Helper functions
```

## 🎯 Key Features

### Clean Architecture
- **Dependency Inversion**: High-level modules don't depend on low-level ones
- **Clear Boundaries**: Each layer has specific responsibilities
- **Testability**: Dependencies are injected, making tests easy
- **Maintainability**: Changes in one layer don't affect others

### Domain-Driven Design
- **Rich Domain Models**: Business logic lives in entities
- **Repository Pattern**: Data access is abstracted
- **Value Objects**: Immutable objects for complex data

### Professional Practices
- **TypeScript**: Strict type checking
- **JWT Authentication**: Secure API endpoints
- **Password Hashing**: bcryptjs for secure password storage
- **Error Handling**: Custom error classes with proper HTTP status codes
- **CORS & Security**: Helmet for security headers
- **Environment Configuration**: Dotenv for configuration management

## 📋 Technology Stack

- **Runtime**: Node.js
- **Language**: TypeScript 5.3+
- **Framework**: Express.js 4.18
- **Database**: PostgreSQL with TypeORM
- **Authentication**: JWT (jsonwebtoken)
- **Password**: bcryptjs
- **Testing**: Jest with ts-jest
- **Validation**: Joi
- **Security**: Helmet, CORS

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- PostgreSQL 12+ (or use Docker)

### Installation

1. **Clone and install dependencies:**
```bash
npm install
```

2. **Configure environment:**
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. **Database setup:**
```bash
# Using Docker
docker-compose up -d postgres

# Or connect to existing PostgreSQL
# Update DB_* variables in .env
```

4. **Run migrations:**
```bash
npm run typeorm migration:run
```

## 📦 Available Scripts

```bash
# Development
npm run dev          # Run with ts-node

# Production
npm run build        # Compile TypeScript
npm start           # Run compiled code

# Testing
npm test            # Run all tests
npm run test:watch  # Run tests in watch mode
npm run test:coverage # Generate coverage report

# Code Quality
npm run lint        # Run ESLint
npm run format      # Format code with Prettier
npm run typecheck   # Type check without building
```

## 🔐 API Endpoints

### Authentication
```
POST   /api/auth/register     # Register new user
POST   /api/auth/login        # Login user
```

### Users (Protected)
```
GET    /api/users/profile     # Get user profile
```

### Subscriptions (Protected)
```
POST   /api/subscriptions     # Create subscription
```

### Health
```
GET    /api/health            # Health check
```

## 🔑 Authentication

All protected endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

## 📝 Example Requests

### Register
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePass123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePass123"
  }'
```

### Get Profile (Protected)
```bash
curl -X GET http://localhost:3000/api/users/profile \
  -H "Authorization: Bearer <token>"
```

## 🧪 Testing

The project includes comprehensive tests:

### Unit Tests
- **Entity Tests**: User and Subscription entity behavior
- **Use Case Tests**: Business logic validation
- **Utility Tests**: Helper function validation

### Integration Tests
- **API Tests**: Endpoint functionality
- **Middleware Tests**: Authentication and error handling

Run tests:
```bash
npm test                # Run all tests
npm run test:coverage   # With coverage report
```

## 🐳 Docker

### Run with Docker
```bash
docker-compose up
```

This starts:
- PostgreSQL database
- Node.js application

### Build Docker image
```bash
docker build -t saas-backend .
```

## 📊 Project Structure Details

### Domain Layer (`/src/domain`)
Pure business logic, no framework dependencies.

**User Entity:**
- Manages user account information
- Tracks subscription plan
- Handles activation/deactivation

**Subscription Entity:**
- Manages subscription lifecycle
- Tracks plan and status
- Handles renewal and cancellation

### Application Layer (`/src/application`)
Orchestrates domain logic and external systems.

**Use Cases:**
- `RegisterUserUseCase`: User registration with validation
- `LoginUserUseCase`: Authentication with JWT generation
- `GetUserUseCase`: User profile retrieval
- `CreateSubscriptionUseCase`: Subscription creation

**DTOs:**
- `CreateUserDTO`: Input for registration
- `LoginDTO`: Input for login
- `UserResponseDTO`: User output format
- `CreateSubscriptionDTO`: Subscription input
- `SubscriptionResponseDTO`: Subscription output

### Infrastructure Layer (`/src/infrastructure`)
Concrete implementations and framework integration.

**Database:**
- TypeORM configuration
- Entity mappings (different from domain entities)
- Repository implementations

**HTTP:**
- Express middleware
- API controllers
- Route definitions

### Shared Layer (`/src/shared`)
Cross-cutting utilities and error handling.

**Utilities:**
- `PasswordHandler`: Password hashing and comparison
- `JwtHandler`: Token generation and verification
- `Validator`: Input validation
- `ResponseFormatter`: Consistent API responses

**Errors:**
- `AppError`: Base error class
- `ValidationError`: 400 Bad Request
- `NotFoundError`: 404 Not Found
- `UnauthorizedError`: 401 Unauthorized
- `ConflictError`: 409 Conflict

## 🔍 Key Design Patterns

### Repository Pattern
Abstracts data access, allowing easy switching between databases.

```typescript
interface IUserRepository {
  save(user: User): Promise<User>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
}
```

### Dependency Injection
Dependencies are passed to constructors, improving testability.

```typescript
export class RegisterUserUseCase {
  constructor(private userRepository: IUserRepository) {}
}
```

### Value Objects
Immutable objects with validation logic.

```typescript
const user = new User(email, passwordHash, firstName, lastName);
user.upgradeSubscription(SubscriptionPlan.PRO);
```

### DTOs
Separate request/response objects from domain entities.

```typescript
const userDTO = new UserResponseDTO(...); // Safe to return to API
```

## 🧱 Extending the Project

### Adding a New Feature

1. **Create Domain Entity**
   ```typescript
   // src/domain/entities/Feature.ts
   export class Feature { ... }
   ```

2. **Create Use Case**
   ```typescript
   // src/application/use-cases/feature/CreateFeatureUseCase.ts
   export class CreateFeatureUseCase { ... }
   ```

3. **Add DTOs**
   ```typescript
   // src/application/dto/FeatureDTO.ts
   export class CreateFeatureDTO { ... }
   ```

4. **Implement Repository**
   ```typescript
   // src/infrastructure/database/repositories/TypeORMFeatureRepository.ts
   export class TypeORMFeatureRepository implements IFeatureRepository { ... }
   ```

5. **Create Controller**
   ```typescript
   // src/infrastructure/http/controllers/FeatureController.ts
   export const createFeatureController = (repository) => { ... }
   ```

6. **Add Routes**
   ```typescript
   router.post('/features', authMiddleware, controller.create);
   ```

7. **Write Tests**
   ```typescript
   // tests/unit/application/CreateFeatureUseCase.test.ts
   describe('CreateFeatureUseCase', () => { ... })
   ```

## 🔒 Security Considerations

- **Password**: Bcryptjs with salt rounds
- **JWT**: Signed tokens with expiration
- **CORS**: Configured for specified origins
- **Headers**: Helmet security headers
- **Input Validation**: Joi and custom validators
- **Error Messages**: Don't leak sensitive information

## 📈 Performance

- Database connection pooling via TypeORM
- Indexed database columns (email)
- Request validation before DB queries
- Async/await for non-blocking operations

## 🛠️ Troubleshooting

### Database Connection Failed
```
Error: connect ECONNREFUSED 127.0.0.1:5432

Solution: Ensure PostgreSQL is running
docker-compose up -d postgres
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000

Solution: Change PORT in .env or kill process using port 3000
```

### JWT Verification Failed
```
Solution: Ensure JWT_SECRET is same across all instances
         and token hasn't expired
```

## 📚 Resources

- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)
- [Repository Pattern](https://martinfowler.com/eaaCatalog/repository.html)
- [Express.js Documentation](https://expressjs.com/)
- [TypeORM Documentation](https://typeorm.io/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)

## 📄 License

MIT License - see LICENSE file for details

## 👨‍💼 Professional Notes

This project demonstrates:
- ✅ Modern TypeScript practices
- ✅ Clean, maintainable code structure
- ✅ Comprehensive test coverage
- ✅ Production-ready patterns
- ✅ Security best practices
- ✅ Professional documentation
- ✅ Scalable architecture

Perfect for:
- Portfolio demonstration
- Code interviews
- Starting a new SaaS project
- Learning clean architecture
- Understanding best practices
