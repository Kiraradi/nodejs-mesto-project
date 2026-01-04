import { Router } from 'express';

import userRouter from './modules/user/user.routes';
import cardRouter from './modules/card/card.routes';
import { validateRequestBody } from './core/middlewares/validateRequestBody';
import { createSchema, loginSchema } from './schemas/userSchemas';
import createUser from './modules/user/controllers/createUser.controller';
import loginUser from './modules/user/controllers/loginUser.controller';

const rootRouter = Router();

rootRouter.post('/signup', validateRequestBody(createSchema), createUser);
rootRouter.post('/signin', validateRequestBody(loginSchema), loginUser);

rootRouter.use('/users', userRouter);
rootRouter.use('/cards', cardRouter);

export default rootRouter;
