import { PageRequest } from '../types/common'

export const buildURL = (base: string, ...paths: string[]): string => {
  const segments = [base, ...paths].map(seg => seg.replace(/^\/+|\/+$/g, ''))
  return segments.join('/')
}

export const appendParams = (url: string, params: Record<string, string | number | boolean | undefined>): string => {
  const filteredParams = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&')

  if (!filteredParams) return url
  return `${url}${url.includes('?') ? '&' : '?'}${filteredParams}`
}

export const buildPageParams = (pageRequest?: PageRequest): Record<string, string | number | undefined> => {
  if (!pageRequest) return {}
  return {
    page: pageRequest.page,
    size: pageRequest.size,
    sort: pageRequest.sort ? `${pageRequest.sort},${pageRequest.direction || 'ASC'}` : undefined,
  }
}
