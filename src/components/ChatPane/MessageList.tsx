import React, { useRef, useEffect } from 'react'
import { Box, Typography, Avatar } from '@mui/material'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faComments } from '@fortawesome/free-solid-svg-icons'
import { MessageItem, type ChatMessage } from './MessageItem'

interface MessageListProps {
  messages: ChatMessage[]
}

export const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <Box className="panel-content" sx={{ p: 4 }}>
      {messages.length === 0 ? (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
          }}
        >
          <Box sx={{ textAlign: 'center', maxWidth: 500 }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                mx: 'auto',
                mb: 3,
                background: 'linear-gradient(135deg, #dbeafe 0%, #e9d5ff 100%)',
              }}
            >
              <FontAwesomeIcon icon={faComments} size="2x" color="#3b82f6" />
            </Avatar>
            <Typography variant="h5" fontWeight={700} color="text.primary" gutterBottom>
              Welcome to Playbook Premium
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
              Describe your workflow in natural language and I'll create a visual diagram for you
            </Typography>
            <Box
              sx={{
                mt: 4,
                p: 2,
                bgcolor: 'background.default',
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Typography variant="caption" color="text.secondary" fontWeight={500}>
                Try something like:
              </Typography>
              <Typography
                variant="body2"
                color="primary.main"
                fontStyle="italic"
                sx={{ mt: 1, fontWeight: 500 }}
              >
                "At 5 AM, send email, then if response received, create task"
              </Typography>
            </Box>
          </Box>
        </Box>
      ) : (
        <>
          {messages.map((message) => (
            <MessageItem key={message.id} message={message} />
          ))}
          <div ref={endRef} />
        </>
      )}
    </Box>
  )
}
