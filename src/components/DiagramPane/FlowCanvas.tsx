import React, { useMemo } from 'react'
import type { Node, Edge } from 'reactflow'
import ReactFlow, {
  Controls,
  Background,
  MiniMap,
  useNodesState,
  useEdgesState,
  MarkerType,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { CustomNodeComponent } from './NodeComponent'
import type { Workflow } from '@/types/workflow'

interface FlowCanvasProps {
  workflow: Workflow | null
}

export const FlowCanvas: React.FC<FlowCanvasProps> = ({ workflow }) => {
  const nodeTypes = useMemo(
    () => ({
      custom: CustomNodeComponent,
    }),
    [],
  )

  const { nodes: initialNodes, edges: initialEdges } = useMemo(() => {
    if (!workflow) {
      return { nodes: [], edges: [] }
    }

    const nodes: Node[] = workflow.workflow.nodes.map((node: unknown, index: number) => {
      const n = node as Record<string, unknown>
      return {
        id: String(n.id),
        data: {
          label: String(n.label),
          type: String(n.type),
          action: 'action' in n ? String(n.action) : undefined,
          subtype: 'subtype' in n ? String(n.subtype) : undefined,
          config: 'config' in n ? n.config : undefined,
          expression: 'expression' in n ? String(n.expression) : undefined,
          duration: 'duration' in n ? Number(n.duration) : undefined,
          unit: 'unit' in n ? String(n.unit) : undefined,
        },
        position: {
          x: (index % 3) * 250,
          y: Math.floor(index / 3) * 150,
        },
        type: 'custom',
      }
    })

    const edges: Edge[] = workflow.workflow.edges.map((edge: unknown, index: number) => {
      const e = edge as Record<string, unknown>
      return {
        id: `edge-${index}`,
        source: String(e.source),
        target: String(e.target),
        label: e.label ? String(e.label) : undefined,
        markerEnd: {
          type: MarkerType.ArrowClosed,
        },
      }
    })

    return { nodes, edges }
  }, [workflow])

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)

  React.useEffect(() => {
    setNodes(initialNodes)
    setEdges(initialEdges)
  }, [workflow, setNodes, setEdges, initialNodes, initialEdges])

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      nodeTypes={nodeTypes}
      fitView
    >
      <Background />
      <Controls />
      <MiniMap />
    </ReactFlow>
  )
}
