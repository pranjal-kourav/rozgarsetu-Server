import { Schema, model } from "mongoose";

const jobPostingSchema = new Schema({
    hirerId: {
        type: Schema.Types.ObjectId,
        ref: "Hirer",
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ['Retail', 'IT', 'Consultancy', 'Sales', 'Delivery', 'Others'],
        required: true
    },
    jobType: {
        type: String,
        enum: ['Full Time', 'Part Time', 'Internship', 'Contract'],
        required: true
    },
    salary: {
        type: Number,
        required: true
    },
    experienceYears: {
        type: String,
        required: true
    },
    educationRequired: {
        type: String,
        required: false,
    },
    openingsCount: {
        type: Number,
        required: false
    },
    urgentHiring: {
        type: Boolean,
        required: true
    },
    status: {
        type: String,
        enum: ['Open', 'Paused', 'Closed', 'Filled'],
        default: 'Open',
        required: true
    },
    appliedBy: {
        type: [{
            type: Schema.Types.ObjectId,
            ref: "Seeker",
        }],
        default: [],
        required: true
    },
    selectedOne: {
        type: Schema.Types.ObjectId,
        ref: "Seeker",
        required: false
    },
}, { timestamps: true });

export default model("JobPosting", jobPostingSchema);