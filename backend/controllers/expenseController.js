const Expense = require("../models/Expense");
const User = require("../models/User");
const Group = require("../models/Group");

// SET MONTHLY BUDGET
const setMonthlyBudget = async (req, res) => {
    try {
        const { monthlyBudget } = req.body;

        const budget = Number(monthlyBudget);

        if (!Number.isFinite(budget) || budget <= 0) {
            return res.status(400).json({
                message: "Enter a valid monthly budget"
            });
        }

        const user = await User.findByIdAndUpdate(
            req.user,
            { monthlyBudget: budget },
            { new: true }
        );

        res.status(200).json({
            message: "Monthly budget updated successfully",
            monthlyBudget: user.monthlyBudget
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET MONTHLY BUDGET
const getMonthlyBudget = async (req, res) => {
    try {
        const user = await User.findById(req.user);

        res.status(200).json({
            monthlyBudget: user.monthlyBudget
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// ADD PERSONAL EXPENSE
const addPersonalExpense = async (req, res) => {
    try {
        const { title, amount, category } = req.body;

        const expenseAmount = Number(amount);

        if (
            typeof title !== "string" ||
            !title.trim() ||
            !Number.isFinite(expenseAmount) ||
            expenseAmount < 0.01
        ) {
            return res.status(400).json({
                message: "Valid title and amount are required"
            });
        }

        const expense = await Expense.create({
            title: title.trim(),
            amount: expenseAmount,
            category,
            type: "personal",
            paidBy: req.user
        });

        res.status(201).json({
            message: "Personal expense added successfully",
            expense
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET PERSONAL EXPENSES
const getPersonalExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find({
            type: "personal",
            paidBy: req.user
        }).sort({ createdAt: -1 });

        res.status(200).json({
            count: expenses.length,
            expenses
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
// GET PERSONAL SPENDING SUMMARY
const getPersonalSummary = async (req, res) => {
    try {
        const user = await User.findById(req.user);

        const now = new Date();

        const startOfMonth = new Date(
            now.getFullYear(),
            now.getMonth(),
            1
        );

        const startOfNextMonth = new Date(
            now.getFullYear(),
            now.getMonth() + 1,
            1
        );

        const result = await Expense.aggregate([
            {
                $match: {
                    type: "personal",
                    paidBy: user._id,
                    createdAt: {
                        $gte: startOfMonth,
                        $lt: startOfNextMonth
                    }
                }
            },
            {
                $group: {
                    _id: null,
                    totalSpent: { $sum: "$amount" }
                }
            }
        ]);

        const totalSpent = result.length > 0
            ? result[0].totalSpent
            : 0;

        const remainingBudget = user.monthlyBudget - totalSpent;

        res.status(200).json({
            monthlyBudget: user.monthlyBudget,
            totalSpent,
            remainingBudget
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// ADD GROUP EXPENSE
const addGroupExpense = async (req, res) => {
    try {
        const { title, amount, groupId, paidBy, participants, category } = req.body;

        // Validate basic details
        if (
            typeof title !== "string" ||
            !title.trim() ||
            !Number.isFinite(Number(amount)) ||
            Number(amount) < 0.01 ||
            !groupId ||
            !paidBy ||
            !Array.isArray(participants) ||
            participants.length === 0
        ) {
            return res.status(400).json({
                message: "Please provide valid expense details"
            });
        }

        // Find group
        const group = await Group.findById(groupId);

        if (!group) {
            return res.status(404).json({
                message: "Group not found"
            });
        }

        // Check whether logged-in user belongs to group
        const isMember = group.members.some(
            member => member.toString() === req.user
        );

        if (!isMember) {
            return res.status(403).json({
                message: "You are not a member of this group"
            });
        }

        const groupMemberIds = group.members.map(
            member => member.toString()
        );

        // Check whether payer belongs to group
        if (!groupMemberIds.includes(paidBy)) {
            return res.status(400).json({
                message: "Payer must be a group member"
            });
        }

        // Check for duplicate participants
        if (new Set(participants).size !== participants.length) {
            return res.status(400).json({
                message: "Duplicate participants are not allowed"
            });
        }

        // Check whether all participants belong to group
        const validParticipants = participants.every(
            id => groupMemberIds.includes(id)
        );

        if (!validParticipants) {
            return res.status(400).json({
                message: "All participants must belong to the group"
            });
        }

        // Calculate equal split in paise to avoid rounding errors
        const totalPaise = Math.round(Number(amount) * 100);
        const baseShare = Math.floor(totalPaise / participants.length);
        const remainder = totalPaise % participants.length;

        const splitBetween = participants.map((userId, index) => ({
            user: userId,
            amount: (baseShare + (index < remainder ? 1 : 0)) / 100
        }));

        // Create expense
        const expense = await Expense.create({
            title: title.trim(),
            amount: totalPaise / 100,
            type: "group",
            group: groupId,
            paidBy,
            splitBetween,
            category: category || "Other"
        });

        res.status(201).json({
            message: "Group expense added successfully",
            expense
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
// GET GROUP EXPENSES
const getGroupExpenses = async (req, res) => {
    try {
        const { id } = req.params;

        const group = await Group.findById(id);

        if (!group) {
            return res.status(404).json({
                message: "Group not found"
            });
        }

        const isMember = group.members.some(
            member => member.toString() === req.user
        );

        if (!isMember) {
            return res.status(403).json({
                message: "You are not a member of this group"
            });
        }

        const expenses = await Expense.find({
            type: "group",
            group: id
        })
        .populate("paidBy", "name email")
        .populate("splitBetween.user", "name email")
        .sort({ createdAt: -1 });

        res.status(200).json({
            count: expenses.length,
            expenses
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET GROUP BALANCES
const getGroupBalances = async (req, res) => {
    try {
        const { id } = req.params;

        const group = await Group.findById(id)
            .populate("members", "name email");

        if (!group) {
            return res.status(404).json({
                message: "Group not found"
            });
        }

        const isMember = group.members.some(
            member => member._id.toString() === req.user
        );

        if (!isMember) {
            return res.status(403).json({
                message: "You are not a member of this group"
            });
        }

        const expenses = await Expense.find({
            type: "group",
            group: id
        });

        // Calculate each member's net balance in paise
        const balances = {};

        group.members.forEach(member => {
            balances[member._id.toString()] = 0;
        });

        expenses.forEach(expense => {
            const payerId = expense.paidBy.toString();

            // The payer gets credit for the full amount paid
            balances[payerId] += Math.round(expense.amount * 100);

            // Each participant owes their share
            expense.splitBetween.forEach(split => {
                const userId = split.user.toString();

                balances[userId] -= Math.round(split.amount * 100);
            });
        });

        // Separate creditors and debtors
        const creditors = [];
        const debtors = [];

        group.members.forEach(member => {
            const userId = member._id.toString();
            const balance = balances[userId];

            if (balance > 0) {
                creditors.push({
                    userId,
                    name: member.name,
                    amount: balance
                });
            } else if (balance < 0) {
                debtors.push({
                    userId,
                    name: member.name,
                    amount: -balance
                });
            }
        });

        // Match debtors with creditors
        const settlements = [];

        let i = 0;
        let j = 0;

        while (i < debtors.length && j < creditors.length) {
            const amount = Math.min(
                debtors[i].amount,
                creditors[j].amount
            );

            settlements.push({
                from: debtors[i].name,
                fromUserId: debtors[i].userId,
                to: creditors[j].name,
                toUserId: creditors[j].userId,
                amount: amount / 100
            });

            debtors[i].amount -= amount;
            creditors[j].amount -= amount;

            if (debtors[i].amount === 0) i++;
            if (creditors[j].amount === 0) j++;
        }

        res.status(200).json({
            settlements
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
module.exports = {
    addPersonalExpense,
    getPersonalExpenses,
    setMonthlyBudget,
    getMonthlyBudget,
    getPersonalSummary,
    addGroupExpense,
    getGroupExpenses,
    getGroupBalances
};