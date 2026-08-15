import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  MenuItem,
  Grid,
} from '@mui/material'
import { Business } from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../shared/store/hooks'
import { registerTenantThunk, selectAuthLoading, selectAuthError, clearAuthError } from '../../shared/slices/authSlice'
import { LoadingState } from '../../shared/types/common'

const INDUSTRIES = [
  'Technology',
  'Finance',
  'Healthcare',
  'Retail',
  'Manufacturing',
  'Education',
  'Real Estate',
  'Consulting',
  'SaaS',
  'Other',
]

const steps = ['Organization', 'Admin Account', 'Confirm']

export const RegisterPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const loading = useAppSelector(selectAuthLoading)
  const error = useAppSelector(selectAuthError)

  const [activeStep, setActiveStep] = useState(0)
  const [form, setForm] = useState({
    companyName: '',
    subdomain: '',
    industry: '',
    phone: '',
    adminEmail: '',
    adminPassword: '',
    adminFirstName: '',
    adminLastName: '',
    confirmPassword: '',
  })

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }))
    if (error) dispatch(clearAuthError())
  }

  const handleNext = () => setActiveStep(prev => prev + 1)
  const handleBack = () => setActiveStep(prev => prev - 1)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const { confirmPassword, ...request } = form
    const result = await dispatch(registerTenantThunk(request))
    if (registerTenantThunk.fulfilled.match(result)) {
      navigate('/dashboard')
    }
  }

  const isStep1Valid = form.companyName && form.subdomain && form.industry
  const isStep2Valid =
    form.adminEmail && form.adminPassword && form.adminFirstName && form.adminLastName && form.adminPassword === form.confirmPassword
  const passwordsMatch = form.adminPassword === form.confirmPassword

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <>
            <TextField
              fullWidth
              label="Company Name"
              value={form.companyName}
              onChange={handleChange('companyName')}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Subdomain"
              value={form.subdomain}
              onChange={handleChange('subdomain')}
              margin="normal"
              required
              helperText="This will be used as your workspace identifier"
              placeholder="acme"
            />
            <TextField
              fullWidth
              select
              label="Industry"
              value={form.industry}
              onChange={handleChange('industry')}
              margin="normal"
              required
            >
              {INDUSTRIES.map(ind => (
                <MenuItem key={ind} value={ind}>
                  {ind}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              fullWidth
              label="Phone (optional)"
              value={form.phone}
              onChange={handleChange('phone')}
              margin="normal"
            />
          </>
        )
      case 1:
        return (
          <>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="First Name"
                  value={form.adminFirstName}
                  onChange={handleChange('adminFirstName')}
                  margin="normal"
                  required
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Last Name"
                  value={form.adminLastName}
                  onChange={handleChange('adminLastName')}
                  margin="normal"
                  required
                />
              </Grid>
            </Grid>
            <TextField
              fullWidth
              label="Admin Email"
              type="email"
              value={form.adminEmail}
              onChange={handleChange('adminEmail')}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={form.adminPassword}
              onChange={handleChange('adminPassword')}
              margin="normal"
              required
              helperText="Minimum 8 characters"
            />
            <TextField
              fullWidth
              label="Confirm Password"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange('confirmPassword')}
              margin="normal"
              required
              error={form.confirmPassword.length > 0 && !passwordsMatch}
              helperText={form.confirmPassword.length > 0 && !passwordsMatch ? 'Passwords do not match' : ''}
            />
          </>
        )
      case 2:
        return (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle1" fontWeight={600} gutterBottom>
              Organization Details
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Company: {form.companyName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Subdomain: {form.subdomain}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Industry: {form.industry}
            </Typography>
            <Typography variant="subtitle1" fontWeight={600} sx={{ mt: 2 }} gutterBottom>
              Admin Account
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Name: {form.adminFirstName} {form.adminLastName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Email: {form.adminEmail}
            </Typography>
          </Box>
        )
      default:
        return null
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        p: 2,
      }}
    >
      <Paper elevation={8} sx={{ p: 4, width: '100%', maxWidth: 520, borderRadius: 3 }}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Business sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Register Your Organization
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Set up your CRM workspace in minutes
          </Typography>
        </Box>

        <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
          {steps.map(label => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => dispatch(clearAuthError())}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          {renderStepContent(activeStep)}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button disabled={activeStep === 0} onClick={handleBack}>
              Back
            </Button>
            {activeStep < steps.length - 1 ? (
              <Button
                variant="contained"
                onClick={handleNext}
                disabled={activeStep === 0 ? !isStep1Valid : !isStep2Valid}
              >
                Next
              </Button>
            ) : (
              <Button
                type="submit"
                variant="contained"
                disabled={loading === LoadingState.LOADING}
              >
                {loading === LoadingState.LOADING ? <CircularProgress size={24} color="inherit" /> : 'Create Workspace'}
              </Button>
            )}
          </Box>

          <Box sx={{ textAlign: 'center', mt: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#667eea', textDecoration: 'none', fontWeight: 600 }}>
                Sign in
              </Link>
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  )
}

export default RegisterPage
