const User = require("../models/User");
const Connection = require("../models/Connection");

// SEND CONNECTION REQUEST
const sendRequest = async (req, res) => {
    try {
        const { inviteCode } = req.body;

        // Find user using invitation code
        const receiver = await User.findOne({ inviteCode });

        if (!receiver) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Prevent sending request to yourself
        if (receiver._id.toString() === req.user) {
            return res.status(400).json({
                message: "You cannot connect with yourself"
            });
        }

        // Check whether a connection already exists in either direction
        const existingConnection = await Connection.findOne({
            $or: [
                { sender: req.user, receiver: receiver._id },
                { sender: receiver._id, receiver: req.user }
            ]
        });

        if (existingConnection) {
            return res.status(400).json({
                message: "Connection request already exists"
            });
        }

        // Create request
        const connection = await Connection.create({
            sender: req.user,
            receiver: receiver._id
        });

        res.status(201).json({
            message: "Connection request sent successfully",
            connection
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET PENDING REQUESTS
const getPendingRequests = async (req, res) => {
    try {
        const requests = await Connection.find({
            receiver: req.user,
            status: "pending"
        }).populate("sender", "name email inviteCode");

        res.status(200).json({
            requests
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// ACCEPT OR REJECT REQUEST
const respondToRequest = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["accepted", "rejected"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const connection = await Connection.findOne({
            _id: req.params.id,
            receiver: req.user,
            status: "pending"
        });

        if (!connection) {
            return res.status(404).json({
                message: "Pending request not found"
            });
        }

        connection.status = status;

        await connection.save();

        res.status(200).json({
            message: `Connection request ${status}`,
            connection
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET ACCEPTED CONNECTIONS
const getAcceptedConnections = async (req, res) => {
    try {
        const connections = await Connection.find({
            $or: [
                { sender: req.user, status: "accepted" },
                { receiver: req.user, status: "accepted" }
            ]
        })
        .populate("sender", "name email inviteCode")
        .populate("receiver", "name email inviteCode");

        const friends = connections.map(connection => {
            const friend = connection.sender._id.toString() === req.user
                ? connection.receiver
                : connection.sender;

            return {
                connectionId: connection._id,
                user: friend
            };
        });

        res.status(200).json({
            count: friends.length,
            friends
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    sendRequest,
    getPendingRequests,
    respondToRequest,
    getAcceptedConnections
};