import {z} from 'zod';

export const guestFormSchema = z.object({
    name: z.string().min(1),
    phone: z.string().min(8).optional(),
    attending: z.boolean(),
    alcohol: z.string(),
    message: z.string().optional(),
    specialRequirements: z.string().optional(),
});

export type TypeGuestFormSchema = z.infer<typeof guestFormSchema>;
