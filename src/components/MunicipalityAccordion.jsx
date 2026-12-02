import { useState } from 'react';

export default function MunicipalityAccordion({ municipality, defaultExpanded = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const availableCount = municipality.folders.filter((f) => f.available && f.link).length;

  return (
    <section
      className={`tp-muni-card ${municipality.status === 'pendiente' ? 'tp-muni-card--pending' : ''}`}
      aria-labelledby={`muni-title-${municipality.id}`}
    >
      <button
        type="button"
        className="tp-muni-card__toggle"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-controls={`muni-panel-${municipality.id}`}
      >
        <div className="tp-muni-card__heading">
          <i className="fas fa-city tp-muni-card__city-icon" aria-hidden="true"></i>
          <div>
            <h2 id={`muni-title-${municipality.id}`} className="tp-muni-card__title">
              {municipality.name}
            </h2>
            <span className="tp-muni-card__meta">
              {availableCount} de {municipality.folders.length} carpetas habilitadas
            </span>
          </div>
        </div>

        <div className="tp-muni-card__right">
          <span
            className={`tp-status-pill ${
              municipality.status === 'activo'
                ? 'tp-status-pill--active'
                : 'tp-status-pill--pending'
            }`}
          >
            {municipality.status === 'activo' ? 'Enlaces activos' : 'Estructura lista / Pendiente'}
          </span>
          <i
            className={`fas fa-chevron-${expanded ? 'up' : 'down'} tp-muni-card__chevron`}
            aria-hidden="true"
          ></i>
        </div>
      </button>

      {expanded && (
        <div id={`muni-panel-${municipality.id}`} className="tp-muni-card__body">
          <div className="tp-muni-folders-grid">
            {municipality.folders.map((folder) => {
              const hasLink = Boolean(folder.link && folder.available);

              return (
                <div
                  key={folder.id}
                  className={`tp-folder-item ${!hasLink ? 'tp-folder-item--disabled' : ''}`}
                >
                  <div className="tp-folder-item__info">
                    <i className={`${folder.icon || 'fas fa-folder'} tp-folder-item__icon`} aria-hidden="true"></i>
                    <div>
                      <p className="tp-folder-item__label">
                        {folder.displayLabel || folder.name}
                      </p>
                      <small className="tp-folder-item__raw">{folder.name}</small>
                    </div>
                  </div>

                  {hasLink ? (
                    <a
                      href={folder.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tp-btn tp-btn--primary tp-btn--sm"
                    >
                      <i className="fas fa-external-link-alt" aria-hidden="true"></i>
                      <span>Abrir</span>
                    </a>
                  ) : (
                    <span className="tp-folder-item__pending-tag">Por asignar link</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
