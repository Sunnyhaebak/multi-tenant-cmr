import { useEffect } from 'react'
import { Box, Grid, Typography, Skeleton } from '@mui/material'
import { People, Business, Handshake, AttachMoney, TrendingUp, CalendarToday } from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../shared/store/hooks'
import { fetchDashboardThunk, selectDashboardData, selectDashboardLoading } from '../../shared/slices/dashboardSlice'
import { selectCurrentUser } from '../../shared/slices/authSlice'
import { LoadingState } from '../../shared/types/common'
import { KPICard } from './components/KPICard'
import { PipelineChart } from './components/PipelineChart'
import { RevenueTrendChart } from './components/RevenueTrendChart'
import { RecentActivityFeed } from './components/RecentActivityFeed'
import { TopDealsTable } from './components/TopDealsTable'

export const DashboardPage = () => {
  const dispatch = useAppDispatch()
  const data = useAppSelector(selectDashboardData)
  const loading = useAppSelector(selectDashboardLoading)
  const user = useAppSelector(selectCurrentUser)

  useEffect(() => {
    dispatch(fetchDashboardThunk())
  }, [dispatch])

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  if (loading === LoadingState.LOADING && !data) {
    return (
      <Box sx={{ p: 3 }}>
        <Skeleton variant="rectangular" height={140} sx={{ borderRadius: 4, mb: 3 }} />
        <Grid container spacing={2}>
          {[...Array(6)].map((_, i) => (
            <Grid item xs={12} sm={6} md={4} lg={2} key={i}>
              <Skeleton variant="rectangular" height={120} sx={{ borderRadius: 3 }} />
            </Grid>
          ))}
        </Grid>
      </Box>
    )
  }

  if (!data) return null

  const { kpis } = data

  return (
    <Box sx={{ minHeight: '100%' }}>
      {/* Hero Banner */}
      <Box
        sx={{
          mx: 3,
          mt: 3,
          px: 4,
          py: 4,
          borderRadius: 4,
          background: 'linear-gradient(135deg, #1e1b4b 0%, #3730a3 50%, #4f46e5 100%)',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '-40%',
            right: '-5%',
            width: '350px',
            height: '350px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(167, 139, 250, 0.2) 0%, transparent 70%)',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: '-50%',
            left: '30%',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Typography sx={{ fontWeight: 700, fontSize: '1.4rem', color: 'white' }}>
            {getGreeting()}, {user?.firstName}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.65)', mt: 0.5, fontSize: '0.9rem' }}>
            Here&apos;s what&apos;s happening across your pipeline today.
          </Typography>
        </Box>
      </Box>

      {/* KPI Cards */}
      <Box sx={{ px: 3, mt: 3 }}>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {[
            { title: 'Total Contacts', value: kpis.totalContacts, icon: <People />, color: '#6366f1', trend: 12 },
            { title: 'Companies', value: kpis.totalCompanies, icon: <Business />, color: '#8b5cf6', trend: 5 },
            { title: 'Open Deals', value: kpis.totalDeals, icon: <Handshake />, color: '#f59e0b', trend: -3 },
            { title: 'Revenue', value: `$${(kpis.totalRevenue / 1000).toFixed(0)}k`, icon: <AttachMoney />, color: '#059669', trend: 8 },
            { title: 'Win Rate', value: `${kpis.winRate}%`, icon: <TrendingUp />, color: '#0891b2', trend: 2 },
            { title: 'Due Today', value: kpis.activitiesDueToday, icon: <CalendarToday />, color: '#dc2626' },
          ].map(card => (
            <Grid item xs={6} sm={4} lg={2} key={card.title}>
              <KPICard
                title={card.title}
                value={card.value}
                icon={card.icon}
                color={card.color}
                trend={card.trend}
              />
            </Grid>
          ))}
        </Grid>

        {/* Charts Row */}
        <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
          <Grid item xs={12} md={6}>
            <PipelineChart data={data.pipelineSummary} />
          </Grid>
          <Grid item xs={12} md={6}>
            <RevenueTrendChart data={data.revenueTrend} />
          </Grid>
        </Grid>

        {/* Bottom Row */}
        <Grid container spacing={2.5} sx={{ pb: 3 }}>
          <Grid item xs={12} lg={7}>
            <TopDealsTable deals={data.topDeals} />
          </Grid>
          <Grid item xs={12} lg={5}>
            <RecentActivityFeed activities={data.recentActivities} />
          </Grid>
        </Grid>
      </Box>
    </Box>
  )
}

export default DashboardPage
