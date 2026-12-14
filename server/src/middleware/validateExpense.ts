import type { RequestHandler } from "express";
import { datePattern, type ValidationError } from "../types/expense.js";

export const validateCreateExpense: RequestHandler = (req, res, next) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      message: "Invalid request body",
      errors: [
        {
          field: "body",
          message: "Request body must be a valid JSON object",
          code: "INVALID_BODY",
        },
      ],
    });
  }

  const { title, amount, category, date } = req.body;
  const errors: ValidationError[] = [];

  // Validate title
  if (typeof title !== "string" || title.trim() === "") {
    errors.push({
      field: "title",
      message: "Title is required",
      code: "REQUIRED",
    });
  }

  // Validate amount
  if (!Number.isFinite(amount) || amount <= 0) {
    errors.push({
      field: "amount",
      message: "Amount must be greater than zero",
      code: "INVALID_AMOUNT",
    });
  }

  // Validate category
  if (typeof category !== "string" || category.trim() === "") {
    errors.push({
      field: "category",
      message: "Category is required",
      code: "REQUIRED",
    });
  }

  // Validate date format and calendar validity

  if (typeof date !== "string" || !datePattern.test(date)) {
    errors.push({
      field: "date",
      message: "Date must follow YYYY-MM-DD format",
      code: "INVALID_DATE",
    });
  } 
  else {
    const dateParts = date.split("-");
    const year = Number(dateParts[0]);
    const month = Number(dateParts[1]);
    const day = Number(dateParts[2]);
    const parsedDate = new Date(Date.UTC(year, month - 1, day));
    const isValidDate =
      parsedDate.getUTCFullYear() === year &&
      parsedDate.getUTCMonth() === month - 1 &&
      parsedDate.getUTCDate() === day;

    if (!isValidDate) {
      errors.push({
        field: "date",
        message: "Date does not exist on the calendar",
        code: "INVALID_DATE",
      });
    }
  }

  // Return validation errors
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  next();
};
