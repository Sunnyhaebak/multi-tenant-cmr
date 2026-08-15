import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Chip,
  Tooltip,
  Badge,
  alpha,
} from '@mui/material'
import { Menu as MenuIcon, NotificationsNoneOutlined, SearchOutlined, KeyboardCommandKey } from '@mui/icons-material'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { logout, selectCurrentUser } from '../slices/authSlice'
import { SearchDialog } from './SearchDialog'

interface HeaderProps {
  onMenuClick: () => void
  collapsed: boolean
}

export const Header = ({ onMenuClick }: HeaderProps) => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectCurrentUser)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [searchOpen, setSearchOpen] = useState(false)

  // Keyboard shortcut: Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleMenuOpen = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget)
  }

  const handleMenuClose = () => setAnchorEl(null)

  const handleLogout = () => {
    handleMenuClose()
    dispatch(logout())
    navigate('/login')
  }

  return (
    <>
      <AppBar position="sticky" elevation={0} sx={{ zIndex: 2 }}>
        <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 3 }, minHeight: '60px !important' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton onClick={onMenuClick} edge="start" size="small" sx={{ color: 'text.secondary' }}>
              <MenuIcon fontSize="small" />
            </IconButton>
          </Box>

          {/* Search trigger */}
          <Box
            onClick={() => setSearchOpen(true)}
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              gap: 1,
              px: 2,
              py: 0.75,
              borderRadius: '10px',
              border: '1px solid',
              borderColor: 'divider',
              cursor: 'pointer',
              transition: 'all 0.2s',
              '&:hover': { borderColor: 'text.secondary', bgcolor: (theme) => alpha(theme.palette.primary.main, 0.02) },
            }}
          >
            <SearchOutlined sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2" sx={{ color: 'text.secondary', minWidth: 140 }}>
              Search...
            </Typography>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.25,
                px: 0.75,
                py: 0.25,
                borderRadius: '6px',
                bgcolor: (theme) => alpha(theme.palette.text.primary, 0.04),
              }}
            >
              <KeyboardCommandKey sx={{ fontSize: 11, color: 'text.secondary' }} />
              <Typography sx={{ fontSize: '0.7rem', color: 'text.secondary', fontWeight: 500 }}>K</Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            {/* Tenant Badge */}
            {user?.tenantId && (
              <Chip
                label={user.tenantId.replace('tenant_', '')}
                size="small"
                sx={{
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.06),
                  color: 'primary.main',
                  border: '1px solid',
                  borderColor: (theme) => alpha(theme.palette.primary.main, 0.15),
                }}
              />
            )}

            {/* Notifications */}
            <Tooltip title="Notifications" arrow>
              <IconButton size="small" sx={{ color: 'text.secondary' }}>
                <Badge variant="dot" color="error" overlap="circular">
                  <NotificationsNoneOutlined fontSize="small" />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* User Avatar */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                cursor: 'pointer',
                p: 0.5,
                pl: 1,
                borderRadius: '10px',
                transition: 'background 0.2s',
                '&:hover': { bgcolor: 'action.hover' },
              }}
              onClick={handleMenuOpen}
            >
              <Box sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'right' }}>
                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.85rem', lineHeight: 1.2 }}>
                  {user?.firstName} {user?.lastName}
                </Typography>
                <Typography variant="caption" sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                  {user?.role}
                </Typography>
              </Box>
              <Avatar
                sx={{
                  width: 34,
                  height: 34,
                  fontSize: '0.8rem',
                  background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                }}
              >
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </Avatar>
            </Box>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              PaperProps={{
                sx: { mt: 1, minWidth: 200, borderRadius: '12px', p: 0.5 },
              }}
            >
              <Box sx={{ px: 2, py: 1.5 }}>
                <Typography variant="body2" fontWeight={600}>{user?.firstName} {user?.lastName}</Typography>
                <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
              </Box>
              <Divider sx={{ my: 0.5 }} />
              <MenuItem
                onClick={() => { handleMenuClose(); navigate('/settings') }}
                sx={{ borderRadius: '8px', mx: 0.5, fontSize: '0.875rem' }}
              >
                Settings
              </MenuItem>
              <MenuItem
                onClick={handleLogout}
                sx={{ borderRadius: '8px', mx: 0.5, fontSize: '0.875rem', color: 'error.main' }}
              >
                Sign out
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Search Dialog */}
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

export default Header
