import { useNavigate } from 'react-router-dom'
import { Box, Paper, Typography, Chip, Card, CardContent, CardActionArea, LinearProgress } from '@mui/material'
import { AttachMoney, Person, CalendarToday } from '@mui/icons-material'
import { useAppDispatch } from '../../../shared/store/hooks'
import { updateDealStageThunk } from '../../../shared/slices/dealsSlice'
import { showSuccess } from '../../../shared/slices/notificationSlice'
import { Deal, DealStage, DealPriority } from '../../../shared/types'
import { LoadingState } from '../../../shared/types/common'

interface DealsKanbanViewProps {
  deals: Deal[]
  loading: LoadingState
}

const stages: { key: DealStage; label: string; color: string }[] = [
  { key: DealStage.LEAD, label: 'Lead', color: '#94a3b8' },
  { key: DealStage.QUALIFIED, label: 'Qualified', color: '#60a5fa' },
  { key: DealStage.PROPOSAL, label: 'Proposal', color: '#a78bfa' },
  { key: DealStage.NEGOTIATION, label: 'Negotiation', color: '#fbbf24' },
  { key: DealStage.CLOSED_WON, label: 'Won', color: '#34d399' },
  { key: DealStage.CLOSED_LOST, label: 'Lost', color: '#f87171' },
]

const priorityColors: Record<DealPriority, string> = {
  [DealPriority.LOW]: '#94a3b8',
  [DealPriority.MEDIUM]: '#60a5fa',
  [DealPriority.HIGH]: '#f59e0b',
  [DealPriority.CRITICAL]: '#ef4444',
}

export const DealsKanbanView = ({ deals, loading }: DealsKanbanViewProps) => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const handleDragStart = (e: React.DragEvent, dealId: string) => {
    e.dataTransfer.setData('dealId', dealId)
  }

  const handleDrop = async (e: React.DragEvent, stage: DealStage) => {
    e.preventDefault()
    const dealId = e.dataTransfer.getData('dealId')
    if (dealId) {
      await dispatch(updateDealStageThunk({ id: dealId, stage }))
      dispatch(showSuccess(`Deal moved to ${stage.replace('_', ' ')}`))
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  return (
    <Box sx={{ display: 'flex', gap: 2, overflowX: 'auto', pb: 2, minHeight: 500 }}>
      {loading === LoadingState.LOADING && (
        <LinearProgress sx={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      )}
      {stages.map(stage => {
        const stageDeals = deals.filter(d => d.stage === stage.key)
        const totalValue = stageDeals.reduce((sum, d) => sum + d.amount, 0)

        return (
          <Paper
            key={stage.key}
            elevation={0}
            onDragOver={handleDragOver}
            onDrop={e => handleDrop(e, stage.key)}
            sx={{
              flex: '0 0 280px',
              minHeight: 400,
              p: 2,
              borderRadius: 3,
              backgroundColor: '#f8fafc',
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            {/* Column Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: stage.color }} />
                <Typography variant="subtitle2" fontWeight={600}>
                  {stage.label}
                </Typography>
                <Chip label={stageDeals.length} size="small" sx={{ height: 20, fontSize: 11 }} />
              </Box>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                ${(totalValue / 1000).toFixed(0)}k
              </Typography>
            </Box>

            {/* Deal Cards */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {stageDeals.map(deal => (
                <Card
                  key={deal.id}
                  elevation={1}
                  draggable
                  onDragStart={e => handleDragStart(e, deal.id)}
                  sx={{
                    borderRadius: 2,
                    cursor: 'grab',
                    '&:active': { cursor: 'grabbing' },
                    transition: 'box-shadow 0.2s',
                    '&:hover': { boxShadow: 4 },
                  }}
                >
                  <CardActionArea onClick={() => navigate(`/deals/${deal.id}`)}>
                    <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                        <Typography variant="body2" fontWeight={600} sx={{ flex: 1 }}>
                          {deal.title}
                        </Typography>
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            bgcolor: priorityColors[deal.priority],
                            ml: 1,
                            mt: 0.5,
                          }}
                        />
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                        <AttachMoney sx={{ fontSize: 14, color: 'text.secondary' }} />
                        <Typography variant="body2" fontWeight={600} color="text.secondary">
                          ${deal.amount.toLocaleString()}
                        </Typography>
                      </Box>

                      {deal.companyName && (
                        <Typography variant="caption" color="text.secondary" display="block">
                          {deal.companyName}
                        </Typography>
                      )}

                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                        {deal.ownerName && (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Person sx={{ fontSize: 12, color: 'text.secondary' }} />
                            <Typography variant="caption" color="text.secondary">
                              {deal.ownerName}
                            </Typography>
                          </Box>
                        )}
                        {deal.expectedCloseDate && (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <CalendarToday sx={{ fontSize: 12, color: 'text.secondary' }} />
                            <Typography variant="caption" color="text.secondary">
                              {new Date(deal.expectedCloseDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    </CardContent>
                  </CardActionArea>
                </Card>
              ))}
            </Box>
          </Paper>
        )
      })}
    </Box>
  )
}

export default DealsKanbanView
