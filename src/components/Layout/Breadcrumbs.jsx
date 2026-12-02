import { Link, useLocation } from 'react-router-dom';
import { useModules } from '../../context/ModulesContext';

export default function Breadcrumbs() {
  const location = useLocation();
  const { portalData } = useModules();
  const segments = location.pathname.split('/').filter(Boolean);

  if (segments.length === 0) {
    return (
      <nav aria-label="Ruta de navegación" className="tp-breadcrumbs">
        <span className="tp-breadcrumbs__current">Dashboard General</span>
      </nav>
    );
  }

  const crumbs = [{ label: 'Dashboard', to: '/' }];

  if (segments[0] === 'modulo' && segments[1]) {
    const foundMod = portalData.modules.find((m) => m.id === segments[1]);
    crumbs.push({
      label: foundMod ? foundMod.name : segments[1],
      to: `/modulo/${segments[1]}`
    });
    if (segments[2]) {
      const foundSub = foundMod?.subModules?.find((s) => s.id === segments[2]);
      crumbs.push({
        label: foundSub ? foundSub.name : segments[2],
        to: location.pathname
      });
    }
  } else if (segments[0] === 'municipios') {
    crumbs.push({ label: 'Información por Municipio', to: '/municipios' });
    if (segments[1]) {
      const foundMuni = portalData.municipalities.find((m) => m.id === segments[1]);
      crumbs.push({
        label: foundMuni ? foundMuni.name : segments[1],
        to: location.pathname
      });
    }
  } else if (segments[0] === 'cap-canta-gallo') {
    crumbs.push({ label: 'CAP CANTA GALLO', to: '/cap-canta-gallo' });
  } else if (segments[0] === 'admin') {
    crumbs.push({ label: 'Administrar / JSON', to: '/admin' });
  }

  return (
    <nav aria-label="Ruta de navegación" className="tp-breadcrumbs">
      {crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1;
        return (
          <span key={crumb.to} className="tp-breadcrumbs__item">
            {index > 0 && (
              <i className="fas fa-chevron-right tp-breadcrumbs__sep" aria-hidden="true"></i>
            )}
            {isLast ? (
              <span className="tp-breadcrumbs__current">{crumb.label}</span>
            ) : (
              <Link to={crumb.to} className="tp-breadcrumbs__link">
                {crumb.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
