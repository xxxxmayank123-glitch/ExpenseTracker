function Dashboard({ expenses }) {
  // Total Expense
  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  // Current Month Expense
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyTotal = expenses
    .filter((expense) => {
      const date = new Date(expense.date);

      return (
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
      );
    })
    .reduce(
      (sum, expense) => sum + Number(expense.amount),
      0
    );

  // Highest Expense
  const highest =
    expenses.length > 0
      ? Math.max(
          ...expenses.map((expense) =>
            Number(expense.amount)
          )
        )
      : 0;

  return (
    <div className="row g-4 mb-4">

      {/* Total Expense */}
      <div className="col-lg-3 col-md-6">
        <div
          className="card dashboard-card text-white shadow-lg border-0"
          style={{
            background:
              "linear-gradient(135deg,#0d6efd,#4dabf7)",
            borderRadius: "18px",
          }}
        >
          <div className="card-body text-center">
            <i className="bi bi-wallet2 display-5 mb-3"></i>

            <h6>Total Expense</h6>

            <h3>
              ₹{total.toLocaleString("en-IN")}
            </h3>
          </div>
        </div>
      </div>

      {/* This Month */}
      <div className="col-lg-3 col-md-6">
        <div
          className="card dashboard-card text-white shadow-lg border-0"
          style={{
            background:
              "linear-gradient(135deg,#20c997,#38d9a9)",
            borderRadius: "18px",
          }}
        >
          <div className="card-body text-center">
            <i className="bi bi-calendar-check display-5 mb-3"></i>

            <h6>This Month</h6>

            <h3>
              ₹{monthlyTotal.toLocaleString("en-IN")}
            </h3>
          </div>
        </div>
      </div>

      {/* Highest Expense */}
      <div className="col-lg-3 col-md-6">
        <div
          className="card dashboard-card text-white shadow-lg border-0"
          style={{
            background:
              "linear-gradient(135deg,#fd7e14,#ff922b)",
            borderRadius: "18px",
          }}
        >
          <div className="card-body text-center">
            <i className="bi bi-graph-up-arrow display-5 mb-3"></i>

            <h6>Highest Expense</h6>

            <h3>
              ₹{highest.toLocaleString("en-IN")}
            </h3>
          </div>
        </div>
      </div>

      {/* Total Entries */}
      <div className="col-lg-3 col-md-6">
        <div
          className="card dashboard-card text-white shadow-lg border-0"
          style={{
            background:
              "linear-gradient(135deg,#6f42c1,#9775fa)",
            borderRadius: "18px",
          }}
        >
          <div className="card-body text-center">
            <i className="bi bi-list-check display-5 mb-3"></i>

            <h6>Total Entries</h6>

            <h3>{expenses.length}</h3>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;