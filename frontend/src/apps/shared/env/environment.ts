export enum Environment {
  DEVELOPMENT = 'development',
  STAGING = 'staging',
  PRODUCTION = 'production',
}

export const getBaseUrl = (): string => {
  return process.env.API_BASE_URL || '/api'
}

export const isMockMode = (): boolean => {
  return process.env.CLIENT_MOCK_DATA === 'true'
}
