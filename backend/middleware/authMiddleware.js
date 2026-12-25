const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: "Authentication required. Please log in."
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded.id;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired session. Please log in again."
        });
    }
};

module.exports = authMiddleware;