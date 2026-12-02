import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useModules } from '../context/ModulesContext';
import SubModuleList from '../components/SubModuleList';

export default function ModulePage() {
  const { id, subId } = useParams();
  const { portalData } = useModules();
  const [filterText, setFilterText] = useState('');

  const moduleItem = useMemo(
    () => portalData.modules.find((m) => m.id === id),
    [portalData.modules, id]
  );

  if (!moduleItem) {
    return (
      <div className="tp-page">
        <div className="tp-alert tp-alert--error">
          <h1>Módulo no encontrado</h1>
          <p>El módulo solicitado no existe o fue movido.</p>
          <Link to="/" className="tp-btn tp-btn--primary">
            Volver al Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const selectedSub = subId
    ? (moduleItem.subModules || []).find((s) => s.id === subId)
    : null;

  const filteredSubModules = (moduleItem.subModules || []).filter((sub) => {
    if (!filterText.trim()) return true;
    const q = filterText.toLowerCase();
    return (
      sub.name.toLowerCase().includes(q) ||
      (sub.description || '').toLowerCase().includes(q) ||
      (sub.tags || []).some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="tp-page">
      <div className="tp-page__top">
        <div>
          <h1 className="tp-page__title">
            <i className={moduleItem.icon} aria-hidden="true"></i> {moduleItem.name}
          </h1>
          <p className="tp-page__subtitle">{moduleItem.description}</p>
        </div>

        <div className="tp-page__top-actions">
          {moduleItem.link.startsWith('http') && (
            <a
              href={moduleItem.link}
              target="_blank"
              rel="noopener noreferrer"
              className="tp-btn tp-btn--primary"
            >
              <i className="fas fa-external-link-alt" aria-hidden="true"></i>
              <span>Carpeta principal</span>
            </a>
          )}
          <Link to="/" className="tp-btn tp-btn--outline">
            <i className="fas fa-arrow-left" aria-hidden="true"></i>
            <span>Volver al Dashboard</span>
          </Link>
        </div>
      </div>

      {selectedSub && (
        <section className="tp-detail-box" aria-label="Detalle de sub-módulo">
          <h2>{selectedSub.name}</h2>
          <p>{selectedSub.description || 'Acceso directo al recurso asignado.'}</p>
          {selectedSub.link.startsWith('/') ? (
            <Link to={selectedSub.link} className="tp-btn tp-btn--primary">
              Abrir sección
            </Link>
          ) : (
            <a
              href={selectedSub.link}
              target="_blank"
              rel="noopener noreferrer"
              className="tp-btn tp-btn--primary"
            >
              Abrir enlace en nueva pestaña
            </a>
          )}
        </section>
      )}

      <section className="tp-panel">
        <div className="tp-panel__toolbar">
          <h2 className="tp-panel__title">
            Sub-módulos ({filteredSubModules.length})
          </h2>
          <input
            type="search"
            className="tp-input"
            placeholder="Filtrar sub-módulos..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            aria-label={`Filtrar sub-módulos de ${moduleItem.name}`}
          />
        </div>

        <SubModuleList subModules={filteredSubModules} />
      </section>
    </div>
  );
}
