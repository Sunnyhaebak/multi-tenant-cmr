import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Dialog,
  DialogContent,
  TextField,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
  InputAdornment,
  Chip,
  Divider,
} from '@mui/material'
import { Search, People, Business, Handshake, Event } from '@mui/icons-material'
import { useAppSelector } from '../store/hooks'
import { selectContacts } from '../slices/contactsSlice'
import { selectCompanies } from '../slices/companiesSlice'
import { selectDeals } from '../slices/dealsSlice'

interface SearchDialogProps {
  open: boolean
  onClose: () => void
}

interface SearchResult {
  id: string
  title: string
  subtitle: string
  type: 'contact' | 'company' | 'deal'
  path: string
}

export const SearchDialog = ({ open, onClose }: SearchDialogProps) => {
  const navigate = useNavigate()
  const contacts = useAppSelector(selectContacts)
  const companies = useAppSelector(selectCompanies)
  const deals = useAppSelector(selectDeals)

  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])

  const search = useCallback(
    (q: string) => {
      if (!q.trim()) {
        setResults([])
        return
      }
      const lower = q.toLowerCase()
      const matched: SearchResult[] = []

      // Search contacts
      contacts.forEach(c => {
        if (
          `${c.firstName} ${c.lastName}`.toLowerCase().includes(lower) ||
          c.email.toLowerCase().includes(lower)
        ) {
          matched.push({
            id: c.id,
            title: `${c.firstName} ${c.lastName}`,
            subtitle: c.email,
            type: 'contact',
            path: `/contacts/${c.id}`,
          })
        }
      })

      // Search companies
      companies.forEach(c => {
        if (c.name.toLowerCase().includes(lower) || c.domain?.toLowerCase().includes(lower)) {
          matched.push({
            id: c.id,
            title: c.name,
            subtitle: c.industry || c.domain || '',
            type: 'company',
            path: `/companies/${c.id}`,
          })
        }
      })

      // Search deals
      deals.forEach(d => {
        if (d.title.toLowerCase().includes(lower) || d.companyName?.toLowerCase().includes(lower)) {
          matched.push({
            id: d.id,
            title: d.title,
            subtitle: `$${d.amount.toLocaleString()} · ${d.stage.replace('_', ' ')}`,
            type: 'deal',
            path: `/deals/${d.id}`,
          })
        }
      })

      setResults(matched.slice(0, 8))
    },
    [contacts, companies, deals],
  )

  useEffect(() => {
    search(query)
  }, [query, search])

  useEffect(() => {
    if (!open) {
      setQuery('')
      setResults([])
    }
  }, [open])

  const handleSelect = (path: string) => {
    navigate(path)
    onClose()
  }

  const typeIcon = {
    contact: <People fontSize="small" />,
    company: <Business fontSize="small" />,
    deal: <Handshake fontSize="small" />,
  }

  const typeColor = {
    contact: '#6366f1',
    company: '#8b5cf6',
    deal: '#f59e0b',
  }

  // Quick links shown when no query
  const quickLinks = [
    { label: 'Contacts', path: '/contacts', icon: <People fontSize="small" /> },
    { label: 'Companies', path: '/companies', icon: <Business fontSize="small" /> },
    { label: 'Deals', path: '/deals', icon: <Handshake fontSize="small" /> },
    { label: 'Activities', path: '/activities', icon: <Event fontSize="small" /> },
  ]

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '16px',
          mt: '10vh',
          alignSelf: 'flex-start',
          overflow: 'hidden',
        },
      }}
    >
      <DialogContent sx={{ p: 0 }}>
        {/* Search Input */}
        <TextField
          fullWidth
          autoFocus
          placeholder="Search contacts, companies, deals..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          variant="standard"
          InputProps={{
            disableUnderline: true,
            startAdornment: (
              <InputAdornment position="start" sx={{ ml: 1 }}>
                <Search sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            ),
            sx: { px: 2, py: 2, fontSize: '1rem' },
          }}
        />
        <Divider />

        {/* Results or Quick Links */}
        <Box sx={{ maxHeight: 360, overflow: 'auto', py: 1 }}>
          {query && results.length === 0 && (
            <Box sx={{ py: 4, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                No results found for &ldquo;{query}&rdquo;
              </Typography>
            </Box>
          )}

          {query && results.length > 0 && (
            <List disablePadding>
              {results.map(result => (
                <ListItem key={`${result.type}-${result.id}`} disablePadding>
                  <ListItemButton onClick={() => handleSelect(result.path)} sx={{ px: 2.5, py: 1.2 }}>
                    <ListItemIcon sx={{ minWidth: 36, color: typeColor[result.type] }}>
                      {typeIcon[result.type]}
                    </ListItemIcon>
                    <ListItemText
                      primary={result.title}
                      secondary={result.subtitle}
                      primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 500 }}
                      secondaryTypographyProps={{ fontSize: '0.8rem' }}
                    />
                    <Chip
                      label={result.type}
                      size="small"
                      sx={{
                        fontSize: '0.7rem',
                        height: 22,
                        bgcolor: `${typeColor[result.type]}14`,
                        color: typeColor[result.type],
                        fontWeight: 600,
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          )}

          {!query && (
            <>
              <Typography sx={{ px: 2.5, py: 1, fontSize: '0.8rem', color: 'text.secondary', fontWeight: 500 }}>
                Quick links
              </Typography>
              <List disablePadding>
                {quickLinks.map(link => (
                  <ListItem key={link.path} disablePadding>
                    <ListItemButton onClick={() => handleSelect(link.path)} sx={{ px: 2.5, py: 1 }}>
                      <ListItemIcon sx={{ minWidth: 36, color: 'text.secondary' }}>
                        {link.icon}
                      </ListItemIcon>
                      <ListItemText
                        primary={link.label}
                        primaryTypographyProps={{ fontSize: '0.875rem' }}
                      />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </>
          )}
        </Box>

        {/* Footer hint */}
        <Divider />
        <Box sx={{ px: 2.5, py: 1.5, display: 'flex', gap: 2 }}>
          <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
            <kbd style={{ padding: '2px 5px', borderRadius: 4, background: '#f5f5f4', border: '1px solid #e7e5e4', fontSize: '0.7rem' }}>↵</kbd> to select
          </Typography>
          <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
            <kbd style={{ padding: '2px 5px', borderRadius: 4, background: '#f5f5f4', border: '1px solid #e7e5e4', fontSize: '0.7rem' }}>esc</kbd> to close
          </Typography>
        </Box>
      </DialogContent>
    </Dialog>
  )
}

export default SearchDialog
