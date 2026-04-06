import Transaction from "../models/transaction.models.js";

// Basic CRUD
export const createTransaction = async (data) => {
    return await Transaction.create(data);
};

export const getFilteredTransactions = async (queryFilters,page,limit) => {
    const skipValue = (page - 1) * limit;

    
    const [records, totalRecords] = await Promise.all([
        Transaction.find(queryFilters)
            .sort({ date: -1 }) // Newest transactions first
            .skip(skipValue)
            .limit(limit),
        Transaction.countDocuments(queryFilters)
    ]);
    const totalPages = Math.ceil(totalRecords / limit);

    return {
        records,
        pagination: {
            totalRecords,
            totalPages,
            currentPage: page,
            limit,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1
        }
    };
};

export const deleteTransaction = async (id) => {
    return await Transaction.findByIdAndDelete(id);
};

export const updateTransaction = async (id, updatedData) => {
    return await Transaction.findByIdAndUpdate(id, updatedData, { new: true });     
};

// Dashboard Summary Aggregations
export const getDashboardSummary = async () => {
    // Aggregate income, expenses, and net balance
    const totals = await Transaction.aggregate([
        {
            $group: {
                _id: "$type",
                totalAmount: { $sum: "$amount" }
            }
        }
    ]);

    let income = 0;
    let expenses = 0;

    totals.forEach(item => {
        if (item._id === 'income') income = item.totalAmount;
        if (item._id === 'expense') expenses = item.totalAmount;
    });

    // Aggregate totals by category
    const categoryTotals = await Transaction.aggregate([
        {
            $group: {
                _id: "$category",
                total: { $sum: "$amount" }
            }
        }
    ]);

    return {
            income,
            expenses,
            netBalance: income - expenses,
            categoryTotals
    };
};


export const getRecentActivity = async (limit = 5) => {
    return await Transaction.find()
        .sort({ createdAt: -1 }) 
        .limit(limit)
        .populate('createdBy', 'name'); 
};

export const getMonthlyTrends = async () => {
    return await Transaction.aggregate([
        {
            $group: {
                _id: {
                    year: { $year: "$date" },
                    month: { $month: "$date" },
                    type: "$type" 
                },
                totalAmount: { $sum: "$amount" }
            }
        },
        {
            
            $sort: { "_id.year": -1, "_id.month": -1 }
        },
        {
            
            $project: {
                _id: 0,
                year: "$_id.year",
                month: "$_id.month",
                type: "$_id.type",
                totalAmount: 1
            }
        }
    ]);
};