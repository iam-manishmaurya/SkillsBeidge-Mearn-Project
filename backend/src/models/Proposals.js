import mongoose from "mongoose";

const proposalSchema = new mongoose.Schema({
    project: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
    freelancer: { type: mongoose.Schema.Types.ObjectId, ref: "Freelancer" },
    bidAmount: { type: Number, required: true },
    completionDays: { type: String, required: true },
    status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" },
    proposalText: { type: String, required: true },
},
{ timestamps: true }
);
const proposalModel = mongoose.model("Proposal", proposalSchema);
export default proposalModel;