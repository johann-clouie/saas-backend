import { Router, Request, Response, NextFunction } from 'express';
import { RegisterUserUseCase } from '../../../application/use-cases/auth/RegisterUserUseCase';
import { LoginUserUseCase } from '../../../application/use-cases/auth/LoginUserUseCase';
import { CreateUserDTO, LoginDTO } from '../../../application/dto/UserDTO';
import { ResponseFormatter } from '../../../shared/utils/helpers';
import { AppError } from '../../../shared/errors/AppError';
import { IUserRepository } from '../../../domain/repositories/IRepositories';

export const createAuthController = (userRepository: IUserRepository) => {
  const registerUserUseCase = new RegisterUserUseCase(userRepository);
  const loginUserUseCase = new LoginUserUseCase(userRepository);

  return {
    register: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const { email, password, firstName, lastName } = req.body;
        const dto = new CreateUserDTO(email, password, firstName, lastName);
        const result = await registerUserUseCase.execute(dto);
        res.status(201).json(ResponseFormatter.success(result, 'User registered successfully', 201));
      } catch (error) {
        next(error);
      }
    },

    login: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const { email, password } = req.body;
        const dto = new LoginDTO(email, password);
        const result = await loginUserUseCase.execute(dto);
        res.status(200).json(ResponseFormatter.success(result, 'Login successful'));
      } catch (error) {
        next(error);
      }
    },
  };
};
