import { config } from "../config/config.js";
import User from "../models/user.models.js";
import { generateHashPassword } from "./hashPassword.js";

export const ensureAdminExists = async () => {

    const adminCount = await User.countDocuments({ role: 'Admin' });
    
    if (adminCount === 0) {
        const password = config.admin_password;
        // Hash the password here
        const hashPassword = generateHashPassword(password);
        
        await User.create({
            name: 'Admin',
            email: config.admin_email,       
            password: hashPassword,
            role: 'Admin'
        });
        
    }
};
