import { useState } from 'react'
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Divider,
  Alert,
  Switch,
  FormControlLabel,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
} from '@mui/material'
import { Lock, Security } from '@mui/icons-material'

export const SecurityTab = () => {
  const [saved, setSaved] = useState(false)
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: false,
    sessionTimeout: true,
    loginNotifications: true,
  })

  const handlePasswordChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordForm(prev => ({ ...prev, [field]: e.target.value }))
  }

  const handleChangePassword = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) return
    // Would dispatch password change thunk
    setSaved(true)
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    setTimeout(() => setSaved(false), 3000)
  }

  const passwordsMatch = passwordForm.newPassword === passwordForm.confirmPassword
  const canSubmit = passwordForm.currentPassword && passwordForm.newPassword && passwordForm.newPassword.length >= 8 && passwordsMatch

  return (
    <Box>
      <Typography variant="h6" fontWeight={600} gutterBottom>
        Security Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Manage your password and security preferences
      </Typography>

      {saved && <Alert severity="success" sx={{ mb: 2 }}>Password changed successfully</Alert>}

      {/* Change Password */}
      <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid', borderColor: 'divider', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Lock color="action" />
          <Typography variant="subtitle1" fontWeight={600}>
            Change Password
          </Typography>
        </Box>

        <Grid container spacing={2} sx={{ maxWidth: 500 }}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              type="password"
              label="Current Password"
              value={passwordForm.currentPassword}
              onChange={handlePasswordChange('currentPassword')}
              size="small"
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              type="password"
              label="New Password"
              value={passwordForm.newPassword}
              onChange={handlePasswordChange('newPassword')}
              size="small"
              helperText="Minimum 8 characters"
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              type="password"
              label="Confirm New Password"
              value={passwordForm.confirmPassword}
              onChange={handlePasswordChange('confirmPassword')}
              size="small"
              error={passwordForm.confirmPassword.length > 0 && !passwordsMatch}
              helperText={passwordForm.confirmPassword.length > 0 && !passwordsMatch ? 'Passwords do not match' : ''}
            />
          </Grid>
          <Grid item xs={12}>
            <Button variant="contained" onClick={handleChangePassword} disabled={!canSubmit} size="small">
              Update Password
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Security Preferences */}
      <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Security color="action" />
          <Typography variant="subtitle1" fontWeight={600}>
            Security Preferences
          </Typography>
        </Box>

        <List disablePadding>
          <ListItem disablePadding sx={{ py: 1.5 }}>
            <ListItemText
              primary="Two-Factor Authentication"
              secondary="Add an extra layer of security to your account"
            />
            <ListItemSecondaryAction>
              <Switch
                checked={securitySettings.twoFactorEnabled}
                onChange={e => setSecuritySettings(prev => ({ ...prev, twoFactorEnabled: e.target.checked }))}
              />
            </ListItemSecondaryAction>
          </ListItem>
          <Divider />
          <ListItem disablePadding sx={{ py: 1.5 }}>
            <ListItemText
              primary="Session Timeout"
              secondary="Automatically log out after 30 minutes of inactivity"
            />
            <ListItemSecondaryAction>
              <Switch
                checked={securitySettings.sessionTimeout}
                onChange={e => setSecuritySettings(prev => ({ ...prev, sessionTimeout: e.target.checked }))}
              />
            </ListItemSecondaryAction>
          </ListItem>
          <Divider />
          <ListItem disablePadding sx={{ py: 1.5 }}>
            <ListItemText
              primary="Login Notifications"
              secondary="Get notified when someone logs into your account"
            />
            <ListItemSecondaryAction>
              <Switch
                checked={securitySettings.loginNotifications}
                onChange={e => setSecuritySettings(prev => ({ ...prev, loginNotifications: e.target.checked }))}
              />
            </ListItemSecondaryAction>
          </ListItem>
        </List>
      </Paper>
    </Box>
  )
}

export default SecurityTab
