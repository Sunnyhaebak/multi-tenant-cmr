import { get } from '../../shared/utils/rest'
import { DashboardData } from '../../shared/types'

const DASHBOARD_URL = '/dashboard'

export const dashboardDP = () => ({
  getDashboard: (): Promise<DashboardData> => {
    return get<DashboardData>(DASHBOARD_URL).then(res => res.data)
  },
})
