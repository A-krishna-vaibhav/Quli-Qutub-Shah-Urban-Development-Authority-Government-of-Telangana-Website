import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';

import './styles/fonts.css';
import './styles/tokens.css';
import './styles/global.css';

import App from './App';

// The admin is a separate, login-gated SPA at /admin — lazy-loaded so neither it
// nor react-router enter the public bundle. A plain pathname check (not a router)
// picks public vs admin, keeping the public site router-free.
const AdminApp = lazy(() => import('./admin/AdminApp'));

const isAdminPath = (): boolean => {
  const path = window.location.pathname;
  return path === '/admin' || path.startsWith('/admin/');
};

const adminFallback = (
  <div
    style={{
      minHeight: '100dvh',
      display: 'grid',
      placeItems: 'center',
      fontFamily: 'Archivo, sans-serif',
      color: '#5A4636',
    }}
  >
    Loading…
  </div>
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isAdminPath() ? <Suspense fallback={adminFallback}>{<AdminApp />}</Suspense> : <App />}
  </StrictMode>,
);
