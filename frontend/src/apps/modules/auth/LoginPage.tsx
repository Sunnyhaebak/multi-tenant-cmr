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
  InputAdornment,
  IconButton,
  Divider,
} from '@mui/material'
import { Visibility, VisibilityOff, Business, ArrowForward } from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../shared/store/hooks'
import { loginThunk, selectAuthLoading, selectAuthError, clearAuthError } from '../../shared/slices/authSlice'
import { LoadingState } from '../../shared/types/common'

export const LoginPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const loading = useAppSelector(selectAuthLoading)
  const error = useAppSelector(selectAuthError)

  const [form, setForm] = useState({
    email: '',
    password: '',
    tenantId: '',
  })
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }))
    if (error) dispatch(clearAuthError())
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const result = await dispatch(loginThunk(form))
    if (loginThunk.fulfilled.match(result)) {
      navigate('/dashboard')
    }
  }

  const isFormValid = form.email && form.password && form.tenantId

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Left decorative panel */}
      <Box
        sx={{
          display: { xs: 'none', lg: 'flex' },
          width: '45%',
          background: 'linear-gradient(145deg, #4f46e5 0%, #7c3aed 50%, #2563eb 100%)',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          p: 8,
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '-20%',
            right: '-10%',
            width: '60%',
            height: '60%',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: '-10%',
            left: '-5%',
            width: '40%',
            height: '40%',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.03)',
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 400 }}>
          <Typography variant="h3" sx={{ color: 'white', fontWeight: 800, mb: 2, letterSpacing: '-0.03em' }}>
            Grow your business with confidence
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', lineHeight: 1.7 }}>
            Multi-tenant CRM built for modern sales teams. Pipeline management, analytics, and collaboration — all in one place.
          </Typography>
          <Box sx={{ mt: 6, display: 'flex', gap: 4 }}>
            {[
              { value: '10k+', label: 'Active Users' },
              { value: '99.9%', label: 'Uptime' },
              { value: '150+', label: 'Companies' },
            ].map(stat => (
              <Box key={stat.label}>
                <Typography sx={{ color: 'white', fontWeight: 800, fontSize: '1.5rem' }}>
                  {stat.value}
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Right form panel */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 3, sm: 6 },
          backgroundColor: '#fafaf9',
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 420 }}>
          {/* Logo */}
          <Box sx={{ mb: 5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Business sx={{ color: 'white', fontSize: 22 }} />
              </Box>
              <Typography sx={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
                SaaS CRM
              </Typography>
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
              Welcome back
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Enter your credentials to access your workspace
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }} onClose={() => dispatch(clearAuthError())}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} noValidate>
            <TextField
              fullWidth
              label="Workspace ID"
              placeholder="e.g. tenant_acme"
              value={form.tenantId}
              onChange={handleChange('tenantId')}
              required
              sx={{ mb: 2.5 }}
            />
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={form.email}
              onChange={handleChange('email')}
              required
              autoComplete="email"
              sx={{ mb: 2.5 }}
            />
            <TextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={handleChange('password')}
              required
              autoComplete="current-password"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      size="small"
                      aria-label="toggle password visibility"
                    >
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 1 }}
            />

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
              <Typography
                variant="caption"
                sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 500, '&:hover': { textDecoration: 'underline' } }}
              >
                Forgot password?
              </Typography>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={!isFormValid || loading === LoadingState.LOADING}
              endIcon={loading === LoadingState.LOADING ? <CircularProgress size={18} color="inherit" /> : <ArrowForward />}
              sx={{
                py: 1.5,
                fontSize: '0.9375rem',
                background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
                '&:hover': { background: 'linear-gradient(135deg, #4338ca, #4f46e5)' },
              }}
            >
              {loading === LoadingState.LOADING ? 'Signing in...' : 'Sign In'}
            </Button>

            <Divider sx={{ my: 3 }}>
              <Typography variant="caption" color="text.secondary">
                New here?
              </Typography>
            </Divider>

            <Button
              fullWidth
              variant="outlined"
              component={Link}
              to="/register"
              sx={{ py: 1.3 }}
            >
              Create a new workspace
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default LoginPage
