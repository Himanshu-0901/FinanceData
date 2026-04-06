import express from 'express';
import { config } from './config/config.js';
import { connectDB } from './config/mongodb.config.js';
import { ensureAdminExists } from './utils/adminexists.js';
import transactionRoutes from './routes/transaction.routes.js';
import userRoutes from './routes/user.routes.js';
import cookieParser from 'cookie-parser';
import { loginUser } from './controller/login.controller.js';
const app = express();
app.use(express.json());
app.use(cookieParser());
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.post('/api/login',loginUser)
app.use('/api/users', userRoutes);
app.use('/api/transactions', transactionRoutes);

const PORT = config.port;

app.listen(PORT, () => {
   connectDB();
   ensureAdminExists();
  console.log(`Server is running on port ${PORT}`);
}); 
