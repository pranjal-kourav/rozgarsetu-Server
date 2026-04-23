import { z } from "zod";

export const hirerSchema = z.object({
    userId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid userId"),
    businessName: z.string().optional(),
    bussinessType: z.string().optional(),
    address: z.string().min(1, "address is required"),
    businessSize: z.enum(["Small", "Medium", "Large"]).optional(),
    website: z.string().optional()
});

export const updateHirerScehma = hirerSchema.partial();

export const checkUserId = hirerSchema.pick({ userId: true });