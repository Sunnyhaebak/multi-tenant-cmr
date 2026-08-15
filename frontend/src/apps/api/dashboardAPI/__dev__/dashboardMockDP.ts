import { DashboardData, DealStage, ContactStatus } from '../../../shared/types'

const mockDashboard: DashboardData = {
  kpis: {
    totalContacts: 156,
    totalCompanies: 42,
    totalDeals: 28,
    totalRevenue: 1250000,
    wonDealsCount: 12,
    lostDealsCount: 4,
    winRate: 75,
    averageDealSize: 45000,
    openDealsValue: 890000,
    activitiesDueToday: 5,
    newContactsThisMonth: 18,
    closedDealsThisMonth: 3,
  },
  pipelineSummary: [
    { stage: DealStage.LEAD, count: 8, totalValue: 120000 },
    { stage: DealStage.QUALIFIED, count: 6, totalValue: 280000 },
    { stage: DealStage.PROPOSAL, count: 5, totalValue: 350000 },
    { stage: DealStage.NEGOTIATION, count: 4, totalValue: 520000 },
    { stage: DealStage.CLOSED_WON, count: 12, totalValue: 1250000 },
    { stage: DealStage.CLOSED_LOST, count: 4, totalValue: 180000 },
  ],
  recentActivities: [
    { id: '1', type: 'CALL', title: 'Called Jane Smith', description: 'Discussed pricing', createdAt: '2024-03-10T14:00:00Z', userName: 'John Doe' },
    { id: '2', type: 'EMAIL', title: 'Sent proposal to BigCorp', description: 'Q2 renewal terms', createdAt: '2024-03-10T11:00:00Z', userName: 'Alice Manager' },
    { id: '3', type: 'MEETING', title: 'Demo with StartupIO', description: 'Product walkthrough', createdAt: '2024-03-09T15:00:00Z', userName: 'John Doe' },
    { id: '4', type: 'TASK', title: 'Updated CRM records', description: 'Monthly cleanup', createdAt: '2024-03-09T10:00:00Z', userName: 'John Doe' },
  ],
  contactStatusBreakdown: [
    { status: ContactStatus.NEW, count: 45 },
    { status: ContactStatus.CONTACTED, count: 38 },
    { status: ContactStatus.QUALIFIED, count: 42 },
    { status: ContactStatus.CONVERTED, count: 25 },
    { status: ContactStatus.CHURNED, count: 6 },
  ],
  revenueTrend: [
    { month: '2024-01', revenue: 85000, dealsClosed: 2 },
    { month: '2024-02', revenue: 120000, dealsClosed: 3 },
    { month: '2024-03', revenue: 95000, dealsClosed: 2 },
    { month: '2024-04', revenue: 150000, dealsClosed: 4 },
    { month: '2024-05', revenue: 180000, dealsClosed: 3 },
    { month: '2024-06', revenue: 210000, dealsClosed: 5 },
  ],
  topDeals: [
    { id: '3', title: 'BigCorp Annual Renewal', amount: 250000, stage: DealStage.NEGOTIATION, companyName: 'BigCorp Inc', probability: 80 },
    { id: '5', title: 'Global Enterprise Deal', amount: 180000, stage: DealStage.PROPOSAL, companyName: 'MegaTech', probability: 50 },
    { id: '1', title: 'Enterprise License Deal', amount: 50000, stage: DealStage.QUALIFIED, companyName: 'Tech Corp', probability: 60 },
  ],
}

export const dashboardDP = () => ({
  getDashboard: (): Promise<DashboardData> => {
    return Promise.resolve(mockDashboard)
  },
})
