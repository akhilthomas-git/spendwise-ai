import React, { useState } from "react";

type Expense = {
  id: string;
  description: string;
  amount: number;
};

const App = () => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [editingExpenseID, setEditingExpenseId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!description.trim() || Number(amount) <= 0) {
      return;
    }

    if (editingExpenseID) {
      setExpenses((prev) =>
        prev.map((expense) =>
          expense.id === editingExpenseID
            ? {
                ...expense,
                description,
                amount: Number(amount),
              }
            : expense,
        ),
      );

      setEditingExpenseId(null);
    } else {
      const expense: Expense = {
        id: crypto.randomUUID(),
        description,
        amount: Number(amount),
      };
      setExpenses((previousState) => [...previousState, expense]);
    }
    setDescription("");
    setAmount("");
  };

  const total = expenses.reduce(
    (sum, expense) => (sum = sum + expense.amount),
    0,
  );

  const handleDeleteExpense = (id: string) => {
    setExpenses((previousState) =>
      previousState.filter((expense) => expense.id !== id),
    );
    if (editingExpenseID === id) {
      setEditingExpenseId(null);
      setDescription("");
      setAmount("");
    }
  };

  const handleEditButton = (expense: Expense) => {
    setDescription(expense.description);
    setAmount(String(expense.amount));
    setEditingExpenseId(expense.id);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <p>Description</p>
        <input
          type="text"
          value={description}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setDescription(e.target.value)
          }
        />
        <p>Amount</p>
        <input
          type="number"
          value={amount}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setAmount(e.target.value)
          }
        />
        <button type="submit">
          {editingExpenseID ? "Update Expense" : "Add Expense"}
        </button>
      </form>

      <div>
        {expenses.map((expense) => (
          <div key={expense.id}>
            {/* <p>{expense.id}</p> */}
            <p>{expense.description}</p>
            <p>₹{expense.amount}</p>
            <button onClick={() => handleEditButton(expense)}>Edit</button>
            <button onClick={() => handleDeleteExpense(expense.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
      <div>Total: {total}</div>
    </div>
  );
};

export default App;
