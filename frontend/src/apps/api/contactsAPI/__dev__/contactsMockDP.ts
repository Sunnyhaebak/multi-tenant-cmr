import { Contact, ContactCreateDTO, ContactUpdateDTO, ContactStatus, ContactSource } from '../../../shared/types'
import { PageRequest, PageResponse } from '../../../shared/types/common'

const mockContacts: Contact[] = [
  {
    id: '1',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    phone: '+1-555-0100',
    title: 'VP of Sales',
    status: ContactStatus.QUALIFIED,
    source: ContactSource.WEBSITE,
    companyId: '1',
    companyName: 'Tech Corp',
    assignedToId: '1',
    assignedToName: 'John Doe',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-02-01T14:30:00Z',
  },
  {
    id: '2',
    firstName: 'Mike',
    lastName: 'Johnson',
    email: 'mike@startup.io',
    phone: '+1-555-0200',
    title: 'CTO',
    status: ContactStatus.NEW,
    source: ContactSource.REFERRAL,
    companyId: '2',
    companyName: 'StartupIO',
    createdAt: '2024-02-10T09:00:00Z',
    updatedAt: '2024-02-10T09:00:00Z',
  },
  {
    id: '3',
    firstName: 'Sarah',
    lastName: 'Williams',
    email: 'sarah@bigcorp.com',
    title: 'Director of Marketing',
    status: ContactStatus.CONTACTED,
    source: ContactSource.TRADE_SHOW,
    companyId: '3',
    companyName: 'BigCorp Inc',
    assignedToId: '2',
    assignedToName: 'Alice Manager',
    createdAt: '2024-01-20T08:00:00Z',
    updatedAt: '2024-03-01T11:00:00Z',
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

export const contactsDP = () => ({
  getAll: (pageRequest?: PageRequest): Promise<PageResponse<Contact>> => {
    return Promise.resolve(buildPageResponse(mockContacts, pageRequest))
  },

  getById: (id: string): Promise<Contact> => {
    const contact = mockContacts.find(c => c.id === id)
    return contact ? Promise.resolve(contact) : Promise.reject(new Error('Contact not found'))
  },

  search: (query: string, pageRequest?: PageRequest): Promise<PageResponse<Contact>> => {
    const filtered = mockContacts.filter(
      c => c.firstName.toLowerCase().includes(query.toLowerCase()) || c.lastName.toLowerCase().includes(query.toLowerCase()),
    )
    return Promise.resolve(buildPageResponse(filtered, pageRequest))
  },

  getByStatus: (status: ContactStatus, pageRequest?: PageRequest): Promise<PageResponse<Contact>> => {
    const filtered = mockContacts.filter(c => c.status === status)
    return Promise.resolve(buildPageResponse(filtered, pageRequest))
  },

  getByAssignee: (userId: string, pageRequest?: PageRequest): Promise<PageResponse<Contact>> => {
    const filtered = mockContacts.filter(c => c.assignedToId === userId)
    return Promise.resolve(buildPageResponse(filtered, pageRequest))
  },

  create: (dto: ContactCreateDTO): Promise<Contact> => {
    const newContact: Contact = {
      ...dto,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    return Promise.resolve(newContact)
  },

  update: (id: string, dto: ContactUpdateDTO): Promise<Contact> => {
    const existing = mockContacts.find(c => c.id === id)
    if (!existing) return Promise.reject(new Error('Contact not found'))
    return Promise.resolve({ ...existing, ...dto, updatedAt: new Date().toISOString() })
  },

  assign: (contactId: string, _userId: string): Promise<Contact> => {
    const contact = mockContacts.find(c => c.id === contactId)
    if (!contact) return Promise.reject(new Error('Contact not found'))
    return Promise.resolve({ ...contact, assignedToId: _userId, assignedToName: 'Assigned User' })
  },

  delete: (_id: string): Promise<void> => {
    return Promise.resolve()
  },
})
