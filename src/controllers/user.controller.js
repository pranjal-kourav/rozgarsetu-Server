import userModel from "../models/user.model.js";
import hirerModel from "../models/hirer.model.js";
import seekerModel from "../models/seeker.model.js";
import bcrypt from "bcrypt";
import { setUser } from "../services/auth.js";
import { checkOneTimePassword, sendOneTimePassword } from "../services/phoneOTP.services.js";
import { validateAadhaarNumber } from "../services/aadharValidator.service.js";
import mongoose from "mongoose";

export const handleCreateNewUser = async (req, res) => {
    try {
        const existingUser = await userModel.findOne({ emailId: req.parsedBody?.emailId });
        if (existingUser) return res.status(409).json({ msg: "Customer is already registered" });

        // const isValidAadharNumber = validateAadhaarNumber(req.parsedBody?.aadharNumber);

        // if (!isValidAadharNumber) return res.status(400).json({ err: "not a valid aadhar number" });

        const hashedPassword = await bcrypt.hash(req.parsedBody.password, 11);

        const response = await userModel.create({
            ...req.parsedBody,
            passwordHash: hashedPassword
        });

        return res.status(201).json({ msg: "successfully created a user", id: response._id });
    } catch (err) {
        console.log("error: ", err);
        return res.status(500).json({ error: err.message });
    }
};

export const handleUserLogin = async (req, res) => {
    try {
        const { emailId, password } = req.parsedBody;

        const user = await userModel.findOne({ emailId });
        if (!user) return res.status(400).json({ err: "invalid emailId" });

        const isPassMatched = await bcrypt.compare(password, user.passwordHash);
        if (!isPassMatched) return res.status(400).json({ err: "Password not matched" });

        // const response = await sendOneTimePassword(user.phoneNumber);

        // if (!response) return res.status(500).json({ err: err.message });

        // console.log(response);

        const userData = {
            _id: user._id,
            fullName: user.fullName,
            phoneNumber: user.phoneNumber,
            emailId: user.emailId,
            role: user.role,
            roleId: user.roleId || null,
        };

        
        const token = setUser(userData);

        console.log('token: ', token);
        
        res.cookie("token", token);

        return res.status(200).json({ msg: "successfully login" })
    } catch (err) {
        console.log("error: ", err);
        return res.status(500).json({ err: err.message });
    }
};

export const handleOtpCheck = async (req, res) => {
    try {
        const { otp, emailId } = req.body;

        const user = await userModel.findOne({ emailId });
        if (!user) throw new Error('invalid email');

        const userData = {
            _id: user._id,
            fullName: user.fullName,
            phoneNumber: user.phoneNumber,
            emailId: user.emailId,
            role: user.role,
            roleId: user.roleId || null,
        };

        if (user.role === 'hirer') {
            const hirer = await hirerModel.findOne({ userId: user._id });
            
            userData.roleId = hirer?._id || null;
        } else {
            const seeker = await seekerModel.findOne({ userId: user._id });
            
            userData.roleId = seeker?._id || null;
        }

        if (!otp) {
            return res.status(400).json({ err: "OTP is required" });
        }

        const isValid = await checkOneTimePassword(Number(otp));
        if (!isValid) {
            return res.status(400).json({ err: "Invalid or expired OTP" });
        }

        console.log(userData);

        const token = setUser(userData);

        console.log('token: ', token);
        
        res.cookie("token", token);

        return res.status(200).json({ msg: "OTP verified successfully" });
    } catch (err) {
        console.log("error: ", err);
        return res.status(500).json({ err: err.message });
    }
};

export const handleGetUser = async (req, res) => {
    const emailId = req.parsedBody?.emailId ?? req.query?.emailId;
    if (!emailId) return res.status(400).json({ err: "emailId is required" });

    try {
        const user = await userModel.findOne({ emailId });

        if (!user) return res.status(400).json({ err: "no user found" });

        return res.status(200).json(user);
    } catch (err) {
        console.log("error: ", err);
        return res.status(500).json({ err: err.message });
    }
};

export const handleUploadImg = async (req, res) => {
    const Id = req.params.Id;
    
    if (!Id || !mongoose.isValidObjectId(Id)) return res.status(400).json({ err: "invalid Id" });
    
    try {
        if (!req.file) throw new Error('file not found!');
        
        const user = await userModel.findByIdAndUpdate(Id,
            { $set: {
                profileImgUrl: req.profileImgUrl,
                imgPublicId: req.profileImg_publicId
            } }
        );

        if (!user) return res.status(400).json({ msg: 'no user available' });

       return res.status(201).json({ msg: "successfully uploaded Img" });
    } catch (err) {
        console.log("error: ", err);
        return res.status(500).json({ err: err.message });
    }
};