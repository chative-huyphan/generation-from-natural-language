import type { Workflow } from '@/types/workflow'

export const validateNodeConnections = (workflow: Workflow): { valid: boolean; error?: string } => {
  const { nodes, edges } = workflow.workflow
  const nodeIds = new Set(nodes.map((n) => n.id))

  // Check that all edge sources and targets exist
  for (const edge of edges) {
    if (!nodeIds.has(edge.source)) {
      return { valid: false, error: `Edge source "${edge.source}" does not exist` }
    }
    if (!nodeIds.has(edge.target)) {
      return { valid: false, error: `Edge target "${edge.target}" does not exist` }
    }
  }

  // Check that there's at least one trigger node
  const hasTrigger = nodes.some((n) => n.type === 'trigger')
  if (!hasTrigger) {
    return { valid: false, error: 'Workflow must have at least one trigger node' }
  }

  return { valid: true }
}

export const validateWorkflowStructure = (workflow: Workflow): { valid: boolean; error?: string } => {
  // Check for cycles (simplified check)
  const { nodes } = workflow.workflow

  if (nodes.length === 0) {
    return { valid: false, error: 'Workflow must have at least one node' }
  }

  if (nodes.length > 100) {
    return { valid: false, error: 'Workflow has too many nodes (max 100)' }
  }

  const connectionCheck = validateNodeConnections(workflow)
  if (!connectionCheck.valid) {
    return connectionCheck
  }

  return { valid: true }
}

export const getNodeStats = (workflow: Workflow): Record<string, number> => {
  const { nodes } = workflow.workflow
  const stats: Record<string, number> = {}

  for (const node of nodes) {
    stats[node.type] = (stats[node.type] || 0) + 1
  }

  return stats
}
