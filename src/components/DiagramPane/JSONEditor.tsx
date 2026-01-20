import React, { useState, useMemo } from 'react'
import { Box, IconButton, Typography, Tooltip, Paper } from '@mui/material'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCopy, faCheck, faCode, faFileCode } from '@fortawesome/free-solid-svg-icons'
import type { Workflow } from '@/types/workflow'
import { convertLayoutToPlaybook } from '@/lib/playbookConverter'

interface JSONEditorProps {
  workflow: Workflow | null
}

export const JSONEditor: React.FC<JSONEditorProps> = ({ workflow }) => {
  const [isCopied, setIsCopied] = useState(false)

  const playbookJson = useMemo(() => {
    if (!workflow) return ''
    try {
      const playbook = convertLayoutToPlaybook(workflow)
      return JSON.stringify({ playbook }, null, 2)
    } catch (e) {
      console.error('Failed to convert to playbook', e)
      return JSON.stringify(workflow, null, 2) // Fallback to raw workflow
    }
  }, [workflow])

  const handleCopy = () => {
    if (playbookJson) {
      navigator.clipboard.writeText(playbookJson)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    }
  }

  if (!workflow) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          color: 'text.secondary',
          p: 3,
        }}
      >
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            bgcolor: 'action.hover',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 2,
          }}
        >
          <FontAwesomeIcon icon={faFileCode} size="2x" opacity={0.5} />
        </Box>
        <Typography variant="subtitle1" fontWeight={600}>
          No JSON data
        </Typography>
        <Typography variant="body2">Generate a workflow to see the code</Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2,
          py: 1.5,
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.default',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <FontAwesomeIcon icon={faCode} className="text-gray-500" />
          <Typography variant="subtitle2" fontWeight={600} color="text.primary">
            Playbook JSON
          </Typography>
        </Box>
        <Tooltip title={isCopied ? 'Copied!' : 'Copy to clipboard'}>
          <IconButton onClick={handleCopy} size="small" color={isCopied ? 'success' : 'default'}>
            <FontAwesomeIcon icon={isCopied ? faCheck : faCopy} size="sm" />
          </IconButton>
        </Tooltip>
      </Box>
      <Box
        component="pre"
        sx={{
          flex: 1,
          overflow: 'auto',
          m: 0,
          p: 3,
          bgcolor: '#1e293b', // Slate 800
          color: '#e2e8f0', // Slate 200
          fontSize: '0.8125rem',
          fontFamily: '"JetBrains Mono", "Fira Code", monospace',
          lineHeight: 1.6,
        }}
      >
        {playbookJson}
      </Box>
    </Box>
  )
}
