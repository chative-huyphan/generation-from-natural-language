import React, { useState } from 'react'
import { Box, TextField, Button, IconButton, CircularProgress } from '@mui/material'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPaperPlane, faXmark } from '@fortawesome/free-solid-svg-icons'

interface InputFieldProps {
  onSubmit: (message: string) => void
  isLoading: boolean
}

export const InputField: React.FC<InputFieldProps> = ({ onSubmit, isLoading }) => {
  const [input, setInput] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isLoading) {
      onSubmit(input)
      setInput('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e as unknown as React.FormEvent)
    }
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        borderTop: 1,
        borderColor: 'divider',
        p: 3,
        bgcolor: 'background.paper',
      }}
    >
      <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-end' }}>
        <TextField
          fullWidth
          multiline
          maxRows={4}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe your workflow... (e.g., 'At 5 AM, send email, then if response received do X')"
          disabled={isLoading}
          variant="outlined"
          size="small"
          InputProps={{
            endAdornment: input && !isLoading && (
              <IconButton
                size="small"
                onClick={() => setInput('')}
                sx={{ position: 'absolute', right: 8, top: 8 }}
              >
                <FontAwesomeIcon icon={faXmark} size="sm" />
              </IconButton>
            ),
            sx: {
              pr: input && !isLoading ? 5 : 1.5,
            },
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              bgcolor: 'background.default',
            },
          }}
        />
        <Button
          type="submit"
          variant="contained"
          disabled={isLoading || !input.trim()}
          startIcon={
            isLoading ? (
              <CircularProgress size={18} color="inherit" />
            ) : (
              <FontAwesomeIcon icon={faPaperPlane} />
            )
          }
          sx={{
            minWidth: 120,
            height: 40,
            background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
            boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.39)',
            '&:hover': {
              background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)',
              boxShadow: '0 6px 20px 0 rgba(37, 99, 235, 0.5)',
            },
            '&:disabled': {
              background: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
              boxShadow: 'none',
            },
          }}
        >
          {isLoading ? 'Generating...' : 'Send'}
        </Button>
      </Box>
    </Box>
  )
}
