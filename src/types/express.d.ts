import { User as UserType } from '../modules/user/user.types';
import { Document } from 'mongoose';

declare global {
  namespace Express {
    interface Request {
      user?: Document & UserType;
    }
  }
}