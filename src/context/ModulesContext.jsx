import { createContext, useContext, useEffect, useState } from 'react';
import initialModulesData from '../data/modules.json';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const ModulesContext = createContext(null);
const LOCAL_DRAFT_KEY = 'tp_portal_modules_draft_v1';

export function ModulesProvider({ children }) {
  const [portalData, setPortalData] = useState(() => {
    try {
      const savedDraft = localStorage.getItem(LOCAL_DRAFT_KEY);
      if (savedDraft) {
        return JSON.parse(savedDraft);
      }
    } catch {
      // Si localStorage no está disponible o el JSON es inválido, usamos modules.json
    }
    return initialModulesData;
  });

  const [syncing, setSyncing] = useState(false);
  const [lastSyncMessage, setLastSyncMessage] = useState('');

  // Intenta sincronizar desde Supabase si está configurado
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let active = true;
    setSyncing(true);

    supabase
      .from('portal_configs')
      .select('data')
      .eq('id', 'main')
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        setSyncing(false);
        if (!error && data?.data) {
          setPortalData(data.data);
          setLastSyncMessage('Sincronizado con Supabase');
        }
      });

    return () => {
      active = false;
    };
  }, []);

  // Actualiza el estado local y persiste borrador en localStorage
  const updateLocalData = (nextData) => {
    setPortalData(nextData);
    try {
      localStorage.setItem(LOCAL_DRAFT_KEY, JSON.stringify(nextData));
    } catch {
      // Ignorar errores de cuota de almacenamiento local
    }
  };

  // Guarda cambios en Supabase (si está configurado)
  const saveToSupabase = async (nextData) => {
    updateLocalData(nextData);
    if (!isSupabaseConfigured || !supabase) {
      return { ok: false, message: 'Guardado localmente. Configura Supabase para persistir en la nube.' };
    }

    setSyncing(true);
    const { error } = await supabase.from('portal_configs').upsert(
      {
        id: 'main',
        data: nextData,
        updated_at: new Date().toISOString()
      },
      { onConflict: 'id' }
    );
    setSyncing(false);

    if (error) {
      return { ok: false, message: `Error al guardar en Supabase: ${error.message}` };
    }

    setLastSyncMessage('Guardado en Supabase');
    return { ok: true, message: 'Cambios guardados exitosamente en Supabase.' };
  };

  // Restablece a modules.json original del repositorio
  const resetToDefaultJson = () => {
    localStorage.removeItem(LOCAL_DRAFT_KEY);
    setPortalData(initialModulesData);
    setLastSyncMessage('Restablecido a modules.json');
  };

  return (
    <ModulesContext.Provider
      value={{
        portalData,
        syncing,
        lastSyncMessage,
        updateLocalData,
        saveToSupabase,
        resetToDefaultJson
      }}
    >
      {children}
    </ModulesContext.Provider>
  );
}

export function useModules() {
  const context = useContext(ModulesContext);
  if (!context) {
    throw new Error('useModules debe utilizarse dentro de ModulesProvider');
  }
  return context;
}
