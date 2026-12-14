import ExpenseModel from "../models/expenseModel.js";
import type { CreateExpenseInput, Expense } from "../types/expense.js";

export const createExpense = async (
  input: CreateExpenseInput,
): Promise<Expense> => {
  const savedExpense = await ExpenseModel.create(input);

  const expense: Expense = {
    id: savedExpense._id.toString(),
    title: savedExpense.title,
    amount: savedExpense.amount,
    category: savedExpense.category,
    date: savedExpense.date.toISOString().slice(0, 10),
    createdAt: savedExpense.createdAt.toISOString(),
    updatedAt: savedExpense.updatedAt.toISOString(),
  };

  return expense;
};

export const getExpensesData = async (): Promise<Expense[]> => {
  const expenseData = await ExpenseModel.find({});

  const expenses: Expense[] = expenseData.map((data) => ({
    id: data._id.toString(),
    title: data.title,
    amount: data.amount,
    category: data.category,
    date: data.date.toISOString().slice(0, 10),
    createdAt: data.createdAt.toISOString(),
    updatedAt: data.updatedAt.toISOString(),
  }));

  return expenses;
};
