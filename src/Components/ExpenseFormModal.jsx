// src/Components/ExpenseFormModal.jsx
import React, { useEffect, useState } from "react";

function ExpenseFormModal({ isOpen, onClose, onSubmit, initialData }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  // When modal opens or initialData changes, pre-fill for edit
  useEffect(() => {
    if (isOpen) {
      setTitle(initialData?.title || "");
      setPrice(initialData?.price || "");
      setCategory(initialData?.category || "");
      setDate(initialData?.date || "");
    }
  }, [isOpen, initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const amount = Number(price);

    // basic validation
    if (!title || !category || !date || !amount || amount <= 0) {
      alert("Please fill all fields with valid values");
      return;
    }

    onSubmit({
      title,
      price: amount,
      category,
      date,
    });

    onClose(); // close modal after successful submit
  };

  if (!isOpen) {
    return null;
  }

  const isEditing = Boolean(initialData);

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{isEditing ? "Edit Expense" : "Add Expense"}</h2>
        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className="form-row">
            <label>Title</label>
            <input
              name="title"
              type="text"
              placeholder="Expense title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Price */}
          <div className="form-row">
            <label>Price</label>
            <input
              name="price"
              type="number"
              placeholder="Expense amount"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>

          {/* Category */}
          <div className="form-row">
            <label>Category</label>
            <select
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select category</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Entertainment">Entertainment</option> {/* NEW */}
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Date */}
          <div className="form-row">
            <label>Date</label>
            <input
              name="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button type="submit">
              {isEditing ? "Save Changes" : "Add Expense"}
            </button>
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ExpenseFormModal;