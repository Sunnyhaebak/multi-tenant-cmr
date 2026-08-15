import { Alert, Snackbar, Stack } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectNotifications, removeNotification } from '../slices/notificationSlice'

export const NotificationToast = () => {
  const dispatch = useAppDispatch()
  const notifications = useAppSelector(selectNotifications)

  return (
    <Stack spacing={1} sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 2000 }}>
      {notifications.map(notification => (
        <Snackbar
          key={notification.id}
          open
          autoHideDuration={notification.autoHide ? notification.duration || 4000 : null}
          onClose={() => dispatch(removeNotification(notification.id))}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            severity={notification.type}
            variant="filled"
            onClose={() => dispatch(removeNotification(notification.id))}
            sx={{ minWidth: 280 }}
          >
            {notification.message}
          </Alert>
        </Snackbar>
      ))}
    </Stack>
  )
}

export default NotificationToast
