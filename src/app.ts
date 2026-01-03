import express, { NextFunction, Response, Request } from "express";
import connectDB from "./database";
import { configEnv } from "./configEnv";
import errorMiddleware from "./core/errors/errorMiddleware";
import rootRouter from "./routes";


require('dotenv').config();

(async () => {
    console.info('CUSTOM LOG -------> DATABASE CONNECT' );
    await connectDB();
})();


const app = express();

app.use(express.json());

app.use((req: Request, res: Response, next: NextFunction) => {
    req.user = {
      _id: '6957f0961626d3a0eca3e1c3',
    } as any;
  
    next();
  }); 

app.use('/api', rootRouter);




app.use(errorMiddleware);

app.listen(configEnv.SERVER_PORT, () => {
    console.log(`Server running on port ${configEnv.SERVER_PORT}`);
});


