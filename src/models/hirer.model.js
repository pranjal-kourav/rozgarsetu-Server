import { Schema, model } from "mongoose";

const hirerSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    businessName: {
        type: String,
        required: false     //self, shop, etc.
    },
    bussinessType: {
        type: String,
        required: false,      //retail, startup, agent, etc.
    },
    address: {
        type: String,
        required: true,
    },
    businessSize: {
        type: String,
        enum: ['Small', 'Medium', 'Large'],
        required: false
    },
    website: {
        type: String,
        required: false,
        unique: true,
    }
});

export default model('Hirer', hirerSchema);