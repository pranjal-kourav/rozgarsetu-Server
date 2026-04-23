import jobPostingModel from "../models/jobPosting.model.js"
import hirerModel from "../models/hirer.model.js";
import seekerModel from "../models/seeker.model.js";
import jobApplicationModel from "../models/jobApplication.model.js";
import userModel from "../models/user.model.js";
import mongoose from "mongoose";

export const handleCreateJob = async (req, res) => {
    try {
        const { hirerId, salary } = req.parsedBody;

        if (!hirerId) return res.status(400).json({ err: "no hirerId provided" });

        const hirer = await hirerModel.findById(hirerId);
        if (!hirer) return res.status(400).json({ err: "no hirer found with this Id" });

        if (salary?.max < salary?.min) {
            return res.status(400).json({ err: "salary max must be greater than or equal to salary min" });
        }

        const response = await jobPostingModel.create(req.parsedBody);

        return res.status(201).json({ msg: "job created successfully", id: response._id });
    } catch (err) {
        console.log("error: ", err);
        return res.status(500).json({ err: err.message });
    }
};

export const handleAppliedByUpdate = async (req, res) => {
    const jobId = req.params.jobId;
    const { seekerId } = req.parsedBody;

    if (!jobId || !mongoose.isValidObjectId(jobId))
        return res.status(400).json({ err: "invalid jobId" });

    console.log("working");

    try {
        const job = await jobPostingModel.findById(jobId);

        if (!job) return res.status(400).json({ err: "invalid jobId" });

        const seeker = await seekerModel.findById(seekerId);

        if (!seeker) return res.status(400).json({ err: "invalid seekerId" });

        const appliedSeeker = await jobPostingModel.findOne({ _id: jobId, appliedBy: seekerId });
        if (appliedSeeker) {
            return res.status(400).json({ err: "seeker already applied to this job" });
        }

        await jobPostingModel.findByIdAndUpdate(
            jobId,
            { $push: { appliedBy: seekerId } },
            { new: true }
        );

        return res.status(200).json({ msg: "successfully applied for the job" });
    } catch (err) {
        console.log("error: ", err);
        return res.status(500).json({ err: err.message});
    }
};

export const handleSeeApplicants = async (req, res) => {
    const jobId = req.params.jobId;

    if (!jobId || !mongoose.isValidObjectId(jobId))
        return res.status(400).json({ err: "invalid jobId" });

    const { hirerId } = req.parsedBody;

    try {
        const job = await jobPostingModel.findById(jobId);
        if (!job) return res.status(400).json({ err: "invalid jobId" });

        if (job.hirerId.toString() !== hirerId) return res.status(400).json({ err: "job's hirer is different" });

        const seekerDocs = await seekerModel.find({ _id: { $in: job.appliedBy } });
        const userIds = seekerDocs.map((s) => s.userId);
        const users = await userModel.find({ _id: { $in: userIds } });
        const userById = new Map(users.map((u) => [u._id.toString(), u]));

        const applicants = seekerDocs.map((s) => {
            const u = userById.get(s.userId.toString());
            return {
                seekerId: s._id.toString(),
                userId: s.userId.toString(),
                name: u?.fullName ?? "Unknown",
                phone: u?.phoneNumber != null ? String(u.phoneNumber) : "",
                email: u?.emailId ?? "",
                district: u?.district ?? "",
                profileImgUrl: u?.profileImgUrl ?? "",
                description: s?.description ?? "",
            };
        });

        return res.status(200).json({ appliedBy: job.appliedBy, applicants });
    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: "INTERNAL SERVER ERROR" });
    }
};

export const handleGetJobs = async (req, res) => {
    const hirerId = req.query?.hirerId;
    if (!hirerId || !mongoose.isValidObjectId(hirerId)) return res.status(400).json({ err: "invalid hirerId" });

    try {
        const allJobs = await jobPostingModel.find({ hirerId });

        return res.status(200).json({ data: allJobs });
    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: "INTERNAL SERVER ERROR" });
    }
};

export const handleSelectApplicant = async (req, res) => {
    const jobId = req.params.jobId;

    if (!jobId || !mongoose.isValidObjectId(jobId))
        return res.status(400).json({ err: "invalid jobId" });

    const { hirerId, seekerId } = req.parsedBody;

    try {
        const job = await jobPostingModel.findById(jobId);
        if (!job) return res.status(400).json({ err: "invalid jobId" });

        if (job.hirerId.toString() !== hirerId) {
            return res.status(400).json({ err: "job's hirer is different" });
        }

        if (!job.appliedBy || !job.appliedBy.some((applicantId) => applicantId.toString() === seekerId)) {
            return res.status(400).json({ err: "seekerId not found in applicants for this job" });
        }

        await Promise.all([
            jobApplicationModel.updateMany(
                { jobId, seekerId: { $ne: seekerId } },
                { $set: { status: "Rejected" } }
            ),
            jobApplicationModel.updateOne(
                { jobId, seekerId },
                { $set: { status: "Selected" } }
            ),
        ]);

        await jobPostingModel.findByIdAndUpdate(
            jobId,
            { $set: { selectedOne: seekerId } }
        );

        return res.status(200).json({ msg: "successfully selected the applicant" })
    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: "INTERNAL SERVER ERROR" });
    }
};