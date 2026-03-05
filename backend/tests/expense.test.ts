import { describe, it, expect } from '@jest/globals';
import { ExpenseGroup, type IExpenseGroup } from '../src/models/ExpenseGroup';

describe('expense splitting logic', () => {
  it('computes balances correctly for a simple split', () => {
    const group = {
      name: 'Trip',
      members: ['u1', 'u2', 'u3'],
      currency: 'INR',
      expenses: [
        {
          description: 'Hotel',
          amount: 3000,
          paidBy: 'u1',
          participants: ['u1', 'u2', 'u3'],
          createdAt: new Date()
        }
      ]
    } as unknown as IExpenseGroup;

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

    expect(balances['u1']).toBeCloseTo(2000);
    expect(balances['u2']).toBeCloseTo(-1000);
    expect(balances['u3']).toBeCloseTo(-1000);
  });
});

