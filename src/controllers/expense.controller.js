import { Expense } from '../models/expense.model.js';

const getExpenses = async (req, res) => {
    try {
        const userId = req.userId;
        const { filter, startDate, endDate, category, paymentMethod, isRecurring, page = 1, limit = 10 } = req.query;

        const query = { user: userId };

        // Category filter
        if (category) query.category = category;

        // Payment method filter
        if (paymentMethod) query.paymentMethod = paymentMethod;

        // Recurring filter - FIX applied here
        if (isRecurring !== undefined) {
            query.isRecurring = isRecurring === "true";
        }

        // Date filters
        const now = new Date();

        if (filter === "week") {
            const lastWeek = new Date();
            lastWeek.setDate(now.getDate() - 7);
            query.date = { $gte: lastWeek, $lte: now };
        } else if (filter === "month") {
            const lastMonth = new Date();
            lastMonth.setMonth(now.getMonth() - 1);
            query.date = { $gte: lastMonth, $lte: now };
        } else if (filter === "3months") {
            const last3Months = new Date();
            last3Months.setMonth(now.getMonth() - 3);
            query.date = { $gte: last3Months, $lte: now };
        } else if (filter === "custom" && startDate && endDate) {
            query.date = {
                $gte: new Date(startDate),
                $lte: new Date(endDate),
            };
        }

        // Pagination setup
        const skip = (Number(page) - 1) * Number(limit);

        // Fetch expenses
        const expenses = await Expense.find(query)
            .sort({ date: -1 })
            .skip(skip)
            .limit(Number(limit));

        const total = await Expense.countDocuments(query);

        res.status(200).json({
            success: true,
            message: "Expenses fetched successfully",
            pagination: {
                total,
                page: Number(page),
                limit: Number(limit),
                totalPages: Math.ceil(total / limit),
            },
            expenses,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal server error while fetching expenses"
        });
    }
}

const createExpense = async (req, res) => {
    try {
        const { title, amount, category, paymentMethod, date, notes, isRecurring, recurringInterval } = req.body;
        const userId = req.userId;

        if(!title || !amount || !category || !paymentMethod){
            return res.status(403).json({
                success: false,
                message: "Required field is missing"
            });
        }

        if(amount <= 0){
            return res.status(403).json({
                success: false,
                message: "Amount should be positive"
            });
        }

        const expense = new Expense({
            title,
            user: userId,
            amount,
            category,
            paymentMethod,
            date: date || Date.now(),
            notes: notes || "",
            isRecurring: isRecurring || false,
            recurringInterval: isRecurring ? recurringInterval : null
        });

        await expense.save();

        res.status(201).json({
            success: true,
            message: "Expense created successfully",
            expense: expense
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal server error while creating expense"
        });
    }
}

const deleteExpense = async (req, res) => {
    try {
        const userId = req.userId;
        const expenseId = req.params.id;
        
        const expense = await Expense.findById(expenseId);
        if(!expense){
            return res.status(404).json({
                success: false,
                message: "Expense not found"
            });
        }
        
        if(expense.user.toString() !== userId.toString()){
            return res.status(403).json({
                success: false,
                message: "Unauthorized: Cannot delete expense"
            });
        }

        await Expense.findByIdAndDelete(expenseId);

        return res.status(200).json({
            success: true,
            message: "Expense deleted successfully",
            expense: expense
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error while deleting expense"
        });
    }
}

const updateExpense = async (req, res) => {
    try {
        const userId = req.userId;
        const expenseId = req.params.id;
        const { title, amount, category, paymentMethod, date, notes, isRecurring, recurringInterval } = req.body;

        const existingExpense = await Expense.findById(expenseId);
        if(!existingExpense){
            return res.status(404).json({
                success: false,
                message: "Expense not found"
            });
        }
        
        if(existingExpense.user.toString() !== userId.toString()){
            return res.status(403).json({
                success: false,
                message: "Unauthorized: Cannot update expense"
            });
        }

        const updateData = {};
        if (title !== undefined) updateData.title = title;
        if (amount !== undefined) {
            if (amount <= 0) {
                return res.status(400).json({
                success: false,
                message: "Amount must be greater than 0",
                });
            }
            updateData.amount = amount;
        }
        if (category !== undefined) updateData.category = category;
        if (paymentMethod !== undefined) updateData.paymentMethod = paymentMethod;
        if (date !== undefined) updateData.date = date;
        if (notes !== undefined) updateData.notes = notes;
        if (isRecurring !== undefined) {
            updateData.isRecurring = isRecurring;
            updateData.recurringInterval = isRecurring ? recurringInterval : null;
        }

        const expense = await Expense.findByIdAndUpdate(expenseId, updateData, { new: true, runValidators: true });

        return res.status(200).json({
            success: true,
            message: "Expense updated successfully",
            expense: expense
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error while updating expense"
        });
    }
}

export { getExpenses, createExpense, deleteExpense, updateExpense };