import { Types } from "mongoose";
import userModel from "./user.model";
import { User } from "./user.types";

export class UserService {
    static async create(data: User) {
      return userModel.create(data);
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