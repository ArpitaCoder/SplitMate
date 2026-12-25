const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    sendRequest,
    getPendingRequests,
    respondToRequest,
    getAcceptedConnections
} = require("../controllers/connectionController");

router.post("/request", protect, sendRequest);

router.get("/pending", protect, getPendingRequests);

router.get("/accepted", protect, getAcceptedConnections);

router.put("/:id/respond", protect, respondToRequest);

module.exports = router;