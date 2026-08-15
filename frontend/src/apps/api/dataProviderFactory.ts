import { authDP } from './authAPI'
import { authDP as authDPMock } from './authAPI/__dev__/authMockDP'
import { contactsDP } from './contactsAPI'
import { contactsDP as contactsDPMock } from './contactsAPI/__dev__/contactsMockDP'
import { companiesDP } from './companiesAPI'
import { companiesDP as companiesDPMock } from './companiesAPI/__dev__/companiesMockDP'
import { dealsDP } from './dealsAPI'
import { dealsDP as dealsDPMock } from './dealsAPI/__dev__/dealsMockDP'
import { activitiesDP } from './activitiesAPI'
import { activitiesDP as activitiesDPMock } from './activitiesAPI/__dev__/activitiesMockDP'
import { dashboardDP } from './dashboardAPI'
import { dashboardDP as dashboardDPMock } from './dashboardAPI/__dev__/dashboardMockDP'
import { usersDP } from './usersAPI'
import { usersDP as usersDPMock } from './usersAPI/__dev__/usersMockDP'
import { isMockMode } from '../shared/env/environment'

export enum DataProviderTypesEnum {
  APP_DATA_PROVIDER = 'APP_DATA_PROVIDER',
  MOCK_DATA_PROVIDER = 'MOCK_DATA_PROVIDER',
}

export type DataProviderType = DataProviderTypesEnum.MOCK_DATA_PROVIDER | DataProviderTypesEnum.APP_DATA_PROVIDER

const unitedDataProvider = () => ({
  authDP: authDP(),
  contactsDP: contactsDP(),
  companiesDP: companiesDP(),
  dealsDP: dealsDP(),
  activitiesDP: activitiesDP(),
  dashboardDP: dashboardDP(),
  usersDP: usersDP(),
})

export type UnitedDataProviderInterface = ReturnType<typeof unitedDataProvider>

const appDataProvider = () => unitedDataProvider()

const mockDataProvider = () => ({
  authDP: authDPMock(),
  contactsDP: contactsDPMock(),
  companiesDP: companiesDPMock(),
  dealsDP: dealsDPMock(),
  activitiesDP: activitiesDPMock(),
  dashboardDP: dashboardDPMock(),
  usersDP: usersDPMock(),
})

export const getAppDataProvider = (type: DataProviderType): UnitedDataProviderInterface => {
  switch (type) {
    case DataProviderTypesEnum.APP_DATA_PROVIDER:
      return appDataProvider()
    default:
      return mockDataProvider()
  }
}

export const getDataProviderType = (): DataProviderType => {
  return isMockMode() ? DataProviderTypesEnum.MOCK_DATA_PROVIDER : DataProviderTypesEnum.APP_DATA_PROVIDER
}
