import User from "../models/user.models.js";
import { generateHashPassword } from "../utils/hashPassword.js";
import { sendError, sendSuccess } from "../utils/response.js";

export const createUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password) {
            sendError(res, null, 'Name, email, and password are required fields.', 400);    
            return;
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            sendError(res, null, 'A user with this email already exists.', 409);
            return;
        }

        const hashPassword = await generateHashPassword(password);
        
        const newUser = await User.create({
            name,
            email,
            password: hashPassword, 
            role: role || 'Viewer'
        });
        
        newUser.password = undefined; 
        sendSuccess(res, newUser, 'User created successfully', 201);
        return; 
    } catch (error) {
        sendError(res, null, 'Failed to create user', 500);
        return;
    }
};


export const updateUserStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!['Active', 'Inactive'].includes(status)) {
            sendError(res, null, 'Invalid status. Must be Active or Inactive.', 400);
            return;
        }

        const updatedUser = await User.findByIdAndUpdate(
            id, 
            { status }, 
            { new: true } 
        ).select('-password');

        if (!updatedUser) {
            sendError(res, null, 'User not found.', 404);
            return;
        }
        sendSuccess(res, updatedUser, 'User status updated successfully', 200);
        return;
    } catch (error) {
        sendError(res, null, 'Failed to update user status', 500);
        return;
    }
};

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        sendSuccess(res, users, 'Users fetched successfully', 200);
        return;
    } catch (error) {
        sendError(res, null, 'Failed to fetch users', 500);
        return;
    }
};

