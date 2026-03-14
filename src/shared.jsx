import React, { useEffect, useRef, useState, useCallback, createContext, useContext } from 'react';

/* ── Translations ── */
export const translations = {
  en: {
    nav: { about: 'About', operations: 'Operations', impact: 'Impact' },
    hero: {
      title1: 'Strategic Hydrocarbon Operator',
      title2: "in Ecuador's Core Basin",
      subtitle: 'Blocks 52 & 54 — Oriente Basin',
      cta: 'Our Operations',
    },
    intro: {
      bold: 'Orion is the fourth-largest independent oil and gas producer in Ecuador,',
      light: ' operating two producing blocks in the Oriente Basin, the source of 85–90% of national crude production.',
      p2: 'Our assets combine strategic location, direct pipeline access, grid connectivity, and internal gas-fired power generation, enabling operational resilience and cost discipline.',
    },
    footprint: {
      heading: 'Asset Footprint',
      block52: 'Block 52',
      block54: 'Block 54',
      desc52: 'Producing hydrocarbon asset supporting sustained output and operational continuity.',
      desc54: 'Producing hydrocarbon asset supporting sustained output and operational continuity.',
    },
    advantages: {
      heading: 'Strategic Advantages',
      cards: [
        { title: 'Direct Access to Export Pipelines', desc: 'Connected to both the SOTE and OCP national pipeline systems, enabling direct crude oil export without third-party dependency.' },
        { title: 'Internal Gas Monetization', desc: 'On-site gas-fired power generation integrated with the national grid, providing revenue diversification and operational cost savings.' },
        { title: 'Grid Connectivity (Block 54)', desc: "On-site generation capacity connected to Ecuador's national electrical grid, enabling surplus power sale and reduced operating costs." },
        { title: 'Disciplined Production Base', desc: 'Current stabilized production of approximately 5,000 BOPD across two operated blocks with established infrastructure and field operations.' },
      ],
    },
    glance: {
      pre: 'Orion at a',
      main: 'glance',
      stats: [
        { label: 'Current bbl/d Production' },
        { label: 'Projected bbl/d' },
        { label: 'MCBFD Production' },
        { label: 'MCBFD Production' },
        { label: 'CAPEX Executed' },
        { label: 'CAPEX Projected (12 Months)' },
        { label: 'MMboe Cumulative Production' },
        { label: 'Mboe Proved Reserves' },
      ],
    },
    macro: {
      heading: 'Macro Positioning',
      rows: [
        "Oil is Ecuador's #1 export product.",
        "Ecuador is the third largest country with oil reserves in LATAM (X MM reserves)",
        "Ecuador produces roughly +500k barrels of oil/day",
        "Ecuador produces roughly +500k barrels of oil/day",
        "Ecuador's dollarized economy provides monetary stability",
      ],
    },
    esg: {
      heading: 'ESG & Operational Discipline',
      labels: ['Gas utilization for power', 'Reduced flaring', 'Grid integration', 'Local operational footprint'],
    },
    leadership: {
      heading: 'Leadership & Governance',
      desc: 'Our leadership team combines decades of experience in upstream oil and gas operations, financial structuring, and regulatory compliance across Latin America.',
      bullets: [
        'Over 200 years of collective experience.',
        'Our team comes with diversity (X% men, y% Female)',
        'Our team has drilled in experience more than X# of wells and Y# of Work Overs.',
      ],
      cta: 'Meet Our Leadership',
    },
    cta: {
      heading: 'Responsible Energy Development',
      text: "Orion's certified reserve base, established infrastructure, and structured governance provide a foundation for sustainable production and measured growth within Ecuador's core hydrocarbon basin.",
      btn: 'Contact us',
    },
    footer: { email: 'info@orion.com', copy: '© 2026 ORION' },
    /* About page */
    about: {
      heroTitle: "Independent Hydrocarbon Operator in Ecuador's Core Basin",
      heroDesc: 'Orion is a privately held hydrocarbon exploration and production company operating in the Oriente Basin of Ecuador. Since its founding in 2012, Orion has established a disciplined operational platform across two producing blocks, combining proven reserves with modern infrastructure.',
      stats: [
        { value: '20.3', unit: 'MMbbl', label: 'Certified Reserves' },
        { value: '~5,000', unit: 'bbl/d', label: 'Current Production' },
        { value: '2', unit: 'Blocks', label: 'Operated Assets' },
        { value: 'Est.', unit: '2012', label: 'Year Founded' },
      ],
      missionLabel: 'Our Mission',
      missionTitle: 'Disciplined Energy Production in Ecuador',
      missionText: 'Orion is committed to responsible and efficient hydrocarbon production. Our operations are grounded in safety, environmental stewardship, regulatory compliance, and constructive community engagement — creating long-term value for all stakeholders.',
      strategyTitle: 'Our Strategy',
      strategyCards: [
        { title: 'Operational Excellence', desc: 'Maintaining safe, efficient, and disciplined field operations across our two producing blocks in the Oriente Basin.' },
        { title: 'Resource Development', desc: 'Maximizing recovery from certified reserves through targeted investment in drilling, workovers, and infrastructure optimization.' },
        { title: 'Long-Term Value Creation', desc: 'Building a sustainable platform for growth through prudent capital allocation, regulatory compliance, and environmental stewardship.' },
      ],
      quoteText: '"Our approach is grounded in operational discipline, resource stewardship, and a commitment to the communities where we operate. We build for the long term."',
      quoteName: 'Diego Diaz',
      quoteRole: 'Chief Executive Officer',
      historyTitle: 'Our History',
      timeline: [
        { year: '2012', title: 'Foundation', desc: 'Orion is established in Ecuador with a focus on responsible hydrocarbon exploration and production in the Oriente Basin.' },
        { year: '2014–2016', title: 'Block Acquisition & Development', desc: 'Secured operatorship of Blocks 52 and 54. Initiated drilling campaigns and commenced first oil production.' },
        { year: '2017–2020', title: 'Operational Expansion', desc: 'Expanded production infrastructure, established pipeline access via SOTE and OCP systems, and integrated on-site gas-fired power generation.' },
        { year: '2021–Present', title: 'Consolidation & Growth', desc: 'Reached stabilized production of approximately 5,000 BOPD. Certified reserves of 20.3 MMbbl. Continued investment in reserve development and operational efficiency.' },
      ],
      foundationTitle: 'Institutional Foundation',
      foundationCards: [
        { title: 'Corporate Governance', desc: 'Structured governance framework with experienced board oversight and transparent reporting practices.' },
        { title: 'HSE Standards', desc: 'Comprehensive health, safety, and environmental protocols aligned with international industry standards.' },
        { title: 'Community Relations', desc: 'Constructive engagement with local communities through employment, infrastructure support, and social programs.' },
        { title: 'Regulatory Compliance', desc: 'Full compliance with Ecuadorian regulatory frameworks and applicable international operational standards.' },
      ],
      ctaHeading: 'Positioned for Disciplined Expansion',
      ctaText: "With certified reserves, established infrastructure, and a proven operational track record, Orion is positioned for measured growth within Ecuador's core hydrocarbon basin.",
    },
    /* Operations page */
    operations: {
      heroTitle: 'Operational Overview',
      heroDesc: "Orion operates two producing blocks in Ecuador's prolific Oriente Basin, the source of approximately 85–90% of the country's total crude oil production. Our operations combine established infrastructure with disciplined field management.",
      mapTitle: 'Our Blocks',
      block52Title: 'Block 52',
      block52Location: 'Oriente Basin, Ecuador',
      block52Desc: 'Producing hydrocarbon asset with established infrastructure, pipeline access, and on-site power generation capacity.',
      block52Stats: [
        { label: 'Status', value: 'Producing' },
        { label: 'Pipeline Access', value: 'SOTE & OCP' },
        { label: 'Infrastructure', value: 'Full facility' },
      ],
      block54Title: 'Block 54',
      block54Location: 'Oriente Basin, Ecuador',
      block54Desc: 'Producing asset with grid connectivity and gas monetization capability, supporting diversified revenue streams.',
      block54Stats: [
        { label: 'Status', value: 'Producing' },
        { label: 'Grid Connection', value: 'National grid' },
        { label: 'Power Generation', value: 'Gas-fired' },
      ],
      productionTitle: 'Production & Reserves',
      productionStats: [
        { value: '~5,000', label: 'Current Production (BOPD)' },
        { value: '20.3', label: 'Certified Reserves (MMbbl)' },
        { value: '3', label: 'Gas Production (MCFPD)' },
        { value: '26', label: 'Cumulative Production (MMboe)' },
      ],
      infraTitle: 'Infrastructure & Logistics',
      infraItems: [
        { title: 'Pipeline Systems', desc: 'Direct connection to SOTE and OCP national export pipeline systems, enabling efficient crude evacuation without third-party dependency.' },
        { title: 'Power Generation', desc: 'On-site gas-fired power generation integrated with the national electrical grid. Surplus capacity provides additional revenue through power sales.' },
        { title: 'Field Facilities', desc: 'Complete production facilities including separation, storage, pumping stations, and water treatment systems across both operated blocks.' },
        { title: 'Transportation', desc: 'Established road access and logistics network connecting field operations to regional infrastructure and export terminals.' },
      ],
      ctaHeading: 'Disciplined Operations, Proven Results',
      ctaText: "Orion's operational platform combines established infrastructure, proven reserves, and experienced management to deliver reliable production from Ecuador's core hydrocarbon basin.",
    },
    /* Impact page */
    impact: {
      heroTitle: 'Responsible Energy Development in Ecuador',
      heroDesc: 'Orion is committed to responsible and efficient energy development. Our operations prioritize safety, environmental stewardship, regulatory compliance, and constructive engagement with local communities.',
      pillarsTitle: 'Impact Pillars',
      pillars: [
        { title: 'Operational Safety', desc: 'Protecting our workforce and partners through rigorous safety standards and continuous training.' },
        { title: 'Environmental Stewardship', desc: 'Minimizing environmental impact through responsible operations and efficient resource management.' },
        { title: 'Community Engagement', desc: 'Working collaboratively with local communities to support sustainable development.' },
        { title: 'Regulatory Compliance', desc: 'Operating in full compliance with Ecuadorian regulatory frameworks and international industry standards.' },
      ],
      safetyLabel: 'Compliance',
      safetyTitle: 'Safety is always the most important section in oil & gas',
      safetyText: "The safety of our workforce, contractors, and partners is Orion's highest priority. Our operations are conducted under strict safety protocols designed to minimize risk and ensure operational integrity across all activities.",
      communityTitle: 'Community Engagement',
      communityCards: ['Local employment', 'Community programs', 'Infrastructure support'],
      regulatoryLabel: 'Compliance',
      regulatoryTitle: 'Regulatory Compliance',
      regulatoryText: "Orion operates in full compliance with Ecuador's Ministry of Energy and Natural Resources regulations and applicable environmental and operational standards. We maintain a disciplined compliance framework to ensure responsible and transparent operations.",
      ctaHeading: 'Responsible Energy Development',
      ctaText: 'Orion believes responsible energy development requires disciplined operations, strong governance, and constructive engagement with stakeholders. Our approach ensures that energy production supports both economic development and environmental stewardship.',
    },
  },
  es: {
    nav: { about: 'Acerca', operations: 'Operaciones', impact: 'Impacto' },
    hero: {
      title1: 'Operador Estratégico de Hidrocarburos',
      title2: 'en la Cuenca Central de Ecuador',
      subtitle: 'Bloques 52 y 54 — Cuenca Oriente',
      cta: 'Nuestras Operaciones',
    },
    intro: {
      bold: 'Orion es el cuarto productor independiente de petróleo y gas más grande de Ecuador,',
      light: ' operando dos bloques productores en la Cuenca Oriente, fuente del 85–90% de la producción nacional de crudo.',
      p2: 'Nuestros activos combinan ubicación estratégica, acceso directo a oleoductos, conectividad a la red eléctrica y generación interna de energía a gas, lo que permite resiliencia operativa y disciplina de costos.',
    },
    footprint: {
      heading: 'Huella de Activos',
      block52: 'Bloque 52',
      block54: 'Bloque 54',
      desc52: 'Activo hidrocarburífero en producción que respalda la continuidad operativa y el rendimiento sostenido.',
      desc54: 'Activo hidrocarburífero en producción que respalda la continuidad operativa y el rendimiento sostenido.',
    },
    advantages: {
      heading: 'Ventajas Estratégicas',
      cards: [
        { title: 'Acceso Directo a Oleoductos de Exportación', desc: 'Conectado a los sistemas nacionales de oleoductos SOTE y OCP, permitiendo la exportación directa de crudo sin dependencia de terceros.' },
        { title: 'Monetización Interna de Gas', desc: 'Generación de energía a gas en sitio integrada a la red nacional, proporcionando diversificación de ingresos y ahorro en costos operativos.' },
        { title: 'Conectividad a la Red (Bloque 54)', desc: 'Capacidad de generación en sitio conectada a la red eléctrica nacional de Ecuador, permitiendo la venta de excedentes de energía y reducción de costos operativos.' },
        { title: 'Base de Producción Disciplinada', desc: 'Producción estabilizada actual de aproximadamente 5,000 BOPD en dos bloques operados con infraestructura establecida y operaciones de campo.' },
      ],
    },
    glance: {
      pre: 'Orion de un',
      main: 'vistazo',
      stats: [
        { label: 'Producción actual bbl/d' },
        { label: 'bbl/d Proyectados' },
        { label: 'Producción MCBFD' },
        { label: 'Producción MCBFD' },
        { label: 'CAPEX Ejecutado' },
        { label: 'CAPEX Proyectado (12 Meses)' },
        { label: 'MMboe Producción Acumulada' },
        { label: 'Mboe Reservas Probadas' },
      ],
    },
    macro: {
      heading: 'Posicionamiento Macro',
      rows: [
        'El petróleo es el producto de exportación #1 de Ecuador.',
        'Ecuador es el tercer país con mayores reservas de petróleo en LATAM (X MM reservas)',
        'Ecuador produce aproximadamente +500k barriles de petróleo/día',
        'Ecuador produce aproximadamente +500k barriles de petróleo/día',
        'La economía dolarizada de Ecuador proporciona estabilidad monetaria',
      ],
    },
    esg: {
      heading: 'ESG y Disciplina Operativa',
      labels: ['Utilización de gas para energía', 'Reducción de quema', 'Integración a la red', 'Huella operativa local'],
    },
    leadership: {
      heading: 'Liderazgo y Gobernanza',
      desc: 'Nuestro equipo de liderazgo combina décadas de experiencia en operaciones upstream de petróleo y gas, estructuración financiera y cumplimiento regulatorio en América Latina.',
      bullets: [
        'Más de 200 años de experiencia colectiva.',
        'Nuestro equipo cuenta con diversidad (X% hombres, Y% mujeres)',
        'Nuestro equipo tiene experiencia en la perforación de más de X# pozos y Y# reacondicionamientos.',
      ],
      cta: 'Conozca Nuestro Liderazgo',
    },
    cta: {
      heading: 'Desarrollo Energético Responsable',
      text: 'La base de reservas certificadas, la infraestructura establecida y la gobernanza estructurada de Orion proporcionan una base para la producción sostenible y el crecimiento medido dentro de la cuenca hidrocarburífera central de Ecuador.',
      btn: 'Contáctenos',
    },
    footer: { email: 'info@orion.com', copy: '© 2026 ORION' },
    /* About page - Spanish */
    about: {
      heroTitle: 'Operador Independiente de Hidrocarburos en la Cuenca Central de Ecuador',
      heroDesc: 'Orion es una empresa privada de exploración y producción de hidrocarburos que opera en la Cuenca Oriente de Ecuador. Desde su fundación en 2012, Orion ha establecido una plataforma operativa disciplinada en dos bloques productores, combinando reservas probadas con infraestructura moderna.',
      stats: [
        { value: '20.3', unit: 'MMbbl', label: 'Reservas Certificadas' },
        { value: '~5,000', unit: 'bbl/d', label: 'Producción Actual' },
        { value: '2', unit: 'Bloques', label: 'Activos Operados' },
        { value: 'Est.', unit: '2012', label: 'Año de Fundación' },
      ],
      missionLabel: 'Nuestra Misión',
      missionTitle: 'Producción Energética Disciplinada en Ecuador',
      missionText: 'Orion está comprometido con la producción de hidrocarburos responsable y eficiente. Nuestras operaciones se basan en la seguridad, la gestión ambiental, el cumplimiento regulatorio y el compromiso constructivo con la comunidad, creando valor a largo plazo para todos los interesados.',
      strategyTitle: 'Nuestra Estrategia',
      strategyCards: [
        { title: 'Excelencia Operativa', desc: 'Manteniendo operaciones de campo seguras, eficientes y disciplinadas en nuestros dos bloques productores en la Cuenca Oriente.' },
        { title: 'Desarrollo de Recursos', desc: 'Maximizando la recuperación de reservas certificadas mediante inversión dirigida en perforación, reacondicionamiento y optimización de infraestructura.' },
        { title: 'Creación de Valor a Largo Plazo', desc: 'Construyendo una plataforma sostenible para el crecimiento mediante la asignación prudente de capital, cumplimiento regulatorio y gestión ambiental.' },
      ],
      quoteText: '"Nuestro enfoque se basa en la disciplina operativa, la gestión de recursos y el compromiso con las comunidades donde operamos. Construimos para el largo plazo."',
      quoteName: 'Diego Diaz',
      quoteRole: 'Director Ejecutivo',
      historyTitle: 'Nuestra Historia',
      timeline: [
        { year: '2012', title: 'Fundación', desc: 'Orion se establece en Ecuador con enfoque en la exploración y producción responsable de hidrocarburos en la Cuenca Oriente.' },
        { year: '2014–2016', title: 'Adquisición y Desarrollo de Bloques', desc: 'Se aseguró la operación de los Bloques 52 y 54. Se iniciaron campañas de perforación y comenzó la primera producción de petróleo.' },
        { year: '2017–2020', title: 'Expansión Operativa', desc: 'Se expandió la infraestructura de producción, se estableció acceso a oleoductos SOTE y OCP, y se integró generación de energía a gas en sitio.' },
        { year: '2021–Presente', title: 'Consolidación y Crecimiento', desc: 'Se alcanzó producción estabilizada de aproximadamente 5,000 BOPD. Reservas certificadas de 20.3 MMbbl. Inversión continua en desarrollo de reservas y eficiencia operativa.' },
      ],
      foundationTitle: 'Fundación Institucional',
      foundationCards: [
        { title: 'Gobierno Corporativo', desc: 'Marco de gobierno estructurado con supervisión experimentada de la junta directiva y prácticas de reporte transparentes.' },
        { title: 'Estándares HSE', desc: 'Protocolos integrales de salud, seguridad y medio ambiente alineados con estándares internacionales de la industria.' },
        { title: 'Relaciones Comunitarias', desc: 'Compromiso constructivo con comunidades locales a través de empleo, apoyo a infraestructura y programas sociales.' },
        { title: 'Cumplimiento Regulatorio', desc: 'Cumplimiento total con los marcos regulatorios ecuatorianos y estándares operativos internacionales aplicables.' },
      ],
      ctaHeading: 'Posicionado para una Expansión Disciplinada',
      ctaText: 'Con reservas certificadas, infraestructura establecida y un historial operativo comprobado, Orion está posicionado para un crecimiento medido dentro de la cuenca hidrocarburífera central de Ecuador.',
    },
    /* Operations page - Spanish */
    operations: {
      heroTitle: 'Resumen Operativo',
      heroDesc: 'Orion opera dos bloques productores en la prolífica Cuenca Oriente de Ecuador, fuente de aproximadamente el 85–90% de la producción total de crudo del país. Nuestras operaciones combinan infraestructura establecida con gestión disciplinada de campo.',
      mapTitle: 'Nuestros Bloques',
      block52Title: 'Bloque 52',
      block52Location: 'Cuenca Oriente, Ecuador',
      block52Desc: 'Activo hidrocarburífero en producción con infraestructura establecida, acceso a oleoductos y capacidad de generación de energía en sitio.',
      block52Stats: [
        { label: 'Estado', value: 'En Producción' },
        { label: 'Acceso a Oleoductos', value: 'SOTE y OCP' },
        { label: 'Infraestructura', value: 'Instalación completa' },
      ],
      block54Title: 'Bloque 54',
      block54Location: 'Cuenca Oriente, Ecuador',
      block54Desc: 'Activo en producción con conectividad a la red y capacidad de monetización de gas, apoyando flujos de ingresos diversificados.',
      block54Stats: [
        { label: 'Estado', value: 'En Producción' },
        { label: 'Conexión a Red', value: 'Red nacional' },
        { label: 'Generación', value: 'A gas' },
      ],
      productionTitle: 'Producción y Reservas',
      productionStats: [
        { value: '~5,000', label: 'Producción Actual (BOPD)' },
        { value: '20.3', label: 'Reservas Certificadas (MMbbl)' },
        { value: '3', label: 'Producción de Gas (MCFPD)' },
        { value: '26', label: 'Producción Acumulada (MMboe)' },
      ],
      infraTitle: 'Infraestructura y Logística',
      infraItems: [
        { title: 'Sistemas de Oleoductos', desc: 'Conexión directa a los sistemas nacionales de exportación SOTE y OCP, permitiendo la evacuación eficiente de crudo sin dependencia de terceros.' },
        { title: 'Generación de Energía', desc: 'Generación de energía a gas en sitio integrada a la red eléctrica nacional. La capacidad excedente proporciona ingresos adicionales a través de la venta de energía.' },
        { title: 'Instalaciones de Campo', desc: 'Instalaciones de producción completas incluyendo separación, almacenamiento, estaciones de bombeo y sistemas de tratamiento de agua en ambos bloques.' },
        { title: 'Transporte', desc: 'Acceso vial establecido y red logística que conecta las operaciones de campo con la infraestructura regional y terminales de exportación.' },
      ],
      ctaHeading: 'Operaciones Disciplinadas, Resultados Comprobados',
      ctaText: 'La plataforma operativa de Orion combina infraestructura establecida, reservas probadas y gestión experimentada para entregar producción confiable desde la cuenca hidrocarburífera central de Ecuador.',
    },
    /* Impact page - Spanish */
    impact: {
      heroTitle: 'Desarrollo Energético Responsable en Ecuador',
      heroDesc: 'Orion está comprometido con el desarrollo energético responsable y eficiente. Nuestras operaciones priorizan la seguridad, la gestión ambiental, el cumplimiento regulatorio y el compromiso constructivo con las comunidades locales.',
      pillarsTitle: 'Pilares de Impacto',
      pillars: [
        { title: 'Seguridad Operativa', desc: 'Protegiendo a nuestra fuerza laboral y socios mediante rigurosos estándares de seguridad y capacitación continua.' },
        { title: 'Gestión Ambiental', desc: 'Minimizando el impacto ambiental mediante operaciones responsables y gestión eficiente de recursos.' },
        { title: 'Compromiso Comunitario', desc: 'Trabajando colaborativamente con comunidades locales para apoyar el desarrollo sostenible.' },
        { title: 'Cumplimiento Regulatorio', desc: 'Operando en pleno cumplimiento con los marcos regulatorios ecuatorianos y estándares internacionales de la industria.' },
      ],
      safetyLabel: 'Cumplimiento',
      safetyTitle: 'La seguridad es siempre la sección más importante en petróleo y gas',
      safetyText: 'La seguridad de nuestra fuerza laboral, contratistas y socios es la máxima prioridad de Orion. Nuestras operaciones se realizan bajo estrictos protocolos de seguridad diseñados para minimizar riesgos y asegurar la integridad operativa en todas las actividades.',
      communityTitle: 'Compromiso Comunitario',
      communityCards: ['Empleo local', 'Programas comunitarios', 'Apoyo a infraestructura'],
      regulatoryLabel: 'Cumplimiento',
      regulatoryTitle: 'Cumplimiento Regulatorio',
      regulatoryText: 'Orion opera en pleno cumplimiento con las regulaciones del Ministerio de Energía y Recursos Naturales de Ecuador y los estándares ambientales y operativos aplicables. Mantenemos un marco de cumplimiento disciplinado para asegurar operaciones responsables y transparentes.',
      ctaHeading: 'Desarrollo Energético Responsable',
      ctaText: 'Orion cree que el desarrollo energético responsable requiere operaciones disciplinadas, gobernanza fuerte y compromiso constructivo con los interesados. Nuestro enfoque asegura que la producción de energía apoye tanto el desarrollo económico como la gestión ambiental.',
    },
  },
};

