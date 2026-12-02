import { Link } from 'react-router-dom';
import { useModules } from '../context/ModulesContext';
import OptionCard from '../components/OptionCard';

export default function CapCantaGallo() {
  const { portalData } = useModules();
  const { title, subtitle, options } = portalData.capCantaGallo;

  return (
    <div className="tp-page">
      <div className="tp-cap-banner">
        <div>
          <h1 className="tp-page__title">{title}</h1>
          <p className="tp-page__subtitle">{subtitle}</p>
        </div>
        <Link to="/" className="tp-btn tp-btn--outline">
          <i className="fas fa-arrow-left" aria-hidden="true"></i>
          <span>Volver al Dashboard</span>
        </Link>
      </div>

      <div className="tp-cap-grid">
        {options.map((opt) => (
          <OptionCard
            key={opt.id}
            title={opt.title}
            description={opt.description}
            icon={opt.icon}
            link={opt.link}
            color={opt.color}
          />
        ))}
      </div>
    </div>
  );
}
