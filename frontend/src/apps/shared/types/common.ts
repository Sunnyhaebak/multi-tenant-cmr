export interface BaseEntity {
  id: string
  createdAt: string
  updatedAt: string
  createdBy?: string
  updatedBy?: string
  version?: number
}

export interface PageResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
  first: boolean
  last: boolean
  empty: boolean
}

export interface PageRequest {
  page?: number
  size?: number
  sort?: string
  direction?: 'ASC' | 'DESC'
}

export interface ApiError {
  status: number
  message: string
  timestamp: string
  path?: string
  errors?: FieldError[]
}

export interface FieldError {
  field: string
  message: string
}

export enum LoadingState {
  IDLE = 'idle',
  LOADING = 'loading',
  SUCCEEDED = 'succeeded',
  FAILED = 'failed',
}

export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  message: string
  autoHide?: boolean
  duration?: number
}
