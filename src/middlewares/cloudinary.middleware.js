import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

const {
    CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET
} = process.env;

cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET
});

export const cloudinaryUploader = async (req, res, next) => {
    try {
        if (!req.file) return next();      //no file is provided, deafult pfp is used

        // upload to Cloudinary
        const uploadedImg = await cloudinary.uploader.upload(req.file.path, {
            resource_type: "image",
            folder: "rozgaarSetuImg"
        });

        req.profileImgUrl = uploadedImg.secure_url;
        req.profileImg_publicId = uploadedImg.public_id;

        return next();
    } catch (error) {
        console.log("Cloudinary upload failed: ", error);
        return res.status(500).json({ error: "Image upload failed " })
    }
};