import React from 'react'
import { Box, Paper, Avatar, Typography, Chip } from '@mui/material'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRobot, faUser } from '@fortawesome/free-solid-svg-icons'
import { format } from 'date-fns'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import { WorkflowCard } from './WorkflowCard'
import type { Workflow } from '@/types/workflow'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  isStreaming?: boolean
  workflow?: Workflow
}

interface MessageItemProps {
  message: ChatMessage
}

export const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const isUser = message.role === 'user'

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        mb: 3,
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        alignItems: 'flex-start',
      }}
    >
      {/* Avatar for assistant */}
      {!isUser && (
        <Avatar
          sx={{
            width: 40,
            height: 40,
            background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
            boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.3)',
          }}
        >
          <FontAwesomeIcon icon={faRobot} size="lg" />
        </Avatar>
      )}

      {/* Message Content */}
      <Box sx={{ maxWidth: '70%', display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        <Paper
          elevation={isUser ? 0 : 1}
          sx={{
            px: 2.5,
            py: 1.5,
            borderRadius: 3,
            background: isUser
              ? 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)'
              : 'background.paper',
            color: isUser ? 'white' : 'text.primary',
            border: isUser ? 'none' : '1px solid',
            borderColor: 'divider',
            boxShadow: isUser
              ? '0 4px 14px 0 rgba(37, 99, 235, 0.39)'
              : '0 2px 8px 0 rgba(0, 0, 0, 0.08)',
            position: 'relative',
            '&::before': isUser
              ? {
                  content: '""',
                  position: 'absolute',
                  right: -6,
                  top: 12,
                  width: 0,
                  height: 0,
                  borderLeft: '8px solid #3b82f6',
                  borderTop: '6px solid transparent',
                  borderBottom: '6px solid transparent',
                }
              : {
                  content: '""',
                  position: 'absolute',
                  left: -6,
                  top: 12,
                  width: 0,
                  height: 0,
                  borderRight: '8px solid',
                  borderRightColor: 'divider',
                  borderTop: '6px solid transparent',
                  borderBottom: '6px solid transparent',
                },
          }}
        >
          {isUser ? (
            <Typography
              variant="body2"
              sx={{
                lineHeight: 1.6,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {message.content}
            </Typography>
          ) : (
            <Box
              sx={{
                '& p': { m: 0, mb: 1, lineHeight: 1.6 },
                '& p:last-child': { mb: 0 },
                '& code': {
                  px: 1,
                  py: 0.5,
                  borderRadius: 1,
                  bgcolor: 'action.hover',
                  fontFamily: 'monospace',
                  fontSize: '0.875em',
                },
                '& pre': {
                  p: 2,
                  borderRadius: 2,
                  bgcolor: 'action.hover',
                  overflow: 'auto',
                  my: 1,
                },
                '& pre code': {
                  p: 0,
                  bgcolor: 'transparent',
                },
              }}
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
              {message.workflow && <WorkflowCard workflow={message.workflow} />}
            </Box>
          )}

          {message.isStreaming && (
            <Box sx={{ display: 'flex', gap: 0.5, mt: 1 }}>
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  bgcolor: isUser ? 'rgba(255,255,255,0.7)' : 'primary.main',
                  animation: 'bounce 1.4s infinite ease-in-out',
                  animationDelay: '0s',
                }}
              />
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  bgcolor: isUser ? 'rgba(255,255,255,0.7)' : 'primary.main',
                  animation: 'bounce 1.4s infinite ease-in-out',
                  animationDelay: '0.2s',
                }}
              />
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  bgcolor: isUser ? 'rgba(255,255,255,0.7)' : 'primary.main',
                  animation: 'bounce 1.4s infinite ease-in-out',
                  animationDelay: '0.4s',
                }}
              />
            </Box>
          )}
        </Paper>

        <Chip
          label={format(message.timestamp, 'HH:mm')}
          size="small"
          sx={{
            height: 20,
            fontSize: '0.7rem',
            alignSelf: isUser ? 'flex-end' : 'flex-start',
            bgcolor: 'transparent',
            color: 'text.secondary',
            '& .MuiChip-label': { px: 1 },
          }}
        />
      </Box>

      {/* Avatar for user */}
      {isUser && (
        <Avatar
          sx={{
            width: 40,
            height: 40,
            bgcolor: 'grey.700',
            boxShadow: '0 2px 8px 0 rgba(0, 0, 0, 0.15)',
          }}
        >
          <FontAwesomeIcon icon={faUser} size="sm" />
        </Avatar>
      )}
    </Box>
  )
}
