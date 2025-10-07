import express, { Express, Request } from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { createLogger, transports, format, Logger } from 'winston';
import employeeRoutes from './routes';

const app = express();
const logger = createLogger({
    level: "info",
    format: format.combine(
        format.json(),
        format.timestamp()
    ),
    transports: [
        new transports.Console,
        new transports.File({ filename: path.join(__dirname, 'app.log')})
    ]
});

app.use(express.json());
declare global {
    namespace Express {
        interface Request {
            logger: Logger
        }
    }
}

const MONGO_URI = "mongodb://127.0.0.1:27017";
mongoose.connect(MONGO_URI, {
    dbName:'ts-node-crud'
})
.then(() => console.log("DB connected successfully"))
.catch(err => console.log(err));

const addLogger = (req:express.Request, res: express.Response, next: express.NextFunction) => {
    req.logger = logger;
    next();
}

app.use("/employee", addLogger, employeeRoutes);


app.listen(3000, () => console.log("Server listening on http://localhost:3000"));