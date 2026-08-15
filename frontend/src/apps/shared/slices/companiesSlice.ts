import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { Company, CompanyCreateDTO, CompanyUpdateDTO, CompanyFilters } from '../types'
import { LoadingState, PageResponse } from '../types/common'
import { UnitedDataProviderInterface } from '../../api/dataProviderFactory'

export interface CompaniesState {
  companies: Company[]
  selectedCompany: Company | null
  totalElements: number
  totalPages: number
  currentPage: number
  pageSize: number
  loading: LoadingState
  error: string | null
  filters: CompanyFilters
}

export const initialState: CompaniesState = {
  companies: [],
  selectedCompany: null,
  totalElements: 0,
  totalPages: 0,
  currentPage: 0,
  pageSize: 20,
  loading: LoadingState.IDLE,
  error: null,
  filters: {},
}

export const fetchCompaniesThunk = createAsyncThunk<
  PageResponse<Company>,
  { page?: number; size?: number; search?: string } | undefined,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('companies/fetchAll', async (params, { extra, rejectWithValue }) => {
  try {
    if (params?.search) {
      return await extra.dataProvider.companiesDP.search(params.search, { page: params?.page, size: params?.size })
    }
    return await extra.dataProvider.companiesDP.getAll({ page: params?.page, size: params?.size })
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch companies')
  }
})

export const fetchCompanyByIdThunk = createAsyncThunk<
  Company,
  string,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('companies/fetchById', async (id, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.companiesDP.getById(id)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch company')
  }
})

export const createCompanyThunk = createAsyncThunk<
  Company,
  CompanyCreateDTO,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('companies/create', async (dto, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.companiesDP.create(dto)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to create company')
  }
})

export const updateCompanyThunk = createAsyncThunk<
  Company,
  { id: string; dto: CompanyUpdateDTO },
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('companies/update', async ({ id, dto }, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.companiesDP.update(id, dto)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to update company')
  }
})

export const deleteCompanyThunk = createAsyncThunk<
  string,
  string,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('companies/delete', async (id, { extra, rejectWithValue }) => {
  try {
    await extra.dataProvider.companiesDP.delete(id)
    return id
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to delete company')
  }
})

export const companiesSlice = createSlice({
  name: 'companies',
  initialState,
  reducers: {
    setCompanyFilters: (state, action: PayloadAction<CompanyFilters>) => {
      state.filters = action.payload
    },
    clearCompanyFilters: state => {
      state.filters = {}
    },
    setSelectedCompany: (state, action: PayloadAction<Company | null>) => {
      state.selectedCompany = action.payload
    },
    clearCompaniesError: state => {
      state.error = null
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCompaniesThunk.pending, state => {
        state.loading = LoadingState.LOADING
      })
      .addCase(fetchCompaniesThunk.fulfilled, (state, action) => {
        state.loading = LoadingState.SUCCEEDED
        state.companies = action.payload.content
        state.totalElements = action.payload.totalElements
        state.totalPages = action.payload.totalPages
        state.currentPage = action.payload.number
      })
      .addCase(fetchCompaniesThunk.rejected, (state, action) => {
        state.loading = LoadingState.FAILED
        state.error = action.payload as string
      })
      .addCase(fetchCompanyByIdThunk.fulfilled, (state, action) => {
        state.selectedCompany = action.payload
      })
      .addCase(createCompanyThunk.fulfilled, (state, action) => {
        state.companies.unshift(action.payload)
        state.totalElements += 1
      })
      .addCase(updateCompanyThunk.fulfilled, (state, action) => {
        const index = state.companies.findIndex(c => c.id === action.payload.id)
        if (index !== -1) state.companies[index] = action.payload
        if (state.selectedCompany?.id === action.payload.id) state.selectedCompany = action.payload
      })
      .addCase(deleteCompanyThunk.fulfilled, (state, action) => {
        state.companies = state.companies.filter(c => c.id !== action.payload)
        state.totalElements -= 1
      })
  },
})

export const selectCompanies = (state: { companies: CompaniesState }) => state.companies.companies
export const selectSelectedCompany = (state: { companies: CompaniesState }) => state.companies.selectedCompany
export const selectCompaniesLoading = (state: { companies: CompaniesState }) => state.companies.loading
export const selectCompaniesPagination = (state: { companies: CompaniesState }) => ({
  totalElements: state.companies.totalElements,
  totalPages: state.companies.totalPages,
  currentPage: state.companies.currentPage,
  pageSize: state.companies.pageSize,
})

export const { setCompanyFilters, clearCompanyFilters, setSelectedCompany, clearCompaniesError } = companiesSlice.actions
export default companiesSlice.reducer
