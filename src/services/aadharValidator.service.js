import aadhaarValidator from "aadhaar-validator";

export const validateAadhaarNumber = (aadhaarNumber) => {
    const normalizedAadhaar = String(aadhaarNumber ?? "").replace(/\s+/g, "");

    if (!normalizedAadhaar) {
        return {
            isValid: false,
            message: "Aadhaar number is required."
        };
    }

    if (!/^\d{12}$/.test(normalizedAadhaar)) {
        return {
            isValid: false,
            message: "Aadhaar number must be exactly 12 digits."
        };
    }

    const isValid = aadhaarValidator.isValidNumber(normalizedAadhaar);

    return isValid;
};