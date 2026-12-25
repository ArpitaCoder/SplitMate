const Group = require("../models/Group");
const Connection = require("../models/Connection");
const User = require("../models/User");

// CREATE GROUP
const createGroup = async (req, res) => {
    try {
        const { name } = req.body;

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Group name is required"
            });
        }

        const group = await Group.create({
            name: name.trim(),
            createdBy: req.user,
            members: [req.user]
        });

        res.status(201).json({
            message: "Group created successfully",
            group
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// ADD MEMBER TO GROUP
const addMember = async (req, res) => {
    try {
        const { inviteCode } = req.body;
        const { id } = req.params;

        // Find group
        const group = await Group.findById(id);

        if (!group) {
            return res.status(404).json({
                message: "Group not found"
            });
        }

        // Only group members can add new members
        if (!group.members.some(member => member.toString() === req.user)) {
            return res.status(403).json({
                message: "You are not a member of this group"
            });
        }

        // Find user using invite code
        const user = await User.findOne({ inviteCode });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Check accepted connection in either direction
        const connection = await Connection.findOne({
            $or: [
                { sender: req.user, receiver: user._id, status: "accepted" },
                { sender: user._id, receiver: req.user, status: "accepted" }
            ]
        });

        if (!connection) {
            return res.status(403).json({
                message: "You can only add connected users"
            });
        }

        // Prevent duplicate members
        if (group.members.some(member => member.toString() === user._id.toString())) {
            return res.status(400).json({
                message: "User is already a group member"
            });
        }

        group.members.push(user._id);

        await group.save();

        res.status(200).json({
            message: "Member added successfully",
            group
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET MY GROUPS
const getMyGroups = async (req, res) => {
    try {
        const groups = await Group.find({
            members: req.user
        })
        .populate("members", "name email inviteCode")
        .populate("createdBy", "name email");

        res.status(200).json({
            count: groups.length,
            groups
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
module.exports = {
    createGroup,
    addMember,
    getMyGroups
};