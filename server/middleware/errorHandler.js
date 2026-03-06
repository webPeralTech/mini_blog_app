// errorHandler.js

// Common error handler middleware
const errorHandler = (err, req, res, next) => {
    console.error(err.stack || err.message || err);

    // Mongoose validation error
    if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map((val) => val.message);
        return res.status(400).json({
            success: false,
            message: messages.join(", "),
            data: [],
        });
    }

    // Mongoose bad ObjectId
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Resource not found with given ID",
            data: [],
        });
    }

    // Duplicate key error
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue);
        return res.status(400).json({
            success: false,
            message: `Duplicate value for field: ${field}`,
            data: [],
        });
    }

    // Default server error
    return res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Server Error",
        data: [],
    });
};

export default errorHandler;