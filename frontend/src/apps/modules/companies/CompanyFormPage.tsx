import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
  CircularProgress,
} from '@mui/material'
import { ArrowBack, Save } from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../shared/store/hooks'
import {
  createCompanyThunk,
  updateCompanyThunk,
  fetchCompanyByIdThunk,
  selectSelectedCompany,
} from '../../shared/slices/companiesSlice'
import { showSuccess, showError } from '../../shared/slices/notificationSlice'
import { CompanySize, CompanyCreateDTO } from '../../shared/types'

const INDUSTRIES = ['Technology', 'Finance', 'Healthcare', 'Retail', 'Manufacturing', 'Education', 'Real Estate', 'Consulting', 'SaaS', 'Other']

export const CompanyFormPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const isEditMode = !!id
  const existingCompany = useAppSelector(selectSelectedCompany)

  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<CompanyCreateDTO>({
    name: '',
    domain: '',
    industry: '',
    size: undefined,
    revenue: undefined,
    employeeCount: undefined,
    phone: '',
    address: '',
    city: '',
    state: '',
    country: '',
    website: '',
    description: '',
  })

  useEffect(() => {
    if (isEditMode && id) {
      dispatch(fetchCompanyByIdThunk(id))
    }
  }, [dispatch, id, isEditMode])

  useEffect(() => {
    if (isEditMode && existingCompany) {
      setForm({
        name: existingCompany.name,
        domain: existingCompany.domain || '',
        industry: existingCompany.industry || '',
        size: existingCompany.size,
        revenue: existingCompany.revenue,
        employeeCount: existingCompany.employeeCount,
        phone: existingCompany.phone || '',
        address: existingCompany.address || '',
        city: existingCompany.city || '',
        state: existingCompany.state || '',
        country: existingCompany.country || '',
        website: existingCompany.website || '',
        description: existingCompany.description || '',
      })
    }
  }, [existingCompany, isEditMode])

  const handleChange = (field: keyof CompanyCreateDTO) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = ['revenue', 'employeeCount'].includes(field) ? Number(e.target.value) || undefined : e.target.value
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (isEditMode && id) {
        await dispatch(updateCompanyThunk({ id, dto: form })).unwrap()
        dispatch(showSuccess('Company updated successfully'))
      } else {
        await dispatch(createCompanyThunk(form)).unwrap()
        dispatch(showSuccess('Company created successfully'))
      }
      navigate('/companies')
    } catch (error) {
      dispatch(showError(error as string || 'Failed to save company'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
      <Button startIcon={<ArrowBack />} onClick={() => navigate('/companies')} sx={{ mb: 2 }}>
        Back to Companies
      </Button>

      <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          {isEditMode ? 'Edit Company' : 'New Company'}
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Company Name" value={form.name} onChange={handleChange('name')} required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Domain" value={form.domain} onChange={handleChange('domain')} placeholder="company.com" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select label="Industry" value={form.industry} onChange={handleChange('industry')}>
                {INDUSTRIES.map(ind => (
                  <MenuItem key={ind} value={ind}>{ind}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select label="Company Size" value={form.size || ''} onChange={handleChange('size')}>
                {Object.values(CompanySize).map(size => (
                  <MenuItem key={size} value={size}>{size}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Revenue ($)" type="number" value={form.revenue || ''} onChange={handleChange('revenue')} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Employees" type="number" value={form.employeeCount || ''} onChange={handleChange('employeeCount')} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Phone" value={form.phone} onChange={handleChange('phone')} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Website" value={form.website} onChange={handleChange('website')} placeholder="https://" />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Address" value={form.address} onChange={handleChange('address')} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth label="City" value={form.city} onChange={handleChange('city')} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth label="State" value={form.state} onChange={handleChange('state')} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth label="Country" value={form.country} onChange={handleChange('country')} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Description" value={form.description} onChange={handleChange('description')} multiline rows={3} />
            </Grid>
          </Grid>

          <Box sx={{ display: 'flex', gap: 2, mt: 4, justifyContent: 'flex-end' }}>
            <Button variant="outlined" onClick={() => navigate('/companies')}>Cancel</Button>
            <Button
              type="submit"
              variant="contained"
              startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <Save />}
              disabled={!form.name || loading}
            >
              {isEditMode ? 'Update Company' : 'Create Company'}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  )
}

export default CompanyFormPage
