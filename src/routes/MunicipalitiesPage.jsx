import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useModules } from '../context/ModulesContext';
import MunicipalityAccordion from '../components/MunicipalityAccordion';

export default function MunicipalitiesPage() {
  const { municipioId } = useParams();
  const { portalData } = useModules();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos'); // todos | activo | pendiente

  const filteredMunicipalities = useMemo(() => {
    return (portalData.municipalities || []).filter((muni) => {
      if (municipioId && muni.id !== municipioId) return false;
      if (statusFilter !== 'todos' && muni.status !== statusFilter) return false;
      if (!searchTerm.trim()) return true;

      const q = searchTerm.toLowerCase();
      const matchesMuni = muni.name.toLowerCase().includes(q);
      const matchesFolder = (muni.folders || []).some(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          (f.displayLabel || '').toLowerCase().includes(q)
      );
      return matchesMuni || matchesFolder;
    });
  }, [portalData.municipalities, municipioId, statusFilter, searchTerm]);

  return (
    <div className="tp-page">
      <div className="tp-page__top">
        <div>
          <h1 className="tp-page__title">
            <i className="fas fa-map-marked-alt" aria-hidden="true"></i> Información por Municipio
          </h1>
          <p className="tp-page__subtitle">
            Cada municipio cuenta con subcarpetas para{' '}
            <strong>Comunicados, oficios, actas</strong>, <strong>Documentos</strong>,{' '}
            <strong>Informes</strong> y <strong>Soportes de Radicado</strong>.
          </p>
        </div>

        <Link to="/" className="tp-btn tp-btn--outline">
          <i className="fas fa-arrow-left" aria-hidden="true"></i>
          <span>Volver al Dashboard</span>
        </Link>
      </div>

      <div className="tp-filter-bar">
        <input
          type="search"
          className="tp-input tp-input--wide"
          placeholder="Buscar municipio o tipo de carpeta (ej. Donmatías, Heliconia, Radicado)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Buscar municipio o carpeta"
        />

        <div className="tp-filter-pills" role="group" aria-label="Filtrar por estado de enlaces">
          <button
            type="button"
            className={`tp-pill ${statusFilter === 'todos' ? 'tp-pill--active' : ''}`}
            onClick={() => setStatusFilter('todos')}
          >
            Todos
          </button>
          <button
            type="button"
            className={`tp-pill ${statusFilter === 'activo' ? 'tp-pill--active' : ''}`}
            onClick={() => setStatusFilter('activo')}
          >
            Con enlaces activos
          </button>
          <button
            type="button"
            className={`tp-pill ${statusFilter === 'pendiente' ? 'tp-pill--active' : ''}`}
            onClick={() => setStatusFilter('pendiente')}
          >
            Pendientes por asignar
          </button>
        </div>
      </div>

      <div className="tp-muni-list">
        {filteredMunicipalities.length === 0 ? (
          <div className="tp-alert tp-alert--info">
            No se encontraron municipios que coincidan con el filtro actual.
          </div>
        ) : (
          filteredMunicipalities.map((muni) => (
            <MunicipalityAccordion
              key={muni.id}
              municipality={muni}
              defaultExpanded={muni.status === 'activo' || Boolean(municipioId)}
            />
          ))
        )}
      </div>
    </div>
  );
}
