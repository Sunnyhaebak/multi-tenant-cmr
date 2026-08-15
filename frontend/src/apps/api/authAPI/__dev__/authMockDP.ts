import { AuthResponse, LoginRequest, RegisterRequest, TenantRegistrationRequest, UserRole } from '../../../shared/types'

const mockAuthResponse: AuthResponse = {
  accessToken: 'mock-jwt-access-token',
  refreshToken: 'mock-jwt-refresh-token',
  tokenType: 'Bearer',
  expiresIn: 3600,
  user: {
    id: '1',
    email: 'admin@acme.com',
    firstName: 'John',
    lastName: 'Doe',
    role: UserRole.ADMIN,
    tenantId: 'tenant_acme',
  },
}

export const authDP = () => ({
  login: (_request: LoginRequest): Promise<AuthResponse> => {
    return Promise.resolve(mockAuthResponse)
  },

  register: (_request: RegisterRequest): Promise<AuthResponse> => {
    return Promise.resolve(mockAuthResponse)
  },

  refreshToken: (_refreshToken: string): Promise<AuthResponse> => {
    return Promise.resolve(mockAuthResponse)
  },

  registerTenant: (_request: TenantRegistrationRequest): Promise<AuthResponse> => {
    return Promise.resolve(mockAuthResponse)
  },
})
