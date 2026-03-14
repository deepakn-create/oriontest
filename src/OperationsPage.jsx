import React from 'react';
import { Link } from 'react-router-dom';
import { useT, useLang, Reveal, useCountUp } from './shared';

function OpStat({ value, label }) {
  const numeric = parseFloat(String(value).replace(/[^0-9.]/g, ''));
  const { ref, value: counted } = useCountUp(numeric, 1800);
  const prefix = value.match(/^[^0-9]*/)?.[0] || '';
  const suffix = value.match(/[^0-9.,]*$/)?.[0] || '';

  return (
    <Reveal className="ops-prod-stat" ref={undefined}>
      <div className="ops-prod-stat-value" ref={ref}>{prefix}{counted}{suffix}</div>
      <div className="ops-prod-stat-label">{label}</div>
    </Reveal>
  );
}

export default function OperationsPage({ lang, setLang }) {
  const t = useT();
  const o = t.operations;

  return (
    <div className="layout-wrapper">
      {/* Navigation */}
      <nav className="nav-bar nav-bar--primary nav-bar--subpage">
        <div className="nav-logo-wrap">
          <Link to="/"><img src="/assets/logo_dark.svg" alt="Orion" className="nav-logo-img" /></Link>
        </div>
        <div className="nav-tools">
          <Link to="/about" className="nav-link-sub">{t.nav.about}</Link>
          <Link to="/operations" className="nav-link-sub nav-link-sub--active">{t.nav.operations}</Link>
          <Link to="/impact" className="nav-link-sub">{t.nav.impact}</Link>
        </div>
        <div className="nav-lang-toggle nav-lang-toggle--dark">
          <span className={`nav-lang-option nav-lang-option--dark ${lang === 'en' ? 'nav-lang-option--active-dark' : ''}`} onClick={() => setLang('en')}>EN</span>
          <span className="nav-lang-divider nav-lang-divider--dark">/</span>
          <span className={`nav-lang-option nav-lang-option--dark ${lang === 'es' ? 'nav-lang-option--active-dark' : ''}`} onClick={() => setLang('es')}>ES</span>
        </div>
      </nav>

      {/* Hero */}
      <section className="ops-hero">
        <div className="ops-hero-content">
          <h1 className="ops-hero-title">{o.heroTitle}</h1>
          <p className="ops-hero-desc">{o.heroDesc}</p>
        </div>
        <div className="ops-hero-map">
          <div className="ops-hero-map-placeholder"></div>
        </div>
      </section>

      {/* Block Details */}
      <section className="ops-blocks">
        <Reveal as="h2" className="section-heading">{o.mapTitle}</Reveal>
        <div className="ops-blocks-grid">
          {/* Block 52 */}
          <Reveal className="ops-block-card">
            <div className="ops-block-img-wrap">
              <img src="/assets/block52_map1.png" alt={o.block52Title} className="ops-block-img" />
            </div>
            <div className="ops-block-info">
              <h3 className="ops-block-title">{o.block52Title}</h3>
              <p className="ops-block-location">{o.block52Location}</p>
              <p className="ops-block-desc">{o.block52Desc}</p>
              <div className="ops-block-stats">
                {o.block52Stats.map((s, i) => (
                  <div key={i} className="ops-block-stat-row">
                    <span className="ops-block-stat-label">{s.label}</span>
                    <span className="ops-block-stat-value">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Block 54 */}
          <Reveal className="ops-block-card">
            <div className="ops-block-img-wrap">
              <img src="/assets/block52_map1.png" alt={o.block54Title} className="ops-block-img" />
            </div>
            <div className="ops-block-info">
              <h3 className="ops-block-title">{o.block54Title}</h3>
              <p className="ops-block-location">{o.block54Location}</p>
              <p className="ops-block-desc">{o.block54Desc}</p>
              <div className="ops-block-stats">
                {o.block54Stats.map((s, i) => (
                  <div key={i} className="ops-block-stat-row">
                    <span className="ops-block-stat-label">{s.label}</span>
                    <span className="ops-block-stat-value">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Production & Reserves */}
      <section className="ops-production">
        <Reveal as="h2" className="section-heading">{o.productionTitle}</Reveal>
        <div className="ops-prod-grid reveal-stagger">
          {o.productionStats.map((s, i) => (
            <Reveal key={i} className="ops-prod-stat">
              <div className="ops-prod-stat-value">{s.value}</div>
              <div className="ops-prod-stat-label">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Infrastructure */}
      <section className="ops-infra">
        <Reveal as="h2" className="section-heading">{o.infraTitle}</Reveal>
        <div className="ops-infra-grid reveal-stagger">
          {o.infraItems.map((item, i) => (
            <Reveal key={i} className="ops-infra-card">
              <h3 className="ops-infra-card-title">{item.title}</h3>
              <p className="ops-infra-card-desc">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <Reveal as="h2" className="cta-heading">{o.ctaHeading}</Reveal>
        <Reveal as="p" className="cta-text">{o.ctaText}</Reveal>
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
