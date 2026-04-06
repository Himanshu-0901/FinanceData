import express from 'express';
import { addRecord,getRecords,deleteRecord,updateRecord, getDashboardAnalytics } from '../controller/transaction.controller.js';
import { authenticate,authorize } from '../middleware/authMiddleware.middleware.js';

const router = express.Router();

// Authentication 
router.use(authenticate);

// DASHBOARD & VIEWING ROUTES
// Viewers, Analysts, and Admins can all access these
router.get('/summary', authorize(['Admin', 'Analyst', 'Viewer']), getDashboardAnalytics);
router.get('/', authorize(['Admin', 'Analyst', 'Viewer']), getRecords);


// MANAGEMENT ROUTES
// Only Admins can modify financial records

router.post('/', authorize(['Admin']), addRecord);

// Example of a route only an Admin could hit to delete
router.delete('/:id', authorize(['Admin']), deleteRecord);
router.put('/:id', authorize(['Admin']), updateRecord);

export default router;