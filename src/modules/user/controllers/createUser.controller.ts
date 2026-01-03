import { Request, Response, NextFunction } from 'express';
import { User as UserType } from '../user.types';
import UserService from '../user.service';

const createUser = async (
  req: Request<unknown, unknown, UserType>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await UserService.create(req.body);

    res.status(201).send(user);
  } catch (err) {
    next(err);
  }
};

export default createUser;
