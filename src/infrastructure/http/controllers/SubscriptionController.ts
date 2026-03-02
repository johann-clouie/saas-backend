import { Router, Request, Response, NextFunction } from 'express';
import { CreateSubscriptionUseCase } from '../../../application/use-cases/subscription/CreateSubscriptionUseCase';
import { CreateSubscriptionDTO } from '../../../application/dto/SubscriptionDTO';
import { ResponseFormatter } from '../../../shared/utils/helpers';
import { ISubscriptionRepository } from '../../../domain/repositories/IRepositories';

export const createSubscriptionController = (subscriptionRepository: ISubscriptionRepository) => {
  const createSubscriptionUseCase = new CreateSubscriptionUseCase(subscriptionRepository);

  return {
    create: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const userId = req.userId as string;
        const { plan, startDate, endDate } = req.body;
        const dto = new CreateSubscriptionDTO(
          userId,
          plan,
          new Date(startDate),
          new Date(endDate)
        );
        const result = await createSubscriptionUseCase.execute(dto);
        res.status(201).json(
          ResponseFormatter.success(result, 'Subscription created successfully', 201)
        );
      } catch (error) {
        next(error);
      }
    },
  };
};
