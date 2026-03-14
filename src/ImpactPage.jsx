import React from 'react';
import { Link } from 'react-router-dom';
import { useT, useLang, Reveal } from './shared';

export default function ImpactPage({ lang, setLang }) {
  const t = useT();
  const imp = t.impact;

  return (
    <div className="layout-wrapper">
      {/* Navigation */}
      <nav className="nav-bar nav-bar--primary nav-bar--subpage">
        <div className="nav-logo-wrap">
          <Link to="/"><img src="/assets/logo_dark.svg" alt="Orion" className="nav-logo-img" /></Link>
        </div>
        <div className="nav-tools">
          <Link to="/about" className="nav-link-sub">{t.nav.about}</Link>
          <Link to="/operations" className="nav-link-sub">{t.nav.operations}</Link>
          <Link to="/impact" className="nav-link-sub nav-link-sub--active">{t.nav.impact}</Link>
        </div>
        <div className="nav-lang-toggle nav-lang-toggle--dark">
          <span className={`nav-lang-option nav-lang-option--dark ${lang === 'en' ? 'nav-lang-option--active-dark' : ''}`} onClick={() => setLang('en')}>EN</span>
          <span className="nav-lang-divider nav-lang-divider--dark">/</span>
          <span className={`nav-lang-option nav-lang-option--dark ${lang === 'es' ? 'nav-lang-option--active-dark' : ''}`} onClick={() => setLang('es')}>ES</span>
        </div>
      </nav>

      {/* Hero */}
      <section className="impact-hero">
        <div className="impact-hero-content">
          <h1 className="impact-hero-title">{imp.heroTitle}</h1>
          <p className="impact-hero-desc">{imp.heroDesc}</p>
        </div>
        <div className="impact-hero-img">
          <div className="impact-hero-img-placeholder"></div>
        </div>
      </section>

      {/* Impact Pillars */}
      <section className="impact-pillars">
        <Reveal as="h2" className="section-heading">{imp.pillarsTitle}</Reveal>
        <div className="impact-pillars-grid">
          <div className="impact-pillars-row reveal-stagger">
            {imp.pillars.slice(0, 2).map((p, i) => (
              <Reveal key={i} className="impact-pillar-card">
                <div className="impact-pillar-icon">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M16 0L18 13L32 16L18 19L16 32L14 19L0 16L14 13L16 0Z" fill="#15181d" />
                  </svg>
                </div>
                <h3 className="impact-pillar-title">{p.title}</h3>
                <p className="impact-pillar-desc">{p.desc}</p>
              </Reveal>
            ))}
          </div>
          <div className="impact-pillars-row reveal-stagger">
            {imp.pillars.slice(2, 4).map((p, i) => (
              <Reveal key={i} className="impact-pillar-card">
                <div className="impact-pillar-icon">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M16 0L18 13L32 16L18 19L16 32L14 19L0 16L14 13L16 0Z" fill="#15181d" />
                  </svg>
                </div>
                <h3 className="impact-pillar-title">{p.title}</h3>
                <p className="impact-pillar-desc">{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Safety / Compliance Section */}
      <section className="impact-safety">
        <Reveal className="impact-safety-inner">
          <div className="impact-safety-label">
            <div className="impact-safety-label-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M14 0L15.5 11.5L28 14L15.5 16.5L14 28L12.5 16.5L0 14L12.5 11.5L14 0Z" fill="white" />
              </svg>
            </div>
            <span className="impact-safety-label-text">{imp.safetyLabel}</span>
          </div>
          <h2 className="impact-safety-title">{imp.safetyTitle}</h2>
          <p className="impact-safety-text">{imp.safetyText}</p>
        </Reveal>
      </section>

      {/* Community Engagement */}
      <section className="impact-community">
        <Reveal as="h2" className="section-heading">{imp.communityTitle}</Reveal>
        <div className="impact-community-grid reveal-stagger">
          {imp.communityCards.map((label, i) => (
            <Reveal key={i} className="impact-community-card">
              <div className="impact-community-img-wrap">
                <div className="impact-community-img-placeholder"></div>
              </div>
              <p className="impact-community-label">{label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Regulatory Compliance */}
      <section className="impact-regulatory">
        <Reveal className="impact-regulatory-inner">
          <div className="impact-regulatory-label">
            <div className="impact-regulatory-label-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M14 0L15.5 11.5L28 14L15.5 16.5L14 28L12.5 16.5L0 14L12.5 11.5L14 0Z" fill="rgba(21,24,29,0.5)" />
              </svg>
            </div>
            <span className="impact-regulatory-label-text">{imp.regulatoryLabel}</span>
          </div>
          <h2 className="impact-regulatory-title">{imp.regulatoryTitle}</h2>
          <p className="impact-regulatory-text">{imp.regulatoryText}</p>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <Reveal as="h2" className="cta-heading">{imp.ctaHeading}</Reveal>
        <Reveal as="p" className="cta-text">{imp.ctaText}</Reveal>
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
