import { z } from "zod";

export const userSchema = z.object({
    fullName: z.string(),
    phoneNumber: z.number(),
    emailId: z.string(),
    password: z.string(),
    aadharNumber: z.number(),
    district: z.string(),
    status: z.enum(['Active', 'Blocked']).optional(),
    role: z.enum(['hirer', 'seeker'])
});

export const checkEmailId = userSchema.pick({ emailId: true });

export const loginSchema = z.object({
    emailId: z.email(),
    password: z.string(),
});