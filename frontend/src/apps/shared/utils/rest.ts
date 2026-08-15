import axios, { AxiosRequestConfig, AxiosResponse } from 'axios'
import { getBaseUrl } from '../env/environment'
import { tokenService } from '../services/tokenService'

const apiClient = axios.create({
  baseURL: getBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor: attach JWT + tenant header
apiClient.interceptors.request.use(
  config => {
    const token = tokenService.getAccessToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    const tenantId = tokenService.getTenantId()
    if (tenantId) {
      config.headers['X-Tenant-ID'] = tenantId
    }
    return config
  },
  error => Promise.reject(error),
)

// Response interceptor: handle 401 token refresh
apiClient.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refreshToken = tokenService.getRefreshToken()
        if (refreshToken) {
          const response = await axios.post(`${getBaseUrl()}/auth/refresh`, null, {
            headers: { 'X-Refresh-Token': refreshToken },
          })
          const { accessToken } = response.data
          tokenService.setAccessToken(accessToken)
          originalRequest.headers.Authorization = `Bearer ${accessToken}`
          return apiClient(originalRequest)
        }
      } catch (refreshError) {
        tokenService.clearTokens()
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  },
)

export const get = <T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
  return apiClient.get<T>(url, config)
}

export const post = <T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
  return apiClient.post<T>(url, data, config)
}

export const put = <T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
  return apiClient.put<T>(url, data, config)
}

export const patch = <T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
  return apiClient.patch<T>(url, data, config)
}

export const del = <T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
  return apiClient.delete<T>(url, config)
}

export const resolveResponseError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message || 'An unexpected error occurred'
  }
  return 'An unexpected error occurred'
}

export default apiClient
