import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  const getInitial = () => {
    if (!user?.name) return "U";

    return user.name.charAt(0).toUpperCase();
  };

  const handleSectionClick = (sectionId) => {
    setMenuOpen(false);

    // Agar home page par nahi hain to pehle home par jao
    if (location.pathname !== "/") {
      navigate("/");
      
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 300);

      return;
    }

    // Home page par directly scroll
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav className="expense-navbar">
      <div className="expense-navbar-container">

        {/* ================= BRAND ================= */}

        <Link
          to="/"
          className="expense-brand"
          onClick={() => setMenuOpen(false)}
        >
          <div className="brand-icon">
            💰
          </div>

          <div className="brand-text">
            <span className="brand-title">
              ExpenseTracker
            </span>

            <span className="brand-subtitle">
              Personal Finance
            </span>
          </div>
        </Link>

        {/* ================= MOBILE MENU BUTTON ================= */}

        <button
          type="button"
          className="navbar-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <i
            className={
              menuOpen
                ? "bi bi-x-lg"
                : "bi bi-list"
            }
          ></i>
        </button>

        {/* ================= NAVIGATION ================= */}

        <div
          className={`expense-nav-menu ${
            menuOpen ? "show" : ""
          }`}
        >

          {/* Dashboard */}

          <Link
            to="/"
            className={`expense-nav-link ${isActive("/")}`}
            onClick={() => setMenuOpen(false)}
          >
            <i className="bi bi-grid-1x2-fill"></i>

            <span>
              Dashboard
            </span>
          </Link>

          {/* Expenses */}

          <button
            type="button"
            className="expense-nav-link nav-section-button"
            onClick={() => handleSectionClick("expenses")}
          >
            <i className="bi bi-receipt"></i>

            <span>
              Expenses
            </span>
          </button>

          {/* Analytics */}

          <button
            type="button"
            className="expense-nav-link nav-section-button"
            onClick={() => handleSectionClick("analytics")}
          >
            <i className="bi bi-bar-chart-fill"></i>

            <span>
              Analytics
            </span>
          </button>

          {/* Budget */}

          <button
            type="button"
            className="expense-nav-link nav-section-button"
            onClick={() => handleSectionClick("budget")}
          >
            <i className="bi bi-wallet2"></i>

            <span>
              Budget
            </span>
          </button>

        </div>

        {/* ================= USER AREA ================= */}

        <div className="expense-user-area">

          <div className="user-profile">

            {/* Avatar */}

            <div className="user-avatar">
              {getInitial()}
            </div>

            {/* User Information */}

            <div className="user-info">

              <span className="user-greeting">
                Welcome back
              </span>

              <span className="user-name">
                {user?.name || "User"}
              </span>

            </div>

          </div>

          {/* Logout */}

          <button
            type="button"
            className="logout-button"
            onClick={logout}
          >
            <i className="bi bi-box-arrow-right"></i>

            <span>
              Logout
            </span>
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;