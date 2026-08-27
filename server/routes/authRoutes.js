console.log("🔥 authRoutes.js Loaded");

const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

const User = require("../models/User");

const router = express.Router();

// ==========================
// EMAIL CONFIGURATION
// ==========================
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ==========================
// TEST ROUTE
// ==========================
router.get("/test", (req, res) => {
  console.log("✅ Test Route Hit");
  res.send("Auth Route Working");
});

// ==========================
// REGISTER
// ==========================
router.post("/register", async (req, res) => {
  console.log("✅ Register Route Hit");

  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill all fields",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
    });

    console.log("✅ User Saved");

    return res.status(201).json({
      message: "User Registered Successfully",
      user: newUser,
    });

  } catch (err) {
    console.log("❌ Register Error");
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
});

// ==========================
// LOGIN
// ==========================
router.post("/login", async (req, res) => {
  console.log("✅ Login Route Hit");

  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email and password",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Email",
      });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "secret123",
      { expiresIn: "7d" }
    );

    return res.json({
      message: "Login Successful",
      token,
      user,
    });

  } catch (err) {
    console.log("❌ Login Error");
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
});

// ==========================
// FORGOT PASSWORD - SEND OTP
// ==========================
router.post("/forgot-password", async (req, res) => {
  console.log("🔐 Forgot Password Route Hit");

  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Please enter your email",
      });
    }

    const cleanEmail = email.toLowerCase().trim();

    const user = await User.findOne({
      email: cleanEmail,
    });

    if (!user) {
      return res.status(404).json({
        message: "No account found with this email",
      });
    }

    // Generate 6-digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();

    // OTP valid for 10 minutes
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    // Store OTP in existing reset fields
    user.resetPasswordToken = otp;
    user.resetPasswordExpires = otpExpiry;

    await user.save();

    console.log("✅ OTP generated");

    // Send OTP through Gmail
    await transporter.sendMail({
      from: `"ExpenseTracker" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject: "ExpenseTracker - Password Reset OTP",
      html: `
        <div style="
          font-family: Arial, sans-serif;
          max-width: 500px;
          margin: auto;
          padding: 30px;
          border: 1px solid #ddd;
          border-radius: 12px;
        ">

          <h2 style="text-align:center;">
            ExpenseTracker
          </h2>

          <p>Hello <strong>${user.name}</strong>,</p>

          <p>
            We received a request to reset your ExpenseTracker password.
          </p>

          <p>Your OTP is:</p>

          <div style="
            text-align:center;
            font-size:32px;
            font-weight:bold;
            letter-spacing:8px;
            padding:15px;
            background:#f5f5f5;
            border-radius:8px;
          ">
            ${otp}
          </div>

          <p>
            This OTP will expire in <strong>10 minutes</strong>.
          </p>

          <p>
            If you did not request a password reset, you can safely ignore
            this email.
          </p>

          <hr />

          <p style="font-size:12px;color:#777;text-align:center;">
            ExpenseTracker Password Recovery
          </p>

        </div>
      `,
    });

    console.log("📧 OTP Email Sent");

    return res.json({
      message: "OTP sent successfully to your email",
    });

  } catch (err) {
    console.log("❌ Forgot Password Error");
    console.log(err);

    return res.status(500).json({
      message: "Unable to send OTP. Please try again later.",
    });
  }
});

// ==========================
// VERIFY OTP
// ==========================
router.post("/verify-otp", async (req, res) => {
  console.log("🔎 Verify OTP Route Hit");

  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        message: "Email and OTP are required",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (!user.resetPasswordToken) {
      return res.status(400).json({
        message: "No OTP request found",
      });
    }

    if (
      !user.resetPasswordExpires ||
      user.resetPasswordExpires.getTime() < Date.now()
    ) {
      return res.status(400).json({
        message: "OTP has expired",
      });
    }

    if (user.resetPasswordToken !== otp.toString()) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    console.log("✅ OTP Verified");

    return res.json({
      message: "OTP verified successfully",
    });

  } catch (err) {
    console.log("❌ OTP Verification Error");
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
});

// ==========================
// RESET PASSWORD
// ==========================
router.post("/reset-password", async (req, res) => {
  console.log("🔑 Reset Password Route Hit");

  try {
    const { email, otp, password } = req.body;

    if (!email || !otp || !password) {
      return res.status(400).json({
        message: "Email, OTP and new password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Check OTP
    if (user.resetPasswordToken !== otp.toString()) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    // Check expiry
    if (
      !user.resetPasswordExpires ||
      user.resetPasswordExpires.getTime() < Date.now()
    ) {
      return res.status(400).json({
        message: "OTP has expired",
      });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;

    // Delete OTP after successful password reset
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;

    await user.save();

    console.log("✅ Password Reset Successfully");

    return res.json({
      message: "Password reset successfully",
    });

  } catch (err) {
    console.log("❌ Reset Password Error");
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
});

module.exports = router;