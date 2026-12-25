
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
    Users, Plus, Receipt, Wallet, ArrowRight,
    Utensils, Car, ShoppingBag, Film, MoreHorizontal
} from "lucide-react";
import API from "../services/api";

function GroupDetails() {
    const { id } = useParams();

    const [group, setGroup] = useState(null);
    const [expenses, setExpenses] = useState([]);
    const [balances, setBalances] = useState([]);

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("Other");
    const [paidBy, setPaidBy] = useState("");
    const [participants, setParticipants] = useState([]);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchGroupDetails = async () => {
        try {
            const [expensesResponse, balancesResponse, groupsResponse] =
                await Promise.all([
                    API.get(`/expenses/group/${id}`),
                    API.get(`/expenses/group/${id}/balances`),
                    API.get("/groups")
                ]);

            const expensesData = expensesResponse.data;
            const balancesData = balancesResponse.data;
            const groupsData = groupsResponse.data;

            const allGroups = Array.isArray(groupsData)
                ? groupsData
                : groupsData.groups || [];

            const currentGroup = allGroups.find(
                (group) => group._id === id
            );

            setGroup(currentGroup);

            const expenseList = Array.isArray(expensesData)
                ? expensesData
                : expensesData.expenses || [];

            const settlementList = Array.isArray(balancesData)
                ? balancesData
                : balancesData.settlements || [];

            setExpenses(expenseList);
            setBalances(settlementList);

            if (currentGroup?.members?.length) {
                setPaidBy((prev) => prev || currentGroup.members[0]._id);
            }
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load group details"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGroupDetails();
    }, [id]);

    const handleParticipantChange = (userId) => {
        setParticipants((prev) =>
            prev.includes(userId)
                ? prev.filter((id) => id !== userId)
                : [...prev, userId]
        );
    };

    const handleAddExpense = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        if (participants.length === 0) {
            setError("Select at least one participant.");
            return;
        }

        try {
            const response = await API.post("/expenses/group", {
                title,
                amount: Number(amount),
                category,
                groupId: id,
                paidBy,
                participants
            });

            setMessage(response.data.message || "Expense added successfully!");

            setTitle("");
            setAmount("");
            setCategory("Other");
            setParticipants([]);

            await fetchGroupDetails();
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to add expense"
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

    const totalExpenses = expenses.reduce(
        (sum, expense) => sum + Number(expense.amount || 0),
        0
    );

    if (loading) {
        return <div className="dashboard-message">Loading group details...</div>;
    }

    if (!group) {
        return <div className="error-message">{error || "Group not found."}</div>;
    }

    return (
        <div className="group-details-page">

            <div className="dashboard-heading">
                <div>
                    <h1>{group.name}</h1>
                    <p>Manage shared expenses and keep track of balances.</p>
                </div>
            </div>

            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}

            <div className="group-summary-grid">

                <div className="group-summary-card">
                    <div className="summary-icon">
                        <Wallet size={19} />
                    </div>
                    <div>
                        <p>Total Group Expenses</p>
                        <h2>₹{totalExpenses.toFixed(2)}</h2>
                    </div>
                </div>

                <div className="group-summary-card">
                    <div className="summary-icon">
                        <Users size={19} />
                    </div>
                    <div>
                        <p>Group Members</p>
                        <h2>{group.members.length}</h2>
                    </div>
                </div>

                <div className="group-summary-card">
                    <div className="summary-icon">
                        <Receipt size={19} />
                    </div>
                    <div>
                        <p>Total Expenses</p>
                        <h2>{expenses.length}</h2>
                    </div>
                </div>

            </div>

            <div className="group-details-grid">

                <div className="group-main-column">

                    <div className="group-detail-card">
                        <div className="section-heading">
                            <div>
                                <h2>Add Group Expense</h2>
                                <p>Record a shared expense with your group.</p>
                            </div>
                            <div className="connection-icon">
                                <Plus size={20} />
                            </div>
                        </div>

                        <form onSubmit={handleAddExpense} className="group-expense-form">

                            <div className="form-field">
                                <label>Expense title</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Dinner, Movie tickets"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-field">
                                <label>Amount (₹)</label>
                                <input
                                    type="number"
                                    placeholder="Enter amount"
                                    min="0.01"
                                    step="0.01"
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

                            <div className="form-field">
                                <label>Who paid?</label>
                                <select
                                    value={paidBy}
                                    onChange={(e) => setPaidBy(e.target.value)}
                                    required
                                >
                                    {group.members.map((member) => (
                                        <option key={member._id} value={member._id}>
                                            {member.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="participant-section">
                                <label>Split between</label>
                                <p>Select the members sharing this expense.</p>

                                <div className="participant-list">
                                    {group.members.map((member) => (
                                        <label
                                            key={member._id}
                                            className={`participant-option ${
                                                participants.includes(member._id)
                                                    ? "selected"
                                                    : ""
                                            }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={participants.includes(member._id)}
                                                onChange={() =>
                                                    handleParticipantChange(member._id)
                                                }
                                            />
                                            <span>{member.name}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {participants.length > 0 && amount && Number(amount) > 0 && (
                                <div className="split-preview">
                                    <span>Each person's share</span>
                                    <strong>
                                        ₹{(Number(amount) / participants.length).toFixed(2)}
                                    </strong>
                                </div>
                            )}

                            <button type="submit" className="primary-button add-expense-submit">
                                <Plus size={16} />
                                Add Expense
                            </button>

                        </form>
                    </div>

                    <div className="group-detail-card">
                        <div className="section-heading">
                            <div>
                                <h2>Group Expenses</h2>
                                <p>All expenses recorded in this group.</p>
                            </div>
                            <span className="connection-count">
                                {expenses.length}
                            </span>
                        </div>

                        {expenses.length === 0 ? (
                            <div className="connection-empty">
                                <Receipt size={26} />
                                <p>No expenses yet</p>
                                <span>Added expenses will appear here.</span>
                            </div>
                        ) : (
                            <div className="group-expense-list">
                                {expenses.map((expense) => (
                                    <div className="group-expense-item" key={expense._id}>
                                        <div className="expense-icon">
                                            {getCategoryIcon(expense.category)}
                                        </div>

                                        <div className="group-expense-info">
                                            <h3>{expense.title}</h3>
                                            <p>
                                                Paid by {expense.paidBy?.name || "Member"}
                                                {" · "}
                                                {expense.category}
                                            </p>
                                            <span>
                                                Split between {expense.splitBetween.length} members
                                            </span>
                                        </div>

                                        <strong className="group-expense-amount">
                                            ₹{Number(expense.amount).toFixed(2)}
                                        </strong>

                                        <div className="expense-split-details">
                                            {expense.splitBetween.map((split) => (
                                                <span key={split._id}>
                                                    {split.user?.name || "Member"}: ₹
                                                    {Number(split.amount).toFixed(2)}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>

                <div className="group-side-column">

                    <div className="group-detail-card">
                        <div className="section-heading">
                            <div>
                                <h2>Group Members</h2>
                                <p>People in this group.</p>
                            </div>
                            <span className="connection-count">
                                {group.members.length}
                            </span>
                        </div>

                        <div className="group-detail-members">
                            {group.members.map((member) => (
                                <div className="group-detail-member" key={member._id}>
                                    <div className="group-member-avatar">
                                        {member.name?.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <p>{member.name}</p>
                                        <span>{member.email}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="group-detail-card">
                        <div className="section-heading">
                            <div>
                                <h2>Group Balances</h2>
                                <p>Who owes whom.</p>
                            </div>
                            <div className="connection-icon">
                                <Wallet size={19} />
                            </div>
                        </div>

                        {balances.length === 0 ? (
                            <div className="connection-empty compact-empty">
                                <Wallet size={23} />
                                <p>All settled up!</p>
                                <span>No outstanding balances.</span>
                            </div>
                        ) : (
                            <div className="group-balance-list">
                                {balances.map((balance, index) => (
                                    <div className="group-balance-item" key={index}>
                                        <div className="balance-names">
                                            <strong>{balance.from}</strong>
                                            <span>owes</span>
                                            <strong>{balance.to}</strong>
                                        </div>
                                        <div className="balance-amount">
                                            ₹{Number(balance.amount).toFixed(2)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>

            </div>

        </div>
    );
}

export default GroupDetails;

