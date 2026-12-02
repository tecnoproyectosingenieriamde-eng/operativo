export default function OptionCard({ title, description, icon, link, color = '#2563eb' }) {
  return (
    <article
      className="tp-option-card"
      style={{ '--option-color': color }}
    >
      <div className="tp-option-card__icon-circle" aria-hidden="true">
        <i className={icon || 'fas fa-folder-open'}></i>
      </div>

      <h2 className="tp-option-card__title">{title}</h2>
      <p className="tp-option-card__desc">{description}</p>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="tp-option-card__btn"
      >
        <i className="fas fa-external-link-alt" aria-hidden="true"></i>
        <span>Acceder</span>
      </a>
    </article>
  );
}
