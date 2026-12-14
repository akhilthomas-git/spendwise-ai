# 💰 SpendWise AI

### Your Personal Finance Assistant, Powered by AI

**SpendWise AI** is an intelligent personal finance management application built with the MERN stack and TypeScript. It aims to go beyond traditional expense tracking by combining financial management with AI-powered insights and natural-language interactions.

Track your expenses, understand your spending habits, manage budgets, and eventually interact with your finances using natural language.

---

## ✨ Project Vision

Managing money shouldn't be complicated.

SpendWise AI aims to provide a smarter way to manage personal finances through an intuitive interface and an intelligent AI assistant.

The long-term vision is to build an application that can:

- Track daily expenses and income.
- Automatically categorize transactions.
- Monitor budgets and spending limits.
- Analyze financial habits and spending patterns.
- Understand natural-language expense instructions.
- Generate personalized financial insights.
- Extract transaction details from receipts.
- Help users make better financial decisions.

## 🚀 Features

### Currently Implemented

- [x] React + TypeScript frontend setup.
- [x] Expense creation, editing, and deletion on the frontend.
- [x] Controlled form inputs and validation.
- [x] Expense total calculation.
- [x] Express + TypeScript backend.
- [x] Modular backend architecture.
- [x] MongoDB database integration using Mongoose.
- [x] Expense schema and model.
- [x] Create expense API.
- [x] Retrieve all expenses API.
- [x] Request validation middleware.
- [x] Centralized error-handling middleware.
- [x] Mongoose validation and CastError handling.
- [x] MongoDB duplicate-key error handling.

### Planned Features

- [ ] Update and delete expense APIs.
- [ ] Connect React frontend to backend APIs.
- [ ] User authentication and authorization.
- [ ] Income management.
- [ ] Budget management.
- [ ] Monthly and yearly financial reports.
- [ ] Interactive spending analytics.
- [ ] AI-powered expense categorization.
- [ ] Natural-language expense entry.
- [ ] Receipt scanning and data extraction.
- [ ] AI-powered financial insights.
- [ ] Spending forecasts.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Node.js, Express.js, TypeScript |
| Database | MongoDB |
| ODM | Mongoose |
| Development | npm, tsx |
| AI (Planned) | LLMs, Function Calling, AI Agents |
| Version Control | Git, GitHub |

---

## 📁 Project Structure

The application follows a modular architecture to maintain separation of concerns and make future development easier.

```text
spendwise-ai/
│
├── client/                       # React frontend
│   ├── src/
│   └── ...
│
├── server/                       # Node.js backend
│   ├── src/
│   │   ├── config/               # Database configuration
│   │   ├── controllers/          # Request handlers
│   │   ├── middleware/           # Custom Express middleware
│   │   ├── models/               # Mongoose models
│   │   ├── routes/               # API routes
│   │   ├── services/             # Business logic
│   │   ├── types/                # TypeScript interfaces
│   │   └── index.ts              # Application entry point
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── docs/                         # Project documentation
│
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git
- MongoDB (local installation or Docker)

### 1. Clone the repository

```bash
git clone https://github.com/akhilthomas-git/spendwise-ai.git

cd spendwise-ai
```

### 2. Set up the backend

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

### 3. Configure MongoDB

Make sure your MongoDB instance is running.

The current local development configuration uses:

```text
mongodb://127.0.0.1:27017/spendwise
```

Update the connection configuration if your MongoDB instance uses a different connection string.

### 4. Start the backend

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

### 5. Start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Vite will display the local frontend URL in your terminal.

---

## 🔌 API Documentation

**Base URL**

```text
http://localhost:5000/api/v1
```

### Expense APIs

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/expenses` | Retrieve all expenses | Implemented |
| POST | `/expenses` | Create an expense | Implemented |
| PUT | `/expenses/:id` | Update an expense | Planned |
| DELETE | `/expenses/:id` | Delete an expense | Planned |

### Create Expense

**POST** `/api/v1/expenses`

Request body:

```json
{
  "title": "Lunch",
  "amount": 250,
  "category": "Food",
  "date": "2026-12-14"
}
```

Successful response:

```json
{
  "success": true,
  "message": "Expense added successfully",
  "data": {
    "id": "your-expense-id",
    "title": "Lunch",
    "amount": 250,
    "category": "Food",
    "date": "2026-12-14",
    "createdAt": "2026-12-14T08:23:42.370Z",
    "updatedAt": "2026-12-14T08:23:42.370Z"
  }
}
```

### Retrieve Expenses

**GET** `/api/v1/expenses`

Returns all saved expenses from MongoDB.

---

## 🏗️ Backend Architecture

The backend follows a layered architecture to separate responsibilities.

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
| Middleware | Request validation, logging, error handling |
| Controllers | Handle HTTP requests and responses |
| Services | Contain application business logic |
| Models | Define database schemas |
| Types | Maintain TypeScript interfaces |
| Config | Manage database and application configuration |

### Error Handling

A centralized Express error handler handles:

- Mongoose validation errors.
- Mongoose CastErrors.
- MongoDB duplicate-key errors.
- Unexpected application errors.

