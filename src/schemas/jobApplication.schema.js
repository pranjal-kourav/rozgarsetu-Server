import { z } from "zod";

export const jobApplicationSchema = z.object({
    seekerId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid seekerId"),
    gigId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid gigId").optional(),
    coverMessage: z.string().optional(),
});