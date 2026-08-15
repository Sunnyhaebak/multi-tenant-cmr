import { BaseEntity } from './common'

export enum CompanySize {
  STARTUP = 'STARTUP',
  SMALL = 'SMALL',
  MEDIUM = 'MEDIUM',
  LARGE = 'LARGE',
  ENTERPRISE = 'ENTERPRISE',
}

export interface Company extends BaseEntity {
  name: string
  domain?: string
  industry?: string
  size?: CompanySize
  revenue?: number
  employeeCount?: number
  phone?: string
  address?: string
  city?: string
  state?: string
  country?: string
  website?: string
  description?: string
  contactCount?: number
  dealCount?: number
}

export interface CompanyCreateDTO {
  name: string
  domain?: string
  industry?: string
  size?: CompanySize
  revenue?: number
  employeeCount?: number
  phone?: string
  address?: string
  city?: string
  state?: string
  country?: string
  website?: string
  description?: string
}

export interface CompanyUpdateDTO extends Partial<CompanyCreateDTO> {}

export interface CompanyFilters {
  industry?: string
  size?: CompanySize
  search?: string
}
