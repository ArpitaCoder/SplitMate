import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, Plus, ArrowRight, UserPlus, UsersRound } from "lucide-react";
import API from "../services/api";

function Groups() {
    const [groups, setGroups] = useState([]);
    const [groupName, setGroupName] = useState("");
    const [inviteCodes, setInviteCodes] = useState({});
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchGroups = async () => {
        try {
            const response = await API.get("/groups");
            setGroups(response.data.groups || response.data);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load groups"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGroups();
    }, []);

    const createGroup = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            const response = await API.post("/groups", {
                name: groupName
            });

            setMessage(response.data.message || "Group created successfully!");
            setGroupName("");
            fetchGroups();
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to create group"
            );
        }
    };

    const addMember = async (e, groupId) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            const response = await API.post(
                `/groups/${groupId}/members`,
                { inviteCode: inviteCodes[groupId] }
            );

            setMessage(response.data.message || "Member added successfully!");

            setInviteCodes((prev) => ({
                ...prev,
                [groupId]: ""
            }));

            fetchGroups();
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to add member"
            );
        }
    };

    

    if (loading) {
        return <div className="dashboard-message">Loading groups...</div>;
    }

    return (
        <div className="groups-page">

            <div className="dashboard-heading">
                <div>
                    <h1>My Groups</h1>
                    <p>Manage your groups and shared expenses.</p>
                </div>
                <span className="group-total">
                    <Users size={15} />
                    {groups.length} Groups
                </span>
            </div>

            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}

            <div className="create-group-card">
                <div className="connection-card-heading">
                    <div className="connection-icon">
                        <Plus size={21} />
                    </div>
                    <div>
                        <h2>Create a new group</h2>
                        <p>Start sharing expenses with your connections.</p>
                    </div>
                </div>

                <form onSubmit={createGroup} className="create-group-form">
                    <input
                        type="text"
                        placeholder="Enter group name"
                        value={groupName}
                        onChange={(e) => setGroupName(e.target.value)}
                        required
                    />

                    <button type="submit" className="primary-button">
                        <Plus size={16} />
                        Create Group
                    </button>
                </form>
            </div>

            <div className="groups-section">
                <div className="section-heading">
                    <div>
                        <h2>Your Groups</h2>
                        <p>All the groups you're part of.</p>
                    </div>
                </div>

                {groups.length === 0 ? (
                    <div className="connection-empty">
                        <UsersRound size={28} />
                        <p>No groups yet</p>
                        <span>Create your first group to get started.</span>
                    </div>
                ) : (
                    <div className="groups-grid">
                        {groups.map((group) => (
                            <div className="group-card" key={group._id}>

                                <div className="group-card-top">
                                    <div className="group-card-icon">
                                        <UsersRound size={21} />
                                    </div>

                                    <span className="group-member-count">
                                        <Users size={13} />
                                        {group.members.length} Members
                                    </span>
                                </div>

                                <h3>{group.name}</h3>

                                <p className="group-created-by">
                                    Created by {group.createdBy?.name || "Unknown"}
                                </p>

                                <div className="group-members">
                                    <h4>Members</h4>

                                    {group.members.map((member) => (
                                        <div
                                            className="group-member"
                                            key={member._id}
                                        >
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

                                <form
                                    className="add-member-form"
                                    onSubmit={(e) => addMember(e, group._id)}
                                >
                                    <h4>
                                        <UserPlus size={15} />
                                        Add a member
                                    </h4>

                                    <input
                                        type="text"
                                        placeholder="Enter invite code"
                                        value={inviteCodes[group._id] || ""}
                                        onChange={(e) =>
                                            setInviteCodes((prev) => ({
                                                ...prev,
                                                [group._id]: e.target.value
                                            }))
                                        }
                                        required
                                    />

                                    <button
                                        type="submit"
                                        className="add-member-button"
                                    >
                                        Add Member
                                    </button>
                                </form>

                                <Link
                                    to={`/groups/${group._id}`}
                                    className="view-group-link"
                                >
                                    View Group Details
                                    <ArrowRight size={16} />
                                </Link>

                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}

export default Groups;

