import { get, post, put, patch, del } from '../../shared/utils/rest'
import { appendParams, buildPageParams } from '../../shared/utils/url'
import { DEALS_BASE_URL, DEALS_BY_STAGE_URL, DEALS_BY_OWNER_URL } from './endpointsConst'
import { Deal, DealCreateDTO, DealUpdateDTO, DealStage } from '../../shared/types'
import { PageRequest, PageResponse } from '../../shared/types/common'

export const dealsDP = () => ({
  getAll: (pageRequest?: PageRequest): Promise<PageResponse<Deal>> => {
    const url = appendParams(DEALS_BASE_URL, buildPageParams(pageRequest))
    return get<PageResponse<Deal>>(url).then(res => res.data)
  },

  getById: (id: string): Promise<Deal> => {
    return get<Deal>(`${DEALS_BASE_URL}/${id}`).then(res => res.data)
  },

  getByStage: (stage: DealStage, pageRequest?: PageRequest): Promise<PageResponse<Deal>> => {
    const url = appendParams(`${DEALS_BY_STAGE_URL}/${stage}`, buildPageParams(pageRequest))
    return get<PageResponse<Deal>>(url).then(res => res.data)
  },

  getByOwner: (ownerId: string, pageRequest?: PageRequest): Promise<PageResponse<Deal>> => {
    const url = appendParams(`${DEALS_BY_OWNER_URL}/${ownerId}`, buildPageParams(pageRequest))
    return get<PageResponse<Deal>>(url).then(res => res.data)
  },

  create: (dto: DealCreateDTO): Promise<Deal> => {
    return post<Deal>(DEALS_BASE_URL, dto).then(res => res.data)
  },

  update: (id: string, dto: DealUpdateDTO): Promise<Deal> => {
    return put<Deal>(`${DEALS_BASE_URL}/${id}`, dto).then(res => res.data)
  },

  updateStage: (id: string, stage: DealStage, lossReason?: string): Promise<Deal> => {
    const params: Record<string, string> = { stage }
    if (lossReason) params.lossReason = lossReason
    const url = appendParams(`${DEALS_BASE_URL}/${id}/stage`, params)
    return patch<Deal>(url).then(res => res.data)
  },

  delete: (id: string): Promise<void> => {
    return del<void>(`${DEALS_BASE_URL}/${id}`).then(() => undefined)
  },
})
