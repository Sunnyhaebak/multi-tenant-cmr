import { useState } from 'react'
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
  Divider,
  Alert,
} from '@mui/material'
import { Save } from '@mui/icons-material'
import { useAppSelector } from '../../../shared/store/hooks'
import { selectCurrentUser } from '../../../shared/slices/authSlice'

const TIMEZONES = ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'Europe/London', 'Europe/Paris', 'Asia/Tokyo', 'UTC']
const CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'INR']
const DATE_FORMATS = ['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD']

export const TenantSettingsTab = () => {
  const user = useAppSelector(selectCurrentUser)
  const [saved, setSaved] = useState(false)
  const [settings, setSettings] = useState({
    companyName: 'Acme Corp',
    industry: 'Technology',
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    currency: 'USD',
    website: 'https://acme.com',
    phone: '+1-555-0100',
    address: '123 Main St, San Francisco, CA',
  })

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setSettings(prev => ({ ...prev, [field]: e.target.value }))
    setSaved(false)
  }

  const handleSave = () => {
    // In production, this would dispatch a thunk to update tenant settings
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <Box>
      <Typography variant="h6" fontWeight={600} gutterBottom>
        Workspace Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Configure your organization&apos;s workspace preferences
      </Typography>

      {saved && <Alert severity="success" sx={{ mb: 2 }}>Settings saved successfully</Alert>}

      <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
          Organization Information
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Company Name" value={settings.companyName} onChange={handleChange('companyName')} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Industry" value={settings.industry} onChange={handleChange('industry')} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Website" value={settings.website} onChange={handleChange('website')} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Phone" value={settings.phone} onChange={handleChange('phone')} />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth label="Address" value={settings.address} onChange={handleChange('address')} />
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
          Regional Preferences
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <TextField fullWidth select label="Timezone" value={settings.timezone} onChange={handleChange('timezone')}>
              {TIMEZONES.map(tz => (
                <MenuItem key={tz} value={tz}>{tz}</MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField fullWidth select label="Date Format" value={settings.dateFormat} onChange={handleChange('dateFormat')}>
              {DATE_FORMATS.map(fmt => (
                <MenuItem key={fmt} value={fmt}>{fmt}</MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField fullWidth select label="Currency" value={settings.currency} onChange={handleChange('currency')}>
              {CURRENCIES.map(c => (
                <MenuItem key={c} value={c}>{c}</MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
          Subscription
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Typography variant="body2">
            Current Plan: <strong>Professional</strong>
          </Typography>
          <Button variant="outlined" size="small">
            Upgrade Plan
          </Button>
        </Box>
        <Typography variant="caption" color="text.secondary">
          Tenant ID: {user?.tenantId || 'N/A'}
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4 }}>
          <Button variant="contained" startIcon={<Save />} onClick={handleSave}>
            Save Changes
          </Button>
        </Box>
      </Paper>
    </Box>
  )
}

export default TenantSettingsTab
