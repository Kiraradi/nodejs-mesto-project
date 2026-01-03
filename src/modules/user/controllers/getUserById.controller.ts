import { Request, Response, NextFunction } from 'express';
import ApiError from '../../../core/errors/ApiError';
import UserService from '../user.service';

const getUserById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId } = req.params;

    const user = await UserService.findById(userId);

    if (!user) {
      throw ApiError.notFound('User not found');
    }

    res.send(user);
  } catch (err) {
    next(err);
  }
};

export default getUserById;
