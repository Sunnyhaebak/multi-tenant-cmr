import { useLocation, useNavigate } from 'react-router-dom'
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Tooltip,
  Avatar,
  alpha,
} from '@mui/material'
import {
  Dashboard,
  People,
  Business,
  Handshake,
  Event,
  Settings,
  Logout,
  CorporateFare,
} from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { logout, selectCurrentUser } from '../slices/authSlice'

interface SidebarProps {
  width: number
  collapsed: boolean
  mobileOpen: boolean
  onMobileClose: () => void
  isMobile: boolean
}

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: <Dashboard fontSize="small" /> },
  { path: '/contacts', label: 'Contacts', icon: <People fontSize="small" /> },
  { path: '/companies', label: 'Companies', icon: <Business fontSize="small" /> },
  { path: '/deals', label: 'Deals', icon: <Handshake fontSize="small" /> },
  { path: '/activities', label: 'Activities', icon: <Event fontSize="small" /> },
]

const bottomItems = [
  { path: '/settings', label: 'Settings', icon: <Settings fontSize="small" /> },
]

export const Sidebar = ({ width, collapsed, mobileOpen, onMobileClose, isMobile }: SidebarProps) => {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectCurrentUser)

  const handleNavigate = (path: string) => {
    navigate(path)
    if (isMobile) onMobileClose()
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  const drawerContent = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        py: 2.5,
        px: collapsed ? 1 : 2,
        background: 'linear-gradient(180deg, #1e1b4b 0%, #312e81 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: '15%',
          left: '-30%',
          width: '80%',
          height: '40%',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: '10%',
          right: '-20%',
          width: '60%',
          height: '30%',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        },
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: collapsed ? 0.5 : 1.5,
          py: 1,
          mb: 4,
          justifyContent: collapsed ? 'center' : 'flex-start',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 4px 12px rgba(129, 140, 248, 0.4)',
          }}
        >
          <CorporateFare sx={{ color: 'white', fontSize: 18 }} />
        </Box>
        {!collapsed && (
          <Typography sx={{ fontWeight: 700, fontSize: '1rem', color: 'white' }}>
            SaaS CRM
          </Typography>
        )}
      </Box>

      {/* Main Navigation */}
      <List sx={{ flex: 1, px: 0, position: 'relative', zIndex: 1 }} disablePadding>
        {navItems.map(item => {
          const isActive = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path))
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <Tooltip title={collapsed ? item.label : ''} placement="right" arrow>
                <ListItemButton
                  onClick={() => handleNavigate(item.path)}
                  sx={{
                    borderRadius: '10px',
                    px: collapsed ? 1.5 : 2,
                    py: 1.1,
                    minHeight: 44,
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    backgroundColor: isActive ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
                    color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.55)',
                    backdropFilter: isActive ? 'blur(8px)' : 'none',
                    border: isActive ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid transparent',
                    '&:hover': {
                      backgroundColor: isActive ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.06)',
                      color: '#ffffff',
                    },
                    transition: 'all 0.2s ease',
                  }}
                >
                  <ListItemIcon
                    sx={{
                      color: 'inherit',
                      minWidth: collapsed ? 0 : 36,
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  {!collapsed && (
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        fontSize: '0.875rem',
                        fontWeight: isActive ? 600 : 400,
                      }}
                    />
                  )}
                  {isActive && !collapsed && (
                    <Box
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        bgcolor: '#818cf8',
                        boxShadow: '0 0 8px rgba(129, 140, 248, 0.8)',
                      }}
                    />
                  )}
                </ListItemButton>
              </Tooltip>
            </ListItem>
          )
        })}
      </List>

      {/* Bottom Section */}
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <List disablePadding>
          {bottomItems.map(item => {
            const isActive = location.pathname.startsWith(item.path)
            return (
              <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
                <Tooltip title={collapsed ? item.label : ''} placement="right" arrow>
                  <ListItemButton
                    onClick={() => handleNavigate(item.path)}
                    sx={{
                      borderRadius: '10px',
                      px: collapsed ? 1.5 : 2,
                      py: 1.1,
                      minHeight: 44,
                      justifyContent: collapsed ? 'center' : 'flex-start',
                      color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.55)',
                      backgroundColor: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                      '&:hover': { color: '#ffffff', backgroundColor: 'rgba(255, 255, 255, 0.06)' },
                    }}
                  >
                    <ListItemIcon sx={{ color: 'inherit', minWidth: collapsed ? 0 : 36 }}>
                      {item.icon}
                    </ListItemIcon>
                    {!collapsed && <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: '0.8125rem' }} />}
                  </ListItemButton>
                </Tooltip>
              </ListItem>
            )
          })}
          <ListItem disablePadding>
            <Tooltip title={collapsed ? 'Logout' : ''} placement="right" arrow>
              <ListItemButton
                onClick={handleLogout}
                sx={{
                  borderRadius: '10px',
                  px: collapsed ? 1.5 : 2,
                  py: 1.1,
                  minHeight: 44,
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  color: 'rgba(255, 255, 255, 0.5)',
                  '&:hover': { color: '#fca5a5', backgroundColor: 'rgba(239, 68, 68, 0.1)' },
                }}
              >
                <ListItemIcon sx={{ color: 'inherit', minWidth: collapsed ? 0 : 36 }}>
                  <Logout fontSize="small" />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: '0.8125rem' }} />}
              </ListItemButton>
            </Tooltip>
          </ListItem>
        </List>

        {/* User info card */}
        {!collapsed && user && (
          <Box
            sx={{
              mt: 2.5,
              p: 1.5,
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar
                sx={{
                  width: 34,
                  height: 34,
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #818cf8, #c084fc)',
                  boxShadow: '0 2px 8px rgba(129, 140, 248, 0.4)',
                }}
              >
                {user.firstName?.[0]}{user.lastName?.[0]}
              </Avatar>
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontWeight: 600, fontSize: '0.8125rem', lineHeight: 1.2, color: 'white' }} noWrap>
                  {user.firstName} {user.lastName}
                </Typography>
                <Typography sx={{ fontSize: '0.6875rem', color: 'rgba(255,255,255,0.5)' }} noWrap>
                  {user.role}
                </Typography>
              </Box>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  )

  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          '& .MuiDrawer-paper': {
            width: 260,
            boxSizing: 'border-box',
            border: 'none',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    )
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width,
        '& .MuiDrawer-paper': {
          width,
          boxSizing: 'border-box',
          transition: 'width 0.2s ease',
          overflowX: 'hidden',
          border: 'none',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  )
}

export default Sidebar
