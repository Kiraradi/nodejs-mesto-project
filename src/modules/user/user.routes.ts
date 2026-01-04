import { Router } from 'express';
import {
  editSchema, getUserByIdSchema, editUserAvatarSchema,
} from 'src/schemas/userSchemas';
import authenticateToken from 'src/core/middlewares/authenticateToken';
import getUsers from './controllers/getUsers.controller';
import getUserById from './controllers/getUserById.controller';
import editUser from './controllers/editUser.controller';

import { validateRequestBody } from '../../core/middlewares/validateRequestBody';
import getMe from './controllers/getMe.controller';

const userRouter = Router();

userRouter.get('/', authenticateToken, getUsers);

userRouter.get('/me', authenticateToken, getMe);

userRouter.get('/:userId', authenticateToken, validateRequestBody(getUserByIdSchema), getUserById);

userRouter.patch('/me', authenticateToken, validateRequestBody(editSchema), editUser);
userRouter.patch('/me/avatar', authenticateToken, validateRequestBody(editUserAvatarSchema), editUser);

export default userRouter;
