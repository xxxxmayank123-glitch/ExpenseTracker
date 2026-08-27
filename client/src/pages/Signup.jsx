import { useState } from "react";
import API from "../api/axios";

function Signup() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const registerUser = async (e) => {
    e.preventDefault();

    console.log("========== SIGNUP ==========");
    console.log("Signup Button Clicked");
    console.log("User Data:", user);

    try {
      const res = await API.post("/auth/register", user);

      console.log("Server Response:", res.data);

      alert(res.data.message);

      setUser({
        name: "",
        email: "",
        password: "",
      });

      window.location.href = "/login";

    } catch (err) {

      console.log("Signup Error:");
      console.log(err);

      if (err.response) {
        console.log("Status:", err.response.status);
        console.log("Data:", err.response.data);
      } else {
        console.log("No response from server");
      }

      alert(
        err.response?.data?.message || "Registration Failed"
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
        style={{
          width: "450px",
          borderRadius: "20px",
        }}
      >
        <h2 className="text-center mb-4">
          📝 Create Account
        </h2>

        <form onSubmit={registerUser}>

          <div className="mb-3">
            <label>Name</label>

            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter Name"
              value={user.name}
              onChange={handleChange}
              required
            />
          </div>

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

          <div className="mb-3">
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

          <button
            type="submit"
            className="btn btn-success w-100"
          >
            Create Account
          </button>

          <div className="text-center mt-3">
            Already have an account?{" "}
            <a href="/login">Login</a>
          </div>

        </form>
      </div>
    </div>
  );
}

export default Signup;