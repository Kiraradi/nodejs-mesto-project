import { Request, Response, NextFunction } from 'express';
import ApiError from '../../../core/errors/ApiError';
import UserService from '../user.service';

const getMe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.user?._id;

    if (!id) {
      throw ApiError.notFound('User not found');
    }

    const user = await UserService.findById(id);

    if (!user) {
      throw ApiError.notFound('User not found');
    }

    res.send(user);
  } catch (err) {
    next(err);
  }
};

export default getMe;
