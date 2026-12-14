import { Router } from "express";
import {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpenseController,
} from "../controllers/expenseController.js";
import { validateCreateExpense } from "../middleware/validateExpense.js";

const expenseRoutes = Router();

expenseRoutes.get("/", getExpenses);
expenseRoutes.post("/", validateCreateExpense, addExpense);
expenseRoutes.put("/:id", validateCreateExpense, updateExpense);
expenseRoutes.delete("/:id", deleteExpenseController);

export default expenseRoutes;