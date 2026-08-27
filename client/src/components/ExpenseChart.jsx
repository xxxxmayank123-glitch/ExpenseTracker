import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function ExpenseChart({ expenses }) {

  // Category Wise Total
  const categoryTotals = {};

  expenses.forEach((expense) => {
    const category = expense.category;

    categoryTotals[category] =
      (categoryTotals[category] || 0) +
      Number(expense.amount);
  });

  const data = {
    labels: Object.keys(categoryTotals),

    datasets: [
      {
        label: "Expense",

        data: Object.values(categoryTotals),

        backgroundColor: [
          "#4CAF50",
          "#2196F3",
          "#FF9800",
          "#E91E63",
          "#9C27B0",
          "#00BCD4",
          "#795548",
          "#FFC107",
          "#3F51B5",
          "#F44336",
        ],

        borderColor: "#ffffff",
        borderWidth: 2,
        hoverOffset: 18,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "bottom",

        labels: {
          boxWidth: 15,
          padding: 20,
          font: {
            size: 14,
          },
        },
      },

      title: {
        display: true,
        text: "Category Wise Expense",
        font: {
          size: 18,
          weight: "bold",
        },
      },

      tooltip: {
        callbacks: {
          label: function (context) {
            return ` ₹${context.raw}`;
          },
        },
      },
    },

    animation: {
      animateRotate: true,
      animateScale: true,
    },
  };

  return (
    <div
      className="card shadow-lg mt-4"
      style={{
        maxWidth: "500px",
        margin: "auto",
        borderRadius: "15px",
      }}
    >
      <div className="card-body">

        <h3 className="text-center text-primary fw-bold mb-4">
          📊 Expense Analytics
        </h3>

        {expenses.length === 0 ? (
          <div className="text-center py-5">
            <h5>No Expense Available</h5>
            <p className="text-muted">
              Add some expenses to view the analytics.
            </p>
          </div>
        ) : (
          <div
            style={{
              width: "300px",
              height: "300px",
              margin: "0 auto",
            }}
          >
            <Pie data={data} options={options} />
          </div>
        )}

      </div>
    </div>
  );
}

export default ExpenseChart;