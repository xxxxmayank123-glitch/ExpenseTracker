import { useState } from "react";

function BudgetTracker({ expenses }) {

  const [budget, setBudget] = useState(10000);

  const totalExpense = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  const remaining = budget - totalExpense;

  const percentage =
    budget > 0
      ? Math.min((totalExpense / budget) * 100, 100)
      : 0;

  return (
    <div className="card shadow-lg mt-4 p-4">

      <h3 className="text-center text-success mb-4">
        💰 Monthly Budget Tracker
      </h3>

      <div className="mb-3">

        <label className="form-label fw-bold">
          Set Monthly Budget
        </label>

        <input
          type="number"
          className="form-control"
          value={budget}
          onChange={(e) =>
            setBudget(Number(e.target.value))
          }
        />

      </div>

      <div className="row text-center">

        <div className="col-md-4">

          <div className="card p-3 bg-primary text-white">

            <h5>Budget</h5>

            <h4>₹{budget}</h4>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card p-3 bg-danger text-white">

            <h5>Spent</h5>

            <h4>₹{totalExpense}</h4>

          </div>

        </div>

        <div className="col-md-4">

          <div
            className={`card p-3 ${
              remaining >= 0
                ? "bg-success"
                : "bg-warning"
            } text-white`}
          >

            <h5>Remaining</h5>

            <h4>₹{remaining}</h4>

          </div>

        </div>

      </div>

      <div className="mt-4">

        <h6>
          Budget Used : {percentage.toFixed(1)}%
        </h6>

        <div className="progress" style={{height:"25px"}}>

          <div
            className={`progress-bar ${
              percentage >= 100
                ? "bg-danger"
                : "bg-success"
            }`}
            style={{
              width: `${percentage}%`
            }}
          >
            {percentage.toFixed(0)}%
          </div>

        </div>

      </div>

      {remaining < 0 && (

        <div className="alert alert-danger mt-4">

          ⚠ Budget Exceeded by ₹{Math.abs(remaining)}

        </div>

      )}

    </div>
  );
}

export default BudgetTracker;