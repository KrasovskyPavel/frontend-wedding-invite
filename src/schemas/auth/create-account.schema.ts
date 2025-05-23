import {z} from 'zod';

export const createAccountSchema = z.object({
    name: z.string().min(1),
    email: z.string().email().min(3),
    password: z.string().min(8),
});

export type TypeCreateAccountSchema = z.infer<typeof createAccountSchema>;
