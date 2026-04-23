import seekerModel from "../models/seeker.model.js";
import userModel from "../models/user.model.js";

export const handleDeactiveSeeker = async (req, res) => {
    try {
        const { userId } = req.parsedBody;

        const seeker = await seekerModel.findOneAndUpdate({ userId },
            { $set: { isActive: 'Inactive' } },
            { returnDocument: 'after' }
        );
        if (!seeker) return res.status(400).json({ err: "no seeker available with this userId" });

        return res.status(200).json({ msg: "the seeker is inactive now" });
    } catch (err) {
        console.log("error: ", err);
        return res.status(500).json({ err: err.message });
    }
};


export const handleGetSeeker = async (req, res) => {
    try {
        const { userId } = req.parsedBody;

        const seeker = await seekerModel.findOne({ userId });
        if (!seeker) return res.status(400).json({ err: "no seeker available with this userId" });

        return res.status(200).json(seeker);
    } catch (err) {
        console.log("error: ", err);
        return res.status(500).json({ err: err.message });
    }
};

export const handleCreateSeeker = async (req, res) => {
    try {
        const { userId } = req.parsedBody;

        const user = await userModel.findById(userId);
        if (!user) return res.status(400).json({ err: "no user available with this userId" });

        const seeker = await seekerModel.create(req.parsedBody);
        
        return res.status(201).json({ msg: "successfully created", Id: seeker._id });
    } catch (err) {
        console.log("error: ", err);
        return res.status(500).json({ err: err.message });
    }
}