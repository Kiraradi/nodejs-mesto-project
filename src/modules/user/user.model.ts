import mongoose from 'mongoose';
import { User } from './user.types';
import userSchema from './user.schema';

export default mongoose.model<User>('user', userSchema);
