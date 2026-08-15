import { UserInfo, UserRole } from '../../../shared/types'
import { PageRequest, PageResponse } from '../../../shared/types/common'
import { UserCreateDTO, UserUpdateDTO } from '../index'

const mockUsers: UserInfo[] = [
  { id: '1', email: 'admin@acme.com', firstName: 'John', lastName: 'Doe', role: UserRole.ADMIN, tenantId: 'tenant_acme' },
  { id: '2', email: 'alice@acme.com', firstName: 'Alice', lastName: 'Manager', role: UserRole.MANAGER, tenantId: 'tenant_acme' },
  { id: '3', email: 'bob@acme.com', firstName: 'Bob', lastName: 'Sales', role: UserRole.SALES_REP, tenantId: 'tenant_acme' },
  { id: '4', email: 'carol@acme.com', firstName: 'Carol', lastName: 'Viewer', role: UserRole.VIEWER, tenantId: 'tenant_acme' },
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

export const usersDP = () => ({
  getAll: (pageRequest?: PageRequest): Promise<PageResponse<UserInfo>> => {
    return Promise.resolve(buildPageResponse(mockUsers, pageRequest))
  },

  getById: (id: string): Promise<UserInfo> => {
    const user = mockUsers.find(u => u.id === id)
    return user ? Promise.resolve(user) : Promise.reject(new Error('User not found'))
  },

  create: (dto: UserCreateDTO): Promise<UserInfo> => {
    const newUser: UserInfo = { id: String(Date.now()), email: dto.email, firstName: dto.firstName, lastName: dto.lastName, role: dto.role, tenantId: 'tenant_acme' }
    return Promise.resolve(newUser)
  },

  update: (id: string, dto: UserUpdateDTO): Promise<UserInfo> => {
    const existing = mockUsers.find(u => u.id === id)
    if (!existing) return Promise.reject(new Error('User not found'))
    return Promise.resolve({ ...existing, ...dto })
  },

  delete: (_id: string): Promise<void> => Promise.resolve(),
})
