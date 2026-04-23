import { Schema, model } from "mongoose";

const gigServiceSchema = new Schema({
    seekerId: {
        type: Schema.Types.ObjectId,
        ref: "Seeker",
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
        required: true
    },
    hourlyRate: {
        type: Number,
        required: true,
        min: 10
    },
    startingFrom: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Active', 'Paused'],
        default: "Active",
        required: true,
    },
    avgRating: {
        type: Number,
        required: false
    }
});

export default model('GigService', gigServiceSchema);