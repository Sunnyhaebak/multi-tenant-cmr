import { Activity, ActivityCreateDTO, ActivityType } from '../../../shared/types'

const mockActivities: Activity[] = [
  {
    id: '1',
    type: ActivityType.CALL,
    title: 'Discovery call with Jane',
    description: 'Discussed their needs for enterprise solution',
    isCompleted: true,
    completedAt: '2024-02-20T15:00:00Z',
    contactId: '1',
    contactName: 'Jane Smith',
    dealId: '1',
    dealTitle: 'Enterprise License Deal',
    createdAt: '2024-02-20T14:00:00Z',
    updatedAt: '2024-02-20T15:00:00Z',
  },
  {
    id: '2',
    type: ActivityType.EMAIL,
    title: 'Send proposal to Mike',
    description: 'Follow up on pilot program pricing',
    isCompleted: false,
    dueDate: '2024-03-15T09:00:00Z',
    contactId: '2',
    contactName: 'Mike Johnson',
    dealId: '2',
    dealTitle: 'Startup Pilot Program',
    createdAt: '2024-03-10T10:00:00Z',
    updatedAt: '2024-03-10T10:00:00Z',
  },
  {
    id: '3',
    type: ActivityType.MEETING,
    title: 'Quarterly review with BigCorp',
    description: 'Present renewal terms and new features',
    isCompleted: false,
    dueDate: '2024-03-20T14:00:00Z',
    contactId: '3',
    contactName: 'Sarah Williams',
    dealId: '3',
    dealTitle: 'BigCorp Annual Renewal',
    createdAt: '2024-03-05T08:00:00Z',
    updatedAt: '2024-03-05T08:00:00Z',
  },
  {
    id: '4',
    type: ActivityType.TASK,
    title: 'Prepare demo environment',
    description: 'Set up sandbox for Tech Corp evaluation',
    isCompleted: false,
    dueDate: '2024-03-12T17:00:00Z',
    contactId: '1',
    contactName: 'Jane Smith',
    createdAt: '2024-03-08T09:00:00Z',
    updatedAt: '2024-03-08T09:00:00Z',
  },
]

export const activitiesDP = () => ({
  getByContact: (contactId: string): Promise<Activity[]> => {
    return Promise.resolve(mockActivities.filter(a => a.contactId === contactId))
  },

  getByDeal: (dealId: string): Promise<Activity[]> => {
    return Promise.resolve(mockActivities.filter(a => a.dealId === dealId))
  },

  create: (dto: ActivityCreateDTO): Promise<Activity> => {
    const newActivity: Activity = {
      ...dto,
      id: String(Date.now()),
      isCompleted: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    return Promise.resolve(newActivity)
  },

  complete: (id: string): Promise<Activity> => {
    const activity = mockActivities.find(a => a.id === id)
    if (!activity) return Promise.reject(new Error('Activity not found'))
    return Promise.resolve({ ...activity, isCompleted: true, completedAt: new Date().toISOString() })
  },

  delete: (_id: string): Promise<void> => Promise.resolve(),
})
