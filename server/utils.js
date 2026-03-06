import jwt from "jsonwebtoken"
export const sendResponse = (res, success, message, status, data = {}) => {
    try {
        res.status(status).json({
            success: success,
            message: message || "Server Error",
            data,
        })
    } catch (error) {
        console.log(error);
    }
}

export const generateToken = (user) => {
    return jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );
};