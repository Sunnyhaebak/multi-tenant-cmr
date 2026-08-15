import { BaseEntity } from './common'

export enum ContactStatus {
  NEW = 'NEW',
  CONTACTED = 'CONTACTED',
  QUALIFIED = 'QUALIFIED',
  CONVERTED = 'CONVERTED',
  CHURNED = 'CHURNED',
}

export enum ContactSource {
  WEBSITE = 'WEBSITE',
  REFERRAL = 'REFERRAL',
  COLD_CALL = 'COLD_CALL',
  SOCIAL_MEDIA = 'SOCIAL_MEDIA',
  EMAIL_CAMPAIGN = 'EMAIL_CAMPAIGN',
  TRADE_SHOW = 'TRADE_SHOW',
  OTHER = 'OTHER',
}

export interface Contact extends BaseEntity {
  firstName: string
  lastName: string
  email: string
  phone?: string
  title?: string
  status: ContactStatus
  source: ContactSource
  companyId?: string
  companyName?: string
  assignedToId?: string
  assignedToName?: string
  notes?: string
  tags?: string[]
  lastContactedAt?: string
}

export interface ContactCreateDTO {
  firstName: string
  lastName: string
  email: string
  phone?: string
  title?: string
  status: ContactStatus
  source: ContactSource
  companyId?: string
  notes?: string
  tags?: string[]
}

export interface ContactUpdateDTO extends Partial<ContactCreateDTO> {}

export interface ContactFilters {
  status?: ContactStatus
  source?: ContactSource
  assignedTo?: string
  search?: string
}
