import { z } from 'zod'

export const taskSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1),
  description: z.string(),
  created_at: z.string().datetime(),
  completed_at: z.string().datetime().nullable(),
})

export type Task = z.infer<typeof taskSchema>

export const createTaskBodySchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
})

export type CreateTaskBody = z.infer<typeof createTaskBodySchema>

export const updateTaskBodySchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1),
  description: z.string(),
  completed_at: z.string().datetime().nullable(),
})

export type UpdateTaskBody = z.infer<typeof updateTaskBodySchema>

export const patchTaskBodySchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  completed_at: z.string().datetime().nullable().optional(),
})

export type PatchTaskBody = z.infer<typeof patchTaskBodySchema>

export const taskParamsSchema = z.object({
  id: z.string().uuid(),
})

export type TaskParams = z.infer<typeof taskParamsSchema>
