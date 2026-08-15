import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Typography, Button, ToggleButtonGroup, ToggleButton, Tooltip, IconButton } from '@mui/material'
import { Add, ViewKanban, ViewList, Refresh } from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../shared/store/hooks'
import { fetchDealsThunk, selectDeals, selectDealsLoading, selectDealsViewMode, setViewMode } from '../../shared/slices/dealsSlice'
import { DealsKanbanView } from './components/DealsKanbanView'
import { DealsListView } from './components/DealsListView'

export const DealsPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const deals = useAppSelector(selectDeals)
  const loading = useAppSelector(selectDealsLoading)
  const viewMode = useAppSelector(selectDealsViewMode)

  useEffect(() => {
    dispatch(fetchDealsThunk(undefined))
  }, [dispatch])

  const handleRefresh = () => dispatch(fetchDealsThunk(undefined))

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Deals Pipeline
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {deals.length} active deals
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(_, val) => val && dispatch(setViewMode(val))}
            size="small"
          >
            <ToggleButton value="kanban">
              <Tooltip title="Kanban View"><ViewKanban /></Tooltip>
            </ToggleButton>
            <ToggleButton value="list">
              <Tooltip title="List View"><ViewList /></Tooltip>
            </ToggleButton>
          </ToggleButtonGroup>
          <Tooltip title="Refresh">
            <IconButton onClick={handleRefresh}><Refresh /></IconButton>
          </Tooltip>
          <Button variant="contained" startIcon={<Add />} onClick={() => navigate('/deals/new')} sx={{ borderRadius: 2 }}>
            Add Deal
          </Button>
        </Box>
      </Box>

      {/* View */}
      {viewMode === 'kanban' ? (
        <DealsKanbanView deals={deals} loading={loading} />
      ) : (
        <DealsListView deals={deals} loading={loading} />
      )}
    </Box>
  )
}

export default DealsPage
