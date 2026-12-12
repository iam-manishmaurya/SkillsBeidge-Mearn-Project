import mongoose from 'mongoose';

const contractSchema = new mongoose.Schema({
    freelancer: { type: mongoose.Schema.Types.ObjectId, ref: 'Freelancer' },
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    proposal: { type: mongoose.Schema.Types.ObjectId, ref: 'Proposal' },
    agreedAmount: { type: Number, required: true },
    status: { type: String, enum: ['active', 'completed', 'terminated'], default: 'active' },
    
},
{ timestamps: true }
);

const contractModel = mongoose.model('Contract', contractSchema);
export default contractModel;