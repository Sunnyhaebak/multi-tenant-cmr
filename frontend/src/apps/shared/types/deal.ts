import { BaseEntity } from './common'

export enum DealStage {
  LEAD = 'LEAD',
  QUALIFIED = 'QUALIFIED',
  PROPOSAL = 'PROPOSAL',
  NEGOTIATION = 'NEGOTIATION',
  CLOSED_WON = 'CLOSED_WON',
  CLOSED_LOST = 'CLOSED_LOST',
}

export enum DealPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

export interface Deal extends BaseEntity {
  title: string
  amount: number
  stage: DealStage
  priority: DealPriority
  probability: number
  expectedCloseDate?: string
  actualCloseDate?: string
  ownerId?: string
  ownerName?: string
  companyId?: string
  companyName?: string
  contactIds?: string[]
  description?: string
  lossReason?: string
  tags?: string[]
}

export interface DealCreateDTO {
  title: string
  amount: number
  stage: DealStage
  priority: DealPriority
  probability: number
  expectedCloseDate?: string
  ownerId?: string
  companyId?: string
  contactIds?: string[]
  description?: string
}

export interface DealUpdateDTO extends Partial<DealCreateDTO> {}

export interface DealStageUpdateDTO {
  stage: DealStage
  lossReason?: string
}

export interface DealFilters {
  stage?: DealStage
  priority?: DealPriority
  ownerId?: string
  search?: string
}

export interface PipelineSummary {
  stage: DealStage
  count: number
  totalValue: number
}
