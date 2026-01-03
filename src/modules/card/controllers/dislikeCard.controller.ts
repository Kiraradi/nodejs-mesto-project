import { Request, Response, NextFunction } from 'express';
import { Types } from 'mongoose';
import { CardService } from '../card.service';
import ApiError from '../../../core/errors/ApiError';

export const dislikeCard = async (
    req: Request<{ cardId: string }>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const user = req.user;
  
      if (!user || !user._id) {
        return next(ApiError.notFound('User not found'));
      }
  
      const { cardId } = req.params;
  
      if (!Types.ObjectId.isValid(cardId)) {
        return next(ApiError.badRequest('Invalid card id'));
      }
  
      const updatedCard = await CardService.dislike(cardId, user._id);
  
      if (!updatedCard) {
        return next(ApiError.notFound('Card not found'));
      }
  
      res.send(updatedCard);
    } catch (err) {
      next(err);
    }
  };