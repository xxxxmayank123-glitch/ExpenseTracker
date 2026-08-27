import { useState } from "react";
import API from "../api/axios";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", user);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login Successful");

      window.location.href = "/";
    } catch (err) {
      alert(
        err.response?.data?.message || "Login Failed"
      );
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="card shadow-lg p-4"
        style={{ width: "420px", borderRadius: "20px" }}
      >
        <h2 className="text-center mb-4">
          🔐 Login
        </h2>

        <form onSubmit={loginUser}>

          {/* Email */}
          <div className="mb-3">
            <label>Email</label>

            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter Email"
              value={user.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-2">
            <label>Password</label>

            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter Password"
              value={user.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Forgot Password */}
          <div className="text-end mb-3">
            <a
              href="/forgot-password"
              style={{
                textDecoration: "none",
                fontSize: "14px",
              }}
            >
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Login
          </button>

          {/* Signup */}
          <div className="text-center mt-3">
            Don't have an account?{" "}
            <a href="/signup">Signup</a>
          </div>

        </form>
      </div>
    </div>
  );
}

export default Login;