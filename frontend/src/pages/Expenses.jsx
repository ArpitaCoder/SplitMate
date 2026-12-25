
import { useEffect, useState } from "react";
import {
    Wallet, TrendingDown, PiggyBank, Plus,
    Utensils, Car, ShoppingBag, Film, MoreHorizontal
} from "lucide-react";
import API from "../services/api";

function Expenses() {
    const [expenses, setExpenses] = useState([]);
    const [summary, setSummary] = useState(null);

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("Other");

    const [monthlyBudget, setMonthlyBudget] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchExpenses = async () => {
        try {
            const [expensesResponse, summaryResponse] = await Promise.all([
                API.get("/expenses/personal"),
                API.get("/expenses/personal/summary")
            ]);

            const expenseData = expensesResponse.data;
            const summaryData = summaryResponse.data;

            setExpenses(
                Array.isArray(expenseData)
                    ? expenseData
                    : expenseData.expenses || []
            );

            setSummary(summaryData);
            setMonthlyBudget(String(summaryData.monthlyBudget ?? ""));
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load expenses"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    const handleAddExpense = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            const response = await API.post("/expenses/personal", {
                title,
                amount: Number(amount),
                category
            });

            setMessage(response.data.message || "Expense added successfully!");

            setTitle("");
            setAmount("");
            setCategory("Other");

            await fetchExpenses();
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to add expense"
            );
        }
    };

    const handleSetBudget = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            const response = await API.put("/expenses/budget", {
                monthlyBudget: Number(monthlyBudget)
            });

            setMessage(response.data.message || "Budget updated successfully!");
            await fetchExpenses();
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to update budget"
            );
        }
    };

    const getCategoryIcon = (value) => {
        switch (value) {
            case "Food": return <Utensils size={17} />;
            case "Travel": return <Car size={17} />;
            case "Shopping": return <ShoppingBag size={17} />;
            case "Entertainment": return <Film size={17} />;
            default: return <MoreHorizontal size={17} />;
        }
    };

    if (loading) {
        return <div className="dashboard-message">Loading expenses...</div>;
    }

    const budget = Number(summary?.monthlyBudget || 0);
    const spent = Number(summary?.totalSpent || 0);
    const remaining = Number(summary?.remainingBudget || 0);

    return (
        <div className="expenses-page">

            <div className="dashboard-heading">
                <div>
                    <h1>Personal Expenses</h1>
                    <p>Keep track of your spending and manage your budget.</p>
                </div>
            </div>

            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}

            {/* Monthly Summary */}

            <div className="personal-summary-grid">

                <div className="personal-summary-card">
                    <div className="summary-icon">
                        <PiggyBank size={20} />
                    </div>
                    <div>
                        <p>Monthly Budget</p>
                        <h2>₹{budget.toFixed(2)}</h2>
                    </div>
                </div>

                <div className="personal-summary-card">
                    <div className="summary-icon">
                        <TrendingDown size={20} />
                    </div>
                    <div>
                        <p>Total Spent</p>
                        <h2>₹{spent.toFixed(2)}</h2>
                    </div>
                </div>

                <div className="personal-summary-card">
                    <div className="summary-icon">
                        <Wallet size={20} />
                    </div>
                    <div>
                        <p>Remaining Budget</p>
                        <h2>₹{remaining.toFixed(2)}</h2>
                    </div>
                </div>

            </div>

            <div className="personal-forms-grid">

                {/* Set Budget */}

                <div className="personal-form-card">
                    <div className="section-heading">
                        <div>
                            <h2>Monthly Budget</h2>
                            <p>Set your monthly spending limit.</p>
                        </div>
                        <div className="connection-icon">
                            <Wallet size={19} />
                        </div>
                    </div>

                    <form onSubmit={handleSetBudget} className="personal-form">
                        <div className="form-field">
                            <label>Budget amount (₹)</label>
                            <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                placeholder="Enter monthly budget"
                                value={monthlyBudget}
                                onChange={(e) => setMonthlyBudget(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="primary-button">
                            Update Budget
                        </button>
                    </form>
                </div>

                {/* Add Expense */}

                <div className="personal-form-card">
                    <div className="section-heading">
                        <div>
                            <h2>Add Expense</h2>
                            <p>Record a new personal expense.</p>
                        </div>
                        <div className="connection-icon">
                            <Plus size={20} />
                        </div>
                    </div>

                    <form onSubmit={handleAddExpense} className="personal-form">
                        <div className="form-field">
                            <label>Expense title</label>
                            <input
                                type="text"
                                placeholder="e.g. Lunch, Groceries"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label>Amount (₹)</label>
                            <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                placeholder="Enter amount"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label>Category</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                <option value="Other">Other</option>
                                <option value="Food">Food</option>
                                <option value="Travel">Travel</option>
                                <option value="Shopping">Shopping</option>
                                <option value="Entertainment">Entertainment</option>
                            </select>
                        </div>

                        <button type="submit" className="primary-button">
                            <Plus size={16} />
                            Add Expense
                        </button>
                    </form>
                </div>

            </div>

            {/* Expense History */}

            <div className="personal-history-card">
                <div className="section-heading">
                    <div>
                        <h2>Expense History</h2>
                        <p>Your recorded personal transactions.</p>
                    </div>
                    <span className="connection-count">
                        {expenses.length} Expenses
                    </span>
                </div>

                {expenses.length === 0 ? (
                    <div className="connection-empty">
                        <Wallet size={27} />
                        <p>No personal expenses yet</p>
                        <span>Your transactions will appear here.</span>
                    </div>
                ) : (
                    <div className="personal-expense-list">
                        {expenses.map((expense) => (
                            <div className="personal-expense-item" key={expense._id}>

                                <div className="expense-icon">
                                    {getCategoryIcon(expense.category)}
                                </div>

                                <div className="personal-expense-info">
                                    <h3>{expense.title}</h3>
                                    <p>{expense.category}</p>
                                </div>

                                <div className="personal-expense-date">
                                    {new Date(expense.createdAt).toLocaleDateString(
                                        "en-IN",
                                        {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric"
                                        }
                                    )}
                                </div>

                                <strong className="personal-expense-amount">
                                    -₹{Number(expense.amount).toFixed(2)}
                                </strong>

                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}

export default Expenses;

