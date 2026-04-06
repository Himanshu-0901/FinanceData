import express from 'express';
import { createUser, updateUserStatus, getAllUsers } from '../controller/user.controller.js';
import { authenticate, authorize } from '../middleware/authMiddleware.middleware.js';

const router = express.Router();


router.use(authenticate);

// ONLY Admins can access 
router.use(authorize(['Admin']));

router.post('/create', createUser);
router.get('/', getAllUsers);
router.patch('/:id/status', updateUserStatus); 

export default router;