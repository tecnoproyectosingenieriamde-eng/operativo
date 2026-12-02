import { Link } from 'react-router-dom';
import SubModuleList from './SubModuleList';

export default function ModuleCard({ module, maxVisibleSubModules = 5 }) {
  const isExternal = module.link.startsWith('http');
  const visibleSubs = (module.subModules || []).slice(0, maxVisibleSubModules);
  const remainingCount = Math.max(0, (module.subModules?.length || 0) - maxVisibleSubModules);

  return (
    <article
      className="tp-card"
      style={{ '--card-accent': module.accentColor || '#1a3c6d' }}
    >
      <div className="tp-card__header">
        <div className="tp-card__icon-box" aria-hidden="true">
          <i className={module.icon || 'fas fa-folder'}></i>
        </div>
        <div>
          <h2 className="tp-card__title">{module.name}</h2>
          <p className="tp-card__desc">{module.description}</p>
        </div>
      </div>

      <div className="tp-card__actions">
        {isExternal ? (
          <a
            href={module.link}
            target="_blank"
            rel="noopener noreferrer"
            className="tp-btn tp-btn--primary tp-btn--block"
          >
            <i className="fas fa-external-link-alt" aria-hidden="true"></i>
            <span>Abrir carpeta principal</span>
          </a>
        ) : (
          <Link to={module.link} className="tp-btn tp-btn--primary tp-btn--block">
            <i className="fas fa-arrow-right" aria-hidden="true"></i>
            <span>Acceder al módulo</span>
          </Link>
        )}

        <Link to={`/modulo/${module.id}`} className="tp-btn tp-btn--outline tp-btn--block">
          <i className="fas fa-list-ul" aria-hidden="true"></i>
          <span>Ver todos ({module.subModules?.length || 0})</span>
        </Link>
      </div>

      <div className="tp-card__submodules">
        <h3 className="tp-card__subtitle">Sub-módulos</h3>
        <SubModuleList subModules={visibleSubs} />
        {remainingCount > 0 && (
          <Link to={`/modulo/${module.id}`} className="tp-card__more-link">
            +{remainingCount} sub-módulos más en {module.name} →
          </Link>
        )}
      </div>
    </article>
  );
}
