import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Box,
  Paper,
  Typography,
  Button,
  Grid,
  Chip,
  Divider,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Skeleton,
  IconButton,
  Tooltip,
} from '@mui/material'
import {
  ArrowBack,
  Edit,
  Language,
  Phone,
  LocationOn,
  People,
  Handshake,
  Delete,
  TrendingUp,
  Factory,
} from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../shared/store/hooks'
import { fetchCompanyByIdThunk, selectSelectedCompany, deleteCompanyThunk } from '../../shared/slices/companiesSlice'
import { showSuccess } from '../../shared/slices/notificationSlice'

export const CompanyDetailPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const company = useAppSelector(selectSelectedCompany)

  useEffect(() => {
    if (id) dispatch(fetchCompanyByIdThunk(id))
  }, [dispatch, id])

  const handleDelete = async () => {
    if (id && confirm('Are you sure you want to delete this company?')) {
      await dispatch(deleteCompanyThunk(id))
      dispatch(showSuccess('Company deleted'))
      navigate('/companies')
    }
  }

  if (!company) {
    return (
      <Box sx={{ p: 3 }}>
        <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 3 }} />
      </Box>
    )
  }

  return (
    <Box sx={{ p: 3 }}>
      <Button startIcon={<ArrowBack />} onClick={() => navigate('/companies')} sx={{ mb: 2 }}>
        Back to Companies
      </Button>

      <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Avatar sx={{ width: 64, height: 64, fontSize: 24, bgcolor: 'secondary.main' }}>
              {company.name.substring(0, 2).toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight={700}>
                {company.name}
              </Typography>
              {company.domain && (
                <Typography variant="body2" color="text.secondary">
                  {company.domain}
                </Typography>
              )}
              <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
                {company.industry && <Chip label={company.industry} size="small" variant="outlined" />}
                {company.size && <Chip label={company.size} size="small" color="primary" variant="outlined" />}
              </Box>
            </Box>
          </Box>
          <Box>
            <Tooltip title="Edit">
              <IconButton onClick={() => navigate(`/companies/${id}/edit`)}>
                <Edit />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton color="error" onClick={handleDelete}>
                <Delete />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" gutterBottom color="text.secondary">
              Company Information
            </Typography>
            <List dense>
              {company.website && (
                <ListItem disablePadding sx={{ mb: 1 }}>
                  <ListItemIcon sx={{ minWidth: 36 }}><Language fontSize="small" color="action" /></ListItemIcon>
                  <ListItemText primary={company.website} secondary="Website" />
                </ListItem>
              )}
              {company.phone && (
                <ListItem disablePadding sx={{ mb: 1 }}>
                  <ListItemIcon sx={{ minWidth: 36 }}><Phone fontSize="small" color="action" /></ListItemIcon>
                  <ListItemText primary={company.phone} secondary="Phone" />
                </ListItem>
              )}
              {(company.city || company.country) && (
                <ListItem disablePadding sx={{ mb: 1 }}>
                  <ListItemIcon sx={{ minWidth: 36 }}><LocationOn fontSize="small" color="action" /></ListItemIcon>
                  <ListItemText
                    primary={[company.address, company.city, company.state, company.country].filter(Boolean).join(', ')}
                    secondary="Location"
                  />
                </ListItem>
              )}
              <ListItem disablePadding sx={{ mb: 1 }}>
                <ListItemIcon sx={{ minWidth: 36 }}><Factory fontSize="small" color="action" /></ListItemIcon>
                <ListItemText primary={company.industry || 'N/A'} secondary="Industry" />
              </ListItem>
            </List>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" gutterBottom color="text.secondary">
              Metrics
            </Typography>
            <List dense>
              {company.revenue && (
                <ListItem disablePadding sx={{ mb: 1 }}>
                  <ListItemIcon sx={{ minWidth: 36 }}><TrendingUp fontSize="small" color="action" /></ListItemIcon>
                  <ListItemText primary={`$${(company.revenue / 1000000).toFixed(1)}M`} secondary="Annual Revenue" />
                </ListItem>
              )}
              {company.employeeCount && (
                <ListItem disablePadding sx={{ mb: 1 }}>
                  <ListItemIcon sx={{ minWidth: 36 }}><People fontSize="small" color="action" /></ListItemIcon>
                  <ListItemText primary={company.employeeCount.toLocaleString()} secondary="Employees" />
                </ListItem>
              )}
              <ListItem disablePadding sx={{ mb: 1 }}>
                <ListItemIcon sx={{ minWidth: 36 }}><People fontSize="small" color="action" /></ListItemIcon>
                <ListItemText primary={company.contactCount || 0} secondary="Contacts" />
              </ListItem>
              <ListItem disablePadding sx={{ mb: 1 }}>
                <ListItemIcon sx={{ minWidth: 36 }}><Handshake fontSize="small" color="action" /></ListItemIcon>
                <ListItemText primary={company.dealCount || 0} secondary="Deals" />
              </ListItem>
            </List>
          </Grid>
        </Grid>

        {company.description && (
          <>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle2" gutterBottom>Description</Typography>
            <Typography variant="body2" color="text.secondary">{company.description}</Typography>
          </>
        )}
      </Paper>
    </Box>
  )
}

export default CompanyDetailPage
