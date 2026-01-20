import { useCallback } from 'react'
import { useNodesState, useEdgesState } from 'reactflow'

export function useFlowState() {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])

  const addNode = useCallback(
    (nodeData: Record<string, unknown>) => {
      const newNode = {
        id: `node-${Date.now()}`,
        data: nodeData,
        position: { x: Math.random() * 250, y: Math.random() * 250 },
      }
      setNodes((nds) => [...nds, newNode])
    },
    [setNodes],
  )

  const addEdge = useCallback(
    (source: string, target: string) => {
      const newEdge = {
        id: `edge-${source}-${target}`,
        source,
        target,
      }
      setEdges((eds) => [...eds, newEdge])
    },
    [setEdges],
  )

  return {
    nodes,
    edges,
    setNodes,
    setEdges,
    onNodesChange,
    onEdgesChange,
    addNode,
    addEdge,
  }
}
