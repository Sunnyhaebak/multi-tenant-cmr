export interface Tenant {
  id: string
  companyName: string
  subdomain: string
  industry: string
  status: TenantStatus
  createdAt: string
  planType?: PlanType
}

export enum TenantStatus {
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  TRIAL = 'TRIAL',
}

export enum PlanType {
  FREE = 'FREE',
  STARTER = 'STARTER',
  PROFESSIONAL = 'PROFESSIONAL',
  ENTERPRISE = 'ENTERPRISE',
}

export interface TenantSettings {
  companyName: string
  industry: string
  timezone: string
  dateFormat: string
  currency: string
  logo?: string
}
