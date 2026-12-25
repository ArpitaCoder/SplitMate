
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await API.get("/dashboard");
                setDashboard(response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "We couldn't load your dashboard. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) {
        return (
            <div className="dashboard-message">
                Getting your finances ready...
            </div>
        );
    }

    if (error) {
        return (
            <div className="dashboard-message error-message">
                {error}
            </div>
        );
    }

    if (!dashboard) {
        return (
            <div className="dashboard-message">
                No dashboard information available.
            </div>
        );
    }

    const {
        user,
        budget,
        groups = [],
        pendingRequests = 0,
        recentExpenses = []
    } = dashboard;

    const monthlyBudget = Number(budget.monthlyBudget) || 0;
    const totalSpent = Number(budget.totalSpent) || 0;
    const remainingBudget = Number(budget.remainingBudget) || 0;

    

    const formatCurrency = (amount) =>
        `₹${Number(amount || 0).toLocaleString("en-IN", {
            maximumFractionDigits: 2
        })}`;

    return (
        <div className="dashboard-page">

            {/* Welcome heading */}

            <div className="dashboard-heading">
                <div>
                    <h1>Good to see you, {user.name}!</h1>
                    <p>
                        Here's a little overview of where your money is going.
                    </p>
                </div>

                <div className="dashboard-actions">
                    <Link to="/expenses" className="secondary-action">
                        View expenses
                    </Link>

                    <Link to="/groups" className="primary-action">
                        + Create a group
                    </Link>
                </div>
            </div>


            {/* Financial overview */}

            <section className="dashboard-stats">

                <div className="stat-card">
                    <div className="stat-card-top">
                        <span>Monthly budget</span>
                        <span className="stat-symbol">₹</span>
                    </div>

                    <h2>{formatCurrency(monthlyBudget)}</h2>
                    <p>Your spending limit for this month</p>
                </div>

                <div className="stat-card">
                    <div className="stat-card-top">
                        <span>Total spent</span>
                        <span className="stat-symbol">↗</span>
                    </div>

                    <h2>{formatCurrency(totalSpent)}</h2>
                    <p>What you've spent this month</p>
                </div>

                <div className="stat-card">
                    <div className="stat-card-top">
                        <span>Money remaining</span>
                        <span className="stat-symbol">✓</span>
                    </div>

                    <h2>{formatCurrency(remainingBudget)}</h2>
                    <p>
                        {remainingBudget < 0
                            ? "You've gone over your budget"
                            : "Still available to spend"}
                    </p>
                </div>

            </section>

            {/* Groups and connection requests */}

            <section className="dashboard-middle">

                <div className="dashboard-card groups-card">

                    <div className="section-heading">
                        <div>
                            <h3>Your groups</h3>
                            <p>Keep track of shared expenses</p>
                        </div>

                        <Link to="/groups" className="section-link">
                            View all →
                        </Link>
                    </div>

                    {groups.length === 0 ? (
                        <div className="empty-state">
                            <p>You haven't joined a group yet.</p>
                            <Link to="/groups">
                                Create your first group
                            </Link>
                        </div>
                    ) : (
                        <div className="dashboard-group-list">

                            {groups.map((group) => (
                                <Link
                                    to={`/groups/${group._id}`}
                                    key={group._id}
                                    className="dashboard-group-item"
                                >
                                    <div className="group-icon">
                                        {group.name?.charAt(0).toUpperCase()}
                                    </div>

                                    <div className="group-info">
                                        <h4>{group.name}</h4>
                                        <p>
                                            {group.members.length} members
                                        </p>
                                    </div>

                                    <span className="group-arrow">→</span>
                                </Link>
                            ))}

                        </div>
                    )}

                </div>


                <div className="dashboard-card requests-card">

                    <div className="section-heading">
                        <div>
                            <h3>Connection requests</h3>
                            <p>Stay up to date with your connections</p>
                        </div>

                        <span className="request-count">
                            {pendingRequests}
                        </span>
                    </div>

                    <div className="request-content">
                        <p>
                            {pendingRequests === 0
                                ? "You're all caught up. No new requests waiting for you."
                                : `You have ${pendingRequests} request${pendingRequests === 1 ? "" : "s"} waiting for your response.`}
                        </p>

                        <Link to="/connections" className="section-link">
                            Manage connections →
                        </Link>
                    </div>

                </div>

            </section>


            {/* Recent activity */}

            <section className="dashboard-card recent-expenses-card">

                <div className="section-heading">
                    <div>
                        <h3>Recent activity</h3>
                        <p>Your latest expenses in one place</p>
                    </div>

                    <Link to="/expenses" className="section-link">
                        View all →
                    </Link>
                </div>

                {recentExpenses.length === 0 ? (
                    <div className="empty-state">
                        <p>No expenses yet. Your activity will appear here.</p>

                        <Link to="/expenses">
                            Add your first expense
                        </Link>
                    </div>
                ) : (
                    <div className="expense-list">

                        {recentExpenses.map((expense) => (
                            <div
                                className="dashboard-expense-item"
                                key={expense._id}
                            >
                                <div className="expense-icon">
                                    {expense.category?.charAt(0).toUpperCase() || "E"}
                                </div>

                                <div className="expense-info">
                                    <h4>{expense.title}</h4>

                                    <p>
                                        {expense.category} · {expense.type}
                                        {" · "}Paid by {expense.paidBy?.name || "Unknown"}
                                    </p>
                                </div>

                                <div className="expense-amount">
                                    {formatCurrency(expense.amount)}
                                </div>
                            </div>
                        ))}

                    </div>
                )}

            </section>


            {/* Account information */}

            <section className="dashboard-card profile-card">

                <div className="section-heading">
                    <div>
                        <h3>Your account</h3>
                        <p>A few details about your SplitMate profile</p>
                    </div>
                </div>

                <div className="profile-details">

                    <div>
                        <span>Name</span>
                        <strong>{user.name}</strong>
                    </div>

                    <div>
                        <span>Email address</span>
                        <strong>{user.email}</strong>
                    </div>

                    <div>
                        <span>Your invite code</span>
                        <strong>{user.inviteCode}</strong>
                    </div>

                </div>

            </section>

        </div>
    );
}

export default Dashboard;

