import { Box, Paper, Typography, alpha } from '@mui/material'
import { TrendingUp, TrendingDown } from '@mui/icons-material'

interface KPICardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  color?: string
  trend?: number
}

export const KPICard = ({ title, value, icon, color = '#4f46e5', trend }: KPICardProps) => {
  return (
    <Paper
      sx={{
        p: 2.5,
        height: '100%',
        minHeight: 140,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          borderColor: alpha(color, 0.25),
          transform: 'translateY(-2px)',
          boxShadow: `0 8px 24px -8px ${alpha(color, 0.12)}`,
        },
        transition: 'all 0.25s ease',
      }}
    >
      {/* Top row: title + icon */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Typography
          sx={{
            color: 'text.secondary',
            fontWeight: 500,
            fontSize: '0.8rem',
          }}
        >
          {title}
        </Typography>
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: alpha(color, 0.1),
            color: color,
            '& .MuiSvgIcon-root': { fontSize: 18 },
          }}
        >
          {icon}
        </Box>
      </Box>

      {/* Value */}
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: '1.5rem',
          lineHeight: 1,
          mt: 1.5,
          color: 'text.primary',
        }}
      >
        {value}
      </Typography>

      {/* Trend - always takes space for consistent height */}
      <Box sx={{ mt: 1.5, minHeight: 20, display: 'flex', alignItems: 'center' }}>
        {trend !== undefined ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {trend >= 0 ? (
              <TrendingUp sx={{ fontSize: 14, color: '#059669' }} />
            ) : (
              <TrendingDown sx={{ fontSize: 14, color: '#dc2626' }} />
            )}
            <Typography sx={{ fontSize: '0.8rem', fontWeight: 600, color: trend >= 0 ? '#059669' : '#dc2626' }}>
              {trend >= 0 ? '+' : ''}{trend}%
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
              vs last month
            </Typography>
          </Box>
        ) : (
          <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>No change</Typography>
        )}
      </Box>
    </Paper>
  )
}

export default KPICard
