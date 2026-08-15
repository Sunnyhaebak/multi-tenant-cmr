import { Company, CompanyCreateDTO, CompanyUpdateDTO, CompanySize } from '../../../shared/types'
import { PageRequest, PageResponse } from '../../../shared/types/common'

const mockCompanies: Company[] = [
  {
    id: '1',
    name: 'Tech Corp',
    domain: 'techcorp.com',
    industry: 'Technology',
    size: CompanySize.LARGE,
    revenue: 50000000,
    employeeCount: 500,
    phone: '+1-555-1000',
    city: 'San Francisco',
    state: 'CA',
    country: 'US',
    website: 'https://techcorp.com',
    contactCount: 12,
    dealCount: 3,
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-02-15T14:30:00Z',
  },
  {
    id: '2',
    name: 'StartupIO',
    domain: 'startup.io',
    industry: 'SaaS',
    size: CompanySize.STARTUP,
    revenue: 2000000,
    employeeCount: 25,
    city: 'Austin',
    state: 'TX',
    country: 'US',
    website: 'https://startup.io',
    contactCount: 4,
    dealCount: 1,
    createdAt: '2024-02-01T09:00:00Z',
    updatedAt: '2024-02-01T09:00:00Z',
  },
  {
    id: '3',
    name: 'BigCorp Inc',
    domain: 'bigcorp.com',
    industry: 'Finance',
    size: CompanySize.ENTERPRISE,
    revenue: 500000000,
    employeeCount: 5000,
    city: 'New York',
    state: 'NY',
    country: 'US',
    website: 'https://bigcorp.com',
    contactCount: 20,
    dealCount: 5,
    createdAt: '2024-01-05T08:00:00Z',
    updatedAt: '2024-03-10T16:00:00Z',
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

export const companiesDP = () => ({
  getAll: (pageRequest?: PageRequest): Promise<PageResponse<Company>> => {
    return Promise.resolve(buildPageResponse(mockCompanies, pageRequest))
  },

  getById: (id: string): Promise<Company> => {
    const company = mockCompanies.find(c => c.id === id)
    return company ? Promise.resolve(company) : Promise.reject(new Error('Company not found'))
  },

  search: (query: string, pageRequest?: PageRequest): Promise<PageResponse<Company>> => {
    const filtered = mockCompanies.filter(c => c.name.toLowerCase().includes(query.toLowerCase()))
    return Promise.resolve(buildPageResponse(filtered, pageRequest))
  },

  create: (dto: CompanyCreateDTO): Promise<Company> => {
    const newCompany: Company = { ...dto, id: String(Date.now()), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    return Promise.resolve(newCompany)
  },

  update: (id: string, dto: CompanyUpdateDTO): Promise<Company> => {
    const existing = mockCompanies.find(c => c.id === id)
    if (!existing) return Promise.reject(new Error('Company not found'))
    return Promise.resolve({ ...existing, ...dto, updatedAt: new Date().toISOString() })
  },

  delete: (_id: string): Promise<void> => Promise.resolve(),
})
