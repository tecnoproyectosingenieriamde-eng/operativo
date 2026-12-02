import { NavLink } from 'react-router-dom';
import { useModules } from '../../context/ModulesContext';

export default function Sidebar({ isOpen, onClose }) {
  const { portalData } = useModules();
  const { company, modules, municipalities } = portalData;

  const activeMunicipalitiesCount = municipalities.filter((m) => m.status === 'activo').length;

  const handleNavClick = () => {
    if (window.innerWidth <= 900) {
      onClose();
    }
  };

  return (
    <aside
      className={`tp-sidebar ${isOpen ? 'tp-sidebar--open' : ''}`}
      aria-label="Navegación principal de módulos"
    >
      <div className="tp-sidebar__brand">
        <span className="tp-sidebar__badge">PORTAL CORPORATIVO</span>
        <h2 className="tp-sidebar__title">{company.shortName}</h2>
      </div>

      <nav className="tp-sidebar__nav">
        <NavLink
          to="/"
          end
          onClick={handleNavClick}
          className={({ isActive }) =>
            `tp-sidebar__link ${isActive ? 'tp-sidebar__link--active' : ''}`
          }
        >
          <i className="fas fa-th-large" aria-hidden="true"></i>
          <span>Dashboard General</span>
        </NavLink>

        {modules.map((mod) => (
          <NavLink
            key={mod.id}
            to={`/modulo/${mod.id}`}
            onClick={handleNavClick}
            className={({ isActive }) =>
              `tp-sidebar__link ${isActive ? 'tp-sidebar__link--active' : ''}`
            }
          >
            <i className={mod.icon || 'fas fa-folder'} aria-hidden="true"></i>
            <span>{mod.name}</span>
            <span className="tp-sidebar__count">{mod.subModules?.length || 0}</span>
          </NavLink>
        ))}

        {/* Pestaña dedicada solicitada: Información por Municipio */}
        <NavLink
          to="/municipios"
          onClick={handleNavClick}
          className={({ isActive }) =>
            `tp-sidebar__link ${isActive ? 'tp-sidebar__link--active' : ''}`
          }
        >
          <i className="fas fa-map-marked-alt" aria-hidden="true"></i>
          <span>Información por Municipio</span>
          <span className="tp-sidebar__count" title="Municipios con enlaces activos">
            {activeMunicipalitiesCount}/{municipalities.length}
          </span>
        </NavLink>

        <NavLink
          to="/cap-canta-gallo"
          onClick={handleNavClick}
          className={({ isActive }) =>
            `tp-sidebar__link ${isActive ? 'tp-sidebar__link--active' : ''}`
          }
        >
          <i className="fas fa-folder-open" aria-hidden="true"></i>
          <span>CAP CANTA GALLO</span>
        </NavLink>

        <div className="tp-sidebar__divider" role="separator"></div>

        <NavLink
          to="/admin"
          onClick={handleNavClick}
          className={({ isActive }) =>
            `tp-sidebar__link ${isActive ? 'tp-sidebar__link--active' : ''}`
          }
        >
          <i className="fas fa-sliders-h" aria-hidden="true"></i>
          <span>Agregar Municipios</span>
        </NavLink>
      </nav>
    </aside>
  );
}
