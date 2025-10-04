import { z } from "zod";

export const todoShema = z.object({
    id: z.string(),
    name: z.string(),
    description: z.string(),
    completed: z.boolean().default(false),
    createdAt: z.string(),
    dueDate: z.string().nullable().optional(),
    priority: z.enum(['low', 'medium', 'high']).optional(),
});

export const createTodoSchema = todoShema.omit({ 
    id: true,
    createdAt: true 
});

// export type
export type Todo = z.infer<typeof todoShema>;
export type CreateTodoInput = z.infer<typeof createTodoSchema>;