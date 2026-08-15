import { get, post, put, del } from '../../shared/utils/rest'
import { appendParams, buildPageParams } from '../../shared/utils/url'
import { UserInfo, UserRole } from '../../shared/types'
import { PageRequest, PageResponse } from '../../shared/types/common'

const USERS_BASE_URL = '/users'

export interface UserCreateDTO {
  email: string
  firstName: string
  lastName: string
  role: UserRole
  password: string
}

export interface UserUpdateDTO {
  firstName?: string
  lastName?: string
  role?: UserRole
}

export const usersDP = () => ({
  getAll: (pageRequest?: PageRequest): Promise<PageResponse<UserInfo>> => {
    const url = appendParams(USERS_BASE_URL, buildPageParams(pageRequest))
    return get<PageResponse<UserInfo>>(url).then(res => res.data)
  },

  getById: (id: string): Promise<UserInfo> => {
    return get<UserInfo>(`${USERS_BASE_URL}/${id}`).then(res => res.data)
  },

  create: (dto: UserCreateDTO): Promise<UserInfo> => {
    return post<UserInfo>(USERS_BASE_URL, dto).then(res => res.data)
  },

  update: (id: string, dto: UserUpdateDTO): Promise<UserInfo> => {
    return put<UserInfo>(`${USERS_BASE_URL}/${id}`, dto).then(res => res.data)
  },

  delete: (id: string): Promise<void> => {
    return del<void>(`${USERS_BASE_URL}/${id}`).then(() => undefined)
  },
})
