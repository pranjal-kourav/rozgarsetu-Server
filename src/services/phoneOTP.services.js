import twilio from "twilio";
import dotenv from "dotenv";

dotenv.config();

const {
    TWILIO_PHONE_NUMBER,
    TWILIO_ACCOUNT_SID,
    TWILIO_AUTH_TOKEN,
} = process.env;

const accountSid = TWILIO_ACCOUNT_SID;
const twillioPhoneNumber = TWILIO_PHONE_NUMBER;
const authToken = TWILIO_AUTH_TOKEN;

const client = twilio(accountSid, authToken);

var oneTimePassword = undefined;

async function createMessage(phoneNo, oneTimePassword) {
    try {
        const message = await client.messages.create({
            body: `Otp for Phone No Verification ${oneTimePassword}`,
            from: twillioPhoneNumber.toString(),
            to: `+91${phoneNo}`,
        });

        return true;
    } catch (err) {
        console.error("Twilio error:", err);
        return false;
    }
};

export const sendOneTimePassword = async (phoneNo) => {

    oneTimePassword = Math.floor(100000 + Math.random() * 900000);

    const response = await createMessage(phoneNo, oneTimePassword);
    if (!response) throw new Error("OTP not sent");

    //req is on here
    setTimeout(() => {
        oneTimePassword = undefined;
    }, 1000 * 60 * 3);

    return { msg: "otp send successfully" };

};

export const checkOneTimePassword = async (otp) => {
    // return true on correct otp
    if (oneTimePassword !== otp) return false;

    return true;
};