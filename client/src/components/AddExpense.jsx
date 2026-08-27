import { useState, useEffect } from "react";
import API from "../api/axios";

function AddExpense({
  refreshExpenses,
  editExpense,
  setEditExpense,
}) {

  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
  });


  useEffect(() => {
    console.log("AddExpense received:", editExpense);

    if (editExpense) {
      setExpense({
        title: editExpense.title,
        amount: editExpense.amount,
        category: editExpense.category,
        date: editExpense.date || "",
      });
    }
  }, [editExpense]);


  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      if (editExpense) {

        await API.put(`/expenses/${editExpense._id}`, expense);

        alert("Expense Updated Successfully");

        setEditExpense(null);

      } else {

        await API.post("/expenses", expense);

        alert("Expense Added Successfully");

      }


      setExpense({
        title: "",
        amount: "",
        category: "",
        date: "",
      });


      refreshExpenses();


    } catch (error) {
      console.log(error);
    }
  };


  return (
    <div className="card shadow p-3">

      <h3 className="text-center mb-3">
        {editExpense ? "Edit Expense" : "Add Expense"}
      </h3>


      <form onSubmit={handleSubmit}>


        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Expense Title"
            name="title"
            value={expense.title}
            onChange={handleChange}
            required
          />
        </div>


        <div className="mb-3">
          <input
            type="number"
            className="form-control"
            placeholder="Amount"
            name="amount"
            value={expense.amount}
            onChange={handleChange}
            required
          />
        </div>


        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Category"
            name="category"
            value={expense.category}
            onChange={handleChange}
            required
          />
        </div>


        {/* Date Field Added */}
        <div className="mb-3">
          <input
            type="date"
            className="form-control"
            name="date"
            value={expense.date}
            onChange={handleChange}
            required
          />
        </div>


        <button className="btn btn-primary w-100">

          {editExpense ? "Update Expense" : "Add Expense"}

        </button>


      </form>


    </div>
  );
}

export default AddExpense;