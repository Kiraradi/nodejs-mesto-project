/* eslint-disable max-len */
import { JwtPayload, sign, verify } from 'jsonwebtoken';
import { configEnv } from '../configEnv';

type JwtPayloadType = JwtPayload & {
  payload: number;
}

export const generateAccessToken = (userId: string) => sign({ payload: userId }, configEnv.TOKEN_SECRET, {
  expiresIn: configEnv.SERVER_ACCESS_TOKEN_EXPIRES,
});

export const generateRefreshToken = (userId: string) => sign({ payload: userId }, configEnv.REFRESH_TOKEN_SECRET, {
  expiresIn: configEnv.SERVER_REFRESH_TOKEN_EXPIRES,
});

export const verifyAccessToken = (token: string) => {
  try {
    const data = verify(token, configEnv.TOKEN_SECRET) as JwtPayloadType;

    return data.payload.toString();
  } catch (error) {
    console.log('verifyAccessToken==>', error);
    return null;
  }
};

export const verifyRefreshToken = (token: string) => {
  try {
    const data = verify(token, configEnv.REFRESH_TOKEN_SECRET) as JwtPayloadType;

    return data.payload.toString();
  } catch (error) {
    console.log('verifyRefreshToken==>', error);
    return null;
  }
};

export default {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};
