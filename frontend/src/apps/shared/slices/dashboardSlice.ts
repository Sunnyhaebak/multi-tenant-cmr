import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { DashboardData } from '../types'
import { LoadingState } from '../types/common'
import { UnitedDataProviderInterface } from '../../api/dataProviderFactory'

export interface DashboardState {
  data: DashboardData | null
  loading: LoadingState
  error: string | null
}

export const initialState: DashboardState = {
  data: null,
  loading: LoadingState.IDLE,
  error: null,
}

export const fetchDashboardThunk = createAsyncThunk<
  DashboardData,
  void,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('dashboard/fetch', async (_, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.dashboardDP.getDashboard()
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch dashboard')
  }
})

export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    clearDashboard: state => {
      state.data = null
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchDashboardThunk.pending, state => {
        state.loading = LoadingState.LOADING
      })
      .addCase(fetchDashboardThunk.fulfilled, (state, action) => {
        state.loading = LoadingState.SUCCEEDED
        state.data = action.payload
      })
      .addCase(fetchDashboardThunk.rejected, (state, action) => {
        state.loading = LoadingState.FAILED
        state.error = action.payload as string
      })
  },
})

export const selectDashboardData = (state: { dashboard: DashboardState }) => state.dashboard.data
export const selectDashboardLoading = (state: { dashboard: DashboardState }) => state.dashboard.loading

export const { clearDashboard } = dashboardSlice.actions
export default dashboardSlice.reducer
