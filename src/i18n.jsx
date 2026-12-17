import { createContext, useContext, useEffect, useState } from 'react';

/* All home copy lives here, one object per language. English is the default. */
export const translations = {
  en: {
    hero: {
      kicker: '/ Ada (hache) Cervera, Web Platform, Infrastructure, Security and WordPress Specialist',
      h1a: "I don't make pretty things.",
      h1b: 'I make things that work,',
      h1c: 'and happen to be pretty.',
      sub1: '15+ live web properties, end to end.',
      sub2: 'Hosting, DNS, migrations, performance.',
      sub3: 'Technical SEO. Remote and async.',
      status: 'Open to remote roles: Webmaster, WordPress Specialist, Web Operations, CMS Specialist, web performance and accessibility.',
      cv: 'CV (PDF)',
      cta: 'My stack',
      portfolio: 'Portfolio',
      research: 'Research',
      scroll: 'Scroll',
      menu: 'Jump straight to',
      cats: { infra: 'Infrastructure', seo: 'SEO / GEO / AEO', web: 'Websites', design: 'Design', video: 'Video' },
    },
    about: {
      label: '/ 01 · About',
      h2a: "I'm Hache.",
      h2b: 'I keep websites running,',
      h2c: 'from the server to the search results.',
      p1: 'Graphic design and marketing came first. Then I got hooked on how sites work underneath: hosting, DNS, server config, migrations. I liked that more than the pixels, so I kept going down instead of back up.',
      layersLabel: 'Three layers, bottom up',
      layers: [
        {
          n: '03',
          name: 'Search',
          line: 'Technical audits, hreflang, schema and internal linking across 15+ multilingual sites.',
          tools: ['Screaming Frog', 'Ahrefs', 'Semrush', 'GA4', 'GTM', 'Search Console'],
        },
        {
          n: '02',
          name: 'CMS',
          line: 'WordPress end to end, written rather than dragged. Four platforms in production.',
          tools: ['Custom child themes', 'WooCommerce', 'WPML', 'Elementor Pro', 'Shopify', 'PrestaShop'],
        },
        {
          n: '01',
          name: 'Infrastructure',
          line: 'The machine underneath. This is the layer most people skip, and the one I went looking for.',
          tools: ['Hosting', 'cPanel', 'Plesk', 'SSH', 'DNS', 'Cloudflare', 'SSL', 'Backups'],
        },
      ],
      geoNote: 'Since 2025 also AEO and GEO in production: structured data, crawler access for LLMs and citation tracking in generative search. Few people are measuring it yet. I started because I wanted to know whether it works.',
      labLabel: 'The lab',
      labKit: ['Linux · Docker · Nginx', 'LoRA models', 'ESP32 boards'],
      p2: 'Valencia-based, working remote and async.',
      stat1: 'Live web properties',
      stat2: 'CMS platforms in production',
      p3: 'Multilingual multi-site work with WPML and hreflang across Spanish, Valencian and English. Clients have included Cofidis, Benimar and APM Terminals.',
      p4: 'For the same reason I run my own server at home. devilfruittcg.com is a niche One Piece TCG WordPress site on a Linux box with Docker and Nginx, in my living room. My lab. When the site behaves, the machine goes to LoRA models and ESP32 boards. I like understanding the layer underneath the thing that is supposed to just work.',
      factsLabel: 'At a glance',
      facts: [
        { k: 'Role', v: 'Web Platform, Infrastructure, Security and WordPress Specialist' },
        { k: 'Based', v: 'Valencia, Spain' },
        { k: 'Works', v: 'Remote, async, written-first' },
        { k: 'Owns', v: 'Hosting, DNS, CMS, performance, technical SEO' },
        { k: 'Languages', v: 'Spanish and Valencian native, English professional' },
        { k: 'Certified', v: 'Ahrefs 2026, GA4 2025, Cambridge B2 2019' },
      ],
      langsNote: 'English: B2 Cambridge on paper; in practice, a year living in Prague speaking English every day, and work with English-speaking clients.',
    },
    skills: {
      label: '/ 02 · Stack',
      note: 'Everything here runs in production on sites I maintain.',
    },
    works: { label: '/ 03 · Works', h2: 'I produced for brands such as' },
    research: {
      label: '/ 04 · Research',
      h2: 'Research I ran myself',
      intro: 'Studies with public data, the method on the page and the data downloadable.',
      all: 'All research',
      allHref: 'research/',
      items: [
        {
          kicker: 'December 2026 · Post-quantum cryptography',
          title: 'Is it quantum safe? I attacked a Pokémon card with a quantum computer',
          stat: '15 = 3 × 5',
          statLabel: 'on ibm_kingston, a real IBM machine, with 74.7% of measurements right',
          text: "Card 15/98 against an IBM quantum computer with Shor's algorithm: what a quantum computer breaks today, and five questions to tell whether \"quantum safe\" is smoke.",
          href: 'research/is-it-quantum-safe/',
          cta: 'Read the research',
        },
        {
          kicker: 'November 2026 · Web security',
          title: 'How long would it take to steal your password?',
          stat: '3/20',
          statLabel: 'fall when stored with MD5; with bcrypt, 0/20',
          text: 'The same 20 passwords, stored with MD5, SHA-256, bcrypt and Argon2id and attacked from a laptop with an RTX 4060.',
          href: 'research/how-websites-store-your-password/',
          cta: 'Read the research',
        },
        {
          kicker: 'October 2026 · Shopify',
          title: 'What is a supplier catalogue missing for Shopify?',
          stat: '0/37,948',
          statLabel: 'products arrive with a photo',
          text: '37,948 engine spare parts from five supplier sources, compared field by field with what Shopify and Google need: photos, GTINs, weights, filters and import limits.',
          href: 'research/supplier-catalogues/',
          cta: 'Read the research',
        },
        {
          kicker: 'October 2026 · Infrastructure',
          title: "Check your website's TLS/SSL certificate for free",
          stat: '421/958',
          statLabel: 'of the most visited .es sites already renew at the 2027 pace',
          text: 'What the 100-day certificates of 2027 mean, how the 1,000 most visited .es sites are doing, and yogurTLS, a free checker for your own site.',
          href: 'research/certificates/',
          cta: 'Read the research',
        },
      ],
    },
    experience: { label: '/ 05 · Experience', h2: "Where I've been building", proof: 'Check it:' },
    reveal: {
      h2: 'Everything connects.',
      pathTail: 'One loop, end to end.',
      caption1: 'Live render: this chip runs in your browser.',
      caption2: 'No video, just code.',
    },
    contact: {
      label: '/ 06 · Contact',
      h2: "Let's talk.",
      p: 'No forms. Just write to me.',
      cv: 'Download CV (PDF)',
    },
    skip: 'Skip to content',
    cvHref: 'cv/Ada-Cervera-WebPlatform-CV-ENG.pdf',
    path: ['Infrastructure', 'CMS', 'Search', 'Operations'],
    footer: { copy: '© 2026 Ada (hache) Cervera. Built by hand in Valencia.' },
  },
  es: {
    hero: {
      kicker: '/ Ada (hache) Cervera, Especialista en Plataforma Web, Infraestructura, Seguridad y WordPress',
      h1a: 'No hago cosas bonitas.',
      h1b: 'Hago cosas que funcionan,',
      h1c: 'y de paso son bonitas.',
      sub1: '15+ webs en producción, de principio a fin.',
      sub2: 'Hosting, DNS, migraciones, rendimiento.',
      sub3: 'SEO técnico. En remoto y en asíncrono.',
      status: 'Abierta a puestos en remoto: Webmaster, WordPress Specialist, Web Operations, CMS Specialist, rendimiento y accesibilidad web.',
      cv: 'CV (PDF)',
      cta: 'Mi stack',
      portfolio: 'Portfolio',
      research: 'Investigación',
      scroll: 'Scroll',
      menu: 'Ir directamente a',
      cats: { infra: 'Infraestructura', seo: 'SEO / GEO / AEO', web: 'Webs', design: 'Diseño', video: 'Vídeo' },
    },
    about: {
      label: '/ 01 · Sobre mí',
      h2a: 'Soy Hache.',
      h2b: 'Me encargo de que las webs funcionen,',
      h2c: 'del servidor al buscador.',
      p1: 'Primero fueron el diseño gráfico y el marketing. Luego me enganché a entender cómo funcionan las webs por dentro: hosting, DNS, configuración de servidor, migraciones. Me gustó más que los píxeles, así que seguí bajando capas en vez de volver a subir.',
      layersLabel: 'Tres capas, de abajo arriba',
      layers: [
        {
          n: '03',
          name: 'Búsqueda',
          line: 'Auditorías técnicas, hreflang, schema y enlazado interno en más de quince sitios multiidioma.',
          tools: ['Screaming Frog', 'Ahrefs', 'Semrush', 'GA4', 'GTM', 'Search Console'],
        },
        {
          n: '02',
          name: 'CMS',
          line: 'WordPress de principio a fin, escrito y no arrastrado. Cuatro plataformas en producción.',
          tools: ['Child themes propios', 'WooCommerce', 'WPML', 'Elementor Pro', 'Shopify', 'PrestaShop'],
        },
        {
          n: '01',
          name: 'Infraestructura',
          line: 'La máquina de debajo. Es la capa que casi todo el mundo se salta, y la que yo fui a buscar.',
          tools: ['Hosting', 'cPanel', 'Plesk', 'SSH', 'DNS', 'Cloudflare', 'SSL', 'Backups'],
        },
      ],
      geoNote: 'Desde 2025 también AEO y GEO en producción: datos estructurados, acceso para crawlers de LLMs y seguimiento de citaciones en búsqueda generativa. Todavía lo mide poca gente. Empecé porque quería saber si funciona.',
      labLabel: 'El laboratorio',
      labKit: ['Linux · Docker · Nginx', 'Modelos LoRA', 'Placas ESP32'],
      p2: 'Desde Valencia, en remoto y en asíncrono.',
      stat1: 'Webs en producción',
      stat2: 'CMS en producción',
      p3: 'Trabajo multisite y multiidioma con WPML y hreflang en castellano, valenciano e inglés. Entre los clientes, Cofidis, Benimar y APM Terminals.',
      p4: 'Por la misma razón tengo mi propio servidor en casa. devilfruittcg.com es un WordPress de nicho sobre One Piece TCG en una máquina Linux con Docker y Nginx, en mi salón. Mi laboratorio. Cuando la web se porta bien, la máquina se va a modelos LoRA y placas ESP32. Me gusta entender la capa de debajo de la cosa que se supone que funciona.',
      factsLabel: 'De un vistazo',
      facts: [
        { k: 'Puesto', v: 'Especialista en Plataforma Web, Infraestructura, Seguridad y WordPress' },
        { k: 'Ubicación', v: 'Valencia, España' },
        { k: 'Modo', v: 'En remoto, asíncrono, por escrito' },
        { k: 'Responsable de', v: 'Hosting, DNS, CMS, rendimiento y SEO técnico' },
        { k: 'Idiomas', v: 'Castellano y valenciano nativos, inglés profesional' },
        { k: 'Certificaciones', v: 'Ahrefs 2026, GA4 2025, Cambridge B2 2019' },
      ],
      langsNote: 'Inglés: B2 Cambridge sobre el papel; en la práctica, un año viviendo en Praga hablando inglés a diario, y trabajo con clientes en inglés.',
    },
    skills: {
      label: '/ 02 · Stack',
      note: 'Todo esto está en producción en webs que mantengo.',
    },
    works: { label: '/ 03 · Trabajos', h2: 'He producido para marcas como' },
    research: {
      label: '/ 04 · Investigación',
      h2: 'Investigaciones propias',
      intro: 'Estudios con datos públicos, el método explicado y los datos para descargar.',
      all: 'Todas las investigaciones',
      allHref: 'research/es/',
      items: [
        {
          kicker: 'Diciembre 2026 · Criptografía poscuántica',
          title: '¿Es quantum safe? Ataqué una carta Pokémon con un ordenador cuántico',
          stat: '15 = 3 × 5',
          statLabel: 'en ibm_kingston, una máquina real de IBM, con un 74,7% de medidas buenas',
          text: 'La carta 15/98 contra un ordenador cuántico de IBM con el algoritmo de Shor: qué rompe hoy un cuántico y cinco preguntas para saber si algo "quantum safe" es humo.',
          href: 'research/es/es-quantum-safe/',
          cta: 'Leer la investigación',
        },
        {
          kicker: 'Noviembre 2026 · Seguridad web',
          title: '¿Cuánto tardaría en robar tu contraseña?',
          stat: '3/20',
          statLabel: 'caen si se guardan con MD5; con bcrypt, 0/20',
          text: 'Las mismas 20 contraseñas, guardadas con MD5, SHA-256, bcrypt y Argon2id y atacadas desde un portátil con una RTX 4060.',
          href: 'research/es/como-guarda-la-web-tu-contrasena/',
          cta: 'Leer la investigación',
        },
        {
          kicker: 'Octubre 2026 · Shopify',
          title: '¿Qué le falta a un catálogo de proveedor para Shopify?',
          stat: '0/37.948',
          statLabel: 'productos llegan con foto',
          text: '37.948 recambios de motor de cinco fuentes de proveedor, comparados campo a campo con lo que necesitan Shopify y Google: fotos, GTIN, pesos, filtros y límites de importación.',
          href: 'research/es/catalogos-proveedores/',
          cta: 'Leer la investigación',
        },
        {
          kicker: 'Octubre 2026 · Infraestructura',
          title: 'Comprueba gratis el certificado TLS/SSL de tu web',
          stat: '421/958',
          statLabel: 'de las webs .es más visitadas ya renuevan al ritmo de 2027',
          text: 'Qué cambia con los certificados de 100 días en 2027, cómo están las 1.000 webs .es más visitadas y yogurTLS, un comprobador gratuito para tu web.',
          href: 'research/es/certificados/',
          cta: 'Leer la investigación',
        },
      ],
    },
    experience: { label: '/ 05 · Experiencia', h2: 'Dónde he estado construyendo', proof: 'Compruébalo:' },
    reveal: {
      h2: 'Todo conecta.',
      pathTail: 'Un solo ciclo, de principio a fin.',
      caption1: 'Render en vivo: este chip se ejecuta en tu navegador.',
      caption2: 'Sin vídeo, solo código.',
    },
    contact: {
      label: '/ 06 · Contacto',
      h2: 'Hablamos.',
      p: 'Sin formularios. Escríbeme y ya.',
      cv: 'Descargar CV (PDF)',
    },
    skip: 'Saltar al contenido',
    cvHref: 'cv/Ada-Cervera-WebPlatform-CV-ESP.pdf',
    path: ['Infraestructura', 'CMS', 'Búsqueda', 'Operativa'],
    footer: { copy: '© 2026 Ada (hache) Cervera. Hecho a mano en Valencia.' },
  },
};

const LangContext = createContext({ lang: 'en', setLang: () => {}, t: translations.en });

export function LangProvider({ children }) {
  // The URL decides the language: / is English, /es/ is Spanish (both prerendered).
  // A visitor who chose Spanish before and lands on / is sent to /es/.
  const [lang, setLang] = useState(() => (window.location.pathname.startsWith('/es') ? 'es' : 'en'));

  useEffect(() => {
    try {
      if (window.location.pathname === '/' && localStorage.getItem('lang') === 'es') window.location.replace('/es/');
    } catch {
      /* private mode */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* private mode */
    }
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
