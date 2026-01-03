import { Request, Response, NextFunction } from 'express';
import CardService from '../card.service';

const getCards = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const cards = await CardService.getAll();
    res.send(cards);
  } catch (err) {
    next(err);
  }
};

export default getCards;
