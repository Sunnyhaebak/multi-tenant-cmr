import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { Activity, ActivityCreateDTO, ActivityFilters } from '../types'
import { LoadingState } from '../types/common'
import { UnitedDataProviderInterface } from '../../api/dataProviderFactory'

export interface ActivitiesState {
  activities: Activity[]
  loading: LoadingState
  error: string | null
  filters: ActivityFilters
}

export const initialState: ActivitiesState = {
  activities: [],
  loading: LoadingState.IDLE,
  error: null,
  filters: {},
}

export const fetchActivitiesByContactThunk = createAsyncThunk<
  Activity[],
  string,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('activities/fetchByContact', async (contactId, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.activitiesDP.getByContact(contactId)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch activities')
  }
})

export const fetchActivitiesByDealThunk = createAsyncThunk<
  Activity[],
  string,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('activities/fetchByDeal', async (dealId, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.activitiesDP.getByDeal(dealId)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch activities')
  }
})

export const createActivityThunk = createAsyncThunk<
  Activity,
  ActivityCreateDTO,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('activities/create', async (dto, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.activitiesDP.create(dto)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to create activity')
  }
})

export const completeActivityThunk = createAsyncThunk<
  Activity,
  string,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('activities/complete', async (id, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.activitiesDP.complete(id)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to complete activity')
  }
})

export const deleteActivityThunk = createAsyncThunk<
  string,
  string,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('activities/delete', async (id, { extra, rejectWithValue }) => {
  try {
    await extra.dataProvider.activitiesDP.delete(id)
    return id
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to delete activity')
  }
})

export const activitiesSlice = createSlice({
  name: 'activities',
  initialState,
  reducers: {
    setActivityFilters: (state, action: PayloadAction<ActivityFilters>) => {
      state.filters = action.payload
    },
    clearActivities: state => {
      state.activities = []
    },
    clearActivitiesError: state => {
      state.error = null
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchActivitiesByContactThunk.pending, state => {
        state.loading = LoadingState.LOADING
      })
      .addCase(fetchActivitiesByContactThunk.fulfilled, (state, action) => {
        state.loading = LoadingState.SUCCEEDED
        state.activities = action.payload
      })
      .addCase(fetchActivitiesByContactThunk.rejected, (state, action) => {
        state.loading = LoadingState.FAILED
        state.error = action.payload as string
      })
      .addCase(fetchActivitiesByDealThunk.pending, state => {
        state.loading = LoadingState.LOADING
      })
      .addCase(fetchActivitiesByDealThunk.fulfilled, (state, action) => {
        state.loading = LoadingState.SUCCEEDED
        state.activities = action.payload
      })
      .addCase(fetchActivitiesByDealThunk.rejected, (state, action) => {
        state.loading = LoadingState.FAILED
        state.error = action.payload as string
      })
      .addCase(createActivityThunk.fulfilled, (state, action) => {
        state.activities.unshift(action.payload)
      })
      .addCase(completeActivityThunk.fulfilled, (state, action) => {
        const index = state.activities.findIndex(a => a.id === action.payload.id)
        if (index !== -1) state.activities[index] = action.payload
      })
      .addCase(deleteActivityThunk.fulfilled, (state, action) => {
        state.activities = state.activities.filter(a => a.id !== action.payload)
      })
  },
})

export const selectActivities = (state: { activities: ActivitiesState }) => state.activities.activities
export const selectActivitiesLoading = (state: { activities: ActivitiesState }) => state.activities.loading
export const selectPendingActivities = (state: { activities: ActivitiesState }) =>
  state.activities.activities.filter(a => !a.isCompleted)

export const { setActivityFilters, clearActivities, clearActivitiesError } = activitiesSlice.actions
export default activitiesSlice.reducer
