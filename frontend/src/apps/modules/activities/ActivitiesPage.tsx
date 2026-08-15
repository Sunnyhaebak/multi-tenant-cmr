import { useState } from 'react'
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Chip,
  IconButton,
  Tooltip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Tabs,
  Tab,
  Checkbox,
} from '@mui/material'
import { Add, Phone, Email, Groups, Task, NoteAlt, CheckCircle, Delete } from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../shared/store/hooks'
import { createActivityThunk, completeActivityThunk, deleteActivityThunk, selectActivities } from '../../shared/slices/activitiesSlice'
import { showSuccess } from '../../shared/slices/notificationSlice'
import { Activity, ActivityType, ActivityCreateDTO } from '../../shared/types'

const activityIcons: Record<ActivityType, React.ReactNode> = {
  [ActivityType.CALL]: <Phone fontSize="small" />,
  [ActivityType.EMAIL]: <Email fontSize="small" />,
  [ActivityType.MEETING]: <Groups fontSize="small" />,
  [ActivityType.TASK]: <Task fontSize="small" />,
  [ActivityType.NOTE]: <NoteAlt fontSize="small" />,
}

const activityColors: Record<ActivityType, string> = {
  [ActivityType.CALL]: '#34d399',
  [ActivityType.EMAIL]: '#60a5fa',
  [ActivityType.MEETING]: '#a78bfa',
  [ActivityType.TASK]: '#fbbf24',
  [ActivityType.NOTE]: '#f472b6',
}

export const ActivitiesPage = () => {
  const dispatch = useAppDispatch()
  const activities = useAppSelector(selectActivities)

  const [tab, setTab] = useState(0) // 0=all, 1=pending, 2=completed
  const [dialogOpen, setDialogOpen] = useState(false)
  const [form, setForm] = useState<ActivityCreateDTO>({
    type: ActivityType.TASK,
    title: '',
    description: '',
    dueDate: '',
  })

  const handleCreate = async () => {
    await dispatch(createActivityThunk(form))
    dispatch(showSuccess('Activity created'))
    setDialogOpen(false)
    setForm({ type: ActivityType.TASK, title: '', description: '', dueDate: '' })
  }

  const handleComplete = async (id: string) => {
    await dispatch(completeActivityThunk(id))
    dispatch(showSuccess('Activity marked as completed'))
  }

  const handleDelete = async (id: string) => {
    await dispatch(deleteActivityThunk(id))
    dispatch(showSuccess('Activity deleted'))
  }

  const filteredActivities = activities.filter(a => {
    if (tab === 1) return !a.isCompleted
    if (tab === 2) return a.isCompleted
    return true
  })

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return ''
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const isOverdue = (activity: Activity) => {
    if (activity.isCompleted || !activity.dueDate) return false
    return new Date(activity.dueDate) < new Date()
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Activities</Typography>
          <Typography variant="body2" color="text.secondary">
            {activities.filter(a => !a.isCompleted).length} pending tasks
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={() => setDialogOpen(true)} sx={{ borderRadius: 2 }}>
          Log Activity
        </Button>
      </Box>

      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
        <Tab label={`All (${activities.length})`} />
        <Tab label={`Pending (${activities.filter(a => !a.isCompleted).length})`} />
        <Tab label={`Completed (${activities.filter(a => a.isCompleted).length})`} />
      </Tabs>

      <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
        {filteredActivities.length === 0 ? (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">No activities found</Typography>
          </Box>
        ) : (
          <List>
            {filteredActivities.map(activity => (
              <ListItem
                key={activity.id}
                secondaryAction={
                  <Box>
                    {!activity.isCompleted && (
                      <Tooltip title="Mark Complete">
                        <IconButton color="success" onClick={() => handleComplete(activity.id)}>
                          <CheckCircle />
                        </IconButton>
                      </Tooltip>
                    )}
                    <Tooltip title="Delete">
                      <IconButton color="error" onClick={() => handleDelete(activity.id)}>
                        <Delete fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                }
                sx={{
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                  opacity: activity.isCompleted ? 0.6 : 1,
                }}
              >
                <Checkbox
                  checked={activity.isCompleted}
                  onChange={() => !activity.isCompleted && handleComplete(activity.id)}
                  sx={{ mr: 1 }}
                />
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: `${activityColors[activity.type]}20`, color: activityColors[activity.type] }}>
                    {activityIcons[activity.type]}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography
                        variant="body2"
                        fontWeight={600}
                        sx={{ textDecoration: activity.isCompleted ? 'line-through' : 'none' }}
                      >
                        {activity.title}
                      </Typography>
                      <Chip label={activity.type} size="small" sx={{ height: 20, fontSize: 10 }} />
                      {isOverdue(activity) && <Chip label="OVERDUE" size="small" color="error" sx={{ height: 20, fontSize: 10 }} />}
                    </Box>
                  }
                  secondary={
                    <Box sx={{ mt: 0.5 }}>
                      {activity.description && (
                        <Typography variant="caption" display="block" color="text.secondary">
                          {activity.description}
                        </Typography>
                      )}
                      <Box sx={{ display: 'flex', gap: 2, mt: 0.5 }}>
                        {activity.contactName && (
                          <Typography variant="caption" color="text.secondary">
                            Contact: {activity.contactName}
                          </Typography>
                        )}
                        {activity.dealTitle && (
                          <Typography variant="caption" color="text.secondary">
                            Deal: {activity.dealTitle}
                          </Typography>
                        )}
                        {activity.dueDate && (
                          <Typography variant="caption" color={isOverdue(activity) ? 'error' : 'text.secondary'}>
                            Due: {formatDate(activity.dueDate)}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  }
                />
              </ListItem>
            ))}
          </List>
        )}
      </Paper>

      {/* Create Activity Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Log Activity</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            select
            label="Type"
            value={form.type}
            onChange={e => setForm(prev => ({ ...prev, type: e.target.value as ActivityType }))}
            margin="normal"
          >
            {Object.values(ActivityType).map(type => (
              <MenuItem key={type} value={type}>{type}</MenuItem>
            ))}
          </TextField>
          <TextField
            fullWidth
            label="Title"
            value={form.title}
            onChange={e => setForm(prev => ({ ...prev, title: e.target.value }))}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Description"
            value={form.description}
            onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
            margin="normal"
            multiline
            rows={2}
          />
          <TextField
            fullWidth
            label="Due Date"
            type="date"
            value={form.dueDate}
            onChange={e => setForm(prev => ({ ...prev, dueDate: e.target.value }))}
            margin="normal"
            InputLabelProps={{ shrink: true }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreate} disabled={!form.title}>
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default ActivitiesPage
