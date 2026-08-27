import { useEffect, useState } from "react";
import axios from "axios";
import "./ExpenseList.css";
import { saveAs } from "file-saver";

function ExpenseList({
  setEditExpense,
  refresh,
  refreshData,
}) {
  const [expenses, setExpenses] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchExpenses();
  }, [refresh]);

  const fetchExpenses = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/expenses"
      );

      setExpenses(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/expenses/${id}`
      );

      alert("Expense Deleted Successfully!");

      fetchExpenses();

      if (refreshData) {
        refreshData();
      }

    } catch (error) {
      console.log(error);
      alert("Error deleting expense");
    }
  };

  const exportCSV = () => {

    const csvData = [
      ["Title", "Amount", "Category", "Date"],

      ...filteredExpenses.map((expense) => [
        expense.title,
        expense.amount,
        expense.category,
        new Date(expense.date).toLocaleDateString("en-IN")
      ])
    ];

    const csvContent = csvData
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob(
      [csvContent],
      {
        type: "text/csv;charset=utf-8;"
      }
    );

    saveAs(blob, "Expenses.csv");
  };

  const filteredExpenses = expenses.filter((expense) => {

    const matchCategory =
      filterCategory === "All" ||
      expense.category === filterCategory;

    const matchSearch =
      expense.title
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  const totalExpense = filteredExpenses.reduce(
    (total, expense) =>
      total + Number(expense.amount),
    0
  );

  return (
    <div className="table-container">

      <h2>All Expenses</h2>

      <h3>Total Expense : ₹{totalExpense}</h3>

      <input
        type="text"
        placeholder="Search Expense..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <br /><br />

      <select
        value={filterCategory}
        onChange={(e) =>
          setFilterCategory(e.target.value)
        }
      >
        <option value="All">All</option>
        <option value="Shopping">Shopping</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Electronics">Electronics</option>
        <option value="Health">Health</option>
      </select>

      <br /><br />

      <button onClick={exportCSV}>
        📥 Download CSV
      </button>

      <br /><br />

      {filteredExpenses.length === 0 ? (

        <h3>No Expense Found</h3>

      ) : (

        <table>

          <thead>

            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Date</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {filteredExpenses.map((expense) => (

              <tr key={expense._id}>

                <td>{expense.title}</td>

                <td>₹{expense.amount}</td>

                <td>{expense.category}</td>

                <td>
                  {new Date(expense.date).toLocaleDateString("en-IN")}
                </td>

                <td>

                  <button
                    className="edit-btn"
                    onClick={() =>
                      setEditExpense(expense)
                    }
                  >
                    ✏️ Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteExpense(expense._id)
                    }
                  >
                    🗑 Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>
  );
}

export default ExpenseList;