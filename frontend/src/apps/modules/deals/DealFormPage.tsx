import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
  CircularProgress,
  Slider,
} from '@mui/material'
import { ArrowBack, Save } from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../shared/store/hooks'
import {
  createDealThunk,
  updateDealThunk,
  fetchDealByIdThunk,
  selectSelectedDeal,
} from '../../shared/slices/dealsSlice'
import { showSuccess, showError } from '../../shared/slices/notificationSlice'
import { DealStage, DealPriority, DealCreateDTO } from '../../shared/types'

export const DealFormPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const isEditMode = !!id
  const existingDeal = useAppSelector(selectSelectedDeal)

  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<DealCreateDTO>({
    title: '',
    amount: 0,
    stage: DealStage.LEAD,
    priority: DealPriority.MEDIUM,
    probability: 20,
    expectedCloseDate: '',
    description: '',
  })

  useEffect(() => {
    if (isEditMode && id) dispatch(fetchDealByIdThunk(id))
  }, [dispatch, id, isEditMode])

  useEffect(() => {
    if (isEditMode && existingDeal) {
      setForm({
        title: existingDeal.title,
        amount: existingDeal.amount,
        stage: existingDeal.stage,
        priority: existingDeal.priority,
        probability: existingDeal.probability,
        expectedCloseDate: existingDeal.expectedCloseDate || '',
        description: existingDeal.description || '',
        companyId: existingDeal.companyId,
        ownerId: existingDeal.ownerId,
      })
    }
  }, [existingDeal, isEditMode])

  const handleChange = (field: keyof DealCreateDTO) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = field === 'amount' ? Number(e.target.value) || 0 : e.target.value
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (isEditMode && id) {
        await dispatch(updateDealThunk({ id, dto: form })).unwrap()
        dispatch(showSuccess('Deal updated successfully'))
      } else {
        await dispatch(createDealThunk(form)).unwrap()
        dispatch(showSuccess('Deal created successfully'))
      }
      navigate('/deals')
    } catch (error) {
      dispatch(showError(error as string || 'Failed to save deal'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
      <Button startIcon={<ArrowBack />} onClick={() => navigate('/deals')} sx={{ mb: 2 }}>
        Back to Deals
      </Button>

      <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          {isEditMode ? 'Edit Deal' : 'New Deal'}
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField fullWidth label="Deal Title" value={form.title} onChange={handleChange('title')} required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Amount ($)" type="number" value={form.amount} onChange={handleChange('amount')} required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Expected Close Date" type="date" value={form.expectedCloseDate} onChange={handleChange('expectedCloseDate')} InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select label="Stage" value={form.stage} onChange={handleChange('stage')}>
                {Object.values(DealStage).map(stage => (
                  <MenuItem key={stage} value={stage}>{stage.replace('_', ' ')}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select label="Priority" value={form.priority} onChange={handleChange('priority')}>
                {Object.values(DealPriority).map(p => (
                  <MenuItem key={p} value={p}>{p}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2" gutterBottom>
                Probability: {form.probability}%
              </Typography>
              <Slider
                value={form.probability}
                onChange={(_, val) => setForm(prev => ({ ...prev, probability: val as number }))}
                min={0}
                max={100}
                step={5}
                marks={[
                  { value: 0, label: '0%' },
                  { value: 25, label: '25%' },
                  { value: 50, label: '50%' },
                  { value: 75, label: '75%' },
                  { value: 100, label: '100%' },
                ]}
                valueLabelDisplay="auto"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Description" value={form.description} onChange={handleChange('description')} multiline rows={3} />
            </Grid>
          </Grid>

          <Box sx={{ display: 'flex', gap: 2, mt: 4, justifyContent: 'flex-end' }}>
            <Button variant="outlined" onClick={() => navigate('/deals')}>Cancel</Button>
            <Button
              type="submit"
              variant="contained"
              startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <Save />}
              disabled={!form.title || !form.amount || loading}
            >
              {isEditMode ? 'Update Deal' : 'Create Deal'}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  )
}

export default DealFormPage
