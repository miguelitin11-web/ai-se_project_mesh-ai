import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import router from "./routes/index.js";

import morgan from 'morgan';
import { notFoundHandler, errorHandler } from './middleware/error.js';
import mongoose from 'mongoose';
import { logger } from './utils/logger.js';

const app = express();
const format = process.env.NODE_ENV === 'development'  ?  'dev' : 'combined';

app.use(express.json());

app.set('trust proxy', 1);

app.use(morgan(format));

app.use(router);

app.get("/health", (req, res): void => {
  res.status(200).json({
    "success": true,
    "data": { "status": "ok" },
    "error": null
  });
});
app.get('/test-error', (_req, _res) => {
  throw new Error('Test error');
});
app.use(notFoundHandler);
app.use(errorHandler);


const PORT = process.env.PORT || 3000;
mongoose.connect(process.env.MONGO_URI!)
  .then(() => {
    logger.info('MongoDB connected');
    app.listen(PORT, () => logger.info(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    logger.error('Connection error', err.stack);
  });



