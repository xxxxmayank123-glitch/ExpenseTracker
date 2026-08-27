import { useState } from "react";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import BudgetTracker from "./components/BudgetTracker";
import ExpenseChart from "./components/ExpenseChart";
import MonthlyBarChart from "./components/MonthlyBarChart";
import RecentTransactions from "./components/RecentTransactions";
import TopCategory from "./components/TopCategory";
import ExportPDF from "./components/ExportPDF";
import ExportExcel from "./components/ExportExcel";
import AddExpense from "./components/AddExpense";
import Expenses from "./components/Expenses";

function App() {
  const [refresh, setRefresh] = useState(false);
  const [editExpense, setEditExpense] = useState(null);
  const [expenses, setExpenses] = useState([]);

  const refreshExpenses = () => {
    setRefresh((prev) => !prev);
  };

  return (
    <div className="app-wrapper">

      {/* =====================================================
          NAVBAR
      ===================================================== */}
      <Navbar />

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}
      <main className="container py-4">

        {/* =====================================================
            HERO HEADER
        ===================================================== */}
        <section className="dashboard-header mb-4">

          <div>
            <p className="text-muted mb-2">
              PERSONAL FINANCE DASHBOARD
            </p>

            <h1 className="fw-bold mb-2">
              Expense Tracker
            </h1>

            <p className="text-muted mb-0">
              Manage, track and analyze your expenses with ease.
            </p>
          </div>

          <div className="expense-header-icon">
            💰
          </div>

        </section>


        {/* =====================================================
            DASHBOARD
        ===================================================== */}
        <section
          id="dashboard"
          className="mb-4"
        >

          <div className="section-heading mb-3">

            <div>
              <h3 className="fw-bold mb-1">
                📈 Financial Overview
              </h3>

              <p className="text-muted mb-0">
                Get a quick overview of your spending.
              </p>
            </div>

          </div>

          <Dashboard expenses={expenses} />

        </section>


        {/* =====================================================
            BUDGET TRACKER
        ===================================================== */}
        <section
          id="budget"
          className="mb-4"
        >

          <div className="section-heading mb-3">

            <div>
              <h3 className="fw-bold mb-1">
                💰 Budget Tracker
              </h3>

              <p className="text-muted mb-0">
                Keep your spending within your monthly budget.
              </p>
            </div>

          </div>

          <BudgetTracker expenses={expenses} />

        </section>


        {/* =====================================================
            ANALYTICS
        ===================================================== */}
        <section
          id="analytics"
          className="mb-4"
        >

          <div className="section-heading mb-3">

            <div>
              <h3 className="fw-bold mb-1">
                📊 Expense Analytics
              </h3>

              <p className="text-muted mb-0">
                Understand your spending patterns visually.
              </p>
            </div>

          </div>


          <div className="row g-4">

            {/* Category Chart */}
            <div className="col-lg-6">

              <div className="dashboard-card h-100">

                <ExpenseChart
                  expenses={expenses}
                />

              </div>

            </div>


            {/* Monthly Chart */}
            <div className="col-lg-6">

              <div className="dashboard-card h-100">

                <MonthlyBarChart
                  expenses={expenses}
                />

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            SPENDING INSIGHTS
        ===================================================== */}
        <section
          id="insights"
          className="mb-4"
        >

          <div className="section-heading mb-3">

            <div>
              <h3 className="fw-bold mb-1">
                💡 Spending Insights
              </h3>

              <p className="text-muted mb-0">
                See your latest transactions and highest
                spending area.
              </p>
            </div>

          </div>


          <div className="row g-4">

            {/* Recent Transactions */}
            <div className="col-lg-6">

              <div className="dashboard-card h-100">

                <RecentTransactions
                  expenses={expenses}
                />

              </div>

            </div>


            {/* Top Category */}
            <div className="col-lg-6">

              <div className="dashboard-card h-100">

                <TopCategory
                  expenses={expenses}
                />

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            EXPORT REPORTS
        ===================================================== */}
        <section className="dashboard-card mb-4">

          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

            <div>

              <h4 className="fw-bold mb-1">
                📁 Export Reports
              </h4>

              <p className="text-muted mb-0">
                Download and keep a copy of your expense records.
              </p>

            </div>


            <div className="d-flex gap-2 flex-wrap">

              <ExportPDF
                expenses={expenses}
              />

              <ExportExcel
                expenses={expenses}
              />

            </div>

          </div>

        </section>


        {/* =====================================================
            MANAGE EXPENSES
        ===================================================== */}
        <section
          id="expenses"
          className="mb-4"
        >

          <div className="section-heading mb-3">

            <div>

              <h3 className="fw-bold mb-1">
                💳 Manage Expenses
              </h3>

              <p className="text-muted mb-0">
                Add, edit, search and manage your transactions.
              </p>

            </div>

          </div>


          <div className="row g-4">

            {/* =================================================
                ADD EXPENSE
            ================================================= */}
            <div className="col-lg-4">

              <div className="dashboard-card h-100">

                <AddExpense
                  refreshExpenses={refreshExpenses}
                  editExpense={editExpense}
                  setEditExpense={setEditExpense}
                />

              </div>

            </div>


            {/* =================================================
                EXPENSE LIST
            ================================================= */}
            <div className="col-lg-8">

              <div className="dashboard-card h-100">

                <Expenses
                  expenses={expenses}
                  setExpenses={setExpenses}
                  refresh={refresh}
                  refreshExpenses={refreshExpenses}
                  setEditExpense={setEditExpense}
                />

              </div>

            </div>

          </div>

        </section>

      </main>


      {/* =====================================================
          FOOTER
      ===================================================== */}
      <footer className="text-center py-4 mt-5">

        <div className="container">

          <p className="mb-1">
            <strong>
              💰 ExpenseTracker
            </strong>
          </p>

          <p className="text-muted mb-0">
            © {new Date().getFullYear()} ExpenseTracker
            {" • "}
            Manage your money smarter.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;