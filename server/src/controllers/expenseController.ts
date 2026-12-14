import type { RequestHandler } from "express";
import { createExpense, getExpensesData } from "../services/expenseService.js";



export const addExpense: RequestHandler = async (req, res) => {
  const { title, amount, category, date } = req.body;
  const expense = await createExpense({title, amount, category, date});

  return res.status(201).json({
    success: true,
    message: "Expense added successfully",
    data: expense,
  });
};

export const getExpenses: RequestHandler = async (req, res) => {
  const data = await getExpensesData();
  res.status(200).json({
    success: true,
    message: "Expenses retrieved successfully",
    data
  });
};
