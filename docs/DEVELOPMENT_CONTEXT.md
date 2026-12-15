# SpendWise AI — Development & Learning Context

> This document maintains the technical progress, architecture, implementation decisions, and learning history of SpendWise AI. Use it to continue development in another ChatGPT conversation without repeating completed work.

**Last Updated:** 15 December 2026  
**Project Status:** Active Development  
**Current Phase:** React-to-Express Integration — CORS configured; frontend API calls are pending

---

# 1. Project Overview

**SpendWise AI** is an AI-powered personal finance management application built using the MERN stack and TypeScript.

The long-term vision is to build an intelligent financial assistant that goes beyond traditional expense tracking.

### Project Goals

- Track daily expenses and income.
- Organize transactions into categories.
- Manage budgets and spending limits.
- Analyze financial habits.
- Generate financial reports and analytics.
- Support natural-language expense entry.
- Automatically categorize transactions using AI.
- Generate intelligent financial insights.
- Extract transaction information from receipts.
- Explore AI-powered financial forecasting.

**GitHub Repository:**  
https://github.com/akhilthomas-git/spendwise-ai

**Local Project Path:**
```text
D:\Portfolio\spendwise-ai
```

---

# 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React + TypeScript |
| Frontend tooling | Vite |
| Backend | Node.js |
| Backend framework | Express.js 5 |
| Backend language | TypeScript |
| Database | MongoDB |
| ODM | Mongoose |
| Module system | ES Modules |
| Development server | tsx watch |
| AI (planned) | LLMs, Function Calling, AI Agents |
| Version control | Git + GitHub |

The backend must remain Node.js + Express + TypeScript.

I also know Java and Spring Boot, but we decided not to switch the backend technology.

---

# 3. Development Environment

| Tool | Version / Configuration |
|---|---|
| Node.js | v24.16.0 |
| npm | 12.2.3 |
| Git | 2.45.2 |
| Express | 5.3.0 |
| MongoDB | Docker Desktop |
| Mongoose | Installed |
| TypeScript | Installed |
| tsx | Installed |

### Backend Configuration

`server/package.json`:

```json
{
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/index.ts"
  }
}
```

Important TypeScript compiler options:

- `module: nodenext`
- `target: esnext`
- `strict: true`
- `verbatimModuleSyntax: true`
- `isolatedModules: true`
- `rootDir: src`
- `outDir: dist`

Local imports use `.js` extensions because the backend uses ES Modules with NodeNext.

---

# 4. Current Project Structure

```text
spendwise-ai/
│
├── client/
│   └── React + TypeScript + Vite
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts
│   │   │
│   │   ├── controllers/
│   │   │   └── expenseController.ts
│   │   │
│   │   ├── middleware/
│   │   │   ├── requestLogger.ts
│   │   │   ├── validateExpense.ts
│   │   │   └── errorHandler.ts
│   │   │
│   │   ├── models/
│   │   │   └── expenseModel.ts
│   │   │
│   │   ├── routes/
│   │   │   └── expenseRoutes.ts
│   │   │
│   │   ├── services/
│   │   │   └── expenseService.ts
│   │   │
│   │   ├── types/
│   │   │   └── expense.ts
│   │   │
│   │   └── index.ts
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── docs/
│   ├── API_DOCUMENTATION.md
│   └── DEVELOPMENT_CONTEXT.md
│
├── .gitignore
└── README.md
```

---

# 5. Frontend Development Progress

The client uses React, TypeScript and Vite. Earlier learning work covered component props, state, controlled inputs, form validation, and in-memory expense operations.

### Current Frontend State

At the current code snapshot, `client/src/App.tsx` is a small UI scaffold that renders the SpendWise AI heading and a shared button. The UI setup also includes Tailwind CSS and a shadcn-style component. The previous in-memory expense tracker is not present in the current App component.

`client/src/services/expenseService.ts` exists but is empty. The frontend has no Fetch calls and is not connected to the backend yet.

