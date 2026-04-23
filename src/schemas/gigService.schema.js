import { z } from "zod";

export const gigServiceSchema = z.object({
    seekerId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid seekerId"),
    title: z.string(),
    description: z.string().default(""),
    category: z.string().min(1),
    hourlyRate: z.coerce.number().min(10),
    startingFrom: z.string().min(1),
    status: z.enum(['Active', 'Paused']).default('Active'),
});

export const updateGigService = gigServiceSchema.omit({ seekerId: true }).partial();

export const checkseekerId = gigServiceSchema.pick({ seekerId: true });