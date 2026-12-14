import type { RequestHandler } from "express";
import { createExpense, deleteExpenseService, getExpensesData, updateExpenseData } from "../services/expenseService.js";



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

export const updateExpense: RequestHandler = async (req, res) => {
  const expenseId = req.params.id;

  if (!expenseId) {
    return res.status(400).json({
      success: false,
      message: "Expense ID is required",
    });
  }

  const data = await updateExpenseData(expenseId.toString(), req.body);

  if (!data) {
    return res.status(404).json({
      success: false,
      message: "Expense not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Expense updated successfully",
    data,
  });
};


export const deleteExpenseController : RequestHandler = async (req, res) =>  {
  const expenseId = req.params.id;

  if (!expenseId) {
    return res.status(400).json({
      success: false,
      message: "Expense ID is required",
    });
  }

  const data = await deleteExpenseService(expenseId.toString());

  if (!data) {
    return res.status(404).json({
      success: false,
      message: "Expense not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Expense deleted successfully",
    data,
  });
}