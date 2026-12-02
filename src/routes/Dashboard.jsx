import { Link } from 'react-router-dom';
import { useModules } from '../context/ModulesContext';
import ModuleCard from '../components/ModuleCard';

export default function Dashboard({ onOpenSearch }) {
  const { portalData, lastSyncMessage } = useModules();
  const { modules, municipalities } = portalData;

  const activeMunicipalities = municipalities.filter((m) => m.status === 'activo').length;

  return (
    <div className="tp-page">
      <div className="tp-page__top">
        <div>
          <h1 className="tp-page__title">Módulos Disponibles</h1>
          <p className="tp-page__subtitle">
            Acceso centralizado a Contabilidad, Administrativo e Información por Municipio.
            {lastSyncMessage ? ` (${lastSyncMessage})` : ''}
          </p>
        </div>

        <button
          type="button"
          className="tp-btn tp-btn--outline"
          onClick={onOpenSearch}
        >
          <i className="fas fa-search" aria-hidden="true"></i>
          <span>Búsqueda rápida (Ctrl + K)</span>
        </button>
      </div>

      <section aria-label="Módulos principales" className="tp-modules-grid">
        {modules.map((mod) => (
          <ModuleCard key={mod.id} module={mod} />
        ))}

        {/* Tarjeta destacada de Información por Municipio en el Dashboard */}
        <article
          className="tp-card tp-card--highlight"
          style={{ '--card-accent': '#0d6efd' }}
        >
          <div className="tp-card__header">
            <div className="tp-card__icon-box" aria-hidden="true">
              <i className="fas fa-map-marked-alt"></i>
            </div>
            <div>
              <h2 className="tp-card__title">Información por Municipio</h2>
              <p className="tp-card__desc">
                Subcarpetas por municipio: Comunicados/oficios/actas, Documentos, Informes y
                Soportes de Radicado.
              </p>
            </div>
          </div>

          <div className="tp-muni-summary">
            <div className="tp-muni-summary__stat">
              <strong>{activeMunicipalities}</strong>
              <span>Municipios con enlaces listos</span>
            </div>
            <div className="tp-muni-summary__stat">
              <strong>{municipalities.length}</strong>
              <span>Municipios estructurados</span>
            </div>
          </div>

          <div className="tp-card__actions">
            <Link to="/municipios" className="tp-btn tp-btn--primary tp-btn--block">
              <i className="fas fa-folder-tree" aria-hidden="true"></i>
              <span>Abrir Información por Municipio</span>
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
