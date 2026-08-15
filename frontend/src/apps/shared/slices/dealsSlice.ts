import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { Deal, DealCreateDTO, DealUpdateDTO, DealStage, DealFilters } from '../types'
import { LoadingState, PageResponse } from '../types/common'
import { UnitedDataProviderInterface } from '../../api/dataProviderFactory'

export interface DealsState {
  deals: Deal[]
  selectedDeal: Deal | null
  totalElements: number
  totalPages: number
  currentPage: number
  pageSize: number
  loading: LoadingState
  error: string | null
  filters: DealFilters
  viewMode: 'list' | 'kanban'
}

export const initialState: DealsState = {
  deals: [],
  selectedDeal: null,
  totalElements: 0,
  totalPages: 0,
  currentPage: 0,
  pageSize: 20,
  loading: LoadingState.IDLE,
  error: null,
  filters: {},
  viewMode: 'kanban',
}

export const fetchDealsThunk = createAsyncThunk<
  PageResponse<Deal>,
  { page?: number; size?: number; stage?: DealStage } | undefined,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('deals/fetchAll', async (params, { extra, rejectWithValue }) => {
  try {
    if (params?.stage) {
      return await extra.dataProvider.dealsDP.getByStage(params.stage, { page: params?.page, size: params?.size })
    }
    return await extra.dataProvider.dealsDP.getAll({ page: params?.page, size: params?.size })
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch deals')
  }
})

export const fetchDealByIdThunk = createAsyncThunk<
  Deal,
  string,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('deals/fetchById', async (id, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.dealsDP.getById(id)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch deal')
  }
})

export const createDealThunk = createAsyncThunk<
  Deal,
  DealCreateDTO,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('deals/create', async (dto, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.dealsDP.create(dto)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to create deal')
  }
})

export const updateDealThunk = createAsyncThunk<
  Deal,
  { id: string; dto: DealUpdateDTO },
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('deals/update', async ({ id, dto }, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.dealsDP.update(id, dto)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to update deal')
  }
})

export const updateDealStageThunk = createAsyncThunk<
  Deal,
  { id: string; stage: DealStage; lossReason?: string },
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('deals/updateStage', async ({ id, stage, lossReason }, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.dealsDP.updateStage(id, stage, lossReason)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to update deal stage')
  }
})

export const deleteDealThunk = createAsyncThunk<
  string,
  string,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('deals/delete', async (id, { extra, rejectWithValue }) => {
  try {
    await extra.dataProvider.dealsDP.delete(id)
    return id
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to delete deal')
  }
})

export const dealsSlice = createSlice({
  name: 'deals',
  initialState,
  reducers: {
    setDealFilters: (state, action: PayloadAction<DealFilters>) => {
      state.filters = action.payload
    },
    clearDealFilters: state => {
      state.filters = {}
    },
    setSelectedDeal: (state, action: PayloadAction<Deal | null>) => {
      state.selectedDeal = action.payload
    },
    setViewMode: (state, action: PayloadAction<'list' | 'kanban'>) => {
      state.viewMode = action.payload
    },
    clearDealsError: state => {
      state.error = null
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchDealsThunk.pending, state => {
        state.loading = LoadingState.LOADING
      })
      .addCase(fetchDealsThunk.fulfilled, (state, action) => {
        state.loading = LoadingState.SUCCEEDED
        state.deals = action.payload.content
        state.totalElements = action.payload.totalElements
        state.totalPages = action.payload.totalPages
        state.currentPage = action.payload.number
      })
      .addCase(fetchDealsThunk.rejected, (state, action) => {
        state.loading = LoadingState.FAILED
        state.error = action.payload as string
      })
      .addCase(fetchDealByIdThunk.fulfilled, (state, action) => {
        state.selectedDeal = action.payload
      })
      .addCase(createDealThunk.fulfilled, (state, action) => {
        state.deals.unshift(action.payload)
        state.totalElements += 1
      })
      .addCase(updateDealThunk.fulfilled, (state, action) => {
        const index = state.deals.findIndex(d => d.id === action.payload.id)
        if (index !== -1) state.deals[index] = action.payload
        if (state.selectedDeal?.id === action.payload.id) state.selectedDeal = action.payload
      })
      .addCase(updateDealStageThunk.fulfilled, (state, action) => {
        const index = state.deals.findIndex(d => d.id === action.payload.id)
        if (index !== -1) state.deals[index] = action.payload
        if (state.selectedDeal?.id === action.payload.id) state.selectedDeal = action.payload
      })
      .addCase(deleteDealThunk.fulfilled, (state, action) => {
        state.deals = state.deals.filter(d => d.id !== action.payload)
        state.totalElements -= 1
      })
  },
})

// Selectors
export const selectDeals = (state: { deals: DealsState }) => state.deals.deals
export const selectSelectedDeal = (state: { deals: DealsState }) => state.deals.selectedDeal
export const selectDealsLoading = (state: { deals: DealsState }) => state.deals.loading
export const selectDealsViewMode = (state: { deals: DealsState }) => state.deals.viewMode
export const selectDealsByStage = (stage: DealStage) => (state: { deals: DealsState }) =>
  state.deals.deals.filter(d => d.stage === stage)

export const { setDealFilters, clearDealFilters, setSelectedDeal, setViewMode, clearDealsError } = dealsSlice.actions
export default dealsSlice.reducer
