import { Request, Response, NextFunction } from 'express';
import { User as UserType } from '../user.types';
import { UserService } from '../user.service';
import ApiError from 'src/core/errors/ApiError';



export const editUserAvatar = async (req: Request<unknown, unknown, UserType['avatar']>, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?._id;
    const newAvatar = req.body
  
    if (!userId) {
      return next(ApiError.notFound('User not found'));
    }

    const user = await UserService.findById(userId).then((user) => user?.toObject());

    if (!user) {
      return next(ApiError.notFound('User not found'));
    }

    const newUser = {
      ...user,
      avatar: newAvatar
    }
    user._id
  
    const updatedUser = await UserService.editById(userId, newUser);
  
    res.status(201).send(updatedUser);

  } catch (err) {
    next(err);
  }
};