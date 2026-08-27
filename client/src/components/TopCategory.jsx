function TopCategory({ expenses }) {
  const categoryData = {};

  expenses.forEach((expense) => {
    const category = expense.category;

    if (!categoryData[category]) {
      categoryData[category] = {
        total: 0,
        count: 0,
      };
    }

    categoryData[category].total += Number(expense.amount);
    categoryData[category].count++;
  });

  const categories = Object.entries(categoryData);

  const topCategory =
    categories.length > 0
      ? categories.reduce((a, b) =>
          a[1].total > b[1].total ? a : b
        )
      : null;

  return (
    <div
      className="card shadow-lg p-4 mt-4"
      style={{ borderRadius: "20px" }}
    >
      <h3 className="text-primary mb-4">
        🏆 Top Spending Category
      </h3>

      {topCategory ? (
        <>
          <h2 className="text-success">
            {topCategory[0]}
          </h2>

          <h4 className="text-danger">
            ₹{topCategory[1].total}
          </h4>

          <p className="text-muted">
            {topCategory[1].count} Transactions
          </p>
        </>
      ) : (
        <p>No Expenses Available</p>
      )}
    </div>
  );
}

export default TopCategory;