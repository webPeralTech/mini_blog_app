import User from "../../models/users/users.model.js";
import { sendResponse, generateToken } from "../../utils.js"

export const signUp = async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const user = await User.create({ username, email, password });
        sendResponse(res, true, "User Registered!", 201, { token: generateToken(user) });
    } catch (err) {
        sendResponse(res, false, err.message, 400);
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user && await user.matchPassword(password)) {
            sendResponse(res, true, "Loggedin!", 200, { token: generateToken(user) });
        } else {
            sendResponse(res, false, "Invalid credentials!", 400);
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
        sendResponse(res, false, err.message, 500);
    }
}
