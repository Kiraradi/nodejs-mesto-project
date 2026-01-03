import { Types } from 'mongoose';
import cardModel from './card.model';
import { Card } from './card.types';

class CardService {
  static async create(data: Card) {
    return cardModel.create(data);
  }

  static async findById(id: string | Types.ObjectId) {
    return cardModel.findOne({ _id: id });
  }

  static async getAll() {
    return cardModel.find({});
  }

  static async deleteById(id: string | Types.ObjectId) {
    return cardModel.findByIdAndDelete(id);
  }

  static async like(cardId: string | Types.ObjectId, userId: Types.ObjectId) {
    return cardModel.findByIdAndUpdate(
      cardId,
      { $addToSet: { likes: userId } },
      { new: true },
    );
  }

  static async dislike(cardId: string | Types.ObjectId, userId: Types.ObjectId) {
    return cardModel.findByIdAndUpdate(
      cardId,
      { $pull: { likes: userId } },
      { new: true },
    );
  }
}

export default CardService;
