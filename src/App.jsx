import React, { useState } from "react";
import AddExpense from "./components/AddExpense";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";

export default function App() {
  const [expenses, setExpenses] = useState([]);

  function handleAdd(expense) {
    // create new expense with random id
    const newExpense = {
      _id: Date.now().toString(),
      title: expense.title,
      amount: parseFloat(expense.amount),
    };
    setExpenses((prev) => [newExpense, ...prev]);
  }

  function handleDelete(id) {
    if (!window.confirm("Delete this expense?")) return;
    setExpenses((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Expense Tracker</h1>
        <AddExpense onAdd={handleAdd} />
        <Summary expenses={expenses} />
        <ExpenseList expenses={expenses} onDelete={handleDelete} />
      </div>
    </div>
  );
}
