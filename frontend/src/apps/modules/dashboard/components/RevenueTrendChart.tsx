import { Paper, Typography, Box } from '@mui/material'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { RevenueTrendData } from '../../../shared/types'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

interface RevenueTrendChartProps {
  data: RevenueTrendData[]
}

export const RevenueTrendChart = ({ data }: RevenueTrendChartProps) => {
  const chartData = {
    labels: data.map(d => {
      const [year, month] = d.month.split('-')
      return new Date(Number(year), Number(month) - 1).toLocaleString('default', { month: 'short' })
    }),
    datasets: [
      {
        label: 'Revenue',
        data: data.map(d => d.revenue),
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.06)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#6366f1',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        borderWidth: 2.5,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        callbacks: { label: (context: any) => `Revenue: $${(context.parsed?.y ?? 0).toLocaleString()}` },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ticks: { callback: (value: any) => `$${Number(value) / 1000}k`, font: { size: 11 }, color: '#a8a29e' },
        grid: { color: '#f5f5f4', drawBorder: false },
        border: { display: false },
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 11, weight: 500 as const }, color: '#78716c' },
        border: { display: false },
      },
    },
  }

  return (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Typography sx={{ fontWeight: 600, fontSize: '0.95rem', mb: 0.25 }}>
        Revenue Trend
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
        Monthly closed revenue
      </Typography>
      <Box sx={{ height: 220 }}>
        <Line data={chartData} options={options} />
      </Box>
    </Paper>
  )
}

export default RevenueTrendChart
