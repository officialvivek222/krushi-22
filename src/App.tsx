import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { BillsPage } from './pages/BillsPage';
import { BillDetailPage } from './pages/BillDetailPage';
import { StockPage } from './pages/StockPage';
import { PurchaseListPage } from './pages/PurchaseListPage';
import { UdhariPage } from './pages/UdhariPage';
import { CustomerLedgerPage } from './pages/CustomerLedgerPage';
import { RecordPaymentPage } from './pages/RecordPaymentPage';
import { WhatsAppPage } from './pages/WhatsAppPage';
import { ReportsPage } from './pages/ReportsPage';
import { AlertsPage } from './pages/AlertsPage';
import { SettingsPage } from './pages/SettingsPage';

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isLoggedIn } = useApp();
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function AppRoutes() {
  const { isLoggedIn } = useApp();

  return (
    <Routes>
      <Route
        path="/login"
        element={isLoggedIn ? <Navigate to="/home" replace /> : <LoginPage />}
      />
      <Route
        path="/home"
        element={
          <RequireAuth>
            <HomePage />
          </RequireAuth>
        }
      />
      <Route
        path="/bills"
        element={
          <RequireAuth>
            <BillsPage />
          </RequireAuth>
        }
      />
      <Route
        path="/bills/:billId"
        element={
          <RequireAuth>
            <BillDetailPage />
          </RequireAuth>
        }
      />
      <Route
        path="/stock"
        element={
          <RequireAuth>
            <StockPage />
          </RequireAuth>
        }
      />
      <Route
        path="/purchase-list"
        element={
          <RequireAuth>
            <PurchaseListPage />
          </RequireAuth>
        }
      />
      <Route
        path="/udhari"
        element={
          <RequireAuth>
            <UdhariPage />
          </RequireAuth>
        }
      />
      <Route
        path="/udhari/:customerId"
        element={
          <RequireAuth>
            <CustomerLedgerPage />
          </RequireAuth>
        }
      />
      <Route
        path="/payments/record"
        element={
          <RequireAuth>
            <RecordPaymentPage />
          </RequireAuth>
        }
      />
      <Route
        path="/whatsapp"
        element={
          <RequireAuth>
            <WhatsAppPage />
          </RequireAuth>
        }
      />
      <Route
        path="/reports"
        element={
          <RequireAuth>
            <ReportsPage />
          </RequireAuth>
        }
      />
      <Route
        path="/alerts"
        element={
          <RequireAuth>
            <AlertsPage />
          </RequireAuth>
        }
      />
      <Route
        path="/settings"
        element={
          <RequireAuth>
            <SettingsPage />
          </RequireAuth>
        }
      />
      <Route
        path="*"
        element={<Navigate to={isLoggedIn ? '/home' : '/login'} replace />}
      />
    </Routes>
  );
}

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
