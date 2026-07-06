// src/Components/ExpenseTrendsChart.jsx
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function ExpenseTrendsChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="chart-card">
        <h2>Top Expenses</h2>
        <p>No expenses to display.</p>
      </div>
    );
  }

  return (
    <div className="chart-card">
      <h2>Expense Trends</h2>
      <ResponsiveContainer width="100%" height={260}>
      <BarChart layout="vertical" data={data}>
        <XAxis type="number" hide /> {/* Hide the bottom numbers to match screenshot */}
        <YAxis dataKey="name" type="category" />
        <Tooltip />
        <Bar dataKey="value" fill="#8884d8" barSize={20} />
      </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ExpenseTrendsChart;