import React, { useState, useCallback } from 'react'
import { Paper } from '@mui/material'
import { MessageList } from './MessageList'
import { InputField } from './InputField'
import { v4 as uuidv4 } from 'uuid'
import { streamWorkflowGeneration } from '@/lib/langchain'
import { parseWorkflowJSON } from '@/lib/workflowParser'
import type { ChatMessage } from './MessageItem'
import type { Workflow } from '@/types/workflow'

interface ChatContainerProps {
  onWorkflowGenerated?: (workflow: Workflow | null) => void
}

export const ChatContainer: React.FC<ChatContainerProps> = ({ onWorkflowGenerated }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = useCallback(
    async (userMessage: string) => {
      // Add user message
      const userMsg: ChatMessage = {
        id: uuidv4(),
        role: 'user',
        content: userMessage,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, userMsg])
      setIsLoading(true)

      try {
        let fullResponse = ''
        const assistantMsgId = uuidv4()

        // Stream response from LangChain
        for await (const chunk of streamWorkflowGeneration(userMessage)) {
          fullResponse += chunk
          setMessages((prev) => {
            const existing = prev.find((m) => m.id === assistantMsgId)
            if (existing) {
              return prev.map((m) =>
                m.id === assistantMsgId
                  ? { ...m, content: fullResponse, isStreaming: true }
                  : m,
              )
            } else {
              return [
                ...prev,
                {
                  id: assistantMsgId,
                  role: 'assistant',
                  content: fullResponse,
                  timestamp: new Date(),
                  isStreaming: false,
                },
              ]
            }
          })
        }

        // Parse the response to validate workflow
        const parseResult = await parseWorkflowJSON(fullResponse)
        if (parseResult.success && parseResult.data) {
          onWorkflowGenerated?.(parseResult.data)

          const successMessages = [
            "I've created that workflow for you. Take a look!",
            "All set! Here's the visual breakdown of your process.",
            "Workflow generated successfully. How does it look?",
            "I've mapped out the steps for you below.",
            "Here is the workflow diagram based on your description.",
            "Done! I've visualized your automation logic.",
            "I've drafted the workflow. You can review the details below.",
          ]
          const randomMessage = successMessages[Math.floor(Math.random() * successMessages.length)]

          // Update the message to hide the JSON and show a friendly message + card
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    content: randomMessage,
                    workflow: parseResult.data,
                    isStreaming: false,
                  }
                : m,
            ),
          )
        } else {
          // Only show error if it looks like there was an attempt to generate JSON
          // If it's just a conversational response (no JSON structure), don't show error
          const looksLikeJSON = fullResponse.trim().startsWith('{') || fullResponse.includes('"workflow":') || fullResponse.includes('"playbook":')

          if (looksLikeJSON) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantMsgId
                  ? {
                      ...m,
                      content: `${fullResponse}\n\n⚠️ Error: ${parseResult.error || 'Failed to parse workflow'}`,
                      isStreaming: false,
                    }
                  : m,
              ),
            )
          }
          // If not JSON, it's just chat - do nothing extra
          onWorkflowGenerated?.(null)
        }

        setMessages((prev) =>
          prev.map((m) => (m.id === assistantMsgId ? { ...m, isStreaming: false } : m)),
        )
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'Unknown error'
        const errorId = uuidv4()
        setMessages((prev) => [
          ...prev,
          {
            id: errorId,
            role: 'assistant',
            content: `❌ Error: ${errorMsg}`,
            timestamp: new Date(),
          },
        ])
        onWorkflowGenerated?.(null)
      } finally {
        setIsLoading(false)
      }
    },
    [onWorkflowGenerated],
  )

  return (
    <Paper
      elevation={3}
      className="panel"
      sx={{
        overflow: 'hidden',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <MessageList messages={messages} />
      <InputField onSubmit={handleSubmit} isLoading={isLoading} />
    </Paper>
  )
}
