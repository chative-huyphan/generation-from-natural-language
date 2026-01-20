import React from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Container,
  Paper,
  ToggleButton,
  ToggleButtonGroup,
  Button,
  Avatar,
  Stack,
} from '@mui/material'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faComments,
  faTableColumns,
  faBoltLightning,
  faCode,
  faProjectDiagram,
} from '@fortawesome/free-solid-svg-icons'
import { ChatContainer } from '@/components/ChatPane'
import { FlowCanvas, JSONEditor } from '@/components/DiagramPane'
import { useWorkflowBuilder } from '@/hooks/useWorkflowBuilder'

export const WorkflowBuilder: React.FC = () => {
  const { workflow, view, handleWorkflowGenerated, toggleView } = useWorkflowBuilder()
  const [showJSON, setShowJSON] = React.useState(false)

  return (
    <Box className="app-container" sx={{ bgcolor: 'background.default' }}>
      {/* Premium AppBar */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: 'background.paper',
          borderBottom: 1,
          borderColor: 'divider',
          backdropFilter: 'blur(8px)',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
        }}
      >
        <Toolbar sx={{ py: 1 }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3 } }}>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              spacing={2}
            >
              {/* Logo & Brand */}
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar
                  sx={{
                    width: 48,
                    height: 48,
                    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #ec4899 100%)',
                    boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.39)',
                  }}
                >
                  <FontAwesomeIcon icon={faBoltLightning} size="lg" />
                </Avatar>
                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    Playbook Premium
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                    AI-Powered Workflow Builder
                  </Typography>
                </Box>
              </Stack>

              {/* View Controls */}
              <Stack direction="row" spacing={2} alignItems="center">
                <ToggleButtonGroup
                  value={view}
                  exclusive
                  onChange={(_, newView) => newView && toggleView(newView)}
                  size="small"
                  sx={{
                    bgcolor: 'background.default',
                    '& .MuiToggleButton-root': {
                      px: 2.5,
                      py: 1,
                      border: 'none',
                      borderRadius: '10px !important',
                      mx: 0.5,
                      fontWeight: 500,
                      fontSize: '0.875rem',
                      '&.Mui-selected': {
                        bgcolor: 'primary.main',
                        color: 'white',
                        boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
                        '&:hover': {
                          bgcolor: 'primary.dark',
                        },
                      },
                    },
                  }}
                >
                  <ToggleButton value="chat">
                    <FontAwesomeIcon icon={faComments} style={{ marginRight: 8 }} />
                    Chat
                  </ToggleButton>
                  <ToggleButton value="split">
                    <FontAwesomeIcon icon={faTableColumns} style={{ marginRight: 8 }} />
                    Split View
                  </ToggleButton>
                  <ToggleButton value="diagram">
                    <FontAwesomeIcon icon={faProjectDiagram} style={{ marginRight: 8 }} />
                    Diagram
                  </ToggleButton>
                </ToggleButtonGroup>

                {/* JSON Toggle */}
                {workflow && (view === 'diagram' || view === 'split') && (
                  <Button
                    variant="contained"
                    onClick={() => setShowJSON(!showJSON)}
                    startIcon={<FontAwesomeIcon icon={faCode} />}
                    sx={{
                      background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
                      boxShadow: '0 4px 14px 0 rgba(30, 41, 59, 0.39)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                      },
                    }}
                  >
                    {showJSON ? 'Show Diagram' : 'View JSON'}
                  </Button>
                )}
              </Stack>
            </Stack>
          </Container>
        </Toolbar>
      </AppBar>

      {/* Main Content Area */}
      <Box className="app-main" component="main">
        <Container maxWidth="xl" sx={{ height: '100%', py: 3 }}>
          {/* Chat Only View */}
          {view === 'chat' && (
            <Box sx={{ height: '100%', maxWidth: 900, mx: 'auto' }}>
              <ChatContainer onWorkflowGenerated={handleWorkflowGenerated} />
            </Box>
          )}

          {/* Split View */}
          {view === 'split' && (
            <Box className="split-grid">
              <Box className="panel">
                <ChatContainer onWorkflowGenerated={handleWorkflowGenerated} />
              </Box>

              <Box className="panel">
                <Paper
                  elevation={3}
                  sx={{
                    height: '100%',
                    overflow: 'hidden',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  {showJSON ? (
                    <JSONEditor workflow={workflow} />
                  ) : workflow ? (
                    <FlowCanvas workflow={workflow} />
                  ) : (
                    <EmptyState
                      icon={faProjectDiagram}
                      title="No workflow yet"
                      subtitle="Start a conversation to generate a workflow"
                    />
                  )}
                </Paper>
              </Box>
            </Box>
          )}

          {/* Diagram Only View */}
          {view === 'diagram' && (
            <Box sx={{ height: '100%' }}>
              <Paper
                elevation={3}
                sx={{
                  height: '100%',
                  overflow: 'hidden',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                {showJSON ? (
                  <JSONEditor workflow={workflow} />
                ) : workflow ? (
                  <FlowCanvas workflow={workflow} />
                ) : (
                  <EmptyState
                    icon={faProjectDiagram}
                    title="No workflow to display"
                    subtitle="Switch to Chat or Split view to create a workflow"
                  />
                )}
              </Paper>
            </Box>
          )}
        </Container>
      </Box>
    </Box>
  )
}

// Empty State Component
const EmptyState: React.FC<{
  icon: any
  title: string
  subtitle: string
}> = ({ icon, title, subtitle }) => (
  <Box
    sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      p: 4,
    }}
  >
    <Box
      sx={{
        width: 96,
        height: 96,
        borderRadius: 3,
        background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mb: 3,
      }}
    >
      <FontAwesomeIcon icon={icon} size="2x" color="#94a3b8" />
    </Box>
    <Typography variant="h6" color="text.secondary" fontWeight={600} gutterBottom>
      {title}
    </Typography>
    <Typography variant="body2" color="text.secondary">
      {subtitle}
    </Typography>
  </Box>
)

