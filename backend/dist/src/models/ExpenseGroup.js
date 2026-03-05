"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpenseGroup = void 0;
const mongoose_1 = require("mongoose");
const expenseItemSchema = new mongoose_1.Schema({
    description: { type: String, required: true },
    amount: { type: Number, required: true },
    paidBy: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    participants: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true }]
}, { timestamps: { createdAt: true, updatedAt: false } });
const expenseGroupSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    members: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true }],
    currency: { type: String, default: 'INR' },
    expenses: [expenseItemSchema]
}, { timestamps: true });
exports.ExpenseGroup = (0, mongoose_1.model)('ExpenseGroup', expenseGroupSchema);
