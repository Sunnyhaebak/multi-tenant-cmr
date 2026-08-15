import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { Notification } from '../types/common'
import { v4 as uuidv4 } from 'uuid'

export interface NotificationState {
  notifications: Notification[]
}

export const initialState: NotificationState = {
  notifications: [],
}

export const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action: PayloadAction<Omit<Notification, 'id'>>) => {
      state.notifications.push({
        ...action.payload,
        id: uuidv4(),
      })
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload)
    },
    clearAllNotifications: state => {
      state.notifications = []
    },
    showSuccess: (state, action: PayloadAction<string>) => {
      state.notifications.push({
        id: uuidv4(),
        type: 'success',
        message: action.payload,
        autoHide: true,
        duration: 4000,
      })
    },
    showError: (state, action: PayloadAction<string>) => {
      state.notifications.push({
        id: uuidv4(),
        type: 'error',
        message: action.payload,
        autoHide: false,
      })
    },
    showWarning: (state, action: PayloadAction<string>) => {
      state.notifications.push({
        id: uuidv4(),
        type: 'warning',
        message: action.payload,
        autoHide: true,
        duration: 5000,
      })
    },
    showInfo: (state, action: PayloadAction<string>) => {
      state.notifications.push({
        id: uuidv4(),
        type: 'info',
        message: action.payload,
        autoHide: true,
        duration: 4000,
      })
    },
  },
})

// Selectors
export const selectNotifications = (state: { notifications: NotificationState }) => state.notifications.notifications

export const { addNotification, removeNotification, clearAllNotifications, showSuccess, showError, showWarning, showInfo } =
  notificationSlice.actions
export default notificationSlice.reducer
