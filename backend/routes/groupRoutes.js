const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const {createGroup,addMember,getMyGroups}= require("../controllers/groupController");

router.post("/", protect, createGroup);
router.get("/", protect, getMyGroups);
router.post("/:id/members", protect, addMember);

module.exports = router;