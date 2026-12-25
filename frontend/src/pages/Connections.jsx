
import { useEffect, useState } from "react";
import { UserPlus, Users, Mail, Check, X, Copy } from "lucide-react";
import API from "../services/api";

function Connections() {
    const [inviteCode, setInviteCode] = useState("");
    const [pendingRequests, setPendingRequests] = useState([]);
    const [connections, setConnections] = useState([]);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchConnections = async () => {
        try {
            const [pendingResponse, acceptedResponse] = await Promise.all([
                API.get("/connections/pending"),
                API.get("/connections/accepted")
            ]);

            setPendingRequests(pendingResponse.data.requests || []);
            setConnections(acceptedResponse.data.friends || []);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load connections"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchConnections();
    }, []);

    const sendRequest = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            const response = await API.post("/connections/request", {
                inviteCode: inviteCode.trim()
            });

            setMessage(response.data.message || "Connection request sent!");
            setInviteCode("");
            fetchConnections();
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to send request"
            );
        }
    };

    const respondToRequest = async (id, status) => {
        setMessage("");
        setError("");

        try {
            await API.put(`/connections/${id}/respond`, { status });

            setMessage(`Request ${status} successfully!`);
            fetchConnections();
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to update request"
            );
        }
    };

    const copyInviteCode = async (code) => {
        try {
            await navigator.clipboard.writeText(code);
            setMessage("Invite code copied!");
            setError("");
        } catch {
            setError("Unable to copy invite code.");
        }
    };

    if (loading) {
        return <div className="dashboard-message">Loading connections...</div>;
    }

    return (
        <div className="connections-page">

            <div className="dashboard-heading">
                <div>
                    <h1>Connections</h1>
                    <p>Manage your connections and connect with friends.</p>
                </div>
            </div>

            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}

            <div className="connection-add-card">
                <div className="connection-card-heading">
                    <div className="connection-icon">
                        <UserPlus size={20} />
                    </div>
                    <div>
                        <h2>Add a connection</h2>
                        <p>Enter someone's invite code to connect with them.</p>
                    </div>
                </div>

                <form onSubmit={sendRequest} className="connection-form">
                    <input
                        type="text"
                        placeholder="Enter invite code (e.g. SM12345)"
                        value={inviteCode}
                        onChange={(e) => setInviteCode(e.target.value)}
                        required
                    />

                    <button type="submit" className="primary-button">
                        <UserPlus size={16} />
                        Send Request
                    </button>
                </form>
            </div>

            <div className="connection-section">
                <div className="section-heading">
                    <div>
                        <h2>Pending Requests</h2>
                        <p>People who want to connect with you.</p>
                    </div>
                    <span className="connection-count">
                        {pendingRequests.length}
                    </span>
                </div>

                {pendingRequests.length === 0 ? (
                    <div className="connection-empty">
                        <Users size={25} />
                        <p>No pending requests</p>
                        <span>New connection requests will appear here.</span>
                    </div>
                ) : (
                    <div className="connection-list">
                        {pendingRequests.map((request) => (
                            <div className="connection-item" key={request._id}>
                                <div className="connection-avatar">
                                    {request.sender.name?.charAt(0).toUpperCase()}
                                </div>

                                <div className="connection-person">
                                    <h3>{request.sender.name}</h3>
                                    <p>
                                        <Mail size={13} />
                                        {request.sender.email}
                                    </p>
                                </div>

                                <div className="connection-actions">
                                    <button
                                        className="accept-button"
                                        onClick={() =>
                                            respondToRequest(request._id, "accepted")
                                        }
                                    >
                                        <Check size={15} />
                                        Accept
                                    </button>

                                    <button
                                        className="reject-button"
                                        onClick={() =>
                                            respondToRequest(request._id, "rejected")
                                        }
                                    >
                                        <X size={15} />
                                        Reject
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="connection-section">
                <div className="section-heading">
                    <div>
                        <h2>My Connections</h2>
                        <p>People you're connected with on SplitMate.</p>
                    </div>
                    <span className="connection-count">
                        {connections.length}
                    </span>
                </div>

                {connections.length === 0 ? (
                    <div className="connection-empty">
                        <Users size={25} />
                        <p>No connections yet</p>
                        <span>Send an invite code to start connecting.</span>
                    </div>
                ) : (
                    <div className="connection-list">
                        {connections.map((connection) => (
                            <div
                                className="connection-item"
                                key={connection.connectionId}
                            >
                                <div className="connection-avatar">
                                    {connection.user.name?.charAt(0).toUpperCase()}
                                </div>

                                <div className="connection-person">
                                    <h3>{connection.user.name}</h3>
                                    <p>
                                        <Mail size={13} />
                                        {connection.user.email}
                                    </p>
                                </div>

                                <div className="connection-invite">
                                    <span>{connection.user.inviteCode}</span>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            copyInviteCode(connection.user.inviteCode)
                                        }
                                        title="Copy invite code"
                                    >
                                        <Copy size={15} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}

export default Connections;

