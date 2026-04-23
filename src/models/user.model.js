import { Schema, model } from "mongoose";

const userSchema = new Schema({
    fullName: {
        type: String,
        required: true
    },
    phoneNumber: {
        type: Number,
        required: true,
        unique: true
    },
    emailId: {
        type: String,
        required: true,
        unique: true
    },
    passwordHash: {
        type: String,
        required: true
    },
    aadharNumber: {
        type: Number,
        required: false
    },
    district: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Active', 'Blocked'],
        required: true
    },
    profileImgUrl: {
        type: String,
        default: '../../public/default-user.jpeg',
        required: false
    },
    imgPublicId: {
        type: String,
        default: null
    },
    role: {
        type: String,
        enum: ['hirer', 'seeker'],
        required: true
    }
});

export default model('User', userSchema);