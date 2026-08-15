import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Box, useMediaQuery, useTheme } from '@mui/material'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { NotificationToast } from './NotificationToast'

const DRAWER_WIDTH = 260
const COLLAPSED_WIDTH = 72

export const Layout = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const sidebarWidth = collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#fafaf9' }}>
      <Sidebar
        width={sidebarWidth}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        isMobile={isMobile}
      />

      <Box
        sx={{
          flexGrow: 1,
          ml: isMobile ? 0 : `${sidebarWidth}px`,
          transition: 'margin-left 0.2s',
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          background: `
            linear-gradient(135deg, #eef2ff 0%, #f5f3ff 25%, #fdf4ff 50%, #faf5ff 75%, #eef2ff 100%)
          `,
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'fixed',
            top: 0,
            left: isMobile ? 0 : sidebarWidth,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(ellipse 600px 400px at 15% 10%, rgba(99, 102, 241, 0.12) 0%, transparent 70%),
              radial-gradient(ellipse 500px 500px at 85% 20%, rgba(168, 85, 247, 0.08) 0%, transparent 70%),
              radial-gradient(ellipse 400px 300px at 70% 80%, rgba(6, 182, 212, 0.07) 0%, transparent 70%),
              radial-gradient(ellipse 500px 400px at 20% 70%, rgba(244, 114, 182, 0.06) 0%, transparent 70%)
            `,
            pointerEvents: 'none',
            zIndex: 0,
          },
        }}
      >
        <Header
          onMenuClick={() => (isMobile ? setMobileOpen(true) : setCollapsed(!collapsed))}
          collapsed={collapsed}
        />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            overflow: 'auto',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <Outlet />
        </Box>
      </Box>

      <NotificationToast />
    </Box>
  )
}

export default Layout
