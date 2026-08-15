import { Paper, Typography, List, ListItem, ListItemAvatar, ListItemText, Avatar, Chip, Box } from '@mui/material'
import { Phone, Email, Groups, Task } from '@mui/icons-material'
import { RecentActivity } from '../../../shared/types'

interface RecentActivityFeedProps {
  activities: RecentActivity[]
}

const activityIcons: Record<string, React.ReactNode> = {
  CALL: <Phone sx={{ fontSize: 14 }} />,
  EMAIL: <Email sx={{ fontSize: 14 }} />,
  MEETING: <Groups sx={{ fontSize: 14 }} />,
  TASK: <Task sx={{ fontSize: 14 }} />,
}

const activityColors: Record<string, string> = {
  CALL: '#10b981',
  EMAIL: '#6366f1',
  MEETING: '#8b5cf6',
  TASK: '#f59e0b',
}

export const RecentActivityFeed = ({ activities }: RecentActivityFeedProps) => {
  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    if (diffHours < 1) return 'Just now'
    if (diffHours < 24) return `${diffHours}h ago`
    const diffDays = Math.floor(diffHours / 24)
    return `${diffDays}d ago`
  }

  return (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Typography sx={{ fontWeight: 600, fontSize: '0.95rem', mb: 1 }}>
        Recent Activity
      </Typography>
      <List sx={{ px: 0 }} disablePadding>
        {activities.map((activity, index) => (
          <ListItem
            key={activity.id}
            sx={{
              px: 0,
              py: 1.5,
              alignItems: 'flex-start',
              borderBottom: index < activities.length - 1 ? '1px solid' : 'none',
              borderColor: 'divider',
            }}
            disablePadding
          >
            <ListItemAvatar sx={{ minWidth: 40, mt: 0.5 }}>
              <Avatar
                sx={{
                  width: 30,
                  height: 30,
                  bgcolor: `${activityColors[activity.type]}14`,
                  color: activityColors[activity.type],
                }}
              >
                {activityIcons[activity.type] || <Task sx={{ fontSize: 14 }} />}
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap' }}>
                  <Typography sx={{ fontWeight: 600, fontSize: '0.8rem', lineHeight: 1.3 }}>
                    {activity.title}
                  </Typography>
                  <Chip
                    label={activity.type}
                    size="small"
                    sx={{ height: 18, fontSize: '0.6rem', fontWeight: 600 }}
                  />
                </Box>
              }
              secondary={
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 0.5 }}>
                  <Typography sx={{ fontSize: '0.7rem', color: 'text.secondary' }}>
                    {activity.userName}
                  </Typography>
                  <Typography sx={{ fontSize: '0.65rem', color: 'text.secondary' }}>
                    {formatTime(activity.createdAt)}
                  </Typography>
                </Box>
              }
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  )
}

export default RecentActivityFeed
