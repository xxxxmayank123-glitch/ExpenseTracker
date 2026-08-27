import { useState, useEffect } from "react";
import axios from "axios";
import "./ExpenseForm.css";

function ExpenseForm({
  editExpense,
  setEditExpense,
  refreshData,
}) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    if (editExpense) {
      setTitle(editExpense.title);
      setAmount(editExpense.amount);
      setCategory(editExpense.category);
      setDate(
        editExpense.date
          ? editExpense.date.substring(0, 10)
          : ""
      );
      setEditId(editExpense._id);
    }
  }, [editExpense]);

  const clearForm = () => {
    setTitle("");
    setAmount("");
    setCategory("");
    setDate("");
    setEditId(null);
    setEditExpense(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(
          `http://localhost:5000/api/expenses/${editId}`,
          {
            title,
            amount,
            category,
            date,
          }
        );

        alert("Expense Updated Successfully!");
      } else {
        await axios.post(
          "http://localhost:5000/api/expenses",
          {
            title,
            amount,
            category,
            date,
          }
        );

        alert("Expense Added Successfully!");
      }

      clearForm();

      if (refreshData) {
        refreshData();
      }

    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="form-container">

      <h2>
        {editId ? "Edit Expense" : "Add New Expense"}
      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <button type="submit">
          {editId ? "Update Expense" : "Add Expense"}
        </button>

      </form>

    </div>
  );
}

export default ExpenseForm;