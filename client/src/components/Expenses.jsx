import { useEffect, useMemo, useState } from "react";
import API from "../api/axios";

function Expenses({
  expenses,
  setExpenses,
  refresh,
  refreshExpenses,
  setEditExpense,
}) {
  // ==========================
  // FILTER STATES
  // ==========================

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  // ==========================
  // LOADING STATE
  // ==========================

  const [loading, setLoading] = useState(true);

  // ==========================
  // FETCH EXPENSES
  // ==========================

  useEffect(() => {
    getExpenses();
  }, [refresh]);

  const getExpenses = async () => {
    try {
      setLoading(true);

      const response = await API.get("/expenses");

      setExpenses(response.data);
    } catch (error) {
      console.log("Error fetching expenses:", error);
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // DELETE EXPENSE
  // ==========================

  const deleteExpense = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/expenses/${id}`);

      refreshExpenses();

      alert("Expense deleted successfully.");
    } catch (error) {
      console.log("Delete error:", error);

      alert("Failed to delete expense.");
    }
  };

  // ==========================
  // CATEGORY LIST
  // ==========================

  const categories = useMemo(() => {
    return [
      ...new Set(
        expenses
          .map((expense) => expense.category)
          .filter(Boolean)
      ),
    ].sort();
  }, [expenses]);

  // ==========================
  // FILTER + SORT
  // ==========================

  const filteredExpenses = useMemo(() => {
    const result = expenses.filter((expense) => {
      const title = expense.title || "";
      const expenseCategory = expense.category || "";

      const matchesSearch = title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        expenseCategory === category;

      const expenseDate = new Date(expense.date);

      const matchesFrom =
        !fromDate ||
        expenseDate >= new Date(`${fromDate}T00:00:00`);

      const matchesTo =
        !toDate ||
        expenseDate <= new Date(`${toDate}T23:59:59`);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesFrom &&
        matchesTo
      );
    });

    return result.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.date) - new Date(a.date);

        case "oldest":
          return new Date(a.date) - new Date(b.date);

        case "high":
          return Number(b.amount) - Number(a.amount);

        case "low":
          return Number(a.amount) - Number(b.amount);

        case "az":
          return (a.title || "").localeCompare(b.title || "");

        case "za":
          return (b.title || "").localeCompare(a.title || "");

        default:
          return 0;
      }
    });
  }, [
    expenses,
    search,
    category,
    fromDate,
    toDate,
    sortBy,
  ]);

  // ==========================
  // CLEAR FILTERS
  // ==========================

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setFromDate("");
    setToDate("");
    setSortBy("newest");
  };

  const hasFilters =
    search ||
    category !== "All" ||
    fromDate ||
    toDate ||
    sortBy !== "newest";

  // ==========================
  // TOTAL FILTERED AMOUNT
  // ==========================

  const filteredTotal = filteredExpenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  );

  // ==========================
  // LOADING UI
  // ==========================

  if (loading) {
    return (
      <div className="text-center py-5">

        <div
          className="spinner-border text-primary"
          role="status"
        />

        <p className="text-muted mt-3 mb-0">
          Loading expenses...
        </p>

      </div>
    );
  }

  // ==========================
  // MAIN UI
  // ==========================

  return (
    <div>

      {/* =====================================
          HEADER
      ====================================== */}

      <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4">

        <div>
          <div className="d-flex align-items-center gap-2">

            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "12px",
                display: "grid",
                placeItems: "center",
                background: "var(--violet-soft)",
                border: "1px solid var(--line)",
                fontSize: "20px",
              }}
            >
              📋
            </div>

            <div>
              <h2 className="mb-0 text-primary">
                Expense List
              </h2>

              <p className="text-muted mb-0 small">
                Manage your transactions
              </p>
            </div>

          </div>
        </div>

        {/* Result Count */}

        <div
          style={{
            padding: "8px 14px",
            borderRadius: "999px",
            background: "var(--surface-2)",
            border: "1px solid var(--line)",
            color: "var(--text-muted)",
            fontSize: "12px",
            fontWeight: "600",
          }}
        >
          {filteredExpenses.length}{" "}
          {filteredExpenses.length === 1
            ? "Expense"
            : "Expenses"}
        </div>

      </div>

      {/* =====================================
          FILTER PANEL
      ====================================== */}

      <div
        className="card mb-4"
        style={{
          background:
            "linear-gradient(135deg, var(--surface), var(--surface-2))",
        }}
      >

        <div className="card-body">

          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">

            <div>
              <h6 className="mb-1">
                🔎 Search & Filters
              </h6>

              <small className="text-muted">
                Find and organize your expenses
              </small>
            </div>

            {hasFilters && (
              <button
                className="btn btn-sm btn-outline-light"
                onClick={clearFilters}
              >
                ✕ Clear Filters
              </button>
            )}

          </div>

          {/* Search + Category */}

          <div className="row g-3 mb-3">

            <div className="col-lg-6">

              <label className="form-label">
                Search
              </label>

              <div className="position-relative">

                <span
                  style={{
                    position: "absolute",
                    left: "13px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 2,
                  }}
                >
                  🔍
                </span>

                <input
                  type="text"
                  className="form-control"
                  style={{
                    paddingLeft: "40px",
                  }}
                  placeholder="Search expense title..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                />

              </div>

            </div>

            <div className="col-lg-6">

              <label className="form-label">
                Category
              </label>

              <select
                className="form-select"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
              >
                <option value="All">
                  📂 All Categories
                </option>

                {categories.map((cat) => (
                  <option
                    key={cat}
                    value={cat}
                  >
                    {cat}
                  </option>
                ))}
              </select>

            </div>

          </div>

          {/* Date + Sorting */}

          <div className="row g-3">

            <div className="col-md-3">

              <label className="form-label">
                From Date
              </label>

              <input
                type="date"
                className="form-control"
                value={fromDate}
                onChange={(e) =>
                  setFromDate(e.target.value)
                }
              />

            </div>

            <div className="col-md-3">

              <label className="form-label">
                To Date
              </label>

              <input
                type="date"
                className="form-control"
                value={toDate}
                onChange={(e) =>
                  setToDate(e.target.value)
                }
              />

            </div>

            <div className="col-md-6">

              <label className="form-label">
                Sort By
              </label>

              <select
                className="form-select"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value)
                }
              >
                <option value="newest">
                  🕒 Newest First
                </option>

                <option value="oldest">
                  📅 Oldest First
                </option>

                <option value="high">
                  💰 Amount High → Low
                </option>

                <option value="low">
                  💸 Amount Low → High
                </option>

                <option value="az">
                  🔤 Title A → Z
                </option>

                <option value="za">
                  🔠 Title Z → A
                </option>

              </select>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================
          FILTER SUMMARY
      ====================================== */}

      {filteredExpenses.length > 0 && (
        <div
          className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3"
          style={{
            padding: "12px 15px",
            borderRadius: "12px",
            background: "var(--violet-soft)",
            border: "1px solid rgba(139,107,255,.2)",
          }}
        >

          <span className="text-muted small">
            Showing{" "}
            <strong className="text-primary">
              {filteredExpenses.length}
            </strong>{" "}
            transaction
            {filteredExpenses.length !== 1
              ? "s"
              : ""}
          </span>

          <span
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontWeight: "600",
            }}
          >
            ₹{filteredTotal.toLocaleString("en-IN")}
          </span>

        </div>
      )}

      {/* =====================================
          EMPTY STATE
      ====================================== */}

      {filteredExpenses.length === 0 ? (

        <div
          className="text-center py-5"
          style={{
            borderRadius: "16px",
            background: "var(--surface-2)",
            border: "1px dashed var(--line)",
          }}
        >

          <div
            style={{
              fontSize: "48px",
              marginBottom: "12px",
            }}
          >
            {expenses.length === 0 ? "💸" : "🔍"}
          </div>

          <h5>
            {expenses.length === 0
              ? "No Expenses Yet"
              : "No Expenses Found"}
          </h5>

          <p className="text-muted mb-3">
            {expenses.length === 0
              ? "Start by adding your first expense."
              : "Try changing your search or filters."}
          </p>

          {expenses.length > 0 && hasFilters && (
            <button
              className="btn btn-primary"
              onClick={clearFilters}
            >
              Reset Filters
            </button>
          )}

        </div>

      ) : (

        /* =====================================
           EXPENSE CARDS
        ====================================== */

        <div>

          {filteredExpenses.map((expense) => {

            const amount = Number(
              expense.amount || 0
            );

            const date = expense.date
              ? new Date(
                  expense.date
                ).toLocaleDateString(
                  "en-IN",
                  {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }
                )
              : "No Date";

            return (

              <div
                key={expense._id}
                className="card mb-3"
                style={{
                  overflow: "hidden",
                }}
              >

                <div className="card-body">

                  <div className="d-flex justify-content-between align-items-start gap-3">

                    {/* LEFT */}

                    <div
                      style={{
                        minWidth: 0,
                        flex: 1,
                      }}
                    >

                      <div className="d-flex align-items-center gap-2 flex-wrap mb-2">

                        <h5
                          className="mb-0"
                          style={{
                            color: "var(--text)",
                            fontWeight: "700",
                          }}
                        >
                          {expense.title}
                        </h5>

                        {/* Category */}

                        <span
                          style={{
                            padding: "4px 9px",
                            borderRadius: "999px",
                            background:
                              "var(--violet-soft)",
                            border:
                              "1px solid rgba(139,107,255,.25)",
                            color:
                              "var(--violet)",
                            fontSize: "10px",
                            fontWeight: "700",
                          }}
                        >
                          📂{" "}
                          {expense.category ||
                            "Other"}
                        </span>

                      </div>

                      {/* Date */}

                      <div className="text-muted small">
                        📅 {date}
                      </div>

                    </div>

                    {/* AMOUNT */}

                    <div className="text-end">

                      <div
                        style={{
                          color: "var(--mint)",
                          fontFamily:
                            "JetBrains Mono, monospace",
                          fontSize: "20px",
                          fontWeight: "600",
                          whiteSpace: "nowrap",
                        }}
                      >
                        ₹
                        {amount.toLocaleString(
                          "en-IN"
                        )}
                      </div>

                      <small className="text-muted">
                        Expense
                      </small>

                    </div>

                  </div>

                  {/* DIVIDER */}

                  <hr
                    style={{
                      borderColor:
                        "var(--line)",
                      opacity: 1,
                      margin:
                        "16px 0",
                    }}
                  />

                  {/* ACTIONS */}

                  <div className="d-flex justify-content-end gap-2 flex-wrap">

                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() =>
                        setEditExpense(
                          expense
                        )
                      }
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        deleteExpense(
                          expense._id
                        )
                      }
                    >
                      🗑️ Delete
                    </button>

                  </div>

                </div>

              </div>

            );
          })}

        </div>

      )}

    </div>
  );
}

export default Expenses;