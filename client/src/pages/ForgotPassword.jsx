import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function ForgotPassword() {
  const navigate = useNavigate();

  // 1 = Email
  // 2 = OTP
  // 3 = New Password
  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  // ==========================
  // SEND OTP
  // ==========================
  const handleSendOTP = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email.trim()) {
      setError("Please enter your email");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/forgot-password", {
        email: email.trim(),
      });

      setMessage(res.data.message);

      // Go to OTP screen
      setStep(2);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to send OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // VERIFY OTP
  // ==========================
  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/verify-otp", {
        email: email.trim(),
        otp,
      });

      setMessage(res.data.message);

      // Go to new password screen
      setStep(3);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Invalid OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // RESET PASSWORD
  // ==========================
  const handleResetPassword = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!password || !confirmPassword) {
      setError("Please fill both password fields");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/reset-password", {
        email: email.trim(),
        otp,
        password,
      });

      setMessage(res.data.message);

      // Redirect to login
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to reset password"
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // RESEND OTP
  // ==========================
  const handleResendOTP = async () => {
    setMessage("");
    setError("");

    try {
      setLoading(true);

      const res = await API.post("/auth/forgot-password", {
        email: email.trim(),
      });

      setMessage("New OTP sent successfully");

      setOtp("");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to resend OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          width: "420px",
          borderRadius: "20px",
        }}
      >

        {/* ==========================
            STEP 1 - EMAIL
        ========================== */}

        {step === 1 && (
          <>
            <h2 className="text-center mb-3">
              🔐 Forgot Password
            </h2>

            <p className="text-center text-muted">
              Enter your registered email address.
            </p>

            <form onSubmit={handleSendOTP}>

              <div className="mb-3">
                <label className="form-label">
                  Email
                </label>

                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>

            </form>
          </>
        )}

        {/* ==========================
            STEP 2 - OTP
        ========================== */}

        {step === 2 && (
          <>
            <h2 className="text-center mb-3">
              🔢 Verify OTP
            </h2>

            <p className="text-center text-muted">
              Enter the 6-digit OTP sent to:
            </p>

            <p className="text-center fw-bold">
              {email}
            </p>

            <form onSubmit={handleVerifyOTP}>

              <div className="mb-3">
                <label className="form-label">
                  OTP
                </label>

                <input
                  type="text"
                  className="form-control text-center"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  maxLength={6}
                  inputMode="numeric"
                  onChange={(e) =>
                    setOtp(
                      e.target.value.replace(/\D/g, "")
                    )
                  }
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-success w-100"
                disabled={loading}
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </button>

            </form>

            <button
              className="btn btn-link w-100 mt-2"
              onClick={handleResendOTP}
              disabled={loading}
            >
              Resend OTP
            </button>

            <button
              className="btn btn-link w-100"
              onClick={() => {
                setStep(1);
                setOtp("");
                setMessage("");
                setError("");
              }}
            >
              ← Change Email
            </button>
          </>
        )}

        {/* ==========================
            STEP 3 - NEW PASSWORD
        ========================== */}

        {step === 3 && (
          <>
            <h2 className="text-center mb-3">
              🔑 Reset Password
            </h2>

            <p className="text-center text-muted">
              Create a new password for your account.
            </p>

            <form onSubmit={handleResetPassword}>

              <div className="mb-3">
                <label className="form-label">
                  New Password
                </label>

                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Confirm Password
                </label>

                <input
                  type="password"
                  className="form-control"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading
                  ? "Resetting Password..."
                  : "Reset Password"}
              </button>

            </form>
          </>
        )}

        {/* ==========================
            SUCCESS MESSAGE
        ========================== */}

        {message && (
          <div className="alert alert-success mt-3">
            {message}
          </div>
        )}

        {/* ==========================
            ERROR MESSAGE
        ========================== */}

        {error && (
          <div className="alert alert-danger mt-3">
            {error}
          </div>
        )}

        {/* ==========================
            BACK TO LOGIN
        ========================== */}

        <div className="text-center mt-3">
          <button
            className="btn btn-link"
            onClick={() => navigate("/login")}
          >
            ← Back to Login
          </button>
        </div>

      </div>
    </div>
  );
}

export default ForgotPassword;