// src/Components/ExpenseList.jsx
import React from "react";

function ExpenseList({ expenses, onEdit, onDelete }) {
  return (
    <section className="expense-list">
      {/* Heading that Cypress is looking for */}
      <h2>Transactions</h2>

      {(!expenses || expenses.length === 0) ? (
        <p>No expenses added yet.</p>
      ) : (
        <ul>
          {expenses.map((exp) => (
            <li key={exp.id} className="expense-item">
              <div className="expense-main">
                <strong>{exp.title}</strong>{" "}
                <span>₹{Number(exp.price).toFixed(2)}</span>
              </div>
              <div className="expense-meta">
                <span>{exp.category}</span>
                <span>{exp.date}</span>
              </div>
              <div className="expense-actions-row">
                <button
                  type="button"
                  onClick={() => onEdit(exp)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(exp.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ExpenseList;