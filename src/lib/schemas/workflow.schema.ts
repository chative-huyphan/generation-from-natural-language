import { z } from 'zod'

// Node type definitions
export const NodeTypeSchema = z.enum(['task', 'condition', 'trigger', 'loop', 'wait'])
export type NodeType = z.infer<typeof NodeTypeSchema>

export const TriggerSubtypeSchema = z.enum(['schedule', 'webhook', 'manual'])
export type TriggerSubtype = z.infer<typeof TriggerSubtypeSchema>

// Individual Node Schemas
export const TriggerNodeSchema = z.object({
  id: z.string(),
  type: z.literal('trigger'),
  subtype: TriggerSubtypeSchema.default('schedule'),
  label: z.string(),
  config: z.record(z.string(), z.unknown()).default({}),
  // Allow legacy fields like cron to be passed through config
  cron: z.string().optional(),
}).transform((data) => {
  // If cron is provided directly, move it to config
  if (data.cron && !data.config.cron) {
    data.config.cron = data.cron
  }
  return data
})

export const TaskNodeSchema = z.object({
  id: z.string(),
  type: z.literal('task'),
  label: z.string(),
  action: z.string().default('custom'),
  config: z.record(z.string(), z.unknown()).default({}),
})

export const ConditionNodeSchema = z.object({
  id: z.string(),
  type: z.literal('condition'),
  label: z.string(),
  expression: z.string().default('true'),
  operator: z.enum(['javascript', 'simple_comparison']).default('simple_comparison'),
})

export const LoopNodeSchema = z.object({
  id: z.string(),
  type: z.literal('loop'),
  label: z.string(),
  config: z.record(z.string(), z.unknown()).default({}),
})

export const WaitNodeSchema = z.object({
  id: z.string(),
  type: z.literal('wait'),
  label: z.string(),
  duration: z.number().positive(),
  unit: z.enum(['seconds', 'minutes', 'hours', 'days']),
})

export const WorkflowNodeSchema = z.union([
  TriggerNodeSchema,
  TaskNodeSchema,
  ConditionNodeSchema,
  LoopNodeSchema,
  WaitNodeSchema,
])
export type WorkflowNode = z.infer<typeof WorkflowNodeSchema>

// Edge definition
export const WorkflowEdgeSchema = z.object({
  source: z.string(),
  target: z.string(),
  label: z.string().optional(),
})
export type WorkflowEdge = z.infer<typeof WorkflowEdgeSchema>

// Complete Workflow Schema
export const WorkflowSchema = z.object({
  version: z.string().default('1.0'),
  workflow: z.object({
    id: z.string(),
    name: z.string(),
    description: z.string().optional(),
    nodes: z.array(WorkflowNodeSchema),
    edges: z.array(WorkflowEdgeSchema),
  }),
})
export type Workflow = z.infer<typeof WorkflowSchema>

// Validation function
export const validateWorkflow = (data: unknown): { valid: boolean; data?: Workflow; error?: string } => {
  try {
    const validated = WorkflowSchema.parse(data)
    return { valid: true, data: validated }
  } catch (error) {
    if (error instanceof z.ZodError) {
      // Format all validation errors with paths
      const errors = error.issues.map(issue => {
        const path = issue.path.join('.')
        return path ? `${path}: ${issue.message}` : issue.message
      })
      return { valid: false, error: `Validation failed:\n${errors.join('\n')}` }
    }
    return { valid: false, error: 'Invalid workflow schema' }
  }
}
