import { Schema, model } from "mongoose";

const seekerScehma = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User",
        unique: true
    },
    description: {
        type: String,
        required: true
    },
    isActive: {
        type: String,
        enum: ['Active', 'Inactive'],
        required: true,
        default: 'Active'
    }
});

export default model("Seeker", seekerScehma);