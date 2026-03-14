import React from 'react';
import { Link } from 'react-router-dom';
import { useT, useLang, Reveal, useReveal } from './shared';

export default function AboutPage({ lang, setLang }) {
  const t = useT();
  const a = t.about;

  return (
    <div className="layout-wrapper">
      {/* Navigation */}
      <nav className="nav-bar nav-bar--primary nav-bar--subpage">
        <div className="nav-logo-wrap">
          <Link to="/"><img src="/assets/logo_dark.svg" alt="Orion" className="nav-logo-img" /></Link>
        </div>
        <div className="nav-tools">
          <Link to="/about" className="nav-link-sub nav-link-sub--active">{t.nav.about}</Link>
          <Link to="/operations" className="nav-link-sub">{t.nav.operations}</Link>
          <Link to="/impact" className="nav-link-sub">{t.nav.impact}</Link>
        </div>
        <div className="nav-lang-toggle nav-lang-toggle--dark">
          <span className={`nav-lang-option nav-lang-option--dark ${lang === 'en' ? 'nav-lang-option--active-dark' : ''}`} onClick={() => setLang('en')}>EN</span>
          <span className="nav-lang-divider nav-lang-divider--dark">/</span>
          <span className={`nav-lang-option nav-lang-option--dark ${lang === 'es' ? 'nav-lang-option--active-dark' : ''}`} onClick={() => setLang('es')}>ES</span>
        </div>
      </nav>

      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1 className="about-hero-title">{a.heroTitle}</h1>
          <p className="about-hero-desc">{a.heroDesc}</p>
        </div>
        <div className="about-hero-img">
          <div className="about-hero-img-placeholder"></div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="about-stats">
        {a.stats.map((s, i) => (
          <Reveal key={i} className="about-stat">
            <div className="about-stat-value">
              <span className="about-stat-number">{s.value}</span>
              <span className="about-stat-unit">{s.unit}</span>
            </div>
            <div className="about-stat-label">{s.label}</div>
          </Reveal>
        ))}
      </section>

      {/* Mission Section */}
      <section className="about-mission">
        <Reveal className="about-mission-inner">
          <div className="about-mission-label">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="13" stroke="#15181d" strokeWidth="1" fill="none" opacity="0.3" />
              <circle cx="14" cy="14" r="5" fill="#15181d" opacity="0.3" />
            </svg>
            <span className="about-mission-label-text">{a.missionLabel}</span>
          </div>
          <h2 className="about-mission-title">{a.missionTitle}</h2>
          <p className="about-mission-text">{a.missionText}</p>
        </Reveal>
      </section>

      {/* Strategy Section */}
      <section className="about-strategy">
        <Reveal as="h2" className="section-heading">{a.strategyTitle}</Reveal>
        <div className="about-strategy-grid reveal-stagger">
          {a.strategyCards.map((card, i) => (
            <Reveal key={i} className="about-strategy-card">
              <div className="about-strategy-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M16 0L18 13L32 16L18 19L16 32L14 19L0 16L14 13L16 0Z" fill="#15181d" />
                </svg>
              </div>
              <h3 className="about-strategy-card-title">{card.title}</h3>
              <p className="about-strategy-card-desc">{card.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CEO Quote */}
      <section className="about-quote">
        <Reveal className="about-quote-inner">
          <div className="about-quote-left">
            <p className="about-quote-text">{a.quoteText}</p>
            <div className="about-quote-author">
              <span className="about-quote-name">{a.quoteName}</span>
              <span className="about-quote-role">{a.quoteRole}</span>
            </div>
          </div>
          <div className="about-quote-right">
            <div className="about-quote-photo-wrap">
              <div className="about-quote-photo-placeholder"></div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* History Timeline */}
      <section className="about-history">
        <Reveal as="h2" className="section-heading">{a.historyTitle}</Reveal>
        <div className="about-timeline reveal-stagger">
          {a.timeline.map((item, i) => (
            <Reveal key={i} className="about-timeline-item">
              <div className="about-timeline-year">{item.year}</div>
              <div className="about-timeline-content">
                <h3 className="about-timeline-title">{item.title}</h3>
                <p className="about-timeline-desc">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Institutional Foundation */}
      <section className="about-foundation">
        <Reveal as="h2" className="section-heading">{a.foundationTitle}</Reveal>
        <div className="about-foundation-grid reveal-stagger">
          {a.foundationCards.map((card, i) => (
            <Reveal key={i} className="about-foundation-card">
              <h3 className="about-foundation-card-title">{card.title}</h3>
              <p className="about-foundation-card-desc">{card.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <Reveal as="h2" className="cta-heading">{a.ctaHeading}</Reveal>
        <Reveal as="p" className="cta-text">{a.ctaText}</Reveal>
        <Reveal>
          <button className="btn-cta">
            <span className="btn-cta-text">{t.cta.btn}</span>
          </button>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <img src="/assets/footer_logo.svg" alt="Orion" className="footer-logo" />
          <div className="footer-right">
            <span className="footer-link">{t.footer.email}</span>
            <span className="footer-link">{t.footer.copy}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