/* ── Language Context ── */
export const LangContext = createContext('en');
export function useLang() { return useContext(LangContext); }
export function useT() {
  const lang = useLang();
  return translations[lang];
}

/* ── Scroll-reveal hook ── */
export function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return ref;
}

/* ── Animated counter hook ── */
export function useCountUp(end, duration = 1600, startOnVisible = true) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    if (!startOnVisible) return;
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const numeric = parseFloat(String(end).replace(/[^0-9.]/g, ''));
          const tick = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(numeric * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end, duration, startOnVisible]);

  return { ref, value };
}

/* ── Reveal wrapper component ── */
export function Reveal({ as: Tag = 'div', className = '', threshold = 0.15, children, ...rest }) {
  const ref = useReveal(threshold);
  return <Tag className={`reveal ${className}`} ref={ref} {...rest}>{children}</Tag>;
}

/* ── Shared Nav component ── */
export function NavBar({ lang, setLang, t, variant = 'primary' }) {
  // We import useNavigate/Link at the call site since this is a shared component
  // Instead, use window.location or pass navigate as prop
  return null; // Nav is rendered inline in each page for simplicity
}

/* ── Shared Footer ── */
export function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <img src="/assets/footer_logo.svg" alt="Orion" className="footer-logo" />
        <div className="footer-right">
          <span className="footer-link">{t.footer.email}</span>
          <span className="footer-link">{t.footer.copy}</span>
        </div>
      </div>
    </footer>
  );
}

/* ── Shared CTA Section ── */
export function CtaSection({ heading, text, btnText }) {
  return (
    <section className="cta-section">
      <Reveal as="h2" className="cta-heading">{heading}</Reveal>
      <Reveal as="p" className="cta-text">{text}</Reveal>
      <Reveal>
        <button className="btn-cta">
          <span className="btn-cta-text">{btnText}</span>
        </button>
      </Reveal>
    </section>
  );
}
