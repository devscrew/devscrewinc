import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import './PageSections.scss';

// Shared building blocks so every page matches the Home page design.
// They render the same classes Home uses (page-hero, section-heading, service-card,
// process-card, feature-card, cta-section), styled in pages/Home.scss.

export const PageHero = ({ eyebrow, title, lead, text = [], actions = [], stats = [], visual }) => (
  <section className="page-hero">
    <div className="container hero-grid">
      <div className="hero-content-wrapper">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="section-title">{title}</h1>
        {lead && <p className="hero-description mb-4">{lead}</p>}
        {text.map((paragraph) => (
          <p key={paragraph} className="mb-4">{paragraph}</p>
        ))}

        {actions.length > 0 && (
          <div className="cta-button">
            {actions.map((action, index) => (
              <Link key={action.label} to={action.to} className={`btn ${index === 0 ? 'btn-primary' : 'btn-secondary'}`}>
                {action.label}
              </Link>
            ))}
          </div>
        )}

        {stats.length > 0 && (
          <div className="hero-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-box">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {visual && <div className="hero-visual">{visual}</div>}
    </div>
  </section>
);

// Dark "app window" card for the hero, like the one on Home
export const HeroPanel = ({ badges = [], title, items = [] }) => (
  <div className="visual-card main-card">
    <div className="visual-topbar">
      <span className="dot red" />
      <span className="dot yellow" />
      <span className="dot green" />
    </div>
    <div className="visual-content">
      <div className="badge-row">
        {badges.map((badge, index) => (
          <span key={badge} className={`mini-badge ${index % 2 ? 'light' : ''}`}>{badge}</span>
        ))}
      </div>
      <h3>{title}</h3>
      <ul className="visual-list">
        {items.map((item) => (
          <li key={item.label}>
            <span className="visual-list-icon"><Check size={14} strokeWidth={3} aria-hidden="true" /></span>
            <span>{item.label}</span>
            {item.status && <small>{item.status}</small>}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export const HeroImage = ({ src, alt, width, height }) => (
  <div className="hero-image-card">
    <img src={src} alt={alt} width={width} height={height} />
  </div>
);

// align: 'split' (label + intro on the left, big title on the right) or 'center'
export const SectionHeading = ({ subtitle, title, text, align = 'split' }) =>
  align === 'center' ? (
    <div className="section-heading section-heading--centered section-heading--centered-approach">
      <p className="section-subtitle">{subtitle}</p>
      <h2 className="section-title">{title}</h2>
      {text && <p className="section-heading-text">{text}</p>}
    </div>
  ) : (
    <div className="section-heading section-heading--split">
      <div className="section-heading-copy">
        <p className="section-subtitle">{subtitle}</p>
        {text && <p>{text}</p>}
      </div>
      <h2 className="section-title">{title}</h2>
    </div>
  );

// items: { id?, tag?, title, description, to? } — `to` makes the whole card a link.
// columns={4} fits eight cards into two full rows on wide screens.
export const ServiceCards = ({ items, columns }) => (
  <div className={`grid services-grid ${columns === 4 ? 'services-grid--4' : ''}`}>
    {items.map((item) => {
      const content = (
        <>
          {item.tag && <span className="service-tag">{item.tag}</span>}
          <h3 className="service-title">{item.title}</h3>
          <p className="service-description">{item.description}</p>
          {item.to && (
            <span className="service-card-more">
              Explore <ArrowRight size={16} aria-hidden="true" />
            </span>
          )}
        </>
      );

      return item.to ? (
        <Link key={item.title} id={item.id} to={item.to} className="service-card service-card--link">
          {content}
        </Link>
      ) : (
        <div key={item.title} id={item.id} className="service-card">
          {content}
        </div>
      );
    })}
  </div>
);

export const ProcessSteps = ({ steps }) => (
  <div className="process-grid">
    {steps.map((step, index) => (
      <div key={step.title} className="process-card">
        <span className="process-number">{String(index + 1).padStart(2, '0')}</span>
        <h3>{step.title}</h3>
        <p>{step.text}</p>
      </div>
    ))}
  </div>
);

// items: { title, text, image? (animated SVG path) or icon? (lucide-react component) }
export const FeatureCards = ({ items }) => (
  <div className="grid features-grid">
    {items.map(({ title, text, image, icon: Icon }) => (
      <div key={title} className="feature-card">
        <div className={`feature-icon ${Icon ? 'feature-icon--lucide' : ''}`}>
          {Icon ? (
            <span><Icon size={34} strokeWidth={1.75} aria-hidden="true" /></span>
          ) : (
            <img src={image} alt="" />
          )}
        </div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    ))}
  </div>
);

export const CtaBanner = ({ title, text, action = { to: '/contact', label: 'Schedule a Consultation' } }) => (
  <section className="section cta-section">
    <div className="cta-content text-center">
      <h2 className="section-title">{title}</h2>
      <p className="mb-4">{text}</p>
      <div className="cta-button">
        <Link to={action.to} className="btn btn-secondary">{action.label}</Link>
      </div>
    </div>
  </section>
);
