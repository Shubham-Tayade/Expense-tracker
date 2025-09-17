const BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

async function fetchExpenses() {
  const res = await fetch(`${BASE}/api/expenses`);
  if (!res.ok) throw new Error("Failed to fetch expenses");
  return res.json();
}

async function createExpense(payload) {
  const res = await fetch(`${BASE}/api/expenses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to create expense");
  return res.json();
}

async function deleteExpense(id) {
  const res = await fetch(`${BASE}/api/expenses/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete expense");
  return res.json();
}

export default { fetchExpenses, createExpense, deleteExpense };
