import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function MonthlyBarChart({ expenses }) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const monthlyTotals = Array(12).fill(0);

  expenses.forEach((expense) => {
    if (!expense.date) return;

    const month = new Date(expense.date).getMonth();

    monthlyTotals[month] += Number(expense.amount);
  });

  const data = {
    labels: months,

    datasets: [
      {
        label: "Monthly Expense",

        data: monthlyTotals,

        backgroundColor: [
          "#4CAF50",
          "#2196F3",
          "#FF9800",
          "#E91E63",
          "#9C27B0",
          "#009688",
          "#795548",
          "#3F51B5",
          "#FFC107",
          "#F44336",
          "#00BCD4",
          "#8BC34A",
        ],

        borderRadius: 8,
        borderSkipped: false,
        maxBarThickness: 35,
      },
    ],
  };

  const options = {
    responsive: true,

    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false,
      },

      title: {
        display: true,
        text: "📈 Monthly Expense Analytics",
        font: {
          size: 20,
        },
      },
    },

    scales: {
      y: {
        beginAtZero: true,

        grid: {
          color: "#e5e5e5",
        },

        ticks: {
          stepSize: 500,
        },
      },

      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div
      className="card shadow-lg mt-4 p-4"
      style={{
        borderRadius: "20px",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h3 className="text-center text-primary mb-4">
        📈 Monthly Expense Analytics
      </h3>

      <div
        style={{
          height: "320px",
        }}
      >
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}

export default MonthlyBarChart;