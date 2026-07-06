// src/App.jsx
import React, { useEffect, useState } from "react";

import WalletBalance from "./Components/WalletBalance";
import AddIncomeModal from "./Components/AddIncomeModal";
import ExpenseActions from "./Components/ExpenseActions";
import ExpenseFormModal from "./Components/ExpenseFormModal";
import ExpenseList from "./Components/ExpenseList";
import ExpenseSummaryChart from "./Components/ExpenseSummaryChart";
import ExpenseTrendsChart from "./Components/ExpenseTrendsChart";

function App() {
  // wallet balance (default 5000, persisted)
  const [walletBalance, setWalletBalance] = useState(() => {
    const saved = localStorage.getItem("walletBalance");
    return saved ? Number(saved) : 5000;
  });

  // expenses list, persisted with key 'expenses'
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [isIncomeModalOpen, setIsIncomeModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  // persist to localStorage
  useEffect(() => {
    localStorage.setItem("walletBalance", walletBalance);
  }, [walletBalance]);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Add Income
  const handleAddIncome = (amount) => {
    const num = Number(amount);
    if (!num || num <= 0) return;
    setWalletBalance((prev) => prev + num);
  };

  // Add / Edit Expense
  const handleAddOrEditExpense = (expenseData) => {
    const amount = Number(expenseData.price);
    if (!amount || amount <= 0) return;

    if (editingExpense) {
      // edit flow
      const oldAmount = Number(editingExpense.price);
      const diff = amount - oldAmount;

      if (diff > 0 && diff > walletBalance) {
        alert("Insufficient wallet balance for updated amount");
        return;
      }

      setExpenses((prev) =>
        prev.map((exp) =>
          exp.id === editingExpense.id ? { ...editingExpense, ...expenseData } : exp
        )
      );

      setWalletBalance((prev) => prev - diff);
      setEditingExpense(null);
    } else {
      // add flow
      if (amount > walletBalance) {
        alert("Insufficient wallet balance");
        return;
      }

      const newExpense = {
        id: Date.now(),
        ...expenseData,
      };
      setExpenses((prev) => [...prev, newExpense]);
      setWalletBalance((prev) => prev - amount);
    }
  };

  // Delete Expense
  const handleDeleteExpense = (id) => {
    setExpenses((prev) => {
      const exp = prev.find((e) => e.id === id);
      if (!exp) return prev;
      const amount = Number(exp.price);
      setWalletBalance((wb) => wb + amount);
      return prev.filter((e) => e.id !== id);
    });
  };

  // chart data (category totals)
  const categoryTotals = expenses.reduce((acc, exp) => {
    const key = exp.category || "Other";
    const amount = Number(exp.price) || 0;
    acc[key] = (acc[key] || 0) + amount;
    return acc;
  }, {});

  const chartData = Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value,
  }));

  // src/App.jsx (inside return)

return (
  <div className="app">
    <h1>Expense Tracker</h1>

    {/* Top Section: Summaries & Analytics */}
    <section className="top-section">
      {/* Wallet Balance Card */}
      <div className="card wallet-card">
        <WalletBalance
          balance={walletBalance}
          onAddIncome={() => setIsIncomeModalOpen(true)}
        />
      </div>

      {/* Expenses Card (total + Add Expense) */}
      <div className="card expenses-card">
        <ExpenseActions
          expenses={expenses}
          onAddExpense={() => {
            setEditingExpense(null);
            setIsExpenseModalOpen(true);
          }}
        />
      </div>

      {/* Expense Summary (pie chart) aligned right */}
      <div className="card summary-card">
        <ExpenseSummaryChart data={chartData} />
      </div>
    </section>

    {/* Bottom Section: Transactions & Trends */}
    <section className="bottom-section">
      {/* Recent Transactions (left column) */}
      <div className="bottom-left">
        <ExpenseList
          expenses={expenses}
          onEdit={(exp) => {
            setEditingExpense(exp);
            setIsExpenseModalOpen(true);
          }}
          onDelete={handleDeleteExpense}
        />
      </div>

      {/* Expense Trends / Top Expenses (right column) */}
      <div className="bottom-right">
        <ExpenseTrendsChart data={chartData} />
      </div>
    </section>

    {/* Modals */}
    <AddIncomeModal
      isOpen={isIncomeModalOpen}
      onClose={() => setIsIncomeModalOpen(false)}
      onAddIncome={handleAddIncome}
    />

    <ExpenseFormModal
      isOpen={isExpenseModalOpen}
      onClose={() => {
        setIsExpenseModalOpen(false);
        setEditingExpense(null);
      }}
      initialData={editingExpense}
      onSubmit={handleAddOrEditExpense}
    />
  </div>
);
}

export default App;