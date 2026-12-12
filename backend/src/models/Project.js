import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    title: { type: String, required: true },
    description: { type: String, required: true },
    budget: { type: Number, required: true },
    requiredSkills: { type: [String], default: [] },
    status: { type: String, enum: ['pending', 'in progress', 'completed'], default: 'pending' },
    deadline: { type: Date, required: true },
}, 
{ timestamps: true }
);
const projectModel = mongoose.model('Project', projectSchema);
export default projectModel;