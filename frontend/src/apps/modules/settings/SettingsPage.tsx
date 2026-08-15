import { useState } from 'react'
import { Box, Typography, Tabs, Tab } from '@mui/material'
import { UserManagementTab } from './components/UserManagementTab'
import { TenantSettingsTab } from './components/TenantSettingsTab'
import { SecurityTab } from './components/SecurityTab'
import { useAppSelector } from '../../shared/store/hooks'
import { selectUserRole } from '../../shared/slices/authSlice'
import { UserRole } from '../../shared/types'

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

const TabPanel = ({ children, value, index }: TabPanelProps) => {
  return value === index ? <Box sx={{ pt: 3 }}>{children}</Box> : null
}

export const SettingsPage = () => {
  const [tab, setTab] = useState(0)
  const userRole = useAppSelector(selectUserRole)
  const isAdmin = userRole === UserRole.ADMIN
  const isManager = userRole === UserRole.ADMIN || userRole === UserRole.MANAGER

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Manage your workspace, team, and preferences
      </Typography>

      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tab label="Workspace" />
        {isManager && <Tab label="Team Members" />}
        <Tab label="Security" />
      </Tabs>

      <TabPanel value={tab} index={0}>
        <TenantSettingsTab />
      </TabPanel>
      {isManager && (
        <TabPanel value={tab} index={1}>
          <UserManagementTab />
        </TabPanel>
      )}
      <TabPanel value={tab} index={isManager ? 2 : 1}>
        <SecurityTab />
      </TabPanel>
    </Box>
  )
}

export default SettingsPage
