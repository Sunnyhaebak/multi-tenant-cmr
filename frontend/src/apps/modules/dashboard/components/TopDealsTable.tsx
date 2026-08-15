import { Paper, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, LinearProgress, Box } from '@mui/material'
import { TopDeal, DealStage } from '../../../shared/types'

interface TopDealsTableProps {
  deals: TopDeal[]
}

const stageColors: Record<string, 'default' | 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info'> = {
  [DealStage.LEAD]: 'default',
  [DealStage.QUALIFIED]: 'info',
  [DealStage.PROPOSAL]: 'secondary',
  [DealStage.NEGOTIATION]: 'warning',
  [DealStage.CLOSED_WON]: 'success',
  [DealStage.CLOSED_LOST]: 'error',
}

export const TopDealsTable = ({ deals }: TopDealsTableProps) => {
  return (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Typography sx={{ fontWeight: 600, fontSize: '0.95rem', mb: 2 }}>
        Top Deals
      </Typography>
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: '30%' }}>Deal</TableCell>
              <TableCell>Company</TableCell>
              <TableCell align="right">Amount</TableCell>
              <TableCell align="center">Stage</TableCell>
              <TableCell sx={{ width: '20%' }}>Probability</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {deals.map(deal => (
              <TableRow key={deal.id} hover sx={{ '&:last-child td': { borderBottom: 0 } }}>
                <TableCell>
                  <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.8125rem' }}>
                    {deal.title}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}>
                    {deal.companyName}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8125rem' }}>
                    ${deal.amount.toLocaleString()}
                  </Typography>
                </TableCell>
                <TableCell align="center">
                  <Chip
                    label={deal.stage.replace('_', ' ')}
                    size="small"
                    color={stageColors[deal.stage]}
                    sx={{ fontSize: '0.625rem', height: 22 }}
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LinearProgress
                      variant="determinate"
                      value={deal.probability}
                      sx={{
                        flex: 1,
                        height: 6,
                        borderRadius: 3,
                        bgcolor: '#f5f5f4',
                      }}
                      color={deal.probability >= 70 ? 'success' : deal.probability >= 40 ? 'warning' : 'error'}
                    />
                    <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, minWidth: 28, textAlign: 'right' }}>
                      {deal.probability}%
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  )
}

export default TopDealsTable
