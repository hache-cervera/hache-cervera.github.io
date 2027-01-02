import { createContext, useContext, useEffect, useState } from 'react';

/* All home copy lives here, one object per language. English is the default.
   `now` carries its own date: change the date and the lines together. */
export const translations = {
  en: {
    nav: { label: 'Main', research: 'Research', projects: 'Projects', about: 'About' },
    hero: {
      kicker: '/ Ada (hache) Cervera, from Valencia',
      h1a: "I don't make pretty things.",
      h1b: 'I make things that work,',
      h1c: 'and happen to be pretty.',
      sub: 'I work on websites: infrastructure, security and WordPress. This is where I publish the research I run on my own and the projects I build at home.',
      research: 'Research',
      projects: 'Projects',
      scroll: 'Scroll',
    },
    now: {
      label: 'Now',
      date: 'January 2027',
      items: [
        'Writing a series on web security and infrastructure, with post-quantum cryptography in the background.',
        'Building a long-range radio network with a friend.',
        'Turning a PSP into the control panel for my server.',
      ],
    },
    research: {
      label: '/ 01 · Research',
      h2: 'Questions I wanted answered',
      intro: 'Each study explains how it was done, what it cannot prove, and links its data.',
      all: 'All research',
      allHref: 'research/',
      cta: 'Read the research',
      featured: {
        kicker: 'December 2026 · Post-quantum cryptography',
        title: 'Is it quantum safe? I attacked a Pokémon card with a quantum computer',
        text: "Card 15/98 against a real IBM quantum computer running Shor's algorithm. What a quantum computer breaks today, and five questions to tell whether \"quantum safe\" is smoke.",
        alt: 'Terminal with the result of the attack, 15 = 3 x 5, and the Deerling card held up to the screen',
        href: 'research/is-it-quantum-safe/',
      },
      items: [
        { date: 'Nov 2026', topic: 'Security', title: 'How long would it take to steal your password?', stat: '3/20', statLabel: 'fall with MD5; with bcrypt, none', href: 'research/how-websites-store-your-password/' },
        { date: 'Oct 2026', topic: 'Shopify', title: 'What is a supplier catalogue missing for Shopify?', stat: '0/37,948', statLabel: 'products arrive with a photo', href: 'research/supplier-catalogues/' },
        { date: 'Oct 2026', topic: 'Infrastructure', title: 'Are .es sites ready for 100-day certificates?', stat: '421/958', statLabel: 'already renew at the 2027 pace', href: 'research/certificates/' },
        { date: 'Oct 2026', topic: 'Public websites', title: 'How slow and accessible are city council websites?', stat: '42/49', statLabel: 'home pages with WCAG errors on desktop', href: 'research/city-councils/' },
        { date: 'Oct 2026', topic: 'AI search', title: 'Is the IBEX 35 ready for AI search?', stat: '0/35', statLabel: 'close their robots.txt to AI search bots', href: 'research/ibex-35-ai/' },
      ],
    },
    projects: {
      label: '/ 02 · Projects',
      h2: 'Things I build to understand them',
      intro: 'Some are finished and some are half built. The label on each one says which.',
      featured: {
        status: 'Published',
        name: 'yogurTLS',
        text: "Checks any website's TLS certificate with one command and tells you what is wrong and how to fix it. Open source (MIT). It came out of the certificates study.",
        command: 'npx yogurtls yourdomain.com',
        alt: 'yogurTLS in a terminal: one certificate in green, one in amber and one in red, each with its fix',
        link: 'Code on GitHub',
        href: 'https://github.com/hache-cervera/yogurtls',
        more: 'The study behind it',
        moreHref: 'research/certificates/',
      },
      items: [
        { status: 'Running', name: 'hacheserver', text: 'A second-hand mini PC in my living room. Eight services on Docker and no open ports on the router.', cta: 'How it is built', href: 'work/homelab/' },
        { status: 'Running', name: 'devilfruittcg.com', text: 'A site about the One Piece card game, in Spanish, hosted on hacheserver. I use it to test what I learn.', cta: 'See the case', href: 'work/devilfruittcg/' },
        { status: 'Building', name: 'LoRa radio network', text: 'Two Meshtastic nodes, mine and a friend\'s, to send each other encrypted messages by radio with no internet or mobile coverage.' },
        { status: 'Building', name: 'Cyberdeck', text: 'A revived PSP-3004 as screen and controls, and an ESP32-S3 board as the brain. The plan is to run my server from it.' },
      ],
      work: 'I also keep the websites and tools I have built for clients.',
      workCta: 'Client work',
      workHref: 'work/',
    },
    about: {
      label: '/ 03 · About',
      h2a: "I'm Hache.",
      h2b: 'I started in design',
      h2c: 'and stayed for the servers.',
      p1: 'Graphic design and marketing came first. Then I got hooked on how sites work underneath: hosting, DNS, server config, migrations. I liked that more than the pixels, so I kept going down instead of back up.',
      p2: 'I learn by taking things apart. If I have a question and can measure it, it ends up as a study. If it can be soldered or installed, it ends up in my living room.',
      pathLabel: 'Where I come from',
      path: [
        { when: '2024 to 2026', what: 'Web platform, operations and WordPress at Neurona Digital', detail: 'More than 15 websites: hosting, DNS, migrations, backups and performance. Cofidis, Benimar and APM Terminals were among the clients.' },
        { when: '2024 to 2025', what: 'Marketing and sponsorships at Jump Yard', detail: 'The opening in Valencia and the deals with brands.' },
        { when: 'Before that', what: 'Graphic design, digital marketing and big data', detail: 'A degree and a master\'s.' },
      ],
      facts: [
        { k: 'What I do', v: 'Web platform, infrastructure, security and WordPress' },
        { k: 'Languages', v: 'Spanish, Valencian and English' },
      ],
    },
    reveal: {
      h2: 'Everything connects.',
      tail: 'What I learn on one project gets used in the next.',
      caption1: 'Live render: this chip runs in your browser.',
      caption2: 'No video, just code.',
    },
    contact: {
      label: '/ 04 · Contact',
      h2: 'Write to me.',
      p: 'To talk about a study, a project or a question of your own.',
    },
    skip: 'Skip to content',
    backToTop: 'Back to top',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
    footer: { copy: '© 2027 Ada (hache) Cervera. Built by hand in Valencia.' },
  },
  es: {
    nav: { label: 'Principal', research: 'Investigaciones', projects: 'Proyectos', about: 'Sobre mí' },
    hero: {
      kicker: '/ Ada (hache) Cervera, desde Valencia',
      h1a: 'No hago cosas bonitas.',
      h1b: 'Hago cosas que funcionan,',
      h1c: 'y de paso son bonitas.',
      sub: 'Trabajo con webs: infraestructura, seguridad y WordPress. Aquí publico lo que investigo por mi cuenta y los proyectos que voy montando en casa.',
      research: 'Investigaciones',
      projects: 'Proyectos',
      scroll: 'Scroll',
    },
    now: {
      label: 'Ahora',
      date: 'Enero 2027',
      items: [
        'Escribo una serie sobre seguridad e infraestructura web, con la criptografía poscuántica de fondo.',
        'Monto una red de radio de largo alcance con un amigo.',
        'Convierto una PSP en el panel de control de mi servidor.',
      ],
    },
    research: {
      label: '/ 01 · Investigaciones',
      h2: 'Preguntas que quería resolver',
      intro: 'Cada estudio cuenta cómo está hecho, qué no puede demostrar y enlaza sus datos.',
      all: 'Todas las investigaciones',
      allHref: 'research/es/',
      cta: 'Leer la investigación',
      featured: {
        kicker: 'Diciembre 2026 · Criptografía poscuántica',
        title: '¿Es quantum safe? Ataqué una carta Pokémon con un ordenador cuántico',
        text: 'La carta 15/98 contra un ordenador cuántico de IBM con el algoritmo de Shor. Qué rompe hoy un cuántico y cinco preguntas para saber si algo "quantum safe" es humo.',
        alt: 'Terminal con el resultado del ataque, 15 = 3 x 5, y la carta de Deerling delante de la pantalla',
        href: 'research/es/es-quantum-safe/',
      },
      items: [
        { date: 'Nov 2026', topic: 'Seguridad', title: '¿Cuánto tardaría en robar tu contraseña?', stat: '3/20', statLabel: 'caen con MD5; con bcrypt, ninguna', href: 'research/es/como-guarda-la-web-tu-contrasena/' },
        { date: 'Oct 2026', topic: 'Shopify', title: '¿Qué le falta a un catálogo de proveedor para Shopify?', stat: '0/37.948', statLabel: 'productos llegan con foto', href: 'research/es/catalogos-proveedores/' },
        { date: 'Oct 2026', topic: 'Infraestructura', title: '¿Están listas las webs .es para los certificados de 100 días?', stat: '421/958', statLabel: 'ya renuevan al ritmo de 2027', href: 'research/es/certificados/' },
        { date: 'Oct 2026', topic: 'Webs públicas', title: '¿Cómo de lentas y accesibles son las webs de los ayuntamientos?', stat: '42/49', statLabel: 'portadas con errores WCAG en escritorio', href: 'research/es/ayuntamientos/' },
        { date: 'Oct 2026', topic: 'Búsqueda con IA', title: '¿Está el IBEX 35 preparado para la búsqueda con IA?', stat: '0/35', statLabel: 'cierran su robots.txt a los bots de búsqueda con IA', href: 'research/es/ibex-35-ia/' },
      ],
    },
    projects: {
      label: '/ 02 · Proyectos',
      h2: 'Cosas que monto para entenderlas',
      intro: 'Unos están terminados y otros a medias. La etiqueta de cada uno lo dice.',
      featured: {
        status: 'Publicado',
        name: 'yogurTLS',
        text: 'Comprueba el certificado TLS de cualquier web con un comando y te dice qué está mal y cómo se arregla. Open source (MIT). Salió del estudio de certificados.',
        command: 'npx yogurtls tudominio.es --es',
        alt: 'yogurTLS en una terminal: un certificado en verde, otro en ámbar y otro en rojo, cada uno con su arreglo',
        link: 'Código en GitHub',
        href: 'https://github.com/hache-cervera/yogurtls',
        more: 'El estudio del que sale',
        moreHref: 'research/es/certificados/',
      },
      items: [
        { status: 'En marcha', name: 'hacheserver', text: 'Un mini PC de segunda mano en mi salón. Ocho servicios en Docker y ningún puerto abierto en el router.', cta: 'Cómo está montado', href: 'work/es/homelab/' },
        { status: 'En marcha', name: 'devilfruittcg.com', text: 'Una web sobre el juego de cartas de One Piece, alojada en hacheserver. En ella pruebo lo que voy aprendiendo.', cta: 'Ver el caso', href: 'work/es/devilfruittcg/' },
        { status: 'En construcción', name: 'Red de radio LoRa', text: 'Dos nodos Meshtastic, el mío y el de un amigo, para mandarnos mensajes cifrados por radio sin internet ni cobertura móvil.' },
        { status: 'En construcción', name: 'Cyberdeck', text: 'Una PSP-3004 revivida como pantalla y mando, y una placa ESP32-S3 como cerebro. El plan es manejar mi servidor desde ahí.' },
      ],
      work: 'También guardo las webs y herramientas que he hecho para clientes.',
      workCta: 'Trabajo para clientes',
      workHref: 'work/es/',
    },
    about: {
      label: '/ 03 · Sobre mí',
      h2a: 'Soy Hache.',
      h2b: 'Empecé en el diseño',
      h2c: 'y me quedé en los servidores.',
      p1: 'Primero fueron el diseño gráfico y el marketing. Luego me enganché a entender cómo funcionan las webs por dentro: hosting, DNS, configuración de servidor, migraciones. Me gustó más que los píxeles, así que seguí bajando capas en vez de volver a subir.',
      p2: 'Aprendo desmontando cosas. Si tengo una duda y se puede medir, acaba en un estudio. Si se puede soldar o instalar, acaba en mi salón.',
      pathLabel: 'De dónde vengo',
      path: [
        { when: '2024 a 2026', what: 'Plataforma web, operativa y WordPress en Neurona Digital', detail: 'Más de 15 webs: hosting, DNS, migraciones, backups y rendimiento. Entre los clientes, Cofidis, Benimar y APM Terminals.' },
        { when: '2024 a 2025', what: 'Marketing y patrocinios en Jump Yard', detail: 'La apertura en Valencia y los acuerdos con marcas.' },
        { when: 'Antes', what: 'Diseño gráfico, marketing digital y big data', detail: 'Un grado y un máster.' },
      ],
      facts: [
        { k: 'A qué me dedico', v: 'Plataforma web, infraestructura, seguridad y WordPress' },
        { k: 'Idiomas', v: 'Castellano, valenciano e inglés' },
      ],
    },
    reveal: {
      h2: 'Todo conecta.',
      tail: 'Lo que aprendo en un proyecto lo uso en el siguiente.',
      caption1: 'Render en vivo: este chip se ejecuta en tu navegador.',
      caption2: 'Sin vídeo, solo código.',
    },
    contact: {
      label: '/ 04 · Contacto',
      h2: 'Escríbeme.',
      p: 'Para hablar de un estudio, de un proyecto o de una duda tuya.',
    },
    skip: 'Saltar al contenido',
    backToTop: 'Volver arriba',
    toLight: 'Cambiar a modo claro',
    toDark: 'Cambiar a modo oscuro',
    footer: { copy: '© 2027 Ada (hache) Cervera. Hecho a mano en Valencia.' },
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
