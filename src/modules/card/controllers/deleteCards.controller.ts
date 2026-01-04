import { Request, Response, NextFunction } from 'express';
import { Types } from 'mongoose';
import CardService from '../card.service';
import ApiError from '../../../core/errors/ApiError';

export const deleteCard = async (
  req: Request<{ cardId: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { cardId } = req.params;

    if (!Types.ObjectId.isValid(cardId)) {
      throw ApiError.badRequest('Invalid card id');
    }

    const card = await CardService.findById(cardId);

    if (!card) {
      throw ApiError.notFound('Card not found');
    }

    const isUserOwner = card?.owner?.toString() === req.user?._id?.toString();

    if (!isUserOwner) {
      throw new ApiError(401, 'You are not allowed to delete this card');
    }

    await CardService.deleteById(cardId);

    res.send({ message: 'Card deleted' });
  } catch (err) {
    next(err);
  }
};

export default deleteCard;
