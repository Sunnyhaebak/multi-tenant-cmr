import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { Contact, ContactCreateDTO, ContactUpdateDTO, ContactStatus, ContactFilters } from '../types'
import { LoadingState, PageResponse } from '../types/common'
import { UnitedDataProviderInterface } from '../../api/dataProviderFactory'

export interface ContactsState {
  contacts: Contact[]
  selectedContact: Contact | null
  totalElements: number
  totalPages: number
  currentPage: number
  pageSize: number
  loading: LoadingState
  error: string | null
  filters: ContactFilters
}

export const initialState: ContactsState = {
  contacts: [],
  selectedContact: null,
  totalElements: 0,
  totalPages: 0,
  currentPage: 0,
  pageSize: 20,
  loading: LoadingState.IDLE,
  error: null,
  filters: {},
}

export const fetchContactsThunk = createAsyncThunk<
  PageResponse<Contact>,
  { page?: number; size?: number; search?: string } | undefined,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('contacts/fetchAll', async (params, { extra, rejectWithValue }) => {
  try {
    if (params?.search) {
      return await extra.dataProvider.contactsDP.search(params.search, { page: params?.page, size: params?.size })
    }
    return await extra.dataProvider.contactsDP.getAll({ page: params?.page, size: params?.size })
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch contacts')
  }
})

export const fetchContactByIdThunk = createAsyncThunk<
  Contact,
  string,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('contacts/fetchById', async (id, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.contactsDP.getById(id)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch contact')
  }
})

export const createContactThunk = createAsyncThunk<
  Contact,
  ContactCreateDTO,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('contacts/create', async (dto, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.contactsDP.create(dto)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to create contact')
  }
})

export const updateContactThunk = createAsyncThunk<
  Contact,
  { id: string; dto: ContactUpdateDTO },
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('contacts/update', async ({ id, dto }, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.contactsDP.update(id, dto)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to update contact')
  }
})

export const deleteContactThunk = createAsyncThunk<
  string,
  string,
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('contacts/delete', async (id, { extra, rejectWithValue }) => {
  try {
    await extra.dataProvider.contactsDP.delete(id)
    return id
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to delete contact')
  }
})

export const assignContactThunk = createAsyncThunk<
  Contact,
  { contactId: string; userId: string },
  { extra: { dataProvider: UnitedDataProviderInterface } }
>('contacts/assign', async ({ contactId, userId }, { extra, rejectWithValue }) => {
  try {
    return await extra.dataProvider.contactsDP.assign(contactId, userId)
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to assign contact')
  }
})

export const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    setContactFilters: (state, action: PayloadAction<ContactFilters>) => {
      state.filters = action.payload
    },
    clearContactFilters: state => {
      state.filters = {}
    },
    setSelectedContact: (state, action: PayloadAction<Contact | null>) => {
      state.selectedContact = action.payload
    },
    clearContactsError: state => {
      state.error = null
    },
  },
  extraReducers: builder => {
    builder
      // Fetch all
      .addCase(fetchContactsThunk.pending, state => {
        state.loading = LoadingState.LOADING
      })
      .addCase(fetchContactsThunk.fulfilled, (state, action) => {
        state.loading = LoadingState.SUCCEEDED
        state.contacts = action.payload.content
        state.totalElements = action.payload.totalElements
        state.totalPages = action.payload.totalPages
        state.currentPage = action.payload.number
      })
      .addCase(fetchContactsThunk.rejected, (state, action) => {
        state.loading = LoadingState.FAILED
        state.error = action.payload as string
      })
      // Fetch by ID
      .addCase(fetchContactByIdThunk.fulfilled, (state, action) => {
        state.selectedContact = action.payload
      })
      // Create
      .addCase(createContactThunk.fulfilled, (state, action) => {
        state.contacts.unshift(action.payload)
        state.totalElements += 1
      })
      // Update
      .addCase(updateContactThunk.fulfilled, (state, action) => {
        const index = state.contacts.findIndex(c => c.id === action.payload.id)
        if (index !== -1) state.contacts[index] = action.payload
        if (state.selectedContact?.id === action.payload.id) state.selectedContact = action.payload
      })
      // Delete
      .addCase(deleteContactThunk.fulfilled, (state, action) => {
        state.contacts = state.contacts.filter(c => c.id !== action.payload)
        state.totalElements -= 1
        if (state.selectedContact?.id === action.payload) state.selectedContact = null
      })
      // Assign
      .addCase(assignContactThunk.fulfilled, (state, action) => {
        const index = state.contacts.findIndex(c => c.id === action.payload.id)
        if (index !== -1) state.contacts[index] = action.payload
        if (state.selectedContact?.id === action.payload.id) state.selectedContact = action.payload
      })
  },
})

// Selectors
export const selectContacts = (state: { contacts: ContactsState }) => state.contacts.contacts
export const selectSelectedContact = (state: { contacts: ContactsState }) => state.contacts.selectedContact
export const selectContactsLoading = (state: { contacts: ContactsState }) => state.contacts.loading
export const selectContactsError = (state: { contacts: ContactsState }) => state.contacts.error
export const selectContactsPagination = (state: { contacts: ContactsState }) => ({
  totalElements: state.contacts.totalElements,
  totalPages: state.contacts.totalPages,
  currentPage: state.contacts.currentPage,
  pageSize: state.contacts.pageSize,
})

export const { setContactFilters, clearContactFilters, setSelectedContact, clearContactsError } = contactsSlice.actions
export default contactsSlice.reducer
