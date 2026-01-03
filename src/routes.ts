import { Router } from "express";

import userRouter from "./modules/user/user.routes";
import cardRouter from "./modules/card/card.routes";

const rootRouter = Router();

rootRouter.use('/users', userRouter);
rootRouter.use('/cards', cardRouter);

export default rootRouter;

