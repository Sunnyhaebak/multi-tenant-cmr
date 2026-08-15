import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { UserInfo } from '../types'
import { LoadingState, PageResponse } from '../types/common'
import { UnitedDataProviderInterface } from '../../api/dataProviderFactory'
import { UserCreateDTO, UserUpdateDTO } from '../../api/usersAPI'

export interface UsersState {
  users: UserInfo[]
  loading: LoadingState
  error: string | null
  totalElements: number
}

export const initialState: UsersState = {
  users: [],
  loading: LoadingState.IDLE,
  error: null,
  totalElements: 0,
}

export const fetchUsersThunk = createAsyncThunk<
  PageResponse<UserInfo>,
  { page?: number; size?: number } | undefined,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('users/fetchAll', async (params, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.usersDP.getAll({ page: params?.page, size: params?.size })
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch users')
  }
})

export const createUserThunk = createAsyncThunk<
  UserInfo,
  UserCreateDTO,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('users/create', async (dto, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.usersDP.create(dto)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to create user')
  }
})

export const updateUserThunk = createAsyncThunk<
  UserInfo,
  { id: string; dto: UserUpdateDTO },
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('users/update', async ({ id, dto }, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.usersDP.update(id, dto)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to update user')
  }
})

export const deleteUserThunk = createAsyncThunk<
  string,
  string,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('users/delete', async (id, { extra, rejectWithValue }) => {
  try {
    await extra.dataProvider.usersDP.delete(id)
    return id
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to delete user')
  }
})

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearUsersError: state => {
      state.error = null
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchUsersThunk.pending, state => {
        state.loading = LoadingState.LOADING
      })
      .addCase(fetchUsersThunk.fulfilled, (state, action) => {
        state.loading = LoadingState.SUCCEEDED
        state.users = action.payload.content
        state.totalElements = action.payload.totalElements
      })
      .addCase(fetchUsersThunk.rejected, (state, action) => {
        state.loading = LoadingState.FAILED
        state.error = action.payload as string
      })
      .addCase(createUserThunk.fulfilled, (state, action) => {
        state.users.push(action.payload)
        state.totalElements += 1
      })
      .addCase(updateUserThunk.fulfilled, (state, action) => {
        const index = state.users.findIndex(u => u.id === action.payload.id)
        if (index !== -1) state.users[index] = action.payload
      })
      .addCase(deleteUserThunk.fulfilled, (state, action) => {
        state.users = state.users.filter(u => u.id !== action.payload)
        state.totalElements -= 1
      })
  },
})

export const selectUsers = (state: { users: UsersState }) => state.users.users
export const selectUsersLoading = (state: { users: UsersState }) => state.users.loading

export const { clearUsersError } = usersSlice.actions
export default usersSlice.reducer
