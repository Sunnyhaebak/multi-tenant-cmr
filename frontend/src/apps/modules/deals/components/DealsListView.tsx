import { useNavigate } from 'react-router-dom'
import { Box, Chip, Typography } from '@mui/material'
import { DataGrid, GridColDef, GridRenderCellParams } from '@mui/x-data-grid'
import { Deal, DealStage, DealPriority } from '../../../shared/types'
import { LoadingState } from '../../../shared/types/common'

interface DealsListViewProps {
  deals: Deal[]
  loading: LoadingState
}

const stageColors: Record<DealStage, 'default' | 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info'> = {
  [DealStage.LEAD]: 'default',
  [DealStage.QUALIFIED]: 'info',
  [DealStage.PROPOSAL]: 'secondary',
  [DealStage.NEGOTIATION]: 'warning',
  [DealStage.CLOSED_WON]: 'success',
  [DealStage.CLOSED_LOST]: 'error',
}

const priorityColors: Record<DealPriority, 'default' | 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info'> = {
  [DealPriority.LOW]: 'default',
  [DealPriority.MEDIUM]: 'info',
  [DealPriority.HIGH]: 'warning',
  [DealPriority.CRITICAL]: 'error',
}

export const DealsListView = ({ deals, loading }: DealsListViewProps) => {
  const navigate = useNavigate()

  const columns: GridColDef[] = [
    {
      field: 'title',
      headerName: 'Deal',
      flex: 1,
      minWidth: 200,
      renderCell: (params: GridRenderCellParams) => (
        <Typography variant="body2" fontWeight={600} color="primary" sx={{ cursor: 'pointer' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'amount',
      headerName: 'Amount',
      width: 130,
      valueGetter: (value) => `$${(value as number).toLocaleString()}`,
    },
    {
      field: 'stage',
      headerName: 'Stage',
      width: 140,
      renderCell: (params: GridRenderCellParams) => (
        <Chip label={params.value?.replace('_', ' ')} size="small" color={stageColors[params.value as DealStage]} />
      ),
    },
    {
      field: 'priority',
      headerName: 'Priority',
      width: 110,
      renderCell: (params: GridRenderCellParams) => (
        <Chip label={params.value} size="small" color={priorityColors[params.value as DealPriority]} variant="outlined" />
      ),
    },
    {
      field: 'probability',
      headerName: 'Prob.',
      width: 80,
      valueGetter: (value) => `${value}%`,
    },
    {
      field: 'companyName',
      headerName: 'Company',
      width: 150,
    },
    {
      field: 'ownerName',
      headerName: 'Owner',
      width: 130,
    },
    {
      field: 'expectedCloseDate',
      headerName: 'Close Date',
      width: 120,
      valueGetter: (value) => value ? new Date(value as string).toLocaleDateString() : '-',
    },
  ]

  return (
    <Box sx={{ height: 600 }}>
      <DataGrid
        rows={deals}
        columns={columns}
        loading={loading === LoadingState.LOADING}
        disableRowSelectionOnClick
        onRowClick={params => navigate(`/deals/${params.row.id}`)}
        pageSizeOptions={[10, 20, 50]}
        initialState={{ pagination: { paginationModel: { pageSize: 20 } } }}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 3,
          '& .MuiDataGrid-row': { cursor: 'pointer' },
          '& .MuiDataGrid-row:hover': { backgroundColor: 'action.hover' },
        }}
      />
    </Box>
  )
}

export default DealsListView
