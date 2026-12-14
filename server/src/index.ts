import express from "express";
import requestLogger from "./middleware/requestLogger.js";
import expenseRoutes from "./routes/expenseRoutes.js";
import dbConnection from "./config/database.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(requestLogger);
app.use(express.json());

app.use("/api/v1/expenses", expenseRoutes);

app.get("/test-error", async (req, res) => {
  throw new Error("Testing centralized error handling");
});

app.use(errorHandler);

const PORT = 5000;

const startServer = async (): Promise<void> => {
  try {
    await dbConnection();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start application:", error);
    process.exit(1);
  }
};

startServer();