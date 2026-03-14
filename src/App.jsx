import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { translations, LangContext, useReveal, useCountUp, Reveal } from './shared';
import AboutPage from './AboutPage';
import OperationsPage from './OperationsPage';
import ImpactPage from './ImpactPage';
import './index.css';

/* ── Typewriter Intro (mask-reveal) ── */
function TypewriterIntro({ t }) {
  const [progress, setProgress] = React.useState(0);
  const startedRef = React.useRef(false);
  const sectionRef = React.useRef(null);
  const p1Ref = React.useRef(null);
  const p2Ref = React.useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          let val = 0;
          const tick = () => {
            val += 0.5;
            setProgress(val);
            if (val < 100) requestAnimationFrame(tick);
          };
          setTimeout(tick, 300);
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (p1Ref.current) {
      const p1Progress = Math.min(100, (progress / 55) * 100);
      p1Ref.current.style.setProperty('--reveal', `${p1Progress}%`);
    }
    if (p2Ref.current) {
      const p2Progress = Math.max(0, Math.min(100, ((progress - 45) / 55) * 100));
      p2Ref.current.style.setProperty('--reveal', `${p2Progress}%`);
    }
  }, [progress]);

  return (
    <section className="intro-section" ref={sectionRef}>
      <div className="intro-content">
        <div className="intro-icon-wrap">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="11" stroke="#15181d" strokeWidth="1" fill="none" opacity="0.3" />
            <circle cx="12" cy="12" r="4" fill="#15181d" opacity="0.3" />
          </svg>
        </div>
        <p className="intro-text intro-text-reveal" ref={p1Ref} style={{'--reveal': '0%'}}>
          <span className="intro-text--bold">{t.intro.bold}</span>
          <span className="intro-text--light">{t.intro.light}</span>
        </p>
        <p className="intro-text intro-text--light intro-text-reveal" ref={p2Ref} style={{'--reveal': '0%'}}>
          {t.intro.p2}
        </p>
      </div>
    </section>
  );
}

/* ── Glance Stat with counter ── */
function GlanceStat({ rawValue, suffix = '', label }) {
  const numeric = parseFloat(String(rawValue).replace(/[^0-9.]/g, ''));
  const { ref: counterRef, value } = useCountUp(numeric, 1800);
  const revealRef = useReveal(0.15);

  const mergedRef = React.useCallback((node) => {
    counterRef.current = node;
    revealRef.current = node;
  }, []);

  const prefix = rawValue.match(/^[^0-9]*/)?.[0] || '';
  const suffixPart = suffix || rawValue.match(/[^0-9.,]*$/)?.[0] || '';
  const hasComma = String(rawValue).includes(',');
  const display = hasComma ? value.toLocaleString() : value;

  return (
    <div className="glance-stat reveal" ref={mergedRef}>
      <div className="glance-stat-value">{prefix}{display}{suffixPart}</div>
      <div className="glance-stat-label">{label}</div>
    </div>
  );
}

/* ── Logo list (doubled for infinite scroll) ── */
const logoIds = [1,2,3,4,5,6,7,8,9,10,11,12,13];

/* ── Stat raw values ── */
const statValues = [
  { rawValue: '5,000', suffix: '' },
  { rawValue: '10,000', suffix: '' },
  { rawValue: '3', suffix: '' },
  { rawValue: '12', suffix: '' },
  { rawValue: '300', suffix: 'M+' },
  { rawValue: '100', suffix: 'M+' },
  { rawValue: '26', suffix: ' M+' },
  { rawValue: '20', suffix: ' M+' },
];

/* ── ESG image config ── */
const esgImages = [
  { img: '/assets/esg1.png', overlay: '/assets/esg3.png' },
  { img: '/assets/esg2.png', overlay: '/assets/esg4.png' },
  { img: '/assets/esg5.png', overlay: null },
  { img: '/assets/esg6.png', overlay: null },
];

