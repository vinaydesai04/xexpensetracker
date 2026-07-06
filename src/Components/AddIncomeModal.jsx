// src/Components/AddIncomeModal.jsx
import React, { useEffect, useState } from "react";

function AddIncomeModal({ isOpen, onClose, onAddIncome }) {
  const [amount, setAmount] = useState("");

  // Clear the input whenever the modal is opened
  useEffect(() => {
    if (isOpen) {
      setAmount("");
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = Number(amount);

    if (!num || num <= 0) {
      alert("Please enter a valid income amount");
      return;
    }

    onAddIncome(num);  // update wallet balance in App
    onClose();         // close modal after success
  };

  // Do not render anything if modal is closed
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Add Income</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            placeholder="Income Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <div className="modal-actions">
            <button type="submit">Add Balance</button>
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddIncomeModal;