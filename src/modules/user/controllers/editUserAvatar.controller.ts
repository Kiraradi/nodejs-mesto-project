import { Request, Response, NextFunction } from 'express';
import ApiError from 'src/core/errors/ApiError';
import { User as UserType } from '../user.types';
import UserService from '../user.service';

const editUserAvatar = async (
  req: Request<unknown, unknown, UserType['avatar']>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?._id;
    const newAvatar = req.body;

    if (!userId) {
      throw ApiError.notFound('User not found');
    }

    const user = await UserService.findById(userId).then((userItem) => userItem?.toObject());

    if (!user) {
      throw ApiError.notFound('User not found');
    }

    const newUser = {
      ...user,
      avatar: newAvatar,
    };

    const updatedUser = await UserService.editById(userId, newUser);

    res.status(201).send(updatedUser);
  } catch (err) {
    next(err);
  }
};

export default editUserAvatar;