**Next frontend milestone:** Understand the existing CORS configuration, then retrieve expenses from the API as the first integration step.

---

# 6. Backend Development Progress

The backend is modular and follows separation of concerns.

### Completed

- Express application setup.
- Request logging middleware.
- JSON body parsing.
- Modular routing.
- Controllers.
- Services.
- Shared TypeScript interfaces.
- MongoDB connection using Mongoose.
- Expense schema and model.
- Create expense API.
- Retrieve expenses API.
- Update expense API.
- Delete expense API.
- Request validation middleware.
- Centralized error handling.
- Mongoose error handling.
- Error logging.
- API testing using Postman.

All four expense CRUD endpoints have been implemented and tested successfully.

---

# 7. Database Configuration

MongoDB runs locally through Docker Desktop.

Current connection string:

```text
mongodb://127.0.0.1:27017/spendwise
```

File: `server/src/config/database.ts`

```typescript
import mongoose from "mongoose";

const dbConnection = async (): Promise<void> => {
  await mongoose.connect("mongodb://127.0.0.1:27017/spendwise");
  console.log("MongoDB connected successfully");
};

export default dbConnection;
```

The database connection has been tested successfully.

The Express application waits for the database connection before starting to listen for requests.

---

# 8. Expense Data Model

File: `server/src/types/expense.ts`

Current interfaces:

```typescript
export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExpenseInput {
  title: string;
  amount: number;
  category: string;
  date: string;
}

export interface UpdateExpenseInput extends Partial<CreateExpenseInput> {}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}
```

### Important TypeScript Concepts

- `Expense` represents the API-facing expense object.
- `CreateExpenseInput` contains the fields required when creating an expense.
- `UpdateExpenseInput` currently makes all creation fields optional using `Partial`.

We chose `CreateExpenseInput` for PUT because PUT requires all four expense fields.

`UpdateExpenseInput` may be useful later for PATCH, where only selected fields are updated.

### Important Database Mapping

MongoDB documents contain:

- `_id`
- JavaScript `Date` objects.
- Automatically generated timestamps.

Our API-facing `Expense` interface contains:

- `id`
- Date strings.
- ISO timestamp strings.

We transform Mongoose documents into API-facing objects inside the service layer.

---

# 9. Mongoose Expense Model

File: `server/src/models/expenseModel.ts`

```typescript
import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0.01,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true },
);

const ExpenseModel = mongoose.model("Expense", expenseSchema);

export default ExpenseModel;
```

### Concepts Covered

- Mongoose schema.
- Required fields.
- Minimum amount validation.
- String trimming.
- Automatic timestamps.
- MongoDB-generated `_id`.
- Mongoose `__v` version key.
- Mongoose model and collection creation.

Mongoose automatically manages `createdAt` and `updatedAt` because timestamps are enabled.

---

# 10. Backend Architecture

The backend follows this layered architecture:

```text
                  Client
                    |
                    v
                   Routes
                    |
                    v
                 Middleware
                    |
                    v
                 Controller
                    |
                    v
                  Service
                    |
                    v
                  Model
                    |
                    v
                 MongoDB
```

### Responsibilities

| Layer | Responsibility |
|---|---|
| Routes | Define API endpoints |
| Middleware | Logging, validation and error handling |
| Controllers | Handle HTTP requests and responses |
| Services | Contain application business logic |
| Models | Define MongoDB schemas |
| Types | Maintain TypeScript interfaces |
| Config | Manage application configuration |

---

# 11. Request Logger Middleware

File:

```text
server/src/middleware/requestLogger.ts
```

Implemented using Express `RequestHandler`.

It captures:

- HTTP method.
- Request URL.
- Client IP.
- Browser information.
- Operating system.
- Device information.
- Response status.
- Response time.

The response `finish` event is used to log completed requests.

UAParser is used to extract user-agent information.

---

# 12. Request Validation Middleware

File:

```text
server/src/middleware/validateExpense.ts
```

Exported middleware:

