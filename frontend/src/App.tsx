import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { theme } from './theme'
import { Layout } from './apps/shared/components/Layout'
import { ProtectedRoute } from './apps/modules/auth/ProtectedRoute'
import { LoginPage } from './apps/modules/auth/LoginPage'
import { RegisterPage } from './apps/modules/auth/RegisterPage'
import { DashboardPage } from './apps/modules/dashboard/DashboardPage'
import { ContactsListPage } from './apps/modules/contacts/ContactsListPage'
import { ContactFormPage } from './apps/modules/contacts/ContactFormPage'
import { ContactDetailPage } from './apps/modules/contacts/ContactDetailPage'
import { CompaniesListPage } from './apps/modules/companies/CompaniesListPage'
import { CompanyFormPage } from './apps/modules/companies/CompanyFormPage'
import { CompanyDetailPage } from './apps/modules/companies/CompanyDetailPage'
import { DealsPage } from './apps/modules/deals/DealsPage'
import { DealFormPage } from './apps/modules/deals/DealFormPage'
import { ActivitiesPage } from './apps/modules/activities/ActivitiesPage'
import { SettingsPage } from './apps/modules/settings/SettingsPage'
import { UserRole } from './apps/shared/types'

export const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes */}
          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<DashboardPage />} />

            {/* Contacts */}
            <Route path="/contacts" element={<ContactsListPage />} />
            <Route path="/contacts/new" element={<ContactFormPage />} />
            <Route path="/contacts/:id" element={<ContactDetailPage />} />
            <Route path="/contacts/:id/edit" element={<ContactFormPage />} />

            {/* Companies */}
            <Route path="/companies" element={<CompaniesListPage />} />
            <Route path="/companies/new" element={<CompanyFormPage />} />
            <Route path="/companies/:id" element={<CompanyDetailPage />} />
            <Route path="/companies/:id/edit" element={<CompanyFormPage />} />

            {/* Deals */}
            <Route path="/deals" element={<DealsPage />} />
            <Route path="/deals/new" element={<DealFormPage />} />
            <Route path="/deals/:id" element={<DealFormPage />} />

            {/* Activities */}
            <Route path="/activities" element={<ActivitiesPage />} />

            {/* Settings - Admin/Manager only for team tab, but page accessible to all */}
            <Route path="/settings" element={<SettingsPage />} />
          </Route>

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
