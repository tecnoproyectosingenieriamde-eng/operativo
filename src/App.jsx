import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/Layout/AppLayout';
import ProtectedRoute from './components/ProtectedRoute';
import SearchBar from './components/SearchBar';
import Login from './routes/Login';
import Dashboard from './routes/Dashboard';
import ModulePage from './routes/ModulePage';
import MunicipalitiesPage from './routes/MunicipalitiesPage';
import CapCantaGallo from './routes/CapCantaGallo';
import AdminPanel from './routes/AdminPanel';
import NotFound from './routes/NotFound';

export default function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Atajo global Ctrl + K o Cmd + K para abrir/cerrar el buscador
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (event.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          element={
            <ProtectedRoute>
              <AppLayout onOpenSearch={() => setIsSearchOpen(true)} />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="modulo/:id" element={<ModulePage />} />
          <Route path="modulo/:id/:subId" element={<ModulePage />} />
          <Route path="municipios" element={<MunicipalitiesPage />} />
          <Route path="municipios/:municipioId" element={<MunicipalitiesPage />} />
          <Route path="cap-canta-gallo" element={<CapCantaGallo />} />
          <Route path="admin" element={<AdminPanel />} />
        </Route>

        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/cap-canta-gallo.html" element={<Navigate to="/cap-canta-gallo" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
