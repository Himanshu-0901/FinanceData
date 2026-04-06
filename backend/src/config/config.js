import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  mongoURI: process.env.MONGO_URI || 'mongodb://localhost:27017/finance-data',
  jwtSecret: process.env.JWT_SECRET,
  admin_email:process.env.ADMIN_EMAIL,
  admin_password:process.env.ADMIN_PASSWORD,
  node_env:process.env.NODE_ENV
};  

