import React from "react";

const ExpenseList = ({ expenses }) => {
  return (
    <div className="mt-4">
      <h2 className="text-lg font-semibold mb-2">Expenses</h2>
      <ul className="space-y-2">
        {expenses.map((exp, idx) => (
          <li
            key={idx}
            className="flex justify-between bg-white shadow p-2 rounded"
          >
            <span>{exp.title}</span>
            <span className="font-bold">₹{exp.amount}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExpenseList;
