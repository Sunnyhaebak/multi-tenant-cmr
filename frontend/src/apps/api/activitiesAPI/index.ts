import { get, post, patch, del } from '../../shared/utils/rest'
import { ACTIVITIES_BASE_URL, ACTIVITIES_BY_CONTACT_URL, ACTIVITIES_BY_DEAL_URL } from './endpointsConst'
import { Activity, ActivityCreateDTO } from '../../shared/types'

export const activitiesDP = () => ({
  getByContact: (contactId: string): Promise<Activity[]> => {
    return get<Activity[]>(`${ACTIVITIES_BY_CONTACT_URL}/${contactId}`).then(res => res.data)
  },

  getByDeal: (dealId: string): Promise<Activity[]> => {
    return get<Activity[]>(`${ACTIVITIES_BY_DEAL_URL}/${dealId}`).then(res => res.data)
  },

  create: (dto: ActivityCreateDTO): Promise<Activity> => {
    return post<Activity>(ACTIVITIES_BASE_URL, dto).then(res => res.data)
  },

  complete: (id: string): Promise<Activity> => {
    return patch<Activity>(`${ACTIVITIES_BASE_URL}/${id}/complete`).then(res => res.data)
  },

  delete: (id: string): Promise<void> => {
    return del<void>(`${ACTIVITIES_BASE_URL}/${id}`).then(() => undefined)
  },
})
