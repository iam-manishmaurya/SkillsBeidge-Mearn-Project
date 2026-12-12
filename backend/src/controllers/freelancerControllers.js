import freelancerModel from '../models/freelancerModel.js';

async function activeFreelancer(req, res) {
    const { userId,bio,skills,hourlyRate,experience,projects } = req.body;
    const { profilePicture, resume } = req.files;
    const newFreelancer = new freelancerModel({
        user: userId, 
        bio,
        skills,
        hourlyRate,
        experience,
        projects,
        profilePicture,
        resume
    });
    const newFreelancerData = await newFreelancer.save();
    userModel.findByIdAndUpdate(userId, { role: "freelancer" });
    return res.send({
        success: true,
        message: "Freelancer profile created successfully",
        data: newFreelancerData
    });
}

async function getFreelancerById(req, res) {
    const freelancerId = req.params.id;
    const freelancerData = await freelancerModel.findById(freelancerId).populate("user");
    return res.send({
        success: true,
        message: "Freelancer profile fetched successfully",
        data: freelancerData
    });
}


export { activeFreelancer, getFreelancerById };
