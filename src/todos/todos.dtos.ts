import * as z from 'zod';

// create-dto

export const CreateTodoSchema = z.object({
  id: z.uuid(),
  title: z
    .string()
    .min(2, { error: 'Title cannot be less than 3' })
    .max(50)
    .trim(),

  description: z
    .string()
    .min(2, { error: 'Description cannot be less than 3' })
    .max(100)
    .trim()
    .optional(),

  completed: z.boolean().optional().default(false),
});

// Update
export const UpdateTodoSchema = z.object({
  id: z.uuid(),
  title: z
    .string()
    .min(2, { error: 'Title cannot be less than 3' })
    .max(50)
    .trim()
    .optional(),

  description: z
    .string()
    .min(2, { error: 'Title cannot be less than 3' })
    .max(100)
    .trim()
    .optional(),

  completed: z.boolean().optional().default(false),
});

// our DTOs
export type CreateTodoDto = z.infer<typeof CreateTodoSchema>;
export type UpdateTodoDto = z.infer<typeof UpdateTodoSchema>;