```typescript
validateCreateExpense
```

### Validations

- Request body must be a non-null object.
- Request body cannot be an array.
- Title must be a non-empty string.
- Category must be a non-empty string.
- Amount must be a finite positive number.
- Date must follow `YYYY-MM-DD`.
- Date must be a valid calendar date.

The middleware returns HTTP 400 for invalid input and calls `next()` when the input is valid.

### Where It Is Used

Currently used by:

- POST `/api/v1/expenses`
- PUT `/api/v1/expenses/:id`

DELETE does not use this middleware because it doesn't require an expense request body.

---

# 13. Expense Service Layer

File:

```text
server/src/services/expenseService.ts
```

Implemented operations:

### 13.1 Create Expense

```typescript
createExpense(input: CreateExpenseInput): Promise<Expense>
```

Uses:

```typescript
ExpenseModel.create(input);
```

Creates and saves a new expense in MongoDB.

### 13.2 Retrieve Expenses

```typescript
getExpensesData(): Promise<Expense[]>
```

Uses:

```typescript
ExpenseModel.find({});
```

Retrieves all expense documents and transforms them into API-facing Expense objects using `map()`.

### 13.3 Update Expense

```typescript
updateExpenseData(
  id: string,
  input: CreateExpenseInput,
): Promise<Expense | null>
```

Uses:

```typescript
ExpenseModel.findByIdAndUpdate(id, input, {
  runValidators: true,
  new: true,
});
```

Important options:

- `new: true` returns the updated document.
- `runValidators: true` enables Mongoose schema validation during updates.

Returns `null` if the expense doesn't exist.

### 13.4 Delete Expense

```typescript
deleteExpenseService(id: string): Promise<Expense | null>
```

Uses:

```typescript
ExpenseModel.findByIdAndDelete(id);
```

Returns the deleted expense when successful, or `null` when no matching document exists.

### Important Concepts Learned

- Async service functions.
- `ExpenseModel.create()`.
- `ExpenseModel.find()`.
- `ExpenseModel.findByIdAndUpdate()`.
- `ExpenseModel.findByIdAndDelete()`.
- Awaiting database operations.
- Mapping Mongoose documents into API objects.
- Returning `Expense | null`.
- Handling missing database documents.

### Possible Future Refactoring

The document-to-Expense transformation is repeated in create, get, update and delete services.

We can later extract this into a reusable mapper function.

This is not required before moving to frontend integration.

---

# 14. Expense Controller Layer

File:

```text
server/src/controllers/expenseController.ts
```

Implemented controllers:

| Controller | Responsibility |
|---|---|
| `addExpense` | Creates an expense |
| `getExpenses` | Retrieves all expenses |
| `updateExpense` | Updates an existing expense |
| `deleteExpenseController` | Deletes an existing expense |

### Controller Responsibilities

Controllers:

1. Extract data from request parameters and body.
2. Call the appropriate service function.
3. Handle missing resources.
4. Return appropriate HTTP status codes.
5. Return consistent JSON responses.

### Important Concepts Learned

- Express `RequestHandler`.
- `req.params`.
- `req.body`.
- Controller/service separation.
- HTTP response handling.
- Type narrowing.
- Returning 404 for missing resources.
- Express 5 async error propagation.

---

# 15. Expense Routes

File:

```text
server/src/routes/expenseRoutes.ts
```

Current route configuration:

```typescript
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
```

---

# 16. Centralized Error Handling

File:

```text
server/src/middleware/errorHandler.ts
```

The application has a centralized Express error-handling middleware.

It uses the Express `ErrorRequestHandler` type.

### Error Handling Coverage

| Error | HTTP Status | Meaning |
|---|---|---|
| Mongoose ValidationError | 400 | Document failed schema validation |
| Mongoose CastError | 400 | Invalid value conversion |
| MongoDB duplicate key (11000) | 409 | Duplicate unique value |
| Unexpected error | 500 | Internal application error |

### Important Concepts Learned