The goal is to maintain consistent API error responses without exposing internal database details.

---

## 🗺️ Development Roadmap

The project is being developed incrementally, with each feature implemented and tested before moving to the next stage.

| Phase | Description | Status |
|---|---|---|
| 1 | Frontend foundations | Completed |
| 2 | Express and TypeScript fundamentals | Completed |
| 3 | MongoDB and Mongoose integration | Completed |
| 4 | Expense CRUD APIs | In Progress |
| 5 | Frontend and backend integration | Upcoming |
| 6 | Authentication and authorization | Upcoming |
| 7 | Income and budget management | Upcoming |
| 8 | Analytics and financial reports | Upcoming |
| 9 | AI integration | Upcoming |
| 10 | Testing, optimization and deployment | Upcoming |

---

## 🤖 AI Integration — Future Direction

AI is a central part of the long-term vision for SpendWise AI.

Planned capabilities include:

**Natural-Language Expense Entry**

Users should eventually be able to say:

> "I spent 350 rupees on dinner yesterday."

The AI should understand the instruction, extract the transaction details, and invoke the appropriate expense-creation functionality after validating the information.

**Intelligent Categorization**

Automatically suggest categories based on transaction descriptions.

**Financial Insights**

Answer questions such as:

- How much did I spend on food this month?
- Which category consumes most of my budget?
- How much did I save compared to last month?
- What are my biggest spending patterns?

**AI Financial Assistant**

Build an assistant that understands a user's financial history and provides useful, context-aware spending insights.

---

## 🎯 Development Philosophy

SpendWise AI is being built as a learning-driven engineering project.

The development approach focuses on:

- Understanding concepts before implementing them.
- Writing clean, maintainable TypeScript.
- Following separation of concerns.
- Building features incrementally.
- Testing APIs and database operations.
- Applying real-world backend architecture.
- Introducing AI only after establishing reliable core application functionality.

The goal is not just to build an expense tracker, but to understand how to design and develop a production-oriented full-stack AI application.

---

## 📌 Project Status

**Active Development**

SpendWise AI is currently in its backend development stage. The initial frontend expense tracker is functional, and the backend supports expense creation and retrieval using MongoDB.

AI capabilities, authentication, budgeting, analytics, and deployment are part of the upcoming development roadmap.

---

## 👨‍💻 Author

**Akhil Thomas**

Full-Stack Developer | MERN Stack | TypeScript | AI Engineering

