import { Request, Response, NextFunction } from 'express';
import { Types } from 'mongoose';
import CardService from '../card.service';
import ApiError from '../../../core/errors/ApiError';

const dislikeCard = async (
  req: Request<{ cardId: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { user } = req;

    if (!user || !user._id) {
      throw ApiError.notFound('User not found');
    }

    const { cardId } = req.params;

    if (!Types.ObjectId.isValid(cardId)) {
      throw ApiError.badRequest('Invalid card id');
    }

    const updatedCard = await CardService.dislike(cardId, user?._id);

    if (!updatedCard) {
      throw ApiError.notFound('Card not found');
    }

    res.send(updatedCard);
  } catch (err) {
    next(err);
  }
};

export default dislikeCard;
