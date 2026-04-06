import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
    amount: { 
        type: Number, 
        required: true, 
        min: [0, 'Amount must be positive'] 
    },
    type:{ 
        type: String, 
        enum: ['income', 'expense'], 
        required: true 
    },
    category:{ 
        type: String,
        required: true 
    },
    date:{ 
        type: Date,
        default: Date.now 
    },
    notes:{ 
        type: String,
        trim: true 
    },
    createdBy:{ 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User' 
    }
    },
    { 
    timestamps: true 
});

const Transaction = mongoose.model('Transaction', transactionSchema);
export default Transaction;