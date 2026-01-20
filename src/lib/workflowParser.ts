import type { Workflow } from '@/lib/schemas/workflow.schema'
import { validateWorkflow } from '@/lib/schemas/workflow.schema'
import { PlaybookSchema } from '@/lib/schemas/playbook.schema'
import { convertPlaybookToLayout } from '@/lib/playbookConverter'

export const parseWorkflowJSON = async (
  jsonString: string,
): Promise<{ success: boolean; data?: Workflow; error?: string }> => {
  try {
    // Extract JSON if it's wrapped in markdown code blocks
    let cleanJson = jsonString.trim()
    if (cleanJson.startsWith('```json')) {
      cleanJson = cleanJson.replace(/^```json\s*/, '').replace(/\s*```$/, '')
    } else if (cleanJson.startsWith('```')) {
      cleanJson = cleanJson.replace(/^```\s*/, '').replace(/\s*```$/, '')
    }

    const parsed = JSON.parse(cleanJson)

    // Check if it's the simplified Playbook format
    if (parsed.playbook) {
      const playbookValidation = PlaybookSchema.safeParse(parsed.playbook)
      if (playbookValidation.success) {
        const workflow = convertPlaybookToLayout(playbookValidation.data)
        return { success: true, data: workflow }
      }
      return { success: false, error: 'Invalid Playbook Schema: ' + playbookValidation.error?.message }
    }

    // Fallback: Check for legacy Workflow format
    const validation = validateWorkflow(parsed)

    if (!validation.valid) {
      return { success: false, error: validation.error }
    }

    return { success: true, data: validation.data }
  } catch (error) {
    const errorMessage =
      error instanceof SyntaxError ? `JSON Parse Error: ${error.message}` : String(error)
    return { success: false, error: errorMessage }
  }
}

export const stringifyWorkflow = (workflow: Workflow): string => {
  return JSON.stringify(workflow, null, 2)
}
