import { NextFunction, Request, Response } from 'express';

import UserService from '@/modules/user/user.service';
import { verifyAccessToken } from '@/services/TokenServices';
import ApiError from '../errors/ApiError';

const authenticateToken = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      throw ApiError.badRequest('token not found');
    }

    const id = verifyAccessToken(token);

    if (!id) {
      throw ApiError.badRequest('Invalid token');
    }

    const user = await UserService.findById(id);

    if (!user) {
      throw ApiError.notFound('User not found');
    }

    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
};

export default authenticateToken;
