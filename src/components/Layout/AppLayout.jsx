import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Breadcrumbs from './Breadcrumbs';

export default function AppLayout({ onOpenSearch }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="app-shell">
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {isSidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      <div className="app-main-wrapper">
        <Header
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={toggleSidebar}
          onOpenSearch={onOpenSearch}
        />

        <main className="app-content" id="main-content" tabIndex="-1">
          <Breadcrumbs />
          <Outlet />
        </main>

        <footer
          style={{
            margin: '25px 28px 18px',
            paddingTop: '15px',
            borderTop: '1px solid #f1f5f9',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <span style={{ fontSize: '11px', color: '#64748b', fontWeight: '500' }}>
            Powered by
          </span>
          <img
            src="https://static.wixstatic.com/media/d0ce54_c999d1aa9976438a98b0f5b2157b7adc~mv2.png"
            alt="Logo Desarrollador"
            style={{ height: '24px', objectFit: 'contain' }}
          />
        </footer>
      </div>
    </div>
  );
}
