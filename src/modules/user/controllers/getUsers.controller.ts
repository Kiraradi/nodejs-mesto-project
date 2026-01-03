import { Request, Response, NextFunction } from 'express';
import UserService from '../user.service';

const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await UserService.getAll();

    res.send(users);
  } catch (err) {
    next(err);
  }
};

export default getUsers;
