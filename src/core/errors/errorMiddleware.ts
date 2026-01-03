import { Request, Response, NextFunction } from 'express';
import ApiError from './ApiError';

export default function errorMiddleware(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).send({
      message: err.message,
    });
  }

  console.error('Unexpected error:', err);

  return res.status(500).send({
    message: 'Internal server error',
  });
}