// Admin SPA, mounted at /admin (lazy-loaded by main.tsx so react-router stays out
// of the public bundle). Static site: no backend — the admin reads/writes content
// in the browser (localStorage) and is gated by a code-level login.
import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { AdminAuthProvider } from './AdminAuthContext';
import { AdminRepoProvider } from './AdminRepoContext';
import { ToastProvider } from './ToastContext';
import RequireAuth from './RequireAuth';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ProjectsManagerPage from './pages/ProjectsManagerPage';
import ProjectEditorPage from './pages/ProjectEditorPage';
import SectionEditorPage from './pages/SectionEditorPage';

export default function AdminApp() {
  useEffect(() => {
    document.title = 'QQSUDA Admin';
  }, []);

  return (
    <BrowserRouter basename="/admin">
      <ToastProvider>
        <AdminAuthProvider>
          <AdminRepoProvider>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route element={<RequireAuth />}>
                <Route index element={<DashboardPage />} />
                <Route path="projects" element={<ProjectsManagerPage />} />
                <Route path="projects/new" element={<ProjectEditorPage />} />
                <Route path="projects/:id" element={<ProjectEditorPage />} />
                <Route path="sections/:key" element={<SectionEditorPage />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AdminRepoProvider>
        </AdminAuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
