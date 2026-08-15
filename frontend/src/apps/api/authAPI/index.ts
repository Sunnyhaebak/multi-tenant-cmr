import { post } from '../../shared/utils/rest'
import { AUTH_LOGIN_URL, AUTH_REGISTER_URL, AUTH_REFRESH_URL, TENANT_REGISTER_URL } from './endpointsConst'
import { AuthResponse, LoginRequest, RegisterRequest, TenantRegistrationRequest } from '../../shared/types'

export const authDP = () => ({
  login: (request: LoginRequest): Promise<AuthResponse> => {
    return post<AuthResponse>(AUTH_LOGIN_URL, request).then(res => res.data)
  },

  register: (request: RegisterRequest): Promise<AuthResponse> => {
    return post<AuthResponse>(AUTH_REGISTER_URL, request).then(res => res.data)
  },

  refreshToken: (refreshToken: string): Promise<AuthResponse> => {
    return post<AuthResponse>(AUTH_REFRESH_URL, null, {
      headers: { 'X-Refresh-Token': refreshToken },
    }).then(res => res.data)
  },

  registerTenant: (request: TenantRegistrationRequest): Promise<AuthResponse> => {
    return post<AuthResponse>(TENANT_REGISTER_URL, request).then(res => res.data)
  },
})
