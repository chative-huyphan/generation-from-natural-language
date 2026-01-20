import { useCallback } from 'react'
import { initializeOpenAI } from '@/lib/langchain'

export function useOpenAI() {
  const initChat = useCallback(async (userMessage: string) => {
    try {
      const chat = initializeOpenAI()
      const response = await chat.invoke([
        {
          role: 'user',
          content: userMessage,
        },
      ])
      return response.content
    } catch (error) {
      console.error('Error calling OpenAI:', error)
      throw error
    }
  }, [])

  return { initChat }
}
