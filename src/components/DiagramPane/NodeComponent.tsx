import React from 'react'
import type { NodeProps } from 'reactflow'
import { Handle, Position } from 'reactflow'
import { Paper, Box, Typography, Chip, Stack } from '@mui/material'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBoltLightning,
  faCheck,
  faCodeBranch,
  faRotateRight,
  faHourglassHalf,
  faCalendar,
  faListCheck
} from '@fortawesome/free-solid-svg-icons'

export const CustomNodeComponent: React.FC<NodeProps> = ({ data, selected }) => {
  const getNodeStyles = (type: string) => {
    switch (type) {
      case 'trigger':
        return {
          color: '#059669', // Emerald 600
          bgcolor: '#ecfdf5', // Emerald 50
          borderColor: '#10b981', // Emerald 500
          icon: faBoltLightning
        }
      case 'task':
        return {
          color: '#2563eb', // Blue 600
          bgcolor: '#eff6ff', // Blue 50
          borderColor: '#3b82f6', // Blue 500
          icon: faCheck
        }
      case 'condition':
        return {
          color: '#d97706', // Amber 600
          bgcolor: '#fffbeb', // Amber 50
          borderColor: '#f59e0b', // Amber 500
          icon: faCodeBranch
        }
      case 'loop':
        return {
          color: '#7c3aed', // Violet 600
          bgcolor: '#f5f3ff', // Violet 50
          borderColor: '#8b5cf6', // Violet 500
          icon: faRotateRight
        }
      case 'wait':
        return {
          color: '#854d0e', // Yellow 800
          bgcolor: '#fefce8', // Yellow 50
          borderColor: '#eab308', // Yellow 500
          icon: faHourglassHalf
        }
      default:
        return {
          color: '#475569', // Slate 600
          bgcolor: '#f8fafc', // Slate 50
          borderColor: '#94a3b8', // Slate 400
          icon: faListCheck
        }
    }
  }

  const styles = getNodeStyles(data.type)

  const renderDetails = () => {
    if (data.type === 'trigger') {
      const cron = data.config?.cron
      if (cron) {
        return (
          <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
            <FontAwesomeIcon icon={faCalendar} style={{ fontSize: 10, color: styles.color }} />
            <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 600 }}>
              {String(cron)}
            </Typography>
          </Box>
        )
      }
      if (data.config) {
        return (
          <Stack spacing={0.5} mt={1}>
             {Object.entries(data.config).slice(0, 2).map(([k, v]) => (
                <Typography key={k} variant="caption" display="block" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                  <span style={{ fontWeight: 600 }}>{k}:</span> {String(v)}
                </Typography>
             ))}
          </Stack>
        )
      }
    }

    if (data.type === 'wait' && data.duration) {
      return (
        <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
          <FontAwesomeIcon icon={faHourglassHalf} style={{ fontSize: 10, color: styles.color }} />
          <Typography variant="caption" fontWeight={600}>
            {data.duration} {data.unit || 'seconds'}
          </Typography>
        </Box>
      )
    }

    if (data.type === 'condition' && data.expression) {
      return (
        <Box sx={{ mt: 1, bgcolor: 'rgba(0,0,0,0.04)', p: 0.5, borderRadius: 1 }}>
           <Typography variant="caption" sx={{ fontFamily: 'monospace', fontSize: '0.7rem' }}>
            {data.expression}
           </Typography>
        </Box>
      )
    }

    if (data.type === 'task' && data.config) {
       // Try to show relevant config
       const keysToShow = ['to', 'subject', 'template', 'action']
       const entries = Object.entries(data.config).filter(([k]) => keysToShow.includes(k))

       if (entries.length > 0) {
         return (
          <Stack spacing={0.5} mt={1}>
            {entries.slice(0, 2).map(([k, v]) => (
              <Box key={k} sx={{ display: 'flex', gap: 0.5, overflow: 'hidden' }}>
                 <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary', fontSize: '0.65rem' }}>
                    {k}:
                 </Typography>
                 <Typography variant="caption" noWrap sx={{ fontSize: '0.65rem', maxWidth: 120 }}>
                    {String(v)}
                 </Typography>
              </Box>
            ))}
          </Stack>
         )
       }
    }

    return null
  }

  return (
    <Paper
      elevation={selected ? 4 : 1}
      sx={{
        minWidth: 180,
        maxWidth: 240,
        borderRadius: 2,
        border: '2px solid',
        borderColor: selected ? 'primary.main' : 'transparent',
        transition: 'all 0.2s',
        overflow: 'hidden'
      }}
    >
      <Handle type="target" position={Position.Top} style={{ background: '#64748b', width: 8, height: 8 }} />

      {/* Header */}
      <Box
        sx={{
          bgcolor: styles.bgcolor,
          p: 1.5,
          borderBottom: '1px solid',
          borderColor: styles.bgcolor, // Seamless look or use divider
          display: 'flex',
          alignItems: 'center',
          gap: 1.5
        }}
      >
        <Box
          sx={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            bgcolor: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: styles.color,
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
          }}
        >
          <FontAwesomeIcon icon={styles.icon} size="sm" />
        </Box>
        <Typography variant="subtitle2" fontWeight={700} sx={{ color: '#1e293b', lineHeight: 1.2 }}>
          {data.label}
        </Typography>
      </Box>

      {/* Body */}
      <Box sx={{ p: 1.5, pt: 1, bgcolor: 'white' }}>
        {data.action && data.type === 'task' && (
           <Chip
              label={data.action}
              size="small"
              sx={{
                height: 20,
                fontSize: '0.65rem',
                bgcolor: styles.bgcolor,
                color: styles.color,
                fontWeight: 600,
                mb: 0.5
              }}
           />
        )}

        {renderDetails()}
      </Box>

      <Handle type="source" position={Position.Bottom} style={{ background: '#64748b', width: 8, height: 8 }} />
    </Paper>
  )
}
