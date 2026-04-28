import { Navigate, Route, Routes } from 'react-router-dom';
import RouteGuard from './components/RouteGuard';
import HeadAdminLoginPage from './pages/head-admin/HeadAdminLoginPage';
import GoogleLoginPage from './pages/admin/GoogleLoginPage';
import HeadAdminDashboardPage from './pages/head-admin/HeadAdminDashboardPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import ManagerDashboardPage from './pages/manager/ManagerDashboardPage';
import ProtectedHeadAdminPage from './pages/head-admin/ProtectedHeadAdminPage';
import ProtectedAdminPage from './pages/admin/ProtectedAdminPage';
import ProtectedManagerPage from './pages/manager/ProtectedManagerPage';

export default function App() {
  return (
    <Routes>
      <Route path="/login/head-admin" element={<HeadAdminLoginPage />} />
      <Route path="/login/google" element={<GoogleLoginPage />} />

      <Route
        path="/head-admin/dashboard"
        element={
          <RouteGuard allowRoles={['HeadAdmin']}>
            <HeadAdminDashboardPage />
          </RouteGuard>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <RouteGuard allowRoles={['Admin']}>
            <AdminDashboardPage />
          </RouteGuard>
        }
      />
      <Route
        path="/manager/dashboard"
        element={
          <RouteGuard allowRoles={['Manager']}>
            <ManagerDashboardPage />
          </RouteGuard>
        }
      />

      <Route
        path="/head-admin/protected"
        element={
          <RouteGuard allowRoles={['HeadAdmin']}>
            <ProtectedHeadAdminPage />
          </RouteGuard>
        }
      />
      <Route
        path="/admin/protected"
        element={
          <RouteGuard allowRoles={['Admin']}>
            <ProtectedAdminPage />
          </RouteGuard>
        }
      />
      <Route
        path="/manager/protected"
        element={
          <RouteGuard allowRoles={['Manager']}>
            <ProtectedManagerPage />
          </RouteGuard>
        }
      />

      <Route path="*" element={<Navigate to="/login/head-admin" replace />} />
    </Routes>
  );
}
