import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { ModulesProvider } from './context/ModulesContext';

// Importación ordenada de estilos modulares sin TailwindCSS
import './styles/variables.css';
import './styles/global.css';
import './styles/layout.css';
import './styles/header.css';
import './styles/sidebar.css';
import './styles/module-card.css';
import './styles/search.css';
import './styles/cap-canta-gallo.css';
import './styles/admin.css';

// Registro de Service Worker para capacidades PWA y respaldo offline
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.error('No se pudo registrar el Service Worker:', err);
    });
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ModulesProvider>
          <App />
        </ModulesProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
