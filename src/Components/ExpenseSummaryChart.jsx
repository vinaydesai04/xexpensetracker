// src/Components/ExpenseSummaryChart.jsx
import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ['#A000FF', '#FF9304', '#FDE006', '#82ca9d'];

function ExpenseSummaryChart({ data }) {
  // handle empty data
  if (!data || data.length === 0) {
    return (
      <div className="chart-card">
        <h2>Expense Summary</h2>
        <p>No expenses to display.</p>
      </div>
    );
  }

  return (
    <div className="chart-card">
      <h2>Expense Summary</h2>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={90}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ExpenseSummaryChart;