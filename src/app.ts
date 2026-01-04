import express from 'express';
import connectDB from './database';
import { configEnv } from './configEnv';
import errorMiddleware from './core/errors/errorMiddleware';
import rootRouter from './routes';

import logger from './core/logger';

require('dotenv').config();

(async () => {
  console.info('CUSTOM LOG -------> DATABASE CONNECT');
  await connectDB();
})();

const app = express();

app.use(express.json());

app.use(logger.requestLogger);

app.use('', rootRouter);

app.use(logger.errorLogger);
app.use(errorMiddleware);

app.listen(configEnv.SERVER_PORT, () => {
  console.log(`Server running on port ${configEnv.SERVER_PORT}`);
});
