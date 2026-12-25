const User = require("../models/User");
const Expense = require("../models/Expense");
const Group = require("../models/Group");
const Connection = require("../models/Connection");

const getDashboard = async (req, res) => {
    try {
        const userId = req.user;
        // Get user
        const user = await User.findById(userId)
            .select("name email inviteCode monthlyBudget");

        // Get user's groups
        const groups = await Group.find({
            members: userId
        })
        .populate("members", "name email")
        .populate("createdBy", "name");

        const groupIds = groups.map(group => group._id);

        // Get current month's personal expenses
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

        const personalExpenses = await Expense.find({
            type: "personal",
            paidBy: userId,
            createdAt: {
                $gte: startOfMonth,
                $lt: startOfNextMonth
            }
        });

        const totalSpent = personalExpenses.reduce(
            (total, expense) => total + expense.amount,
            0
        );

        // Get pending connection requests
        const pendingRequests = await Connection.countDocuments({
            receiver: userId,
            status: "pending"
        });

        // Get recent expenses
        const recentExpenses = await Expense.find({
            $or: [
                {
                    type: "personal",
                    paidBy: userId
                },
                {
                    type: "group",
                    group: { $in: groupIds }
                }
            ]
        })
        .populate("paidBy", "name")
        .sort({ createdAt: -1 })
        .limit(5);

        res.status(200).json({
            user: {
                name: user.name,
                email: user.email,
                inviteCode: user.inviteCode
            },

            budget: {
                monthlyBudget: user.monthlyBudget,
                totalSpent,
                remainingBudget: user.monthlyBudget - totalSpent
            },

            groups,
            pendingRequests,
            recentExpenses
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { getDashboard };