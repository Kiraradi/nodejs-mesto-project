import { Request, Response, NextFunction } from 'express';
import { generateAccessToken, generateRefreshToken } from 'src/services/TokenServices';
import UserService from '../user.service';

type loginUserRequest = {
    email: string;
    password: string;
}

const loginUser = async (
  req: Request<unknown, unknown, loginUserRequest>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await UserService.loginUser(req.body.email, req.body.password);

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

export default loginUser;
