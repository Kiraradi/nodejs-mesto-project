import { Request, Response, NextFunction } from 'express';
import { Types } from 'mongoose';
import { Card } from '../card.types';
import { CardService } from '../card.service';
import ApiError from '../../../core/errors/ApiError';

export const deleteCard = async (
    req: Request<{ cardId: string }>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const { cardId } = req.params;
  
      if (!Types.ObjectId.isValid(cardId)) {
        return next(ApiError.badRequest('Invalid card id'));
      }
  
      const card = await CardService.findById(cardId);
  
      if (!card) {
        return next(ApiError.notFound('Card not found'));
      }
  
      await CardService.deleteById(cardId);
  
      res.send({ message: 'Card deleted' });
    } catch (err) {
      next(err);
    }
  };