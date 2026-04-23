import { z } from "zod";

export const seekerSchema = z.object({
    userId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid userId"),
    description: z.string(),
    isActive: z.enum(['Active', 'Inactive']).optional()
});

export const checkUserId = seekerSchema.pick({ userId: true });