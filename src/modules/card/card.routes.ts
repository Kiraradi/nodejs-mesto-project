import { Router } from 'express';
import { createSchema, getCardByIdSchema } from 'src/schemas/cardSchemas';
import { validateRequestBody } from 'src/core/middlewares/validateRequestBody';
import getCards from './controllers/getCards.controller';
import createCard from './controllers/createCards.controller';
import { deleteCard } from './controllers/deleteCards.controller';
import likeCard from './controllers/likeCard.controller';
import dislikeCard from './controllers/dislikeCard.controller';

const cardRouter = Router();

cardRouter.get('/', getCards);
cardRouter.post('/', validateRequestBody(createSchema), createCard);
cardRouter.delete('/:cardId', validateRequestBody(getCardByIdSchema), deleteCard);

cardRouter.put('/:cardId/likes', validateRequestBody(getCardByIdSchema), likeCard);
cardRouter.delete('/:cardId/likes', validateRequestBody(getCardByIdSchema), dislikeCard);

export default cardRouter;
