import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useModules } from '../context/ModulesContext';

export default function Login() {
  const { user, signInWithEmail, isSupabaseConfigured } = useAuth();
  const { portalData } = useModules();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  if (user && isSupabaseConfigured) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    const { error } = await signInWithEmail(email, password);
    setSubmitting(false);

    if (error) {
      setErrorMsg('Credenciales inválidas o usuario no autorizado en Supabase.');
      return;
    }

    navigate(from, { replace: true });
  };

  return (
    <div className="tp-auth-page">
      <div className="tp-auth-card">
        <img
          src={portalData.company.logoUrl}
          alt={portalData.company.name}
          className="tp-auth-card__logo"
        />
        <h1 className="tp-auth-card__title">Acceso Corporativo</h1>
        <p className="tp-auth-card__subtitle">{portalData.company.name}</p>

        {!isSupabaseConfigured ? (
          <div className="tp-alert tp-alert--info">
            <p>
              <strong>Supabase aún no está configurado en el entorno.</strong> Agrega{' '}
              <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_ANON_KEY</code> en{' '}
              <code>.env.local</code> o en Vercel para activar el login real.
            </p>
            <button
              type="button"
              className="tp-btn tp-btn--primary tp-btn--block"
              onClick={() => navigate('/', { replace: true })}
            >
              Continuar en modo local
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="tp-auth-form">
            {errorMsg && (
              <div className="tp-alert tp-alert--error" role="alert">
                {errorMsg}
              </div>
            )}

            <label className="tp-field">
              <span>Correo corporativo</span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="usuario@tecnoproyectos.com.co"
              />
            </label>

            <label className="tp-field">
              <span>Contraseña</span>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </label>

            <button
              type="submit"
              className="tp-btn tp-btn--primary tp-btn--block"
              disabled={submitting}
            >
              {submitting ? 'Ingresando...' : 'Iniciar sesión'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
