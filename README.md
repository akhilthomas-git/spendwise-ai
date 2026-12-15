# SpendWise AI

SpendWise AI is a learning project for building a personal expense tracker with the MERN stack and TypeScript. The long-term plan includes AI-assisted expense entry and financial insights.

## Current status

| Area | Current state |
|---|---|
| Frontend | React, TypeScript and Vite are set up. The current app is a small UI scaffold; it is not connected to the API. |
| Backend | Express and TypeScript expose all four expense CRUD operations. |
| Database | MongoDB is accessed through Mongoose. The local connection URL is currently in `server/src/config/database.ts`. |
| CORS | The server allows the Vite development origin `http://localhost:5173`. |
| AI | Planned only. There is no AI provider or AI endpoint in the current code. |

The backend is ready for the next learning milestone: understanding the existing CORS setup, then connecting the React app to one API operation at a time.

## Project structure

~~~text
spendwise-ai/
├── client/                     # React + TypeScript + Vite
│   └── src/
│       ├── components/         # UI components
│       ├── context/            # React context
│       ├── services/           # Frontend API layer (not implemented yet)
│       └── App.tsx
├── server/                     # Express + TypeScript API
│   └── src/
│       ├── config/             # MongoDB connection
│       ├── controllers/        # HTTP request and response handling
│       ├── middleware/         # Logging, validation, error handling
│       ├── models/             # Mongoose schemas
│       ├── routes/             # API endpoints
│       ├── services/           # Database operations and business logic
│       └── types/              # TypeScript types
└── docs/
    ├── API_DOCUMENTATION.md
    └── DEVELOPMENT_CONTEXT.md
~~~

## Run locally

Prerequisites: Node.js, npm, and a running MongoDB instance at `mongodb://127.0.0.1:27017/spendwise`.

Start the backend in one terminal:

~~~sh
cd server
npm install
npm run dev
~~~

Start the frontend in a second terminal:

~~~sh
cd client
npm install
npm run dev
~~~

The API listens on `http://localhost:5000`. Vite prints the frontend URL when it starts; the current CORS configuration expects `http://localhost:5173`. If Vite selects another port, update the allowed origin in `server/src/index.ts`.

## Expense API

Base URL: `http://localhost:5000/api/v1`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/expenses` | Retrieve all expenses |
| POST | `/expenses` | Create an expense |
| PUT | `/expenses/:id` | Replace an expense's fields |
| DELETE | `/expenses/:id` | Delete an expense |

The API validates expense title, amount, category and date. PUT currently expects all four fields. See [API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md) for request examples, response shapes and error codes.

## Request flow

A browser request passes through Express middleware, reaches an expense route, and then runs validation where applicable. The controller handles the HTTP response; the service uses the Mongoose model to read or write MongoDB. The API returns JSON to the caller.

CORS allows browser code served from the configured frontend origin to read API responses. It does not authenticate users or authorize access to expense records.

## Learning roadmap

1. Understand the configured CORS origin and middleware order.
2. Use Fetch to retrieve expenses and learn loading and error states.
3. Add create, update and delete requests one at a time.
4. Add authentication and make expenses belong to a user.
5. Build budgets, reports and analytics.
6. Add AI features after the normal data flow is reliable.

For natural-language expense entry, the server should treat AI output as a suggestion, validate it with the same rules as a regular request, and require the user to confirm before saving. Keep provider credentials on the server.

## Current limitations

- The React app is not connected to the backend yet.
- The API has no authentication or per-user data ownership; GET currently returns all expenses in the database.
- The MongoDB URL and server port are local development settings, not environment-based configuration.
- AI, budgets, income tracking and analytics are not implemented.

## Project notes

- [Development and learning context](docs/DEVELOPMENT_CONTEXT.md)
- [REST API documentation](docs/API_DOCUMENTATION.md)

**Author:** Akhil Thomas

**GitHub:** [akhilthomas-git](https://github.com/akhilthomas-git)
