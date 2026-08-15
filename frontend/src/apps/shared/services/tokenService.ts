const ACCESS_TOKEN_KEY = 'crm_access_token'
const REFRESH_TOKEN_KEY = 'crm_refresh_token'
const TENANT_ID_KEY = 'crm_tenant_id'
const USER_KEY = 'crm_user'

export const tokenService = {
  getAccessToken: (): string | null => {
    return localStorage.getItem(ACCESS_TOKEN_KEY)
  },

  setAccessToken: (token: string): void => {
    localStorage.setItem(ACCESS_TOKEN_KEY, token)
  },

  getRefreshToken: (): string | null => {
    return localStorage.getItem(REFRESH_TOKEN_KEY)
  },

  setRefreshToken: (token: string): void => {
    localStorage.setItem(REFRESH_TOKEN_KEY, token)
  },

  getTenantId: (): string | null => {
    return localStorage.getItem(TENANT_ID_KEY)
  },

  setTenantId: (tenantId: string): void => {
    localStorage.setItem(TENANT_ID_KEY, tenantId)
  },

  getUser: (): string | null => {
    return localStorage.getItem(USER_KEY)
  },

  setUser: (user: string): void => {
    localStorage.setItem(USER_KEY, user)
  },

  clearTokens: (): void => {
    localStorage.removeItem(ACCESS_TOKEN_KEY)
    localStorage.removeItem(REFRESH_TOKEN_KEY)
    localStorage.removeItem(TENANT_ID_KEY)
    localStorage.removeItem(USER_KEY)
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem(ACCESS_TOKEN_KEY)
  },
}
