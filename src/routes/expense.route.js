import express from 'express';
import authorize from '../middlewares/auth.middleware.js';
import { createExpense, getExpenses, deleteExpense, updateExpense } from '../controllers/expense.controller.js';

const expenseRouter = express.Router();

expenseRouter.get('/', authorize, getExpenses);
expenseRouter.post('/', authorize, createExpense);
expenseRouter.delete('/:id', authorize, deleteExpense);
expenseRouter.put('/:id', authorize, updateExpense);

export default expenseRouter;