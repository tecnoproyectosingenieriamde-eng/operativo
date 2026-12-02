import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useModules } from '../context/ModulesContext';

export default function SearchBar({ isOpen, onClose }) {
  const { portalData } = useModules();
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Debounce de 300ms en tiempo real
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim().toLowerCase());
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Enfocar input al abrir modal y limpiar al cerrar
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setQuery('');
      setDebouncedQuery('');
    }
  }, [isOpen]);

  // Aplanar módulos, sub-módulos y carpetas de municipios para búsqueda unificada
  const groupedResults = useMemo(() => {
    const modHits = [];
    const subHits = [];
    const muniHits = [];

    if (!debouncedQuery) {
      return { modHits, subHits, muniHits };
    }

    for (const mod of portalData.modules || []) {
      const modText = `${mod.name} ${mod.description || ''} ${mod.category || ''}`.toLowerCase();
      if (modText.includes(debouncedQuery)) {
        modHits.push({
          id: `mod-${mod.id}`,
          title: mod.name,
          subtitle: mod.description || 'Módulo principal',
          link: `/modulo/${mod.id}`,
          isInternal: true
        });
      }

      for (const sub of mod.subModules || []) {
        const subText = `${sub.name} ${sub.description || ''} ${(sub.tags || []).join(' ')} ${mod.name}`.toLowerCase();
        if (subText.includes(debouncedQuery)) {
          subHits.push({
            id: `sub-${mod.id}-${sub.id}`,
            title: sub.name,
            subtitle: `${mod.name} · ${sub.type || 'enlace'}`,
            link: sub.link,
            isInternal: sub.link.startsWith('/')
          });
        }
      }
    }

    for (const muni of portalData.municipalities || []) {
      for (const folder of muni.folders || []) {
        const folderText = `${muni.name} ${folder.name} ${folder.displayLabel || ''} ${folder.folderKey || ''}`.toLowerCase();
        if (folderText.includes(debouncedQuery) && folder.available && folder.link) {
          muniHits.push({
            id: `muni-${folder.id}`,
            title: folder.displayLabel || folder.name,
            subtitle: `Municipio: ${muni.name}`,
            link: folder.link,
            isInternal: false
          });
        }
      }
    }

    return { modHits, subHits, muniHits };
  }, [debouncedQuery, portalData]);

  if (!isOpen) return null;

  const totalHits =
    groupedResults.modHits.length +
    groupedResults.subHits.length +
    groupedResults.muniHits.length;

  const handleSelectInternal = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      className="tp-search-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Buscador global del portal"
      onClick={onClose}
    >
      <div className="tp-search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="tp-search-modal__top">
          <i className="fas fa-search tp-search-modal__icon" aria-hidden="true"></i>
          <input
            ref={inputRef}
            type="search"
            className="tp-search-modal__input"
            placeholder="Buscar módulo, sub-módulo, municipio o carpeta (ej. Heliconia, ICA, Informes)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Término de búsqueda"
          />
          <button
            type="button"
            className="tp-search-modal__close"
            onClick={onClose}
            aria-label="Cerrar buscador"
          >
            <kbd className="tp-kbd">ESC</kbd>
          </button>
        </div>

        <div className="tp-search-modal__body">
          {!debouncedQuery ? (
            <p className="tp-search-modal__hint">
              Escribe para buscar en <strong>Módulos</strong>, <strong>Sub-módulos</strong> e{' '}
              <strong>Información por Municipio</strong>.
            </p>
          ) : totalHits === 0 ? (
            <p className="tp-search-modal__empty">
              No se encontraron resultados para &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <>
              {groupedResults.modHits.length > 0 && (
                <div className="tp-search-group">
                  <h3 className="tp-search-group__title">Módulos ({groupedResults.modHits.length})</h3>
                  <ul className="tp-search-group__list">
                    {groupedResults.modHits.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          className="tp-search-item"
                          onClick={() => handleSelectInternal(item.link)}
                        >
                          <span className="tp-search-item__title">{item.title}</span>
                          <span className="tp-search-item__meta">{item.subtitle}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {groupedResults.subHits.length > 0 && (
                <div className="tp-search-group">
                  <h3 className="tp-search-group__title">Sub-módulos ({groupedResults.subHits.length})</h3>
                  <ul className="tp-search-group__list">
                    {groupedResults.subHits.map((item) =>
                      item.isInternal ? (
                        <li key={item.id}>
                          <button
                            type="button"
                            className="tp-search-item"
                            onClick={() => handleSelectInternal(item.link)}
                          >
                            <span className="tp-search-item__title">{item.title}</span>
                            <span className="tp-search-item__meta">{item.subtitle}</span>
                          </button>
                        </li>
                      ) : (
                        <li key={item.id}>
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tp-search-item"
                            onClick={onClose}
                          >
                            <span className="tp-search-item__title">{item.title}</span>
                            <span className="tp-search-item__meta">{item.subtitle} ↗</span>
                          </a>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}

              {groupedResults.muniHits.length > 0 && (
                <div className="tp-search-group">
                  <h3 className="tp-search-group__title">
                    Información por Municipio ({groupedResults.muniHits.length})
                  </h3>
                  <ul className="tp-search-group__list">
                    {groupedResults.muniHits.map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tp-search-item"
                          onClick={onClose}
                        >
                          <span className="tp-search-item__title">{item.title}</span>
                          <span className="tp-search-item__meta">{item.subtitle} ↗</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
