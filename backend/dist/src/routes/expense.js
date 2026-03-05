"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.expenseRouter = void 0;
const express_1 = require("express");
const ExpenseGroup_1 = require("../models/ExpenseGroup");
exports.expenseRouter = (0, express_1.Router)();
exports.expenseRouter.post('/groups', async (req, res, next) => {
    try {
        const { name, memberIds, currency } = req.body;
        const group = await ExpenseGroup_1.ExpenseGroup.create({
            name,
            members: memberIds,
            currency: currency || 'INR',
            expenses: []
        });
        res.status(201).json(group);
    }
    catch (err) {
        next(err);
    }
});
exports.expenseRouter.post('/groups/:id/expenses', async (req, res, next) => {
    try {
        const { description, amount, paidBy, participantIds } = req.body;
        const group = await ExpenseGroup_1.ExpenseGroup.findById(req.params.id);
        if (!group)
            return res.status(404).json({ error: 'Group not found' });
        group.expenses.push({
            description,
            amount,
            paidBy,
            participants: participantIds,
            createdAt: new Date()
        });
        await group.save();
        res.status(201).json(group);
    }
    catch (err) {
        next(err);
    }
});
exports.expenseRouter.get('/groups/:id/summary', async (req, res, next) => {
    try {
        const group = await ExpenseGroup_1.ExpenseGroup.findById(req.params.id);
        if (!group)
            return res.status(404).json({ error: 'Group not found' });
        const balances = {};
        for (const expense of group.expenses) {
            const splitAmount = expense.amount / expense.participants.length;
            for (const participant of expense.participants) {
                const id = String(participant);
                if (!balances[id])
                    balances[id] = 0;
                balances[id] -= splitAmount;
            }
            const payerId = String(expense.paidBy);
            if (!balances[payerId])
                balances[payerId] = 0;
            balances[payerId] += expense.amount;
        }
        res.json({ balances });
    }
    catch (err) {
        next(err);
    }
});
