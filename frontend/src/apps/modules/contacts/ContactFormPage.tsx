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
  Alert,
} from '@mui/material'
import { ArrowBack, Save } from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../shared/store/hooks'
import {
  createContactThunk,
  updateContactThunk,
  fetchContactByIdThunk,
  selectSelectedContact,
} from '../../shared/slices/contactsSlice'
import { showSuccess, showError } from '../../shared/slices/notificationSlice'
import { ContactStatus, ContactSource, ContactCreateDTO } from '../../shared/types'

export const ContactFormPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const isEditMode = !!id
  const existingContact = useAppSelector(selectSelectedContact)

  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<ContactCreateDTO>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    title: '',
    status: ContactStatus.NEW,
    source: ContactSource.WEBSITE,
    companyId: '',
    notes: '',
    tags: [],
  })

  useEffect(() => {
    if (isEditMode && id) {
      dispatch(fetchContactByIdThunk(id))
    }
  }, [dispatch, id, isEditMode])

  useEffect(() => {
    if (isEditMode && existingContact) {
      setForm({
        firstName: existingContact.firstName,
        lastName: existingContact.lastName,
        email: existingContact.email,
        phone: existingContact.phone || '',
        title: existingContact.title || '',
        status: existingContact.status,
        source: existingContact.source,
        companyId: existingContact.companyId || '',
        notes: existingContact.notes || '',
        tags: existingContact.tags || [],
      })
    }
  }, [existingContact, isEditMode])

  const handleChange = (field: keyof ContactCreateDTO) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (isEditMode && id) {
        await dispatch(updateContactThunk({ id, dto: form })).unwrap()
        dispatch(showSuccess('Contact updated successfully'))
      } else {
        await dispatch(createContactThunk(form)).unwrap()
        dispatch(showSuccess('Contact created successfully'))
      }
      navigate('/contacts')
    } catch (error) {
      dispatch(showError(error as string || 'Failed to save contact'))
    } finally {
      setLoading(false)
    }
  }

  const isValid = form.firstName && form.lastName && form.email

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
      <Button startIcon={<ArrowBack />} onClick={() => navigate('/contacts')} sx={{ mb: 2 }}>
        Back to Contacts
      </Button>

      <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          {isEditMode ? 'Edit Contact' : 'New Contact'}
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="First Name"
                value={form.firstName}
                onChange={handleChange('firstName')}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Last Name"
                value={form.lastName}
                onChange={handleChange('lastName')}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={form.email}
                onChange={handleChange('email')}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone"
                value={form.phone}
                onChange={handleChange('phone')}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Job Title"
                value={form.title}
                onChange={handleChange('title')}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Status"
                value={form.status}
                onChange={handleChange('status')}
              >
                {Object.values(ContactStatus).map(status => (
                  <MenuItem key={status} value={status}>
                    {status}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Source"
                value={form.source}
                onChange={handleChange('source')}
              >
                {Object.values(ContactSource).map(source => (
                  <MenuItem key={source} value={source}>
                    {source.replace('_', ' ')}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Notes"
                value={form.notes}
                onChange={handleChange('notes')}
                multiline
                rows={3}
              />
            </Grid>
          </Grid>

          <Box sx={{ display: 'flex', gap: 2, mt: 4, justifyContent: 'flex-end' }}>
            <Button variant="outlined" onClick={() => navigate('/contacts')}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <Save />}
              disabled={!isValid || loading}
            >
              {isEditMode ? 'Update Contact' : 'Create Contact'}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  )
}

export default ContactFormPage