GitHub: [akhilthomas-git](https://github.com/akhilthomas-git)

---

⭐ If you find this project interesting, feel free to explore the repository and follow its development journey.# 💰 SpendWise AI

### Your Personal Finance Assistant, Powered by AI

**SpendWise AI** is an intelligent personal finance management application built with the MERN stack and TypeScript. It aims to go beyond traditional expense tracking by combining financial management with AI-powered insights and natural-language interactions.

Track your expenses, understand your spending habits, manage budgets, and eventually interact with your finances using natural language.

---

## ✨ Project Vision

Managing money shouldn't be complicated.

SpendWise AI aims to provide a smarter way to manage personal finances through an intuitive interface and an intelligent AI assistant.

The long-term vision is to build an application that can:

- Track daily expenses and income.
- Automatically categorize transactions.
- Monitor budgets and spending limits.
- Analyze financial habits and spending patterns.
- Understand natural-language expense instructions.
- Generate personalized financial insights.
- Extract transaction details from receipts.
- Help users make better financial decisions.

## 🚀 Features

### Currently Implemented

- [x] React + TypeScript frontend setup.
- [x] Expense creation, editing, and deletion on the frontend.
- [x] Controlled form inputs and validation.
- [x] Expense total calculation.
- [x] Express + TypeScript backend.
- [x] Modular backend architecture.
- [x] MongoDB database integration using Mongoose.
- [x] Expense schema and model.
- [x] Create expense API.
- [x] Retrieve all expenses API.
- [x] Request validation middleware.
- [x] Centralized error-handling middleware.
- [x] Mongoose validation and CastError handling.
- [x] MongoDB duplicate-key error handling.

### Planned Features

- [ ] Update and delete expense APIs.
- [ ] Connect React frontend to backend APIs.
- [ ] User authentication and authorization.
- [ ] Income management.
- [ ] Budget management.
- [ ] Monthly and yearly financial reports.
- [ ] Interactive spending analytics.
- [ ] AI-powered expense categorization.
- [ ] Natural-language expense entry.
- [ ] Receipt scanning and data extraction.
- [ ] AI-powered financial insights.
- [ ] Spending forecasts.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Node.js, Express.js, TypeScript |
| Database | MongoDB |
| ODM | Mongoose |
| Development | npm, tsx |
| AI (Planned) | LLMs, Function Calling, AI Agents |
| Version Control | Git, GitHub |

---

## 📁 Project Structure

The application follows a modular architecture to maintain separation of concerns and make future development easier.

```text
spendwise-ai/
│
├── client/                       # React frontend
│   ├── src/
│   └── ...
│
├── server/                       # Node.js backend
│   ├── src/
│   │   ├── config/               # Database configuration
│   │   ├── controllers/          # Request handlers
│   │   ├── middleware/           # Custom Express middleware
│   │   ├── models/               # Mongoose models
│   │   ├── routes/               # API routes
│   │   ├── services/             # Business logic
│   │   ├── types/                # TypeScript interfaces
│   │   └── index.ts              # Application entry point
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── docs/                         # Project documentation
│
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git
- MongoDB (local installation or Docker)

### 1. Clone the repository

```bash
git clone https://github.com/akhilthomas-git/spendwise-ai.git

cd spendwise-ai
```

### 2. Set up the backend

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

### 3. Configure MongoDB

Make sure your MongoDB instance is running.

The current local development configuration uses:

```text
mongodb://127.0.0.1:27017/spendwise
```

Update the connection configuration if your MongoDB instance uses a different connection string.

### 4. Start the backend

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

### 5. Start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Vite will display the local frontend URL in your terminal.

---

## 🔌 API Documentation

**Base URL**

```text
http://localhost:5000/api/v1
```

### Expense APIs

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/expenses` | Retrieve all expenses | Implemented |
| POST | `/expenses` | Create an expense | Implemented |
| PUT | `/expenses/:id` | Update an expense | Planned |
| DELETE | `/expenses/:id` | Delete an expense | Planned |

### Create Expense

**POST** `/api/v1/expenses`

Request body:

```json
{
  "title": "Lunch",
  "amount": 250,
  "category": "Food",
  "date": "2026-12-14"
}
```

Successful response:

```json
{
  "success": true,
  "message": "Expense added successfully",
  "data": {
    "id": "your-expense-id",
    "title": "Lunch",
    "amount": 250,
    "category": "Food",
    "date": "2026-12-14",
    "createdAt": "2026-12-14T08:23:42.370Z",
    "updatedAt": "2026-12-14T08:23:42.370Z"
  }
}
```

### Retrieve Expenses

**GET** `/api/v1/expenses`

Returns all saved expenses from MongoDB.

---

## 🏗️ Backend Architecture

The backend follows a layered architecture to separate responsibilities.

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
| Middleware | Request validation, logging, error handling |
| Controllers | Handle HTTP requests and responses |
| Services | Contain application business logic |
| Models | Define database schemas |
| Types | Maintain TypeScript interfaces |
| Config | Manage database and application configuration |

### Error Handling

A centralized Express error handler handles:

- Mongoose validation errors.
- Mongoose CastErrors.
- MongoDB duplicate-key errors.
- Unexpected application errors.

The goal is to maintain consistent API error responses without exposing internal database details.

---

## 🗺️ Development Roadmap

The project is being developed incrementally, with each feature implemented and tested before moving to the next stage.

| Phase | Description | Status |
|---|---|---|
| 1 | Frontend foundations | Completed |
| 2 | Express and TypeScript fundamentals | Completed |
| 3 | MongoDB and Mongoose integration | Completed |
| 4 | Expense CRUD APIs | In Progress |
| 5 | Frontend and backend integration | Upcoming |
| 6 | Authentication and authorization | Upcoming |
| 7 | Income and budget management | Upcoming |
| 8 | Analytics and financial reports | Upcoming |
| 9 | AI integration | Upcoming |
| 10 | Testing, optimization and deployment | Upcoming |

---

## 🤖 AI Integration — Future Direction

AI is a central part of the long-term vision for SpendWise AI.

Planned capabilities include:

**Natural-Language Expense Entry**

Users should eventually be able to say:

> "I spent 350 rupees on dinner yesterday."

The AI should understand the instruction, extract the transaction details, and invoke the appropriate expense-creation functionality after validating the information.

**Intelligent Categorization**

Automatically suggest categories based on transaction descriptions.

**Financial Insights**

Answer questions such as:

- How much did I spend on food this month?
- Which category consumes most of my budget?
- How much did I save compared to last month?
- What are my biggest spending patterns?

**AI Financial Assistant**

Build an assistant that understands a user's financial history and provides useful, context-aware spending insights.

---

## 🎯 Development Philosophy

SpendWise AI is being built as a learning-driven engineering project.

The development approach focuses on:

- Understanding concepts before implementing them.
- Writing clean, maintainable TypeScript.
- Following separation of concerns.
- Building features incrementally.
- Testing APIs and database operations.
- Applying real-world backend architecture.
- Introducing AI only after establishing reliable core application functionality.

The goal is not just to build an expense tracker, but to understand how to design and develop a production-oriented full-stack AI application.

---

## 📌 Project Status

**Active Development**

SpendWise AI is currently in its backend development stage. The initial frontend expense tracker is functional, and the backend supports expense creation and retrieval using MongoDB.

AI capabilities, authentication, budgeting, analytics, and deployment are part of the upcoming development roadmap.

---

## 👨‍💻 Author

**Akhil Thomas**

Full-Stack Developer | MERN Stack | TypeScript | AI Engineering

GitHub: [akhilthomas-git](https://github.com/akhilthomas-git)

---

⭐ If you find this project interesting, feel free to explore the repository and follow its development journey.