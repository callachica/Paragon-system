import { Navigate, useLocation } from 'react-router-dom';

function getSession() {
  try {
    const raw = localStorage.getItem('session');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function RouteGuard({ allowRoles, children }) {
  const location = useLocation();
  const session = getSession();

  if (!session) {
    return <Navigate to="/login/head-admin" state={{ from: location.pathname }} replace />;
  }

  if (!allowRoles.includes(session.role)) {
    if (session.role === 'HeadAdmin') return <Navigate to="/head-admin/dashboard" replace />;
    if (session.role === 'Admin') return <Navigate to="/admin/dashboard" replace />;
    if (session.role === 'Manager') return <Navigate to="/manager/dashboard" replace />;
    return <Navigate to="/login/head-admin" replace />;
  }

  return children;
}
