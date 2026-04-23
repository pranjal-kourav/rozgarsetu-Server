import mongoose from "mongoose";
import jobApplicationModel from "../models/jobApplication.model.js";
import jobPostingModel from "../models/jobPosting.model.js";
import gigServiceModel from "../models/gigService.model.js";

export const handleJobApply = async (req, res) => {
    const jobId = req.params.jobId;
    if (!jobId || !mongoose.isValidObjectId(jobId))
        return res.status(400).json({ err: "invalid jobId" });

    const { seekerId, gigId = null } = req.parsedBody;

    try {
        if (gigId !== null) {
            const gig = await gigServiceModel.findById(gigId);

            if (!gig) return res.status(400).json({ err: "no gig available with this gigId" });
        }

        const job = await jobPostingModel.findById(jobId);
        if (!job) return res.status(400).json({ err: "job doesn't exist with this jobId" });

        const alreadyApplied = await jobPostingModel.findOne({ _id: jobId, appliedBy: seekerId });
        if (alreadyApplied) {
            return res.status(400).json({ err: "seeker already applied to this job" });
        }

        await jobApplicationModel.create({
            ...req.parsedBody,
            jobId,
            gigId,
            status: 'Applied'
        });

        await jobPostingModel.findByIdAndUpdate(
            jobId,
            { $push: { appliedBy: seekerId } },
            { returnDocument: 'after' }
        );

        return res.status(200).json({ msg: "successfully applied for the job" });
    } catch (err) {
        console.log("error: ", err);
        return res.status(500).json({ err: err.message });
    }
};

export const handleGetAllJobs = async (req, res) => {
    try {
        const allJobs = await jobPostingModel.find({ });

        return res.status(200).json({ data: allJobs });
    } catch (err) {
        console.log("error: ", err);
        return res.status(400).json({ err: err.message });
    }
};