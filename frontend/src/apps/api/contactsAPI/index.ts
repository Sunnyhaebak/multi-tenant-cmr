import { get, post, put, patch, del } from '../../shared/utils/rest'
import { appendParams, buildPageParams } from '../../shared/utils/url'
import { CONTACTS_BASE_URL, CONTACTS_SEARCH_URL, CONTACTS_BY_STATUS_URL, CONTACTS_BY_ASSIGNEE_URL } from './endpointsConst'
import { Contact, ContactCreateDTO, ContactUpdateDTO, ContactStatus } from '../../shared/types'
import { PageRequest, PageResponse } from '../../shared/types/common'

export const contactsDP = () => ({
  getAll: (pageRequest?: PageRequest): Promise<PageResponse<Contact>> => {
    const url = appendParams(CONTACTS_BASE_URL, buildPageParams(pageRequest))
    return get<PageResponse<Contact>>(url).then(res => res.data)
  },

  getById: (id: string): Promise<Contact> => {
    return get<Contact>(`${CONTACTS_BASE_URL}/${id}`).then(res => res.data)
  },

  search: (query: string, pageRequest?: PageRequest): Promise<PageResponse<Contact>> => {
    const url = appendParams(CONTACTS_SEARCH_URL, { q: query, ...buildPageParams(pageRequest) })
    return get<PageResponse<Contact>>(url).then(res => res.data)
  },

  getByStatus: (status: ContactStatus, pageRequest?: PageRequest): Promise<PageResponse<Contact>> => {
    const url = appendParams(`${CONTACTS_BY_STATUS_URL}/${status}`, buildPageParams(pageRequest))
    return get<PageResponse<Contact>>(url).then(res => res.data)
  },

  getByAssignee: (userId: string, pageRequest?: PageRequest): Promise<PageResponse<Contact>> => {
    const url = appendParams(`${CONTACTS_BY_ASSIGNEE_URL}/${userId}`, buildPageParams(pageRequest))
    return get<PageResponse<Contact>>(url).then(res => res.data)
  },

  create: (dto: ContactCreateDTO): Promise<Contact> => {
    return post<Contact>(CONTACTS_BASE_URL, dto).then(res => res.data)
  },

  update: (id: string, dto: ContactUpdateDTO): Promise<Contact> => {
    return put<Contact>(`${CONTACTS_BASE_URL}/${id}`, dto).then(res => res.data)
  },

  assign: (contactId: string, userId: string): Promise<Contact> => {
    return patch<Contact>(`${CONTACTS_BASE_URL}/${contactId}/assign/${userId}`).then(res => res.data)
  },

  delete: (id: string): Promise<void> => {
    return del<void>(`${CONTACTS_BASE_URL}/${id}`).then(() => undefined)
  },
})
