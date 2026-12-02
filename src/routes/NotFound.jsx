import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="tp-not-found">
      <i className="fas fa-compass tp-not-found__icon" aria-hidden="true"></i>
      <h1>404 — Ruta no encontrada</h1>
      <p>La sección que intentas consultar no existe dentro del portal.</p>
      <Link to="/" className="tp-btn tp-btn--primary">
        <i className="fas fa-home" aria-hidden="true"></i>
        <span>Volver al Dashboard</span>
      </Link>
    </div>
  );
}
