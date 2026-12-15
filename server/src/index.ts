import express from "express";
import cors from "cors";
import requestLogger from "./middleware/requestLogger.js";
import expenseRoutes from "./routes/expenseRoutes.js";
import dbConnection from "./config/database.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(requestLogger);
app.use(express.json());

app.use("/api/v1/expenses", expenseRoutes);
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
