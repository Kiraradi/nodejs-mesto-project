import { Request, Response, NextFunction } from 'express';
import { User as UserType } from '../user.types';
import UserService from '../user.service';
import ApiError from '../../../core/errors/ApiError';

const editUser = async (
  req: Request<unknown, unknown, Partial<UserType>>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { user } = req;

    if (!user || !user._id) {
      throw ApiError.notFound('User not found');
    }

    const updatedUser = await UserService.editById(user?._id, req.body);

    res.status(201).send(updatedUser);
  } catch (err) {
    next(err);
  }
};

export default editUser;
