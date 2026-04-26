import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import { SnackbarProvider } from 'notistack';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from '@context/AuthContext';
import NewLayout from '@components/NewLayout';
import ProtectedRoute from '@components/ProtectedRoute';
import LoginPage from '@pages/LoginPage';
import DashboardPage from '@pages/DashboardPage';
import IncidentsPage from '@pages/IncidentsPage';
import { CAPAPage, ObservationPage, TrainingPage, HIRAPage, AuditPage } from '@pages/OtherPages';
import { InductionsPage, SafeHoursPage, AnalyticsPage, DocumentsPage, AdminPage } from '@pages/PlaceholderPages';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const AppContent: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />}
      />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <NewLayout>
              <DashboardPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <NewLayout>
              <DashboardPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/incidents"
        element={
          <ProtectedRoute>
            <NewLayout>
              <IncidentsPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/uc-ua"
        element={
          <ProtectedRoute>
            <NewLayout>
              <ObservationPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/training"
        element={
          <ProtectedRoute>
            <NewLayout>
              <TrainingPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/trainings"
        element={
          <ProtectedRoute>
            <NewLayout>
              <TrainingPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/inductions"
        element={
          <ProtectedRoute>
            <NewLayout>
              <InductionsPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/audits"
        element={
          <ProtectedRoute>
            <NewLayout>
              <AuditPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/hira"
        element={
          <ProtectedRoute>
            <NewLayout>
              <HIRAPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/hiras"
        element={
          <ProtectedRoute>
            <NewLayout>
              <HIRAPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/safe-hours"
        element={
          <ProtectedRoute>
            <NewLayout>
              <SafeHoursPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <NewLayout>
              <AnalyticsPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/documents"
        element={
          <ProtectedRoute>
            <NewLayout>
              <DocumentsPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <NewLayout>
              <AdminPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/capas"
        element={
          <ProtectedRoute>
            <NewLayout>
              <CAPAPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/observations"
        element={
          <ProtectedRoute>
            <NewLayout>
              <ObservationPage />
            </NewLayout>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to={isAuthenticated ? '/' : '/login'} replace />} />
    </Routes>
  );
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SnackbarProvider maxSnack={3} autoHideDuration={4000}>
        <Router>
          <AuthProvider>
            <AppContent />
          </AuthProvider>
        </Router>
      </SnackbarProvider>
    </QueryClientProvider>
  );
}

export default App;
