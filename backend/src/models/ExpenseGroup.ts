import { Schema, model, type Document, Types } from 'mongoose';

export interface IExpenseItem {
  description: string;
  amount: number;
  paidBy: Types.ObjectId;
  participants: Types.ObjectId[];
  createdAt: Date;
}

export interface IExpenseGroup extends Document {
  name: string;
  members: Types.ObjectId[];
  currency: string;
  expenses: IExpenseItem[];
}

const expenseItemSchema = new Schema<IExpenseItem>(
  {
    description: { type: String, required: true },
    amount: { type: Number, required: true },
    paidBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    participants: [{ type: Schema.Types.ObjectId, ref: 'User', required: true }]
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const expenseGroupSchema = new Schema<IExpenseGroup>(
  {
    name: { type: String, required: true },
    members: [{ type: Schema.Types.ObjectId, ref: 'User', required: true }],
    currency: { type: String, default: 'INR' },
    expenses: [expenseItemSchema]
  },
  { timestamps: true }
);

export const ExpenseGroup = model<IExpenseGroup>(
  'ExpenseGroup',
  expenseGroupSchema
);

