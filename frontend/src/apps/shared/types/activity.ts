import { BaseEntity } from './common'

export enum ActivityType {
  CALL = 'CALL',
  EMAIL = 'EMAIL',
  MEETING = 'MEETING',
  TASK = 'TASK',
  NOTE = 'NOTE',
}

export interface Activity extends BaseEntity {
  type: ActivityType
  title: string
  description?: string
  dueDate?: string
  completedAt?: string
  isCompleted: boolean
  contactId?: string
  contactName?: string
  dealId?: string
  dealTitle?: string
  assignedToId?: string
  assignedToName?: string
}

export interface ActivityCreateDTO {
  type: ActivityType
  title: string
  description?: string
  dueDate?: string
  contactId?: string
  dealId?: string
}

export interface ActivityFilters {
  type?: ActivityType
  contactId?: string
  dealId?: string
  isCompleted?: boolean
}
