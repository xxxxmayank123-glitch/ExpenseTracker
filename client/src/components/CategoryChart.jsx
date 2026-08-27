import { useEffect, useState } from "react";
import axios from "axios";

import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  Cell
} from "recharts";

function CategoryChart({ refresh }) {

  const [data, setData] = useState([]);

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#AF19FF",
    "#FF4560"
  ];

  useEffect(() => {
    fetchData();
  }, [refresh]);

  const fetchData = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/expenses"
      );

      let categoryAmount = {};

      response.data.forEach((expense) => {

        categoryAmount[expense.category] =
          (categoryAmount[expense.category] || 0) +
          Number(expense.amount);

      });

      const chartData = Object.keys(categoryAmount).map(
        (category) => ({
          name: category,
          value: categoryAmount[category],
        })
      );

      setData(chartData);

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div style={{ textAlign: "center" }}>

      <h2>Expense Category Chart</h2>

      <PieChart width={400} height={300}>

        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >

          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={COLORS[index % COLORS.length]}
            />
          ))}

        </Pie>

        <Tooltip />

        <Legend />

      </PieChart>

    </div>

  );
}

export default CategoryChart;