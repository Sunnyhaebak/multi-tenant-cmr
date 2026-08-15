import { get, post, put, del } from '../../shared/utils/rest'
import { appendParams, buildPageParams } from '../../shared/utils/url'
import { COMPANIES_BASE_URL, COMPANIES_SEARCH_URL } from './endpointsConst'
import { Company, CompanyCreateDTO, CompanyUpdateDTO } from '../../shared/types'
import { PageRequest, PageResponse } from '../../shared/types/common'

export const companiesDP = () => ({
  getAll: (pageRequest?: PageRequest): Promise<PageResponse<Company>> => {
    const url = appendParams(COMPANIES_BASE_URL, buildPageParams(pageRequest))
    return get<PageResponse<Company>>(url).then(res => res.data)
  },

  getById: (id: string): Promise<Company> => {
    return get<Company>(`${COMPANIES_BASE_URL}/${id}`).then(res => res.data)
  },

  search: (query: string, pageRequest?: PageRequest): Promise<PageResponse<Company>> => {
    const url = appendParams(COMPANIES_SEARCH_URL, { q: query, ...buildPageParams(pageRequest) })
    return get<PageResponse<Company>>(url).then(res => res.data)
  },

  create: (dto: CompanyCreateDTO): Promise<Company> => {
    return post<Company>(COMPANIES_BASE_URL, dto).then(res => res.data)
  },

  update: (id: string, dto: CompanyUpdateDTO): Promise<Company> => {
    return put<Company>(`${COMPANIES_BASE_URL}/${id}`, dto).then(res => res.data)
  },

  delete: (id: string): Promise<void> => {
    return del<void>(`${COMPANIES_BASE_URL}/${id}`).then(() => undefined)
  },
})
