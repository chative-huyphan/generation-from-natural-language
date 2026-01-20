import { z } from 'zod'

// --- Readable Playbook Schema (User Facing) ---

export const PlaybookTriggerSchema = z.object({
  id: z.string().optional(),
  type: z.string(), // e.g., "cart.abandoned", "schedule"
  config: z.record(z.string(), z.unknown()).default({}),
  conditions: z.array(z.object({
    field: z.string(),
    operator: z.string(),
    value: z.unknown()
  })).optional()
})

export const PlaybookActionSchema = z.object({
  id: z.string(),
  type: z.string(), // e.g., "delay", "send_email", "create_task"
  name: z.string().optional(), // Human readable label
  description: z.string().optional(),
  api: z.string().optional(), // e.g., "sendgrid", "jira"
  duration_seconds: z.number().optional(), // For delays
  payload: z.record(z.string(), z.unknown()).default({}), // The simplified formatting
  next: z.array(z.string()).optional() // IDs of next actions (for branching)
})

export const PlaybookSchema = z.object({
  id: z.string().default('playbook-1'),
  name: z.string().default('New Playbook'),
  description: z.string().optional(),
  trigger: PlaybookTriggerSchema,
  actions: z.array(PlaybookActionSchema)
})

export type Playbook = z.infer<typeof PlaybookSchema>
export type PlaybookAction = z.infer<typeof PlaybookActionSchema>