- Difference between normal middleware and error middleware.
- Four error middleware parameters.
- Express 5 async error propagation.
- `instanceof`.
- Mongoose `ValidationError`.
- Mongoose `CastError`.
- MongoDB duplicate-key error code `11000`.
- TypeScript type narrowing using `in`.
- Returning consistent JSON error responses.
- Logging unexpected errors on the server.

### Error Handler Testing

A temporary test route was added:

```typescript
app.get("/test-error", async (req, res) => {
  throw new Error("Testing centralized error handling");
});
```

The test was successful.

Observed response:

```json
{
  "success": false,
  "message": "Internal server error"
}
```

The server also logged the actual error using `console.error()`.

The temporary test route was removed after verification.

### Important Concept

Express 5 automatically forwards rejected promises from asynchronous route handlers to error-handling middleware.

Therefore, we don't need to add `try/catch` to every async controller just to forward errors.

---

# 17. Completed Expense CRUD APIs

All four operations have been implemented and tested using Postman.

Base URL:

```text
http://localhost:5000/api/v1
```

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/expenses` | Retrieve all expenses | Completed |
| POST | `/expenses` | Create expense | Completed |
| PUT | `/expenses/:id` | Update expense | Completed |
| DELETE | `/expenses/:id` | Delete expense | Completed |

### GET — Retrieve Expenses

```http
GET /api/v1/expenses
```

Returns all saved expenses.

### POST — Create Expense

```http
POST /api/v1/expenses
```

Example body:

```json
{
  "title": "Lunch",
  "amount": 250,
  "category": "Food",
  "date": "2026-12-14"
}
```

Returns HTTP 201.

### PUT — Update Expense

```http
PUT /api/v1/expenses/:id
```

Requires all four expense fields.

Returns HTTP 200 when successful.

### DELETE — Delete Expense

```http
DELETE /api/v1/expenses/:id
```

Deletes the matching document and returns the deleted expense.

Returns HTTP 200 when successful.

### Testing Completed

The following scenarios have been tested:

- Successful expense creation.
- Successful expense retrieval.
- Successful expense update.
- Successful expense deletion.
- Invalid MongoDB ObjectId.
- Non-existing expense.
- Invalid request body.
- Centralized error handling.

All four CRUD operations are working.

For detailed request and response examples, see:

```text
docs/API_DOCUMENTATION.md
```

---

# 18. Important Concepts Already Learned

Avoid repeating these topics from the beginning unless they become relevant to a new implementation.

### JavaScript and TypeScript

- JavaScript modules.
- Promises.
- Async/await.
- `map()`.
- `filter()`.
- `reduce()`.
- TypeScript interfaces.
- Type imports.
- Type narrowing.
- Optional properties.
- `Partial<T>`.

### React

- Functional components.
- Props.
- `useState`.
- Controlled inputs.
- Form submission.
- State updates.
- Array operations.

### Express

- Express application initialization.
- GET and POST.
- PUT and DELETE.
- Routes and route parameters.
- Request and response objects.
- Middleware.
- `next()`.
- Middleware execution order.
- JSON body parsing.
- Request logging.
- Request validation.
- Error-handling middleware.
- Express 5 async error propagation.

### MongoDB and Mongoose

- Database connection.
- Mongoose schema.
- Mongoose model.
- Document creation.
- Document retrieval.
- Document update.
- Document deletion.
- Automatic timestamps.
- Schema validation.
- CastError.
- ValidationError.
- MongoDB duplicate-key error.
- Mapping Mongoose documents to API objects.

### HTTP

- GET, POST, PUT and DELETE.
- PUT versus PATCH.
- HTTP status codes.
- 200, 201, 400, 404, 409 and 500.
- REST API structure.

---

# 19. Current Development Milestone

The backend expense CRUD implementation is complete.

The next major milestone is:

## React Frontend + Express Backend Integration

The current `client/src/App.tsx` is a small UI scaffold. The previous in-memory expense tracker is not present in this App component, and the frontend has no API requests yet. The expense service file exists but is empty.

### Target Architecture

```text
                React Frontend
                localhost:5173
                      |
                      |
                  Fetch API
                      |
                      v
                Express Backend
                localhost:5000
                      |
                      v
                 Expense Routes
                      |
                      v
                  Controllers
                      |
                      v
                   Services
                      |
                      v
                    MongoDB
