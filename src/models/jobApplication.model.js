import { Schema, model } from "mongoose";

const jobApplicationSchema = new Schema({
    seekerId: {
        type: Schema.Types.ObjectId,
        ref: "Seeker",
        required: true
    },
    jobId: {
        type: Schema.Types.ObjectId,
        ref: "JobPosting",
        required: true
    },
    gigId: {
        type: Schema.Types.ObjectId,
        ref: "GigService",
        required: false
    },
    coverMessage: {
        type: String,
        required: false
    },
    status: {
        type: String,
        enum: ['Applied', 'Selected', 'Rejected'],
        required: true,
    },
}, { timestamps: true });

export default model("jobApplication", jobApplicationSchema);