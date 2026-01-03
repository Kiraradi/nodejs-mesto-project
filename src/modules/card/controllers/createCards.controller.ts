import { Request, Response, NextFunction } from 'express';
import { Card } from '../card.types';
import CardService from '../card.service';
import ApiError from '../../../core/errors/ApiError';

const createCard = async (
  req: Request<unknown, unknown, Pick<Card, 'name' | 'link'>>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { user } = req;

    if (!user || !user._id) {
      throw ApiError.notFound('User not found');
    }

    const card = await CardService.create({
      name: req.body.name,
      link: req.body.link,
      owner: user._id,
      likes: [],
      createdAt: new Date(),
    });

    res.status(201).send(card);
  } catch (err) {
    next(err);
  }
};

export default createCard;
