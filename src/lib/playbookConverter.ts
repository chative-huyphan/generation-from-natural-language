import type { Playbook, PlaybookAction } from './schemas/playbook.schema'
import type { Workflow, WorkflowNode, WorkflowEdge } from '@/types/workflow'

export function convertPlaybookToLayout(playbook: Playbook): Workflow {
  const nodes: WorkflowNode[] = []
  const edges: WorkflowEdge[] = []

  // 1. Convert Trigger
  const triggerId = playbook.trigger.id || 'trigger-1'
  nodes.push({
    id: triggerId,
    type: 'trigger',
    label: playbook.trigger.type.replace(/\./g, ' ').toUpperCase(),
    subtype: playbook.trigger.type === 'schedule' ? 'schedule' : 'webhook',
    config: playbook.trigger.config,
  })

  // 2. Map Actions to Nodes
  const actionIdMap = new Map<string, string>() // PlaybookID -> NodeID

  playbook.actions.forEach((action, index) => {
    // Map simplified types to internal node types
    let type: 'task' | 'condition' | 'wait' = 'task'
    let subtype = 'custom'

    if (action.type === 'delay' || action.type === 'wait') type = 'wait'
    else if (action.type === 'condition' || action.type === 'if') type = 'condition'

    const nodeId = action.id || `node-${index}`
    actionIdMap.set(nodeId, nodeId)

    const node: WorkflowNode = {
      id: nodeId,
      type: type,
      label: action.name || formatLabel(action.type),
      // Map specific fields based on type
      ...(type === 'task' && { action: action.type, config: action.payload }),
      ...(type === 'wait' && {
        duration: action.duration_seconds,
        unit: 'seconds'
      }),
      // Store raw action data for other uses
      config: action.payload
    }
    nodes.push(node)
  })

  // 3. Create Edges
  // If 'next' is defined in actions, use it. Otherwise, assume sequential order
  let previousNodeId = triggerId

  playbook.actions.forEach((action, index) => {
    const currentNodeId = action.id || `node-${index}`

    // Connect from previous node
    // TODO: Handle branching logic if previous node was a condition
    edges.push({
      id: `edge-${previousNodeId}-${currentNodeId}`,
      source: previousNodeId,
      target: currentNodeId
    })

    previousNodeId = currentNodeId
  })

  // 4. Handle Condition Logic (Basic implementation)
  // If the playbook has explicit branching logic, we would handle it here.
  // For now, this converter assumes a linear flow from the simplified list.

  return {
    version: '1.0',
    workflow: {
      id: playbook.id,
      name: playbook.name,
      description: playbook.description,
      nodes,
      edges
    }
  }
}


export function convertLayoutToPlaybook(workflow: Workflow): Playbook {
  const { nodes, edges } = workflow.workflow

  // 1. Find Trigger
  const triggerNode = nodes.find(n => n.type === 'trigger')
  if (!triggerNode) {
    throw new Error('Workflow must have a trigger')
  }

  const trigger = {
    type: triggerNode.label.toLowerCase().replace(/\s+/g, '.'),
    config: triggerNode.config,
    // Note: We'd need to properly reconstruct conditions if they existed
    conditions: undefined
  }

  // 2. Sort nodes based on edges (Topological sort or simplistic following)
  // For this simple linear playback, we just follow the edges from the trigger
  const orderedActions: PlaybookAction[] = []
  let currentNodeId = triggerNode.id

  // Safety break to prevent infinite loops
  let iterations = 0
  const maxIterations = 100

  while (iterations < maxIterations) {
    // Find edge starting from current node
    const edge = edges.find(e => e.source === currentNodeId)
    if (!edge) break

    const nextNode = nodes.find(n => n.id === edge.target)
    if (!nextNode) break

    // Convert Node to Action
    let type = nextNode.type === 'task'
      ? (nextNode as any).action || 'custom_action'
      : nextNode.type

    // Map internal types back to playbook types
    if (type === 'wait') type = 'delay'

    // Construct payload
    const payload = nextNode.config || {}

    const action: PlaybookAction = {
      id: nextNode.id,
      type: type,
      name: nextNode.label,
      payload: payload,
      // Restore specific fields
      ...(nextNode.type === 'wait' && { duration_seconds: (nextNode as any).duration })
    }

    orderedActions.push(action)
    currentNodeId = nextNode.id
    iterations++
  }

  return {
    id: workflow.workflow.id,
    name: workflow.workflow.name,
    description: workflow.workflow.description,
    trigger,
    actions: orderedActions
  }
}

function formatLabel(type: string): string {
  return type
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

