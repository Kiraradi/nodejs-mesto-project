/* eslint-disable no-unused-vars */
import { Document } from 'mongoose';
import { User as UserType } from '../modules/user/user.types';

declare global {
  namespace Express {
    interface Request {
      user?: Document & UserType;
    }
  }
}
