import { useEffect, useState } from 'react'
import {
  Box,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Tooltip,
  Avatar,
} from '@mui/material'
import { Add, Edit, Delete, PersonAdd } from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../../shared/store/hooks'
import { fetchUsersThunk, createUserThunk, updateUserThunk, deleteUserThunk, selectUsers, selectUsersLoading } from '../../../shared/slices/usersSlice'
import { showSuccess, showError } from '../../../shared/slices/notificationSlice'
import { UserInfo, UserRole } from '../../../shared/types'
import { UserCreateDTO, UserUpdateDTO } from '../../../api/usersAPI'
import { LoadingState } from '../../../shared/types/common'

const roleColors: Record<UserRole, 'default' | 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info'> = {
  [UserRole.ADMIN]: 'error',
  [UserRole.MANAGER]: 'warning',
  [UserRole.SALES_REP]: 'primary',
  [UserRole.VIEWER]: 'default',
}

export const UserManagementTab = () => {
  const dispatch = useAppDispatch()
  const users = useAppSelector(selectUsers)
  const loading = useAppSelector(selectUsersLoading)

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<UserInfo | null>(null)
  const [form, setForm] = useState<UserCreateDTO>({
    email: '',
    firstName: '',
    lastName: '',
    role: UserRole.SALES_REP,
    password: '',
  })

  useEffect(() => {
    dispatch(fetchUsersThunk(undefined))
  }, [dispatch])

  const handleOpenCreate = () => {
    setEditingUser(null)
    setForm({ email: '', firstName: '', lastName: '', role: UserRole.SALES_REP, password: '' })
    setDialogOpen(true)
  }

  const handleOpenEdit = (user: UserInfo) => {
    setEditingUser(user)
    setForm({ email: user.email, firstName: user.firstName, lastName: user.lastName, role: user.role, password: '' })
    setDialogOpen(true)
  }

  const handleSave = async () => {
    try {
      if (editingUser) {
        const dto: UserUpdateDTO = { firstName: form.firstName, lastName: form.lastName, role: form.role }
        await dispatch(updateUserThunk({ id: editingUser.id, dto })).unwrap()
        dispatch(showSuccess('User updated'))
      } else {
        await dispatch(createUserThunk(form)).unwrap()
        dispatch(showSuccess('User invited'))
      }
      setDialogOpen(false)
    } catch (error) {
      dispatch(showError(error as string || 'Failed to save user'))
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm('Remove this team member?')) {
      await dispatch(deleteUserThunk(id))
      dispatch(showSuccess('User removed'))
    }
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h6" fontWeight={600}>
            Team Members
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage who has access to your workspace
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<PersonAdd />} onClick={handleOpenCreate} sx={{ borderRadius: 2 }}>
          Invite Member
        </Button>
      </Box>

      <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Member</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map(user => (
                <TableRow key={user.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar sx={{ width: 32, height: 32, fontSize: 14 }}>
                        {user.firstName[0]}{user.lastName[0]}
                      </Avatar>
                      <Typography variant="body2" fontWeight={500}>
                        {user.firstName} {user.lastName}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">{user.email}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip label={user.role} size="small" color={roleColors[user.role]} />
                  </TableCell>
                  <TableCell align="right">
                    <Tooltip title="Edit">
                      <IconButton size="small" onClick={() => handleOpenEdit(user)}>
                        <Edit fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Remove">
                      <IconButton size="small" color="error" onClick={() => handleDelete(user.id)}>
                        <Delete fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* User Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingUser ? 'Edit Team Member' : 'Invite Team Member'}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
            <TextField
              fullWidth
              label="First Name"
              value={form.firstName}
              onChange={e => setForm(prev => ({ ...prev, firstName: e.target.value }))}
              required
            />
            <TextField
              fullWidth
              label="Last Name"
              value={form.lastName}
              onChange={e => setForm(prev => ({ ...prev, lastName: e.target.value }))}
              required
            />
          </Box>
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={form.email}
            onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
            margin="normal"
            required
            disabled={!!editingUser}
          />
          {!editingUser && (
            <TextField
              fullWidth
              label="Temporary Password"
              type="password"
              value={form.password}
              onChange={e => setForm(prev => ({ ...prev, password: e.target.value }))}
              margin="normal"
              required
            />
          )}
          <TextField
            fullWidth
            select
            label="Role"
            value={form.role}
            onChange={e => setForm(prev => ({ ...prev, role: e.target.value as UserRole }))}
            margin="normal"
          >
            {Object.values(UserRole).map(role => (
              <MenuItem key={role} value={role}>{role}</MenuItem>
            ))}
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSave}
            disabled={!form.firstName || !form.lastName || !form.email || (!editingUser && !form.password)}
          >
            {editingUser ? 'Update' : 'Send Invite'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default UserManagementTab
