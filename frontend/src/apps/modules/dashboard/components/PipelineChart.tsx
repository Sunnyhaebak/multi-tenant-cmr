import { Paper, Typography, Box } from '@mui/material'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { PipelineStageData } from '../../../shared/types'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

interface PipelineChartProps {
  data: PipelineStageData[]
}

const stageLabels: Record<string, string> = {
  LEAD: 'Lead',
  QUALIFIED: 'Qualified',
  PROPOSAL: 'Proposal',
  NEGOTIATION: 'Negotiation',
  CLOSED_WON: 'Won',
  CLOSED_LOST: 'Lost',
}

const stageColors = ['#94a3b8', '#6366f1', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444']

export const PipelineChart = ({ data }: PipelineChartProps) => {
  const chartData = {
    labels: data.map(d => stageLabels[d.stage] || d.stage),
    datasets: [
      {
        label: 'Deals',
        data: data.map(d => d.count),
        backgroundColor: stageColors,
        borderRadius: 8,
        borderSkipped: false as const,
        maxBarThickness: 44,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      tooltip: { callbacks: { afterLabel: (ctx: any) => `Value: $${data[ctx.dataIndex]?.totalValue.toLocaleString()}` } },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 2, font: { size: 11 }, color: '#a8a29e' },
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
        Sales Pipeline
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
        Deals by stage
      </Typography>
      <Box sx={{ height: 220 }}>
        <Bar data={chartData} options={options} />
      </Box>
    </Paper>
  )
}

export default PipelineChart
