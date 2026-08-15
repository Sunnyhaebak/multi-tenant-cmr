import { Deal, DealCreateDTO, DealUpdateDTO, DealStage, DealPriority } from '../../../shared/types'
import { PageRequest, PageResponse } from '../../../shared/types/common'

const mockDeals: Deal[] = [
  {
    id: '1',
    title: 'Enterprise License Deal',
    amount: 50000,
    stage: DealStage.QUALIFIED,
    priority: DealPriority.HIGH,
    probability: 60,
    expectedCloseDate: '2024-06-30',
    ownerId: '1',
    ownerName: 'John Doe',
    companyId: '1',
    companyName: 'Tech Corp',
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-03-01T14:30:00Z',
  },
  {
    id: '2',
    title: 'Startup Pilot Program',
    amount: 15000,
    stage: DealStage.PROPOSAL,
    priority: DealPriority.MEDIUM,
    probability: 40,
    expectedCloseDate: '2024-05-15',
    ownerId: '1',
    ownerName: 'John Doe',
    companyId: '2',
    companyName: 'StartupIO',
    createdAt: '2024-02-10T09:00:00Z',
    updatedAt: '2024-02-28T11:00:00Z',
  },
  {
    id: '3',
    title: 'BigCorp Annual Renewal',
    amount: 250000,
    stage: DealStage.NEGOTIATION,
    priority: DealPriority.CRITICAL,
    probability: 80,
    expectedCloseDate: '2024-04-01',
    ownerId: '2',
    ownerName: 'Alice Manager',
    companyId: '3',
    companyName: 'BigCorp Inc',
    createdAt: '2024-01-05T08:00:00Z',
    updatedAt: '2024-03-10T16:00:00Z',
  },
  {
    id: '4',
    title: 'New Market Expansion',
    amount: 75000,
    stage: DealStage.LEAD,
    priority: DealPriority.LOW,
    probability: 20,
    ownerId: '1',
    ownerName: 'John Doe',
    createdAt: '2024-03-01T09:00:00Z',
    updatedAt: '2024-03-01T09:00:00Z',
  },
]

const buildPageResponse = <T>(items: T[], _pageRequest?: PageRequest): PageResponse<T> => ({
  content: items,
  totalElements: items.length,
  totalPages: 1,
  size: 20,
  number: 0,
  first: true,
  last: true,
  empty: items.length === 0,
})

export const dealsDP = () => ({
  getAll: (pageRequest?: PageRequest): Promise<PageResponse<Deal>> => {
    return Promise.resolve(buildPageResponse(mockDeals, pageRequest))
  },

  getById: (id: string): Promise<Deal> => {
    const deal = mockDeals.find(d => d.id === id)
    return deal ? Promise.resolve(deal) : Promise.reject(new Error('Deal not found'))
  },

  getByStage: (stage: DealStage, pageRequest?: PageRequest): Promise<PageResponse<Deal>> => {
    const filtered = mockDeals.filter(d => d.stage === stage)
    return Promise.resolve(buildPageResponse(filtered, pageRequest))
  },

  getByOwner: (ownerId: string, pageRequest?: PageRequest): Promise<PageResponse<Deal>> => {
    const filtered = mockDeals.filter(d => d.ownerId === ownerId)
    return Promise.resolve(buildPageResponse(filtered, pageRequest))
  },

  create: (dto: DealCreateDTO): Promise<Deal> => {
    const newDeal: Deal = { ...dto, id: String(Date.now()), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    return Promise.resolve(newDeal)
  },

  update: (id: string, dto: DealUpdateDTO): Promise<Deal> => {
    const existing = mockDeals.find(d => d.id === id)
    if (!existing) return Promise.reject(new Error('Deal not found'))
    return Promise.resolve({ ...existing, ...dto, updatedAt: new Date().toISOString() })
  },

  updateStage: (id: string, stage: DealStage, _lossReason?: string): Promise<Deal> => {
    const existing = mockDeals.find(d => d.id === id)
    if (!existing) return Promise.reject(new Error('Deal not found'))
    return Promise.resolve({ ...existing, stage, updatedAt: new Date().toISOString() })
  },

  delete: (_id: string): Promise<void> => Promise.resolve(),
})
