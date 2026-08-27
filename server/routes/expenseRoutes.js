const express = require("express");
const router = express.Router();

const Expense = require("../models/Expense");


// ======================
// GET ALL EXPENSES
// ======================
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find();
    res.json(expenses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// ======================
// ADD EXPENSE
// ======================
router.post("/", async (req, res) => {
  try {
    const expense = new Expense({
      title: req.body.title,
      amount: req.body.amount,
      category: req.body.category,
    });

    const savedExpense = await expense.save();

    res.status(201).json(savedExpense);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ======================
// UPDATE EXPENSE
// ======================
router.put("/:id", async (req, res) => {
  try {
    const updatedExpense = await Expense.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        amount: req.body.amount,
        category: req.body.category,
      },
      {
        new: true,
      }
    );

    if (!updatedExpense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    res.json(updatedExpense);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
// ======================
// DELETE EXPENSE
// ======================
router.delete("/:id", async (req, res) => {
  try {
    const deletedExpense = await Expense.findByIdAndDelete(req.params.id);

    if (!deletedExpense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    res.json({
      message: "Expense Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


module.exports = router;