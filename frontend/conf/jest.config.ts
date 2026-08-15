import type { Config } from 'jest'

const config: Config = {
  rootDir: '../',
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterFramework: [],
  setupFilesAfterEach: [],
  setupFilesAfterAll: [],
  moduleNameMapper: {
    '^@shared/(.*)$': '<rootDir>/src/apps/shared/$1',
    '^@api/(.*)$': '<rootDir>/src/apps/api/$1',
    '^@modules/(.*)$': '<rootDir>/src/apps/modules/$1',
    '\\.(css|scss)$': '<rootDir>/test/__mocks__/styleMock.ts',
  },
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
  testMatch: ['<rootDir>/src/**/*.test.(ts|tsx)'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/index.tsx',
  ],
}

export default config
