import { z } from "zod";

export const createJobSchema = z.object({
    hirerId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid hirerId"),
    title: z.string(),
    description: z.string(),
    category: z.enum(['Retail', 'IT', 'Consultancy', 'Sales', 'Delivery', 'Others']),
    jobType: z.enum(['Full Time', 'Part Time', 'Internship', 'Contract']),
    salary: z.number(),
    experienceYears: z.string(),
    educationRequired: z.string().optional(),
    openingsCount: z.number().optional(),
    urgentHiring: z.boolean(),
    status: z.enum(['Open', 'Paused', 'Closed', 'Filled']).default("Open"),
});

export const checkSeekerId = z.object({
    seekerId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid seekerId")
})

export const checkHirerId = createJobSchema.pick({ hirerId: true });

export const selectApplicantSchema = z.object({
    seekerId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid seekerId"),
    hirerId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid hirerId"),
});