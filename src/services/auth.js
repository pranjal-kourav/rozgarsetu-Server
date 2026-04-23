import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const secretKey = process.env.JWT_SECRET_KEY;

export const setUser = (user) => {      //token generation
    return jwt.sign(
        {
            _id: user._id,
            fullName: user.fullName,
            phoneNumber: user.phoneNumber,
            emailId: user.emailId,
            role: user.role,
            roleId: user.roleId
        }, secretKey
    )
};

export const getUser = (token) => {
    if (!token) return null;
    try {
        return jwt.verify(token, secretKey);
    } catch (error) {
        return null;
    }
}
