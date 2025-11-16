import express from "express";
import connectDB from "./database";
import { configEnv } from "./configEnv";

require('dotenv').config();

(async () => {
    console.log('CUSTOM LOG -------> ', );
    await connectDB();
})();


const app = express();

app.use(express.json());

app.listen(configEnv.SERVER_PORT, () => {
    console.log(`Server running on port ${configEnv.SERVER_PORT}`);
});


