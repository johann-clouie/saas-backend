import { Router, Request, Response, NextFunction } from 'express';
import { GetUserUseCase } from '../../../application/use-cases/user/GetUserUseCase';
import { ResponseFormatter } from '../../../shared/utils/helpers';
import { IUserRepository } from '../../../domain/repositories/IRepositories';

export const createUserController = (userRepository: IUserRepository) => {
  const getUserUseCase = new GetUserUseCase(userRepository);

  return {
    getProfile: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const userId = req.userId as string;
        const result = await getUserUseCase.execute(userId);
        res.status(200).json(ResponseFormatter.success(result, 'User profile retrieved'));
      } catch (error) {
        next(error);
      }
    },
  };
};
