import React from "react";

const Summary = ({ expenses }) => {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="mt-4 p-4 bg-green-100 rounded shadow">
      <h2 className="text-lg font-semibold">Summary</h2>
      <p className="text-xl font-bold">Total: ₹{total}</p>
    </div>
  );
};

export default Summary;
