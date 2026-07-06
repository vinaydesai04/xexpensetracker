// src/Components/ExpenseActions.jsx
import React from "react";

function ExpenseActions({ expenses = [], onAddExpense }) {
  const total = expenses.reduce(
    (sum, exp) => sum + (Number(exp.price) || 0),
    0
  );

  return (
    <section className="expense-actions">
      <h2>Expenses</h2>
      <p>Total Expenses: ${total.toFixed(2)}</p>

      <button type="button" onClick={onAddExpense}>
        + Add Expense
      </button>
    </section>
  );
}

export default ExpenseActions;