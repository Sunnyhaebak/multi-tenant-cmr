import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Box,
  Paper,
  Typography,
  Button,
  Grid,
  Chip,
  Divider,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Skeleton,
  IconButton,
  Tooltip,
} from '@mui/material'
import {
  ArrowBack,
  Edit,
  Email,
  Phone,
  Business,
  PersonPin,
  CalendarToday,
  Delete,
  Assignment,
} from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../shared/store/hooks'
import { fetchContactByIdThunk, selectSelectedContact, deleteContactThunk } from '../../shared/slices/contactsSlice'
import { fetchActivitiesByContactThunk, selectActivities } from '../../shared/slices/activitiesSlice'
import { showSuccess } from '../../shared/slices/notificationSlice'
import { ContactStatus } from '../../shared/types'

const statusColors: Record<ContactStatus, 'default' | 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info'> = {
  [ContactStatus.NEW]: 'info',
  [ContactStatus.CONTACTED]: 'primary',
  [ContactStatus.QUALIFIED]: 'warning',
  [ContactStatus.CONVERTED]: 'success',
  [ContactStatus.CHURNED]: 'error',
}

export const ContactDetailPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const contact = useAppSelector(selectSelectedContact)
  const activities = useAppSelector(selectActivities)

  useEffect(() => {
    if (id) {
      dispatch(fetchContactByIdThunk(id))
      dispatch(fetchActivitiesByContactThunk(id))
    }
  }, [dispatch, id])

  const handleDelete = async () => {
    if (id && confirm('Are you sure you want to delete this contact?')) {
      await dispatch(deleteContactThunk(id))
      dispatch(showSuccess('Contact deleted'))
      navigate('/contacts')
    }
  }

  if (!contact) {
    return (
      <Box sx={{ p: 3 }}>
        <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 3 }} />
      </Box>
    )
  }

  return (
    <Box sx={{ p: 3 }}>
      <Button startIcon={<ArrowBack />} onClick={() => navigate('/contacts')} sx={{ mb: 2 }}>
        Back to Contacts
      </Button>

      <Grid container spacing={3}>
        {/* Contact Info Card */}
        <Grid item xs={12} md={8}>
          <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <Avatar sx={{ width: 64, height: 64, fontSize: 24, bgcolor: 'primary.main' }}>
                  {contact.firstName[0]}
                  {contact.lastName[0]}
                </Avatar>
                <Box>
                  <Typography variant="h5" fontWeight={700}>
                    {contact.firstName} {contact.lastName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {contact.title}
                  </Typography>
                  <Chip
                    label={contact.status}
                    size="small"
                    color={statusColors[contact.status]}
                    sx={{ mt: 0.5 }}
                  />
                </Box>
              </Box>
              <Box>
                <Tooltip title="Edit">
                  <IconButton onClick={() => navigate(`/contacts/${id}/edit`)}>
                    <Edit />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete">
                  <IconButton color="error" onClick={handleDelete}>
                    <Delete />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <List dense>
                  <ListItem disablePadding>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <Email fontSize="small" color="action" />
                    </ListItemIcon>
                    <ListItemText primary={contact.email} secondary="Email" />
                  </ListItem>
                  {contact.phone && (
                    <ListItem disablePadding sx={{ mt: 1 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <Phone fontSize="small" color="action" />
                      </ListItemIcon>
                      <ListItemText primary={contact.phone} secondary="Phone" />
                    </ListItem>
                  )}
                  {contact.companyName && (
                    <ListItem disablePadding sx={{ mt: 1 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <Business fontSize="small" color="action" />
                      </ListItemIcon>
                      <ListItemText primary={contact.companyName} secondary="Company" />
                    </ListItem>
                  )}
                </List>
              </Grid>
              <Grid item xs={12} sm={6}>
                <List dense>
                  <ListItem disablePadding>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <PersonPin fontSize="small" color="action" />
                    </ListItemIcon>
                    <ListItemText primary={contact.assignedToName || 'Unassigned'} secondary="Assigned To" />
                  </ListItem>
                  <ListItem disablePadding sx={{ mt: 1 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <Assignment fontSize="small" color="action" />
                    </ListItemIcon>
                    <ListItemText primary={contact.source?.replace('_', ' ')} secondary="Source" />
                  </ListItem>
                  <ListItem disablePadding sx={{ mt: 1 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CalendarToday fontSize="small" color="action" />
                    </ListItemIcon>
                    <ListItemText
                      primary={new Date(contact.createdAt).toLocaleDateString()}
                      secondary="Created"
                    />
                  </ListItem>
                </List>
              </Grid>
            </Grid>

            {contact.notes && (
              <>
                <Divider sx={{ my: 2 }} />
                <Typography variant="subtitle2" gutterBottom>
                  Notes
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {contact.notes}
                </Typography>
              </>
            )}
          </Paper>
        </Grid>

        {/* Activities Sidebar */}
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Activities
            </Typography>
            {activities.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                No activities recorded yet.
              </Typography>
            ) : (
              <List dense>
                {activities.map(activity => (
                  <ListItem key={activity.id} disablePadding sx={{ mb: 1.5 }}>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="body2" fontWeight={500}>
                            {activity.title}
                          </Typography>
                          <Chip label={activity.type} size="small" sx={{ height: 18, fontSize: 10 }} />
                        </Box>
                      }
                      secondary={
                        <>
                          {activity.description && (
                            <Typography variant="caption" display="block" color="text.secondary">
                              {activity.description}
                            </Typography>
                          )}
                          <Typography variant="caption" color="text.secondary">
                            {new Date(activity.createdAt).toLocaleDateString()}
                          </Typography>
                        </>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}

export default ContactDetailPage
