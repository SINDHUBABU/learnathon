import React from 'react'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useQuery } from '@tanstack/react-query'
import { getResourceUsage } from '../../services/snowflakeService.ts'

const ResourceUsage: React.FC = () => {
  const { data: resourceData } = useQuery({ queryKey: ['resourceUsage'], queryFn: getResourceUsage })

  return (
    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
      <Typography component="h2" variant="h6" color="primary" gutterBottom>
        Resource Usage
      </Typography>
      <Box sx={{ height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={resourceData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="cpu" stroke="#8884d8" activeDot={{ r: 6 }} name="CPU Usage (%)" />
            <Line type="monotone" dataKey="memory" stroke="#82ca9d" name="Memory Usage (%)" />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  )
}

export default ResourceUsage
