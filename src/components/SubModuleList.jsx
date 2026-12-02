import { Link } from 'react-router-dom';

const TYPE_LABELS = {
  drive: { label: 'Drive', icon: 'fab fa-google-drive' },
  sheets: { label: 'Sheets', icon: 'fas fa-table' },
  script: { label: 'App Script', icon: 'fas fa-cogs' },
  interno: { label: 'Módulo', icon: 'fas fa-compass' },
  externo: { label: 'Enlace', icon: 'fas fa-external-link-alt' }
};

export default function SubModuleList({ subModules = [] }) {
  if (!subModules.length) {
    return <p className="tp-empty-text">No hay sub-módulos registrados.</p>;
  }

  return (
    <ul className="tp-sublist">
      {subModules.map((sub) => {
        const isInternalRoute = sub.link.startsWith('/');
        const badge = TYPE_LABELS[sub.type] || TYPE_LABELS.externo;

        return (
          <li key={sub.id || sub.name} className="tp-sublist__item">
            {isInternalRoute ? (
              <Link to={sub.link} className="tp-sublist__link">
                <i className={`${sub.icon || 'fas fa-link'} tp-sublist__icon`} aria-hidden="true"></i>
                <span className="tp-sublist__name">{sub.name}</span>
                <span className={`tp-badge tp-badge--${sub.type || 'externo'}`}>
                  <i className={badge.icon} aria-hidden="true"></i>
                  {badge.label}
                </span>
              </Link>
            ) : (
              <a
                href={sub.link}
                target="_blank"
                rel="noopener noreferrer"
                className="tp-sublist__link"
              >
                <i className={`${sub.icon || 'fas fa-link'} tp-sublist__icon`} aria-hidden="true"></i>
                <span className="tp-sublist__name">{sub.name}</span>
                <span className={`tp-badge tp-badge--${sub.type || 'externo'}`}>
                  <i className={badge.icon} aria-hidden="true"></i>
                  {badge.label}
                </span>
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
