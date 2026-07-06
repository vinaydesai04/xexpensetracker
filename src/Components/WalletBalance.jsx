// src/Components/WalletBalance.jsx
import React from "react";

function WalletBalance({ balance, onAddIncome }) {
  return (
    <section className="wallet-balance">
      <h2>Wallet</h2>
      <p>Wallet Balance: ${balance.toFixed(2)}</p>

      <button
        type="button"
        onClick={onAddIncome}
      >
        + Add Income
      </button>
    </section>
  );
}

export default WalletBalance;