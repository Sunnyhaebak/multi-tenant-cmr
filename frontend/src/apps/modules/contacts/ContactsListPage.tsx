import { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Chip,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  IconButton,
  Tooltip,
} from '@mui/material'
import { DataGrid, GridColDef, GridRenderCellParams } from '@mui/x-data-grid'
import { Add, Search, FilterList, Refresh, PersonAdd } from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../shared/store/hooks'
import {
  fetchContactsThunk,
  selectContacts,
  selectContactsLoading,
  selectContactsPagination,
} from '../../shared/slices/contactsSlice'
import { ContactStatus, ContactSource } from '../../shared/types'
import { LoadingState } from '../../shared/types/common'

const statusColors: Record<ContactStatus, 'default' | 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info'> = {
  [ContactStatus.NEW]: 'info',
  [ContactStatus.CONTACTED]: 'primary',
  [ContactStatus.QUALIFIED]: 'warning',
  [ContactStatus.CONVERTED]: 'success',
  [ContactStatus.CHURNED]: 'error',
}

export const ContactsListPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const contacts = useAppSelector(selectContacts)
  const loading = useAppSelector(selectContactsLoading)
  const pagination = useAppSelector(selectContactsPagination)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<ContactStatus | ''>('')
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 20 })

  const loadContacts = useCallback(() => {
    dispatch(fetchContactsThunk({ page: paginationModel.page, size: paginationModel.pageSize, search: search || undefined }))
  }, [dispatch, paginationModel, search])

  useEffect(() => {
    loadContacts()
  }, [loadContacts])

  const handleSearch = () => {
    setPaginationModel(prev => ({ ...prev, page: 0 }))
    loadContacts()
  }

  const columns: GridColDef[] = [
    {
      field: 'name',
      headerName: 'Name',
      flex: 1,
      minWidth: 180,
      valueGetter: (value, row) => `${row.firstName} ${row.lastName}`,
      renderCell: (params: GridRenderCellParams) => (
        <Box sx={{ cursor: 'pointer' }} onClick={() => navigate(`/contacts/${params.row.id}`)}>
          <Typography variant="body2" fontWeight={600} color="primary">
            {params.row.firstName} {params.row.lastName}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {params.row.title}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'email',
      headerName: 'Email',
      flex: 1,
      minWidth: 200,
    },
    {
      field: 'companyName',
      headerName: 'Company',
      flex: 0.8,
      minWidth: 140,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      renderCell: (params: GridRenderCellParams) => (
        <Chip label={params.value} size="small" color={statusColors[params.value as ContactStatus]} />
      ),
    },
    {
      field: 'source',
      headerName: 'Source',
      width: 140,
      renderCell: (params: GridRenderCellParams) => (
        <Typography variant="body2" color="text.secondary">
          {(params.value as string)?.replace('_', ' ')}
        </Typography>
      ),
    },
    {
      field: 'assignedToName',
      headerName: 'Assigned To',
      width: 140,
    },
    {
      field: 'createdAt',
      headerName: 'Created',
      width: 110,
      valueGetter: (value) => value ? new Date(value as string).toLocaleDateString() : '',
    },
  ]

  const filteredContacts = statusFilter
    ? contacts.filter(c => c.status === statusFilter)
    : contacts

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Contacts
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {pagination.totalElements} total contacts
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={() => navigate('/contacts/new')} sx={{ borderRadius: 2 }}>
          Add Contact
        </Button>
      </Box>

      {/* Filters */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <TextField
          size="small"
          placeholder="Search contacts..."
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
          sx={{ minWidth: 280 }}
        />
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={statusFilter}
            label="Status"
            onChange={e => setStatusFilter(e.target.value as ContactStatus | '')}
          >
            <MenuItem value="">All</MenuItem>
            {Object.values(ContactStatus).map(status => (
              <MenuItem key={status} value={status}>
                {status}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Tooltip title="Refresh">
          <IconButton onClick={loadContacts}>
            <Refresh />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Data Grid */}
      <Box sx={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={filteredContacts}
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

export default ContactsListPage
