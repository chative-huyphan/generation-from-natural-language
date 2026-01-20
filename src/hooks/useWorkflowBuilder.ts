import { useCallback, useState } from 'react'
import type { Workflow } from '@/types/workflow'

export const useWorkflowBuilder = () => {
  const [workflow, setWorkflow] = useState<Workflow | null>(null)
  const [view, setView] = useState<'split' | 'chat' | 'diagram'>('split')

  const handleWorkflowGenerated = useCallback((newWorkflow: Workflow | null) => {
    setWorkflow(newWorkflow)
  }, [])

  const toggleView = useCallback((newView: 'split' | 'chat' | 'diagram') => {
    setView(newView)
  }, [])

  const clearWorkflow = useCallback(() => {
    setWorkflow(null)
  }, [])

  return {
    workflow,
    view,
    handleWorkflowGenerated,
    toggleView,
    clearWorkflow,
  }
}
