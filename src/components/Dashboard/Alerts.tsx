import React from 'react'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Divider from '@mui/material/Divider'
import { useQuery } from '@tanstack/react-query'
import { getAlerts } from '../../services/snowflakeService.ts'
import WarningIcon from '@mui/icons-material/Warning'
import ErrorIcon from '@mui/icons-material/Error'
import InfoIcon from '@mui/icons-material/Info'

const getAlertIcon = (severity: string) => {
  switch (severity) {
    case 'HIGH':
      return <ErrorIcon color="error" />
    case 'MEDIUM':
      return <WarningIcon color="warning" />
    default:
      return <InfoIcon color="info" />
  }
}

const Alerts: React.FC = () => {
  const { data: alerts } = useQuery({ queryKey: ['alerts'], queryFn: getAlerts })

  return (
    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Typography component="h2" variant="h6" color="primary" gutterBottom>
        Recent Alerts
      </Typography>
      <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
        {alerts?.map((alert, index) => (
          <React.Fragment key={alert.id}>
            <ListItem alignItems="flex-start">
              <ListItemIcon>{getAlertIcon(alert.severity)}</ListItemIcon>
              <ListItemText
                primary={alert.message}
                secondary={
                  <>
                    <Typography component="span" variant="body2" color="text.primary" sx={{ display: 'block' }}>
                      {new Date(alert.timestamp).toLocaleString()}
                    </Typography>
                    {alert.details}
                  </>
                }
              />
            </ListItem>
            {index < (alerts?.length || 0) - 1 && <Divider variant="inset" component="li" />}
          </React.Fragment>
        ))}
        {(!alerts || alerts.length === 0) && (
          <ListItem>
            <ListItemText primary="No recent alerts" />
          </ListItem>
        )}
      </List>
    </Paper>
  )
}

export default Alerts
