import mongoose from "mongoose";
import gigServiceModel from "../models/gigService.model.js";
import seekerModel from "../models/seeker.model.js";
import userModel from "../models/user.model.js";

export const handleCreateGigService = async (req, res) => {
    const { seekerId } = req.parsedBody;

    try {
        const seeker = await seekerModel.findById(seekerId);
        if (!seeker) return res.status(400).json({ err: "no seeker found" });

        const gigService = await gigServiceModel.create(req.parsedBody);

        return res.status(201).json({ msg: "successfully created gig service", Id: gigService._id });
    } catch (err) {
        console.log("error: ", err);
        return res.status(500).json({ err: err.message });
    }
};

// get by Id
export const handleGetGigServiceById = async (req, res) => {
    const gigId = req.params.gigId;
    if (!gigId || !mongoose.isValidObjectId(gigId))
        return res.status(400).json({ err: "invalid gigId" });

    try {

        const gigService = await gigServiceModel.findById(gigId);

        if (!gigService) return res.status(400).json({ err: "no gigService available" });

        return res.status(200).json(gigService);
    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};

// remove
export const handleDeleteGigService = async (req, res) => {
    const gigId = req.params.gigId;
    if (!gigId || !mongoose.isValidObjectId(gigId))
        return res.status(400).json({ err: "invalid gigId" });

    try {
        const gigService = await gigServiceModel.findByIdAndDelete(gigId);

        if (!gigService) return res.status(400).json({ err: "no gigService available" });

        return res.status(200).json({ msg: "successfully deleted" });
    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};

// update timings
export const handleUpdateGigService = async (req, res) => {
    const gigId = req.params.gigId;
    if (!gigId || !mongoose.isValidObjectId(gigId))
        return res.status(400).json({ err: "invalid gigId" });

    try {
        const gigService = await gigServiceModel.findByIdAndUpdate(
            gigId,
            { $set: { ...req.parsedBody } },
            { returnDocument: 'after' }
        );

        if (!gigService) return res.status(400).json({ err: "no gigService available" });

        return res.status(200).json({ msg: "successfully updated!" });
    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};

// get all gigService by seekerId (param or parsed body)
export const handleGetGigsBySeekerId = async (req, res) => {
    const seekerId = req.params?.seekerId ?? req.parsedBody?.seekerId;
    if (!seekerId || !mongoose.isValidObjectId(seekerId))
        return res.status(400).json({ err: "invalid seekerId" });

    try {
        const allGigs = await gigServiceModel.find({ seekerId });

        return res.status(200).json({ data: allGigs || [] });
    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};


export const handleGetAllGigs = async (req, res) => {
    try {
        const allGigs = await gigServiceModel.find({});

        if (!allGigs) return res.status(400).json({ err: "no gigs available" });

        return res.status(200).json({ data: allGigs });
    } catch (err) {
        console.log("error: ", err);
        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};

// get all by filter in category => req.query parameter
export const handleGetInfo = async (req, res) => {
    const gigId = req.params?.gigId;
    if (!gigId || !mongoose.isValidObjectId(gigId)) return res.status(400).json({ err: "invalid gigId" });


    try {
        const gig = await gigServiceModel.findOne({ _id: gigId });
        if (!gig) return res.status(400).json({ err: "no gig available" });

        const seeker = await seekerModel.findOne({ _id: gig.seekerId });
        if (!seeker) return res.status(400).json({ err: "no seeker available" });

        const user = await userModel.findOne({ _id: seeker.userId });
        if (!user) return res.status(400).json({ err: "no user available" });
        
        return res.status(200).json({ user });
    } catch (err) {
        console.log("error: ", err);
        return res.status(500).json({ err: err.message });
    }
};