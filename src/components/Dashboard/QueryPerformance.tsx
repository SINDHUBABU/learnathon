import React from 'react'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TablePagination from '@mui/material/TablePagination'
import Chip from '@mui/material/Chip'
import { useQuery } from '@tanstack/react-query'
import { getQueryPerformance } from '../../services/snowflakeService.ts'

const QueryPerformance: React.FC = () => {
  const [page, setPage] = React.useState(0)
  const [rowsPerPage, setRowsPerPage] = React.useState(5)

  const { data: queryData } = useQuery({ queryKey: ['queryPerformance'], queryFn: getQueryPerformance })

  const handleChangePage = (_: unknown, newPage: number) => setPage(newPage)
  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const getSeverityColor = (duration: number) => {
    if (duration > 10000) return 'error'
    if (duration > 5000) return 'warning'
    return 'success'
  }

  return (
    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Typography component="h2" variant="h6" color="primary" gutterBottom>
        Query Performance
      </Typography>
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Query ID</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Duration</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {queryData?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((query) => (
              <TableRow key={query.id} hover>
                <TableCell sx={{ maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {query.id}
                </TableCell>
                <TableCell>{query.user}</TableCell>
                <TableCell>
                  <Chip label={`${query.duration}ms`} color={getSeverityColor(query.duration) as any} size="small" />
                </TableCell>
                <TableCell>
                  <Chip label={query.status} color={query.status === 'RUNNING' ? 'primary' : 'default'} size="small" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={queryData?.length || 0}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  )
}

export default QueryPerformance
