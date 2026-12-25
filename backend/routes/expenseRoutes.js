const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    addPersonalExpense,
    getPersonalExpenses,
    setMonthlyBudget,
    getMonthlyBudget,
    getPersonalSummary,
    addGroupExpense,
    getGroupExpenses,
    getGroupBalances
} = require("../controllers/expenseController");

router.post("/personal", protect, addPersonalExpense);
router.get("/personal", protect, getPersonalExpenses);

router.put("/budget", protect, setMonthlyBudget);
router.get("/budget", protect, getMonthlyBudget);

router.get("/personal/summary", protect, getPersonalSummary);

router.post("/group", protect, addGroupExpense);
router.get("/group/:id", protect, getGroupExpenses);
router.get("/group/:id/balances", protect, getGroupBalances);

module.exports = router;