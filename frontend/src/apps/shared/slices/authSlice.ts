import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { AuthResponse, LoginRequest, TenantRegistrationRequest, UserInfo } from '../types'
import { LoadingState } from '../types/common'
import { tokenService } from '../services/tokenService'
import { UnitedDataProviderInterface } from '../../api/dataProviderFactory'

export interface AuthState {
  isAuthenticated: boolean
  user: UserInfo | null
  loading: LoadingState
  error: string | null
}

export const initialState: AuthState = {
  isAuthenticated: tokenService.isAuthenticated(),
  user: tokenService.getUser() ? JSON.parse(tokenService.getUser()!) : null,
  loading: LoadingState.IDLE,
  error: null,
}

export const loginThunk = createAsyncThunk<
  AuthResponse,
  LoginRequest,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('auth/login', async (request, { extra, rejectWithValue }) => {
  try {
    const response = await extra.dataProvider.authDP.login(request)
    tokenService.setAccessToken(response.accessToken)
    tokenService.setRefreshToken(response.refreshToken)
    tokenService.setTenantId(response.user.tenantId)
    tokenService.setUser(JSON.stringify(response.user))
    return response
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Login failed'
    return rejectWithValue(message)
  }
})

export const registerTenantThunk = createAsyncThunk<
  AuthResponse,
  TenantRegistrationRequest,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('auth/registerTenant', async (request, { extra, rejectWithValue }) => {
  try {
    const response = await extra.dataProvider.authDP.registerTenant(request)
    tokenService.setAccessToken(response.accessToken)
    tokenService.setRefreshToken(response.refreshToken)
    tokenService.setTenantId(response.user.tenantId)
    tokenService.setUser(JSON.stringify(response.user))
    return response
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Registration failed'
    return rejectWithValue(message)
  }
})

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: state => {
      state.isAuthenticated = false
      state.user = null
      state.error = null
      tokenService.clearTokens()
    },
    clearAuthError: state => {
      state.error = null
    },
    setUser: (state, action: PayloadAction<UserInfo>) => {
      state.user = action.payload
      state.isAuthenticated = true
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loginThunk.pending, state => {
        state.loading = LoadingState.LOADING
        state.error = null
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = LoadingState.SUCCEEDED
        state.isAuthenticated = true
        state.user = action.payload.user
        state.error = null
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = LoadingState.FAILED
        state.isAuthenticated = false
        state.error = action.payload as string
      })
      .addCase(registerTenantThunk.pending, state => {
        state.loading = LoadingState.LOADING
        state.error = null
      })
      .addCase(registerTenantThunk.fulfilled, (state, action) => {
        state.loading = LoadingState.SUCCEEDED
        state.isAuthenticated = true
        state.user = action.payload.user
        state.error = null
      })
      .addCase(registerTenantThunk.rejected, (state, action) => {
        state.loading = LoadingState.FAILED
        state.error = action.payload as string
      })
  },
})

// Selectors
export const selectIsAuthenticated = (state: { auth: AuthState }) => state.auth.isAuthenticated
export const selectCurrentUser = (state: { auth: AuthState }) => state.auth.user
export const selectAuthLoading = (state: { auth: AuthState }) => state.auth.loading
export const selectAuthError = (state: { auth: AuthState }) => state.auth.error
export const selectUserRole = (state: { auth: AuthState }) => state.auth.user?.role

export const { logout, clearAuthError, setUser } = authSlice.actions
export default authSlice.reducer
