import { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Chip,
  IconButton,
  Tooltip,
} from '@mui/material'
import { DataGrid, GridColDef, GridRenderCellParams } from '@mui/x-data-grid'
import { Add, Search, Refresh, Business } from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../shared/store/hooks'
import {
  fetchCompaniesThunk,
  selectCompanies,
  selectCompaniesLoading,
  selectCompaniesPagination,
} from '../../shared/slices/companiesSlice'
import { LoadingState } from '../../shared/types/common'

export const CompaniesListPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const companies = useAppSelector(selectCompanies)
  const loading = useAppSelector(selectCompaniesLoading)
  const pagination = useAppSelector(selectCompaniesPagination)

  const [search, setSearch] = useState('')
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 20 })

  const loadCompanies = useCallback(() => {
    dispatch(fetchCompaniesThunk({ page: paginationModel.page, size: paginationModel.pageSize, search: search || undefined }))
  }, [dispatch, paginationModel, search])

  useEffect(() => {
    loadCompanies()
  }, [loadCompanies])

  const handleSearch = () => {
    setPaginationModel(prev => ({ ...prev, page: 0 }))
    loadCompanies()
  }

  const columns: GridColDef[] = [
    {
      field: 'name',
      headerName: 'Company',
      flex: 1,
      minWidth: 200,
      renderCell: (params: GridRenderCellParams) => (
        <Box
          sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}
          onClick={() => navigate(`/companies/${params.row.id}`)}
        >
          <Business fontSize="small" color="action" />
          <Box>
            <Typography variant="body2" fontWeight={600} color="primary">
              {params.row.name}
            </Typography>
            {params.row.domain && (
              <Typography variant="caption" color="text.secondary">
                {params.row.domain}
              </Typography>
            )}
          </Box>
        </Box>
      ),
    },
    {
      field: 'industry',
      headerName: 'Industry',
      width: 140,
      renderCell: (params: GridRenderCellParams) =>
        params.value ? <Chip label={params.value} size="small" variant="outlined" /> : null,
    },
    {
      field: 'size',
      headerName: 'Size',
      width: 120,
    },
    {
      field: 'revenue',
      headerName: 'Revenue',
      width: 140,
      valueGetter: (value) => value ? `$${(value as number / 1000000).toFixed(1)}M` : '-',
    },
    {
      field: 'employeeCount',
      headerName: 'Employees',
      width: 110,
      valueGetter: (value) => value ? (value as number).toLocaleString() : '-',
    },
    {
      field: 'contactCount',
      headerName: 'Contacts',
      width: 100,
      align: 'center',
    },
    {
      field: 'dealCount',
      headerName: 'Deals',
      width: 80,
      align: 'center',
    },
    {
      field: 'city',
      headerName: 'Location',
      width: 150,
      valueGetter: (value, row) => {
        const parts = [row.city, row.state, row.country].filter(Boolean)
        return parts.join(', ') || '-'
      },
    },
  ]

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Companies
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {pagination.totalElements} total companies
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={() => navigate('/companies/new')} sx={{ borderRadius: 2 }}>
          Add Company
        </Button>
      </Box>

      {/* Search */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <TextField
          size="small"
          placeholder="Search companies..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search fontSize="small" />
              </InputAdornment>
            ),
          }}
          sx={{ minWidth: 300 }}
        />
        <Tooltip title="Refresh">
          <IconButton onClick={loadCompanies}>
            <Refresh />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Data Grid */}
      <Box sx={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={companies}
          columns={columns}
          loading={loading === LoadingState.LOADING}
          paginationModel={paginationModel}
          onPaginationModelChange={setPaginationModel}
          rowCount={pagination.totalElements}
          paginationMode="server"
          pageSizeOptions={[10, 20, 50]}
          disableRowSelectionOnClick
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 3,
            '& .MuiDataGrid-row:hover': { backgroundColor: 'action.hover' },
          }}
        />
      </Box>
    </Box>
  )
}

export default CompaniesListPage
