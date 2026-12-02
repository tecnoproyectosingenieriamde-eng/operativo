import { useState } from 'react';
import { useModules } from '../context/ModulesContext';

// Crea las 4 subcarpetas estándar requeridas para cualquier municipio nuevo o existente
function buildStandardFolders(muniId, muniName) {
  return [
    {
      id: `${muniId}-comunicados`,
      folderKey: 'comunicados',
      name: `Comunicados,oficios,actas ${muniName}`,
      displayLabel: `Comunicados, oficios, actas (${muniName})`,
      icon: 'fas fa-envelope-open-text',
      link: '',
      available: false
    },
    {
      id: `${muniId}-documentos`,
      folderKey: 'documentos',
      name: `Documentos ${muniName}`,
      displayLabel: `Documentos (${muniName})`,
      icon: 'fas fa-folder',
      link: '',
      available: false
    },
    {
      id: `${muniId}-informes`,
      folderKey: 'informes',
      name: `Informes ${muniName}`,
      displayLabel: `Informes (${muniName})`,
      icon: 'fas fa-file-contract',
      link: '',
      available: false
    },
    {
      id: `${muniId}-radicado`,
      folderKey: 'radicado',
      name: `Soportes de Radicado ${muniName}`,
      displayLabel: `Soportes de Radicado (${muniName})`,
      icon: 'fas fa-stamp',
      link: '',
      available: false
    }
  ];
}

export default function AdminPanel() {
  const { portalData, saveToSupabase, resetToDefaultJson, syncing } = useModules();
  const [newMuniName, setNewMuniName] = useState('');
  const [selectedMuniId, setSelectedMuniId] = useState(
    portalData.municipalities?.[0]?.id || ''
  );
  const [selectedFolderKey, setSelectedFolderKey] = useState('comunicados');
  const [folderUrl, setFolderUrl] = useState('');
  const [feedback, setFeedback] = useState('');

  const slugify = (text) =>
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

  const handleAddMunicipality = async (e) => {
    e.preventDefault();
    const cleanName = newMuniName.trim();
    if (!cleanName) return;

    const id = slugify(cleanName);
    if (portalData.municipalities.some((m) => m.id === id)) {
      setFeedback('Ese municipio ya existe en la lista.');
      return;
    }

    const nextData = {
      ...portalData,
      municipalities: [
        ...portalData.municipalities,
        {
          id,
          name: cleanName,
          status: 'pendiente',
          folders: buildStandardFolders(id, cleanName)
        }
      ]
    };

    const res = await saveToSupabase(nextData);
    setFeedback(res.message);
    setNewMuniName('');
    setSelectedMuniId(id);
  };

  const handleAssignFolderLink = async (e) => {
    e.preventDefault();
    const cleanUrl = folderUrl.trim();
    if (!selectedMuniId || !cleanUrl) return;

    const updatedMunicipalities = portalData.municipalities.map((muni) => {
      if (muni.id !== selectedMuniId) return muni;

      const nextFolders = muni.folders.map((folder) => {
        if (folder.folderKey !== selectedFolderKey) return folder;
        return {
          ...folder,
          link: cleanUrl,
          available: true
        };
      });

      const anyAvailable = nextFolders.some((f) => f.available && f.link);
      return {
        ...muni,
        status: anyAvailable ? 'activo' : 'pendiente',
        folders: nextFolders
      };
    });

    const nextData = {
      ...portalData,
      municipalities: updatedMunicipalities
    };

    const res = await saveToSupabase(nextData);
    setFeedback(res.message);
    setFolderUrl('');
  };

  // Descarga un archivo modules.json actualizado para commitear en GitHub si se desea
  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(portalData, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'modules.json';
    a.click();
    URL.revokeObjectURL(url);
    setFeedback('Archivo modules.json descargado para versión en GitHub.');
  };

  return (
    <div className="tp-page">
      <div className="tp-page__top">
        <div>
          <h1 className="tp-page__title">
            <i className="fas fa-sliders-h" aria-hidden="true"></i> Administración de Módulos y Municipios
          </h1>
          <p className="tp-page__subtitle">
            Agrega municipios con sus 4 carpetas estándar, asigna enlaces de Google Drive y
            exporta <code>modules.json</code>.
          </p>
        </div>

        <div className="tp-page__top-actions">
          <button type="button" className="tp-btn tp-btn--primary" onClick={handleDownloadJson}>
            <i className="fas fa-download" aria-hidden="true"></i>
            <span>Exportar modules.json</span>
          </button>
          <button type="button" className="tp-btn tp-btn--outline" onClick={resetToDefaultJson}>
            <i className="fas fa-undo" aria-hidden="true"></i>
            <span>Restablecer JSON base</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div className="tp-alert tp-alert--info" role="status">
          {syncing ? 'Guardando...' : feedback}
        </div>
      )}

      <div className="tp-admin-grid">
        <form onSubmit={handleAddMunicipality} className="tp-panel">
          <h2 className="tp-panel__title">1. Nuevo Municipio (crea 4 subcarpetas)</h2>
          <label className="tp-field">
            <span>Nombre del municipio o UT</span>
            <input
              type="text"
              value={newMuniName}
              onChange={(e) => setNewMuniName(e.target.value)}
              placeholder="Ej. Caucasia o UT Norte"
              required
            />
          </label>
          <button type="submit" className="tp-btn tp-btn--primary">
            <i className="fas fa-plus" aria-hidden="true"></i>
            <span>Agregar municipio</span>
          </button>
        </form>

        <form onSubmit={handleAssignFolderLink} className="tp-panel">
          <h2 className="tp-panel__title">2. Asignar enlace a subcarpeta municipal</h2>

          <label className="tp-field">
            <span>Municipio</span>
            <select
              value={selectedMuniId}
              onChange={(e) => setSelectedMuniId(e.target.value)}
            >
              {portalData.municipalities.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.status})
                </option>
              ))}
            </select>
          </label>

          <label className="tp-field">
            <span>Subcarpeta estándar</span>
            <select
              value={selectedFolderKey}
              onChange={(e) => setSelectedFolderKey(e.target.value)}
            >
              <option value="comunicados">Comunicados, oficios, actas</option>
              <option value="documentos">Documentos</option>
              <option value="informes">Informes</option>
              <option value="radicado">Soportes de Radicado</option>
            </select>
          </label>

          <label className="tp-field">
            <span>Enlace de Google Drive</span>
            <input
              type="url"
              value={folderUrl}
              onChange={(e) => setFolderUrl(e.target.value)}
              placeholder="https://drive.google.com/drive/folders/..."
              required
            />
          </label>

          <button type="submit" className="tp-btn tp-btn--primary">
            <i className="fas fa-save" aria-hidden="true"></i>
            <span>Guardar enlace</span>
          </button>
        </form>
      </div>
    </div>
  );
}
