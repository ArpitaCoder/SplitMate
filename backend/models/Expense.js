const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    amount: {
        type: Number,
        required: true,
        min: 0.01
    },

    type: {
        type: String,
        enum: ["personal", "group"],
        required: true
    },

    group: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Group",
        default: null
    },

    paidBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    splitBetween: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        amount: {
            type: Number,
            required: true,
            min: 0
        }
    }],

    category: {
        type: String,
        default: "Other"
    }

}, { timestamps: true });

module.exports = mongoose.model("Expense", expenseSchema);