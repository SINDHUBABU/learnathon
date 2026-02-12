import React from 'react'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import QueryStatsIcon from '@mui/icons-material/QueryStats'
import WarningIcon from '@mui/icons-material/Warning'
import InsightsIcon from '@mui/icons-material/Insights'
import { useQuery } from '@tanstack/react-query'
import { getDashboardStats } from '../../services/snowflakeService.ts'
import QueryPerformance from './QueryPerformance.tsx'
import ResourceUsage from './ResourceUsage.tsx'
import Alerts from './Alerts.tsx'

const Dashboard: React.FC = () => {
  const { data: stats } = useQuery({ queryKey: ['dashboardStats'], queryFn: getDashboardStats })

  const statCards = [
    { title: 'Active Queries', value: stats?.activeQueries ?? 0, icon: <QueryStatsIcon fontSize="large" /> },
    { title: 'Avg. Query Duration', value: stats?.avgQueryDuration ? `${stats.avgQueryDuration}ms` : 'N/A', icon: <InsightsIcon fontSize="large" /> },
    { title: 'Blocked Queries', value: stats?.blockedQueries ?? 0, icon: <WarningIcon fontSize="large" /> },
    { title: 'Performance Score', value: stats?.performanceScore ? `${stats.performanceScore}%` : 'N/A', icon: <InsightsIcon fontSize="large" /> },
  ]

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Dashboard
      </Typography>

      <Box sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
        gap: 3,
        mb: 3,
      }}>
        {statCards.map((card, index) => (
          <Paper key={index} sx={{ p: 2, display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', overflow: 'hidden' }}>
            <Box sx={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', opacity: 0.1, '& svg': { fontSize: '4rem' } }}>
              {card.icon}
            </Box>
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Typography color="text.secondary" variant="subtitle2" sx={{ textTransform: 'uppercase', fontWeight: 'bold' }}>
                {card.title}
              </Typography>
              <Typography variant="h4" sx={{ mt: 1, fontWeight: 'bold' }}>
                {card.value}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Box>

      <Stack spacing={3}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 3 }}>
          <Box>
            <QueryPerformance />
          </Box>
          <Box>
            <Alerts />
          </Box>
        </Box>
        <Box>
          <ResourceUsage />
        </Box>
      </Stack>
    </Box>
  )
}

export default Dashboard
