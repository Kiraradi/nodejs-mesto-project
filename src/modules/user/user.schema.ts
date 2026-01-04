import { Schema } from 'mongoose';
import { User } from './user.types';

const userSchema = new Schema<User>({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  about: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 200,
  },
  avatar: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    select: false,
    required: true,
  },
});

userSchema.set('toJSON', {
  transform: (_doc, ret) => {
    const { __v, password, ...user } = ret;
    return user;
  },
});

export default userSchema;
