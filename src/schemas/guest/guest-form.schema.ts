import {z} from 'zod';

export const guestFormSchema = z.object({
    name: z.string().min(1),
    phone: z.string().min(17),
    attending: z.boolean(),
    attendingWedding: z.boolean(),
    attendingSecondDay: z.boolean(),
    alcohol: z.string(),
    message: z.string(),
    specialRequirements: z.string().optional(),
});

export type TypeGuestFormSchema = z.infer<typeof guestFormSchema>;
