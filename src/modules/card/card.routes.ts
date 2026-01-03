import { Router } from 'express';
import { getCards } from './controllers/getCards.controller';
import { createCard } from './controllers/createCards.controller';
import { deleteCard } from './controllers/deleteCards.controller';
import { likeCard } from './controllers/likeCard.controller';
import { dislikeCard } from './controllers/dislikeCard.controller';
import { validateRequestBody } from '@/core/middlewares/validateRequestBody';

import { createSchema, getCardByIdSchema } from 'src/schemas/cardSchemas';

const cardRouter = Router();


cardRouter.get('/', getCards);
cardRouter.post('/', validateRequestBody(createSchema), createCard);
cardRouter.delete('/:cardId', validateRequestBody(getCardByIdSchema), deleteCard);

cardRouter.put('/:cardId/likes', validateRequestBody(getCardByIdSchema), likeCard);
cardRouter.delete('/:cardId/likes', validateRequestBody(getCardByIdSchema), dislikeCard);

export default cardRouter;