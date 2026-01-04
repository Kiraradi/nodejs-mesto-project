import { Router } from 'express';
import { createSchema, getCardByIdSchema } from 'src/schemas/cardSchemas';
import { validateRequestBody } from 'src/core/middlewares/validateRequestBody';
import authenticateToken from 'src/core/middlewares/authenticateToken';
import getCards from './controllers/getCards.controller';
import createCard from './controllers/createCards.controller';
import { deleteCard } from './controllers/deleteCards.controller';
import likeCard from './controllers/likeCard.controller';
import dislikeCard from './controllers/dislikeCard.controller';

const cardRouter = Router();

cardRouter.get('/', authenticateToken, getCards);
cardRouter.post('/', authenticateToken, validateRequestBody(createSchema), createCard);
cardRouter.delete('/:cardId', authenticateToken, validateRequestBody(getCardByIdSchema), deleteCard);

cardRouter.put('/:cardId/likes', authenticateToken, validateRequestBody(getCardByIdSchema), likeCard);
cardRouter.delete('/:cardId/likes', authenticateToken, validateRequestBody(getCardByIdSchema), dislikeCard);

export default cardRouter;
