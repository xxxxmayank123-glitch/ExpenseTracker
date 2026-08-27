function RecentTransactions({ expenses }) {
  const recentExpenses = [...expenses]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div
      className="card shadow-lg mt-4 p-4"
      style={{ borderRadius: "20px" }}
    >
      <h3 className="text-primary mb-4">
        🕒 Recent Transactions
      </h3>

      {recentExpenses.length === 0 ? (
        <div className="alert alert-warning">
          No Transactions Found
        </div>
      ) : (
        recentExpenses.map((expense) => (
          <div
            key={expense._id}
            className="d-flex justify-content-between align-items-center border-bottom py-3"
          >
            <div>
              <h5 className="mb-1">{expense.title}</h5>

              <small className="text-muted">
                {expense.category} •{" "}
                {new Date(expense.date).toLocaleDateString()}
              </small>
            </div>

            <h5 className="text-danger">
              ₹{expense.amount}
            </h5>
          </div>
        ))
      )}
    </div>
  );
}

export default RecentTransactions;