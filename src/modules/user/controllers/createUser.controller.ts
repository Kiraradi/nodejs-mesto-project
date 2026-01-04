import { Request, Response, NextFunction } from 'express';
import hashPassword from '@/utils/hashPassword';
import { generateAccessToken, generateRefreshToken } from '@/services/TokenServices';
import { User as UserType } from '../user.types';
import UserService from '../user.service';

const createUser = async (
  req: Request<unknown, unknown, UserType>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { password, ...userWithoutPassword } = req.body;

    const hashedPassword = await hashPassword(password);

    const userWithHashPassword = {
      ...userWithoutPassword,
      password: hashedPassword,
    };

    const user = await UserService.create(userWithHashPassword);

    const response = {
      tokens: {
        accessToken: generateAccessToken(user._id.toString()),
        refreshToken: generateRefreshToken(user._id.toString()),
      },
      user,
    };

    res.status(201).send(response);
  } catch (err) {
    next(err);
  }
};

export default createUser;
