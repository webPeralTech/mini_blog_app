import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDatabase } from './config/db.js';
import routes from "./routes/index.js";
import errorHandler from './middleware/errorHandler.js';

// configuration of env file
dotenv.config();

const app = express();

// allowing cross origins
app.use(cors());
app.use(express.json());

// port of server
const PORT = process.env.PORT || 8081;

// routes
app.use("/api/v1", routes);

app.use(errorHandler);
// starting the server
const startServer = () => {
    try {
        connectDatabase();
        app.listen(PORT, () => {
            console.log(`Server is running on ${PORT}`)
        })
    } catch (error) {
        console.log("error while starting server:", error)
    }
}

startServer();