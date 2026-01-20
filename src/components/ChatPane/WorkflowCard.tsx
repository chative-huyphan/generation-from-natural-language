import React from 'react'
import { Box, Paper, Typography, Chip, Stack } from '@mui/material'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBoltLightning, faCodeBranch, faCheck } from '@fortawesome/free-solid-svg-icons'
import type { Workflow } from '@/types/workflow'

interface WorkflowCardProps {
  workflow: Workflow
}

export const WorkflowCard: React.FC<WorkflowCardProps> = ({ workflow }) => {
  const nodeCount = workflow.workflow.nodes.length
  const edgeCount = workflow.workflow.edges.length

  return (
    <Paper
      elevation={0}
      sx={{
        mt: 2,
        p: 2,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.default',
      }}
    >
      <Stack spacing={2}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: 1,
              bgcolor: 'success.light',
              color: 'success.contrastText',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FontAwesomeIcon icon={faCheck} size="sm" />
          </Box>
          <Box>
            <Typography variant="subtitle2" fontWeight={600}>
              Workflow Generated
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {workflow.workflow.name}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <Chip
            size="small"
            icon={<FontAwesomeIcon icon={faBoltLightning} style={{ fontSize: 10 }} />}
            label={`${nodeCount} Steps`}
            sx={{ bgcolor: 'white', border: '1px solid', borderColor: 'divider' }}
          />
          <Chip
            size="small"
            icon={<FontAwesomeIcon icon={faCodeBranch} style={{ fontSize: 10 }} />}
            label={`${edgeCount} Connections`}
            sx={{ bgcolor: 'white', border: '1px solid', borderColor: 'divider' }}
          />
        </Box>
      </Stack>
    </Paper>
  )
}
