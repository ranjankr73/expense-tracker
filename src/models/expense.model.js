import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    amount: {
        type: Number,
        required: true,
        min: 0
    },
    category: {
        type: String,
        required: true,
        enum: ["Groceries", "Leisure", "Electronics", "Utilities", "Clothes", "Health", "Others"],
        default: "Other"
    },
    paymentMethod: {
        type: String,
        required: true,
        enum: ["Cash", "Card", "UPI", "Bank Transfer", "Other"],
        default: "Other"
    },
    date: {
        type: Date,
        default: Date.now
    },
    notes: {
        type: String,
        trim: true
    },
    isRecurring: {
        type: Boolean,
        default: false
    },
    recurringInterval: {
        type: String,
        enum: ["Daily", "Weekly", "Monthly", "Yearly", null],
        default: null
    }
}, { timestamps: true });

export const Expense = mongoose.model("Expense", expenseSchema);