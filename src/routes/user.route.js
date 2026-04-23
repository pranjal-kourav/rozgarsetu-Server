import express from "express";
import validateBody from "../middlewares/validateBody.middleware.js";
import { userSchema, checkEmailId, loginSchema } from "../schemas/user.schema.js";
import {
    handleCreateNewUser,
    handleGetUser,
    handleOtpCheck,
    handleUserLogin,
    handleUploadImg
 } from "../controllers/user.controller.js";

 import { cloudinaryUploader } from "../middlewares/cloudinary.middleware.js";
import deleteLocalFile from "../middlewares/deleteLocalFile.middleware.js";
import upload from "../middlewares/multer.middleware.js";

const router = express.Router();

router.get('/',
    validateBody(checkEmailId),
    handleGetUser
);

router.post('/',
    validateBody(checkEmailId),
    handleGetUser
);

router.post('/create',
    validateBody(userSchema),
    handleCreateNewUser
);

router.post('/upload-img/:Id',
    upload.single('profilePic'), 
    cloudinaryUploader, 
    deleteLocalFile, 
    handleUploadImg
);

router.post('/login', 
    validateBody(loginSchema),
    handleUserLogin
);

router.post('/otp-check',
    handleOtpCheck
);

// update

export default router;