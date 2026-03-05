import { Router } from 'express';
import { ExpenseGroup } from '../models/ExpenseGroup';

export const expenseRouter = Router();

expenseRouter.post('/groups', async (req, res, next) => {
  try {
    const { name, memberIds, currency } = req.body as {
      name: string;
      memberIds: string[];
      currency?: string;
    };
    const group = await ExpenseGroup.create({
      name,
      members: memberIds,
      currency: currency || 'INR',
      expenses: []
    });
    res.status(201).json(group);
  } catch (err) {
    next(err);
  }
});

expenseRouter.post('/groups/:id/expenses', async (req, res, next) => {
  try {
    const { description, amount, paidBy, participantIds } = req.body as {
      description: string;
      amount: number;
      paidBy: string;
      participantIds: string[];
    };
    const group = await ExpenseGroup.findById(req.params.id);
    if (!group) return res.status(404).json({ error: 'Group not found' });

    group.expenses.push({
      description,
      amount,
      paidBy,
      participants: participantIds,
      createdAt: new Date()
    } as any);

    await group.save();
    res.status(201).json(group);
  } catch (err) {
    next(err);
  }
});

expenseRouter.get('/groups/:id/summary', async (req, res, next) => {
  try {
    const group = await ExpenseGroup.findById(req.params.id);
    if (!group) return res.status(404).json({ error: 'Group not found' });

    const balances: Record<string, number> = {};

    for (const expense of group.expenses) {
      const splitAmount = expense.amount / expense.participants.length;
      for (const participant of expense.participants) {
        const id = String(participant);
        if (!balances[id]) balances[id] = 0;
        balances[id] -= splitAmount;
      }
      const payerId = String(expense.paidBy);
      if (!balances[payerId]) balances[payerId] = 0;
      balances[payerId] += expense.amount;
    }

    res.json({ balances });
  } catch (err) {
    next(err);
  }
});

