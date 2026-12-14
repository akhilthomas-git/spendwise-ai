import { Router } from "express";
import { addExpense, getExpenses } from "../controllers/expenseController.js";
import { validateCreateExpense } from "../middleware/validateExpense.js";

const expenseRoutes = Router();

expenseRoutes.get("/", getExpenses);
expenseRoutes.post("/", validateCreateExpense, addExpense);

export default expenseRoutes;