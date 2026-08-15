export interface LoginRequest {
  email: string
  password: string
  tenantId: string
}

export interface RegisterRequest {
  email: string
  password: string
  firstName: string
  lastName: string
  role?: UserRole
}

export interface TenantRegistrationRequest {
  companyName: string
  subdomain: string
  adminEmail: string
  adminPassword: string
  adminFirstName: string
  adminLastName: string
  industry: string
  phone?: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  tokenType: string
  expiresIn: number
  user: UserInfo
}

export interface UserInfo {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  tenantId: string
}

export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  SALES_REP = 'SALES_REP',
  VIEWER = 'VIEWER',
}
