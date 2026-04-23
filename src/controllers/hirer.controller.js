import hirerModel from "../models/hirer.model.js";
import mongoose from "mongoose";
import userModel from "../models/user.model.js";

export const handleCreateNewHirer = async (req, res) => {
    try {
        const { userId } = req.parsedBody;

        const user = await userModel.findById(userId);
        if (!user) return res.status(400).json({ err: "no user found with this Id" });

        const response = await hirerModel.create(req.parsedBody);

        return res.status(201).json({ msg: "successfully created", Id: response._id });
    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: "INTERNAL SERVER ERROR" });
    }
};

export const handleGetHirer = async (req, res) => {
    try {
        const userId = req.params.userId;
        if (!userId || !mongoose.isValidObjectId(userId)) return res.status(400).json({ err: "invalid userId" });

        const hirer = await hirerModel.findOne({ userId });
        if (!hirer) return res.status(400).json({ err: "no hirer exist" });

        return res.status(200).json(hirer);
    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: "INTERNAL SERVER ERROR" });
    }
};

export const handleUpdateHirer = async (req, res) => {
    try {
        const { userId } = req.parsedBody;
        if (!userId) return res.status(400).json({ err: "no userId provided" });
        
        const hirer = await hirerModel.findOneAndUpdate({ userId },
            { $set: { ...req.parsedBody } },
            { returnDocument: 'after' }
        );

        if (!hirer) return res.status(400).json({ err: "no hirer found" });

        return res.status(200).json({ msg: "successfully updated" });
    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: "INTERNAL SERVER ERROR" });
    }
};