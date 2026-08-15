import { DealStage } from './deal'
import { ContactStatus } from './contact'

export interface DashboardData {
  kpis: DashboardKPIs
  pipelineSummary: PipelineStageData[]
  recentActivities: RecentActivity[]
  contactStatusBreakdown: ContactStatusData[]
  revenueTrend: RevenueTrendData[]
  topDeals: TopDeal[]
}

export interface DashboardKPIs {
  totalContacts: number
  totalCompanies: number
  totalDeals: number
  totalRevenue: number
  wonDealsCount: number
  lostDealsCount: number
  winRate: number
  averageDealSize: number
  openDealsValue: number
  activitiesDueToday: number
  newContactsThisMonth: number
  closedDealsThisMonth: number
}

export interface PipelineStageData {
  stage: DealStage
  count: number
  totalValue: number
}

export interface ContactStatusData {
  status: ContactStatus
  count: number
}

export interface RecentActivity {
  id: string
  type: string
  title: string
  description: string
  createdAt: string
  userName: string
}

export interface RevenueTrendData {
  month: string
  revenue: number
  dealsClosed: number
}

export interface TopDeal {
  id: string
  title: string
  amount: number
  stage: DealStage
  companyName: string
  probability: number
}
