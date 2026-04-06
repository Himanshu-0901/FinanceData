import * as transactionService from '../services/transaction.services.js';
import { sendError, sendSuccess } from '../utils/response.js';

export const addRecord = async (req, res) => {
    try {
        const { amount, type, category, notes } = req.body;

        // Input Validation
        if (!amount || !type || !category) {
            sendError(res, null, 'Amount, type, and category are required fields.', 400);
            return;
        }

        const data = { ...req.body, createdBy: req.user.id };
        const newRecord = await transactionService.createTransaction(data);
        sendSuccess(res, newRecord, 'Record created successfully', 201);
        return;
    } catch (error) {
        sendError(res, null, error.message, 500);
        return;
    }
};

export const getRecords = async (req, res) => {
    try {
        // Build filters from query params (e.g., ?type=income&category=freelance)
        const filters = {};
        const page = parseInt(req.query.page) || 1; 
        const limit = req.query.limit ? parseInt(req.query.limit) : 10;  
        console.log(page,limit)
        if (req.query.type) filters.type = req.query.type;
        if (req.query.category) filters.category = req.query.category;
        if(req.query.startDate || req.query.endDate){
            filters.date = {};
            if(req.query.startDate) filters.date.$gte = new Date(req.query.startDate);
            if(req.query.endDate) filters.date.$lte = new Date(req.query.endDate);
        }
        if(req.user.role !== 'Admin'){
        filters.createdBy = req.user.id; 
        }
        const records = await transactionService.getFilteredTransactions(filters,page,limit);
        sendSuccess(res, records, 'Records fetched successfully', 200);
        return;
      
    } catch (error) {
        sendError(res, null, error.message, 500);
        return;
    }
};

export const deleteRecord = async (req, res) => {
    try {
        const { id } = req.params;
        await transactionService.deleteTransaction(id);
        sendSuccess(res, null, 'Record deleted successfully', 200);
        return;
    } catch (error) {
        sendError(res, null, error.message, 500);
        return;
    }
};

export const updateRecord = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;
        const updatedRecord = await transactionService.updateTransaction(id, updatedData);
        sendSuccess(res, updatedRecord, 'Record updated successfully', 200);
        return;
    } catch (error) {
        res.status(500).json({ error: 'Failed to update record' });
        sendError(res, null, 'Failed to update record', 500);
        return;
    }
};

export const getDashboardAnalytics = async (req, res) => {
    try {
        // Run all analytics queries in parallel for maximum   
        const [recentActivity, monthlyTrends, summary] = await Promise.all([
            transactionService.getRecentActivity(5),
            transactionService.getMonthlyTrends(),
            transactionService.getDashboardSummary() // The function we created earlier
        ]);
        sendSuccess(res, { summary, recentActivity, monthlyTrends }, 'Dashboard analytics fetched successfully', 200);
        return;
    } catch (error) {
        sendError(res, null, error.message, 500);
        return;
    }
    
};