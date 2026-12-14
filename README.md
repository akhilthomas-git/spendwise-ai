# SpendWise AI

An AI-powered personal expense management application built using the MERN stack and TypeScript.

## 1. Project Overview

**SpendWise AI** is a personal finance management application designed to help users track expenses, manage income, understand spending habits, and gain financial insights using AI.

The long-term goal is to build more than a traditional expense tracker: an intelligent financial assistant that can understand natural-language instructions, categorize transactions, analyze spending patterns, and provide useful insights.

### Project objectives

- Track daily expenses and income.
- Organize transactions into categories.
- Manage budgets.
- View spending analytics and reports.
- Secure user authentication.
- Use AI for natural-language expense entry.
- Generate intelligent spending insights.
- Explore receipt extraction and financial forecasting.

## 2. Technology Stack

### Frontend
- React
- TypeScript
- Vite
- HTML and CSS

### Backend
- Node.js
- Express.js
- TypeScript
- ES Modules

### Database (planned)
- MongoDB
- Mongoose

### AI capabilities (planned)
- LLM integration
- Function/tool calling
- Natural-language expense processing
- AI-powered spending insights

## 3. Repository Structure

Current project structure:

```text
spendwise-ai/
│
├── client/
│   └── React + TypeScript application
│
├── server/
│   ├── src/
│   │   └── index.ts
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── docs/
│
├── .gitignore
└── README.md
```

The backend will gradually grow into a modular architecture with routes, controllers, services, middleware, models, and configuration.

## 4. Development Environment

Current environment:

| Tool | Version |
|---|---|
| Node.js | v24.16.0 |
| npm | 12.2.3 |
| TypeScript | Installed |
| Express | Installed |
| tsx | Installed |

The project is maintained in a GitHub repository:

https://github.com/akhilthomas-git/spendwise-ai

## 5. Current Development Progress

### Frontend

The following foundations have already been implemented:

- React + TypeScript project initialized using Vite.
- Basic project structure created.
- Reusable Header component.
- React functional components and props.
- State management using `useState`.
- Controlled form inputs.
- Form submission and validation.
- Expense creation.
- Expense editing.
- Expense deletion.
- Unique expense IDs using `crypto.randomUUID()`.
- Expense total calculation using `reduce()`.
- Array operations using `map()` and `filter()`.

A basic in-memory expense tracker is working.

### Backend

The following tasks have been completed:

- Node.js backend initialized.
- `package.json` created.
- ES Modules enabled using `"type": "module"`.
- Express installed.
- TypeScript and development dependencies installed.
- `tsconfig.json` generated and configured.
- `src` directory created.
- `src/index.ts` created.
- First Express application created.
- First GET endpoint implemented.
- Development script configured.
- Backend successfully started and tested in the browser.

### Current backend configuration

`package.json` uses:

```json
{
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/index.ts"
  }
}
```

Installed packages:

**Dependencies**
- express

**Development dependencies**
- typescript
- @types/node
- @types/express
- tsx

### TypeScript configuration

Important compiler options:

```json
{
  "module": "nodenext",
  "target": "esnext",
  "types": ["node"],
  "strict": true,
  "verbatimModuleSyntax": true,
  "isolatedModules": true,
  "skipLibCheck": true,
  "rootDir": "./src",
  "outDir": "./dist"
}
```

Other generated compiler options are retained.

### Current `server/src/index.ts`

```typescript
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to SpendWise AI API!");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

### How to run the backend

Navigate to the server directory:

```bash
cd server
```

Start the development server:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000/
```

Expected response:

```text
Welcome to SpendWise AI API!
```

**Status:** The first Express GET endpoint has been successfully tested in the browser.

## 6. Current Learning Stage

The current focus is learning backend development using Node.js, Express, and TypeScript.

### Concepts already covered

- Node.js and npm.
- CommonJS versus ES Modules.
- Express application initialization.
- HTTP server and port.
- GET and POST HTTP methods.
- Express routes.
- Request (`req`) and response (`res`) objects.
- TypeScript configuration.
- `rootDir` and `outDir`.
- Middleware fundamentals.
- Middleware parameters: `req`, `res`, and `next`.
- Purpose of `next()` in the Express request lifecycle.

### Current topic

**Express Middleware**

Middleware has been explained conceptually, including:

- What middleware is.
- How middleware fits into the request lifecycle.
- How `app.use()` works.
- The purpose of `next()`.
- Why `express.json()` is required to parse JSON request bodies.

A practical request-logging middleware exercise was suggested but has not yet been confirmed as completed.

## 7. Next Development Steps

Continue from the current stage. Do not skip ahead.

### Immediate next steps

1. Complete the request-logging middleware exercise.
2. Understand middleware execution order.
3. Implement `express.json()`.
4. Understand `req.body`.
5. Create a POST endpoint.
6. Test GET and POST endpoints using an API testing tool.
7. Understand Express error handling.
8. Organize backend code into separate files.

### Backend development roadmap

**Phase 1 — Express fundamentals**
- Middleware.
- Routing.
- Request and response handling.
- HTTP methods.
- Status codes.
- Error handling.

**Phase 2 — Backend architecture**
- Routes.
- Controllers.
- Services.
- Middleware.
- Configuration.
- Types and interfaces.

**Phase 3 — Database**
- MongoDB setup.
- Mongoose.
- Database connection.
- Expense schema and model.
- CRUD operations.

**Phase 4 — Frontend and backend integration**
- Connect React to Express APIs.
- Fetch expenses.
- Create expenses.
- Update expenses.
- Delete expenses.
- Handle loading and errors.

**Phase 5 — Authentication**
- User registration.
- Login.
- Password hashing.
- JWT authentication.
- Protected routes.

**Phase 6 — Finance features**
- Categories.
- Income tracking.
- Budgets.
- Monthly reports.
- Analytics and visualizations.

**Phase 7 — AI integration**
- Natural-language expense entry.
- AI transaction categorization.
- Controlled function/tool calling.
- Spending insights.
- Receipt extraction.
- Financial forecasting.

AI features should be introduced only after the regular application and backend functionality are established.

## 8. Important Development Principles

The application should be developed incrementally.

Build one feature end-to-end, understand it, test it, and then move forward.

Avoid implementing too many features simultaneously.

The long-term objective is to understand how a real-world full-stack application is designed and implemented, not simply to produce working code.

## 9. Instructions for Continuing in a New ChatGPT Conversation

Please continue helping me develop SpendWise AI using the information in this README.

**Important: Follow my learning style.**

I am building this project to learn full-stack development deeply.

Please follow these rules:

1. Teach me one step at a time.
2. Do not provide huge code dumps.
3. Explain the purpose of a concept before asking me to implement it.
4. Explain code line by line when introducing something new.
5. Give me small practical tasks.
6. Let me write the code myself.
7. Review my implementation before moving forward.
8. Correct mistakes and explain why they are mistakes.
9. Ask questions to verify my understanding.
10. Do not jump to advanced concepts before establishing the fundamentals.

I already understand JavaScript modules, Promises, async/await, and common array methods such as `map`, `filter`, and `reduce`.

I have experience working with Java as well, but the current implementation should remain Node.js + Express + TypeScript.

**Current exact stopping point:**

The Express server is running successfully on port 5000, and the GET `/` endpoint works.

We have just learned the fundamentals of Express middleware. The next task is to implement and test request-logging middleware in `server/src/index.ts`.

Please resume from this exact point. Do not restart the project setup or repeat concepts already covered.

The goal is to build SpendWise AI together while helping me become a confident full-stack MERN + AI developer.