```

### Upcoming Learning Topics

1. CORS and browser origins (the server configuration is already present).
2. Fetch API.
3. API service organization and async requests.
4. Loading and error states.
5. Fetching expenses from MongoDB.
6. Creating, updating and deleting expenses through the backend.
7. Synchronizing React state with API responses.

---

# 20. Next Immediate Task

The backend CRUD operations are complete. The `cors` package and a local CORS configuration are already present.

The next conversation should begin with:

## Step 1 — Understand CORS

The frontend and backend run on different origins:

```text
Frontend: http://localhost:5173
Backend:  http://localhost:5000
```

Understand why browsers enforce Cross-Origin Resource Sharing and how the current Express configuration allows the Vite frontend origin. The configured origin is `http://localhost:5173`; the API runs at `http://localhost:5000`. Check the existing dependency and middleware before proposing changes. If Vite uses another port, the allowed origin may need to change.

Do not immediately provide the complete frontend integration implementation.

Continue one small step at a time.

---

# 21. Future Development Roadmap

| Phase | Description | Status |
|---|---|---|
| 1 | React frontend foundations | Completed |
| 2 | Express fundamentals | Completed |
| 3 | Backend modular architecture | Completed |
| 4 | MongoDB and Mongoose | Completed |
| 5 | Expense CRUD APIs | Completed |
| 6 | Centralized error handling | Implemented and tested |
| 7 | React and backend integration | Next — CORS is configured; API calls are pending |
| 8 | Authentication and authorization | Planned |
| 9 | Income management | Planned |
| 10 | Budget management | Planned |
| 11 | Financial analytics and reports | Planned |
| 12 | AI integration | Planned |
| 13 | Automated testing | Planned |
| 14 | Deployment and optimization | Planned |

---

# 22. Important Learning Preferences

I am building this application to learn full-stack development deeply.

Please follow these instructions in every future conversation.

### Teaching Style

1. Teach one step at a time.
2. Explain the concept before implementation.
3. Explain unfamiliar code line by line.
4. Give small practical tasks.
5. Let me write the code myself.
6. Review my implementation before moving forward.
7. Correct mistakes and explain why they are mistakes.
8. Ask questions occasionally to verify my understanding.
9. Avoid huge code dumps.
10. Do not jump into advanced concepts prematurely.

### Existing Knowledge

I already understand:

- JavaScript modules.
- Promises.
- Async/await.
- `map()`, `filter()` and `reduce()`.
- Basic React and TypeScript.
- Java programming fundamentals.

Do not repeatedly explain these concepts from scratch.

### Development Rules

- Keep the backend in Node.js + Express + TypeScript.
- Maintain separation of concerns.
- Follow practical industry architecture.
- Explain why a particular implementation approach is chosen.
- Avoid unnecessary refactoring during feature implementation.
- Do not restart project setup.
- Do not repeat completed topics.
- Continue from the exact stopping point.

---

# 23. Instructions for the Next ChatGPT Conversation

Please read this complete development context before responding.

I want to continue developing SpendWise AI from the exact point where the previous conversation ended.

**Start by explaining the existing CORS configuration and then React-to-Express communication.**

The backend CRUD APIs are already implemented and tested. Do not rebuild them.

Follow my incremental learning style:

- Explain how the current CORS origin and middleware work.
- Check the existing dependency and configuration before proposing changes.
- Then introduce the Fetch API.
- Connect one frontend operation at a time, beginning with GET expenses.
- Review my code before moving forward.

The objective is to build a real-world full-stack application while becoming a confident MERN + AI engineer.

Let's continue building SpendWise AI together.
