import { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Si Supabase aún no está configurado en el entorno, permitimos acceso local de prueba
    // y mostramos un aviso claro de que falta conectar Supabase Auth para producción.
    if (!isSupabaseConfigured || !supabase) {
      setUser({ email: 'modo-local@tecnoproyectos.com.co', localOnly: true });
      setLoading(false);
      return;
    }

    let isMounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (isMounted) {
        setUser(data?.session?.user ?? null);
        setLoading(false);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (isMounted) {
        setUser(session?.user ?? null);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  // Inicio de sesión con correo y contraseña mediante Supabase Auth
  const signInWithEmail = async (email, password) => {
    if (!supabase) {
      return { error: new Error('Supabase no está configurado en las variables de entorno.') };
    }
    return supabase.auth.signInWithPassword({ email, password });
  };

  // Cierre de sesión seguro
  const signOut = async () => {
    if (!supabase) {
      setUser(null);
      return { error: null };
    }
    return supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isSupabaseConfigured,
        signInWithEmail,
        signOut
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de AuthProvider');
  }
  return context;
}
