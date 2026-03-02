import { CreateSubscriptionUseCase } from '../../../src/application/use-cases/subscription/CreateSubscriptionUseCase';
import { CreateSubscriptionDTO } from '../../../src/application/dto/SubscriptionDTO';
import { ISubscriptionRepository } from '../../../src/domain/repositories/IRepositories';
import { ValidationError } from '../../../src/shared/errors/AppError';

describe('CreateSubscriptionUseCase', () => {
  let createSubscriptionUseCase: CreateSubscriptionUseCase;
  let mockSubscriptionRepository: jest.Mocked<ISubscriptionRepository>;

  beforeEach(() => {
    mockSubscriptionRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findByUserId: jest.fn(),
      findActiveByUserId: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    createSubscriptionUseCase = new CreateSubscriptionUseCase(mockSubscriptionRepository);
  });

  describe('Successful subscription creation', () => {
    it('should create a subscription', async () => {
      const startDate = new Date('2024-01-01');
      const endDate = new Date('2024-12-31');
      const dto = new CreateSubscriptionDTO('user-id', 'PRO', startDate, endDate);

      mockSubscriptionRepository.save.mockImplementation((sub) => Promise.resolve(sub));

      const result = await createSubscriptionUseCase.execute(dto);

      expect(result.userId).toBe('user-id');
      expect(result.plan).toBe('PRO');
      expect(result.status).toBe('ACTIVE');
      expect(mockSubscriptionRepository.save).toHaveBeenCalled();
    });
  });

  describe('Validation errors', () => {
    it('should reject invalid date range', async () => {
      const startDate = new Date('2024-12-31');
      const endDate = new Date('2024-01-01');
      const dto = new CreateSubscriptionDTO('user-id', 'PRO', startDate, endDate);

      await expect(createSubscriptionUseCase.execute(dto)).rejects.toThrow(ValidationError);
      expect(mockSubscriptionRepository.save).not.toHaveBeenCalled();
    });

    it('should reject same start and end date', async () => {
      const date = new Date('2024-01-01');
      const dto = new CreateSubscriptionDTO('user-id', 'PRO', date, date);

      await expect(createSubscriptionUseCase.execute(dto)).rejects.toThrow(ValidationError);
    });
  });
});
