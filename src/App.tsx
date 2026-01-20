import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { WorkflowBuilder } from '@/components/WorkflowBuilder'
import { theme } from '@/theme/muiTheme'
import './App.css'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <WorkflowBuilder />
    </ThemeProvider>
  )
}

export default App
