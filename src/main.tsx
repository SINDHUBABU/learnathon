import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Box from '@mui/material/Box'
import TopBar from './components/Layout/TopBar.tsx'
import Sidebar from './components/Layout/Sidebar.tsx'
import Dashboard from './components/Dashboard/index.tsx'

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#dc004e' },
    background: { default: '#f5f5f5' },
  },
})

const queryClient = new QueryClient()

function AppShell() {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const handleDrawerToggle = () => setMobileOpen((v) => !v)

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex' }}>
        <TopBar handleDrawerToggle={handleDrawerToggle} />
        <Sidebar mobileOpen={mobileOpen} handleDrawerToggle={handleDrawerToggle} />
        <Box component="main" sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - 240px)` }, mt: '64px' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/query-performance" element={<div>Query Performance</div>} />
            <Route path="/resource-usage" element={<div>Resource Usage</div>} />
            <Route path="/query-history" element={<div>Query History</div>} />
            <Route path="/alerts" element={<div>Alerts</div>} />
          </Routes>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
)
