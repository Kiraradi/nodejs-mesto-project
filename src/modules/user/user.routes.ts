import { Router } from 'express';
import { getUsers } from './controllers/getUsers.controller';
import { getUserById } from './controllers/getUserById.controller';
import { createUser } from './controllers/createUser.controller';
import { editUser } from './controllers/editUser.controller';

import {validateRequestBody} from '../../core/middlewares/validateRequestBody';

import { createSchema, editSchema, getUserByIdSchema, editUserAvatarSchema } from 'src/schemas/userSchemas';


const userRouter = Router();

userRouter.get('/', getUsers);
userRouter.post('/create', validateRequestBody(createSchema), createUser);

userRouter.get('/:userId', validateRequestBody(getUserByIdSchema), getUserById);

userRouter.patch('/me', validateRequestBody(editSchema), editUser);
userRouter.patch('/me/avatar', validateRequestBody(editUserAvatarSchema), editUser);


export default userRouter;