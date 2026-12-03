import { useModules } from '../../context/ModulesContext';
import { useAuth } from '../../context/AuthContext';

export default function Header({ isSidebarOpen, onToggleSidebar, onOpenSearch }) {
  const { portalData } = useModules();
  const { user, isSupabaseConfigured, signOut } = useAuth();
  const { company } = portalData;

  const handleSupportClick = () => {
    const supportMessage = `Hola, necesito soporte con la aplicación de Gestión Administrativa ${company.name}.`;
    const whatsappUrl = `https://wa.me/573052926015?text=${encodeURIComponent(supportMessage)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <header className="tp-header" role="banner">
      <div className="tp-header__left">
        <button
          type="button"
          className="tp-header__menu-btn"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? 'Cerrar menú lateral' : 'Abrir menú lateral'}
          aria-expanded={isSidebarOpen}
        >
          <i className={`fas ${isSidebarOpen ? 'fa-times' : 'fa-bars'}`} aria-hidden="true"></i>
        </button>

        <img
          src={company.logoUrl}
          alt={`Logo ${company.name}`}
          className="tp-header__logo"
        />

        <h1 className="tp-header__title">
          Gestión Administrativa {company.name}
        </h1>
      </div>

      <div className="tp-header__actions">
        <button
          type="button"
          className="tp-header__search-trigger"
          onClick={onOpenSearch}
          aria-label="Buscar módulos, sub-módulos o municipios (Ctrl + K)"
        >
          <i className="fas fa-search" aria-hidden="true"></i>
          <span>Buscar...</span>
          <kbd className="tp-kbd">Ctrl K</kbd>
        </button>

        {company.sstPortalUrl && (
          <a
            href={company.sstPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tp-btn tp-btn--secondary"
          >
            <i className="fas fa-hard-hat" aria-hidden="true"></i>
            <span>Portal SST</span>
          </a>
        )}

        <button
          type="button"
          className="tp-btn tp-btn--primary"
          onClick={handleSupportClick}
          aria-label="Contactar soporte técnico"
        >
          <i className="fas fa-headset" aria-hidden="true"></i>
          <span>Soporte</span>
        </button>

        {isSupabaseConfigured && user && (
          <button
            type="button"
            className="tp-btn tp-btn--ghost"
            onClick={signOut}
            title={`Sesión: ${user.email}`}
            aria-label="Cerrar sesión"
          >
            <i className="fas fa-sign-out-alt" aria-hidden="true"></i>
            <span>Salir</span>
          </button>
        )}
      </div>
    </header>
  );
}
