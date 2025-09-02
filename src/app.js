import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import authRouter from './routes/auth.route.js';
import expenseRouter from './routes/expense.route.js';

const app = express();

// Middleware
dotenv.config();
app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded());

// Route
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/expense', expenseRouter);

export default app;