/* ── Scroll to top on route change ── */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/* ── Homepage ── */
function HomePage({ lang, setLang, t }) {
  return (
    <div className="layout-wrapper">
      {/* Navigation Bar */}
      <nav className="nav-bar nav-bar--primary">
        <div className="nav-logo-wrap">
          <Link to="/"><img src="/assets/logo_white.svg" alt="Orion" className="nav-logo-img" /></Link>
        </div>
        <div className="nav-tools">
          <Link to="/about" className="nav-link-primary">{t.nav.about}</Link>
          <Link to="/operations" className="nav-link-primary">{t.nav.operations}</Link>
          <Link to="/impact" className="nav-link-primary">{t.nav.impact}</Link>
        </div>
        <div className="nav-lang-toggle">
          <span className={`nav-lang-option ${lang === 'en' ? 'nav-lang-option--active' : ''}`} onClick={() => setLang('en')}>EN</span>
          <span className="nav-lang-divider">/</span>
          <span className={`nav-lang-option ${lang === 'es' ? 'nav-lang-option--active' : ''}`} onClick={() => setLang('es')}>ES</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg">
          <img src="/assets/hero_bg.png" alt="" className="hero-bg-img" />
        </div>
        <div className="hero-gradient-top"></div>
        <div className="hero-gradient-bottom"></div>
        <div className="hero-content">
          <h1 className="hero-title">
            {t.hero.title1}{'\n'}<span className="hero-title--medium">{t.hero.title2}</span>
          </h1>
          <p className="hero-subtitle">{t.hero.subtitle}</p>
          <Link to="/operations">
            <button className="btn-primary-hero">
              <span className="btn-primary-hero-text">{t.hero.cta}</span>
            </button>
          </Link>
        </div>
      </section>

      {/* Introduction */}
      <TypewriterIntro t={t} />

      {/* Logo Carousel Strip */}
      <section className="logos-section">
        <div className="logos-fade logos-fade--left"></div>
        <div className="logos-track">
          {[...logoIds, ...logoIds].map((i, idx) => (
            <img key={idx} src={`/assets/logo${i}.png`} alt="" className="logo-item" />
          ))}
        </div>
        <div className="logos-fade logos-fade--right"></div>
      </section>

      {/* Asset Footprint */}
      <section className="footprint-section">
        <Reveal as="h2" className="section-heading">{t.footprint.heading}</Reveal>
        <div className="footprint-grid reveal-stagger">
          <Reveal className="footprint-card">
            <div className="footprint-map-wrap">
              <img src="/assets/block52_map1.png" alt={t.footprint.block52} className="footprint-map-img" />
              <img src="/assets/block52_map2.png" alt="" className="footprint-map-overlay" />
            </div>
            <div className="footprint-card-info">
              <h3 className="footprint-card-title">{t.footprint.block52}</h3>
              <p className="footprint-card-desc">{t.footprint.desc52}</p>
            </div>
          </Reveal>
          <Reveal className="footprint-card">
            <div className="footprint-map-wrap">
              <img src="/assets/block52_map1.png" alt={t.footprint.block54} className="footprint-map-img" />
            </div>
            <div className="footprint-card-info">
              <h3 className="footprint-card-title">{t.footprint.block54}</h3>
              <p className="footprint-card-desc">{t.footprint.desc54}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Strategic Advantages */}
      <section className="advantages-section">
        <Reveal as="h2" className="section-heading">{t.advantages.heading}</Reveal>
        <div className="advantages-grid reveal-stagger">
          {t.advantages.cards.map((card, i) => (
            <Reveal key={i} className="advantage-card">
              <h3 className="advantage-title">{card.title}</h3>
              <p className="advantage-desc">{card.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Orion at a Glance */}
      <section className="glance-section">
        <Reveal className="glance-left">
          <div className="glance-left-bg">
            <img src="/assets/glance_bg1.png" alt="" className="glance-left-bg-img" />
            <img src="/assets/glance_bg2.png" alt="" className="glance-left-bg-overlay" />
          </div>
          <div className="glance-left-content">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M16 0L18 13L32 16L18 19L16 32L14 19L0 16L14 13L16 0Z" fill="white" />
            </svg>
            <h2 className="glance-heading">
              <span className="glance-heading--light">{t.glance.pre}</span>
              <br />
              {t.glance.main}
            </h2>
          </div>
        </Reveal>
        <div className="glance-right reveal-stagger">
          {statValues.map((sv, i) => (
            <GlanceStat key={i} rawValue={sv.rawValue} suffix={sv.suffix} label={t.glance.stats[i].label} />
          ))}
        </div>
      </section>

      {/* Macro Positioning */}
      <section className="macro-section">
        <Reveal as="h2" className="section-heading">{t.macro.heading}</Reveal>
        <div className="macro-list reveal-stagger">
          {t.macro.rows.map((text, i) => (
            <Reveal key={i} className="macro-row">
              <span className="macro-text">{text}</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="11" stroke="#15181d" strokeWidth="1" fill="none" opacity="0.2" />
                <circle cx="12" cy="12" r="4" fill="#15181d" opacity="0.2" />
              </svg>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ESG & Operational Discipline */}
      <section className="esg-section">
        <Reveal as="h2" className="section-heading">{t.esg.heading}</Reveal>
        <div className="esg-grid reveal-stagger">
          {esgImages.map((esg, i) => (
            <Reveal key={i} className="esg-card">
              <div className="esg-card-img-wrap">
                <img src={esg.img} alt="" className="esg-card-img" />
                {esg.overlay && <img src={esg.overlay} alt="" className="esg-card-img-overlay" />}
              </div>
              <span className="esg-card-label">{t.esg.labels[i]}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Leadership & Governance */}
      <section className="leadership-section">
        <Reveal className="leadership-left">
          <h2 className="section-heading">{t.leadership.heading}</h2>
          <p className="leadership-desc">{t.leadership.desc}</p>
          <div className="leadership-divider"></div>
          <ul className="leadership-bullets">
            {t.leadership.bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
          <button className="btn-secondary">
            <span className="btn-secondary-text">{t.leadership.cta}</span>
          </button>
        </Reveal>
        <Reveal className="leadership-right">
          <div className="leadership-img-wrap">
            <img src="/assets/leadership_bg.png" alt="" className="leadership-bg-img" />
            <img src="/assets/leadership_photo1.png" alt="" className="leadership-photo" />
          </div>
        </Reveal>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <Reveal as="h2" className="cta-heading">{t.cta.heading}</Reveal>
        <Reveal as="p" className="cta-text">{t.cta.text}</Reveal>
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

function App() {
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  return (
    <LangContext.Provider value={lang}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage lang={lang} setLang={setLang} t={t} />} />
        <Route path="/about" element={<AboutPage lang={lang} setLang={setLang} />} />
        <Route path="/operations" element={<OperationsPage lang={lang} setLang={setLang} />} />
        <Route path="/impact" element={<ImpactPage lang={lang} setLang={setLang} />} />
      </Routes>
    </LangContext.Provider>
  );
}

export default App;
