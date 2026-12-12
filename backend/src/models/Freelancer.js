import mongoose from "mongoose";

const freelancerSchema = new mongoose.Schema({
    user: {type: mongoose.Schema.Types.ObjectId,ref: "User"},
    bio: {type: String,required: true},
    skills: {type: [String],default: []},
    hourlyRate: {type: Number},
    experience: {type: Number},
    projects: {type: {link:String,details:String},default: []},
    profilePicture: String,
    resume: String,

},
{timestamps: true}
);

const freelancerModel = mongoose.model("Freelancer", freelancerSchema);
export default freelancerModel;
