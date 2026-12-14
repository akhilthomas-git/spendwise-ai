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

export const updateExpenseData = async (
  id: string,
  input: CreateExpenseInput,
): Promise<Expense | null> => {
  const updatedExpense = await ExpenseModel.findByIdAndUpdate(id, input, {
    runValidators: true,
    new: true,
  });

  if (!updatedExpense) {
    return null;
  }

const expense: Expense = {
  id: updatedExpense._id.toString(),
  title: updatedExpense.title,
  amount: updatedExpense.amount,
  category: updatedExpense.category,
  date: updatedExpense.date.toISOString().slice(0, 10),
  createdAt: updatedExpense.createdAt.toISOString(),
  updatedAt: updatedExpense.updatedAt.toISOString(),
};

return expense;
};


export const deleteExpenseService = async (id: string): Promise<Expense | null> => {
  const deletedExpense = await ExpenseModel.findByIdAndDelete(id);

  
  if (!deletedExpense) {
    return null;
  }

  const expense: Expense = {
  id: deletedExpense._id.toString(),
  title: deletedExpense.title,
  amount: deletedExpense.amount,
  category: deletedExpense.category,
  date: deletedExpense.date.toISOString().slice(0, 10),
  createdAt: deletedExpense.createdAt.toISOString(),
  updatedAt: deletedExpense.updatedAt.toISOString(),
};

return expense;
}