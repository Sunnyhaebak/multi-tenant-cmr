import { configureStore } from '@reduxjs/toolkit'
import { DataProviderTypesEnum, getAppDataProvider, getDataProviderType } from '../../api/dataProviderFactory'
import authReducer from '../slices/authSlice'
import notificationReducer from '../slices/notificationSlice'
import contactsReducer from '../slices/contactsSlice'
import companiesReducer from '../slices/companiesSlice'
import dealsReducer from '../slices/dealsSlice'
import activitiesReducer from '../slices/activitiesSlice'
import dashboardReducer from '../slices/dashboardSlice'
import usersReducer from '../slices/usersSlice'

export function createStore(useMock?: boolean) {
  const dataProviderType = useMock !== undefined
    ? (useMock ? DataProviderTypesEnum.MOCK_DATA_PROVIDER : DataProviderTypesEnum.APP_DATA_PROVIDER)
    : getDataProviderType()

  return configureStore({
    reducer: {
      auth: authReducer,
      notifications: notificationReducer,
      contacts: contactsReducer,
      companies: companiesReducer,
      deals: dealsReducer,
      activities: activitiesReducer,
      dashboard: dashboardReducer,
      users: usersReducer,
    },
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware({
        thunk: {
          extraArgument: {
            dataProvider: getAppDataProvider(dataProviderType),
          },
        },
        serializableCheck: {
          ignoredActions: ['notifications/addNotification'],
        },
      }),
  })
}

export type AppStore = ReturnType<typeof createStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
