import { Types } from 'mongoose';
import bcrypt from 'bcrypt';
import userModel from './user.model';
import { User } from './user.types';
import ApiError from '@/core/errors/ApiError';

class UserService {
  static async create(data: User) {
    const isEmailExists = await userModel.findOne({ email: data.email });

    if (isEmailExists) {
      throw new ApiError(404,'Email already exists');
    }

    return userModel.create(data);
  }

  static async loginUser(email: string, password: string) {
    const user = await userModel.findOne({ email }).select('+password');

    if (!user) {
      throw new Error('User not found');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new Error('Invalid password');
    }

    return user;
  }

  static async findById(id: string | Types.ObjectId) {
    return userModel.findOne({ _id: id });
  }

  static async editById(id: string | Types.ObjectId, data: Partial<User>) {
    return userModel.findOneAndUpdate({ _id: id }, data, { new: true });
  }

  static async getAll() {
    return userModel.find({});
  }
}

export default UserService;
