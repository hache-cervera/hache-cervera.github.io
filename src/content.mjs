// All the copy of the home and of /research/, one object per language.
// Keep it short: a name, a figure, a few words. The studies and cases tell the rest.
// A new study goes first in `studies`; the home shows the first three with `home: true`.
const study = (o) => o;

export const studies = [
  study({
    id: 'quantum', home: true, stat: '15=3×5', date: '2026-12-16',
    en: { href: '/research/is-it-quantum-safe/', title: 'Is it quantum safe?', note: 'A Pokémon card against an IBM quantum computer' },
    es: { href: '/research/es/es-quantum-safe/', title: '¿Es quantum safe?', note: 'Una carta Pokémon contra un ordenador cuántico de IBM' },
  }),
  study({
    id: 'passwords', home: true, stat: '3/20', date: '2026-11-03',
    en: { href: '/research/how-websites-store-your-password/', title: 'How long to steal your password?', note: 'Passwords cracked when stored with MD5' },
    es: { href: '/research/es/como-guarda-la-web-tu-contrasena/', title: '¿Cuánto tardaría en robar tu contraseña?', note: 'Contraseñas que caen guardadas con MD5' },
  }),
  study({
    id: 'certificates', home: true, stat: '421/958', date: '2026-10-10',
    en: { href: '/research/certificates/', title: '100-day certificates', note: '.es sites that already renew at the 2027 pace' },
    es: { href: '/research/es/certificados/', title: 'Certificados de 100 días', note: 'Webs .es que ya renuevan al ritmo de 2027' },
  }),
  study({
    id: 'catalogues', stat: { en: '0/37,948', es: '0/37.948' }, date: '2026-10-26',
    en: { href: '/research/supplier-catalogues/', title: 'Supplier catalogues for Shopify', note: 'Products that arrive with a photo' },
    es: { href: '/research/es/catalogos-proveedores/', title: 'Catálogos de proveedor para Shopify', note: 'Productos que llegan con foto' },
  }),
  study({
    id: 'councils', stat: '42/49', date: '2026-10-06',
    en: { href: '/research/city-councils/', title: 'City council websites', note: 'Home pages with accessibility errors' },
    es: { href: '/research/es/ayuntamientos/', title: 'Webs de ayuntamientos', note: 'Portadas con errores de accesibilidad' },
  }),
  study({
    id: 'ibex', stat: '0/35', date: '2026-10-06',
    en: { href: '/research/ibex-35-ai/', title: 'IBEX 35 and AI search', note: 'Companies that close robots.txt to AI search bots' },
    es: { href: '/research/es/ibex-35-ia/', title: 'IBEX 35 y búsqueda con IA', note: 'Empresas que cierran robots.txt a los bots de búsqueda con IA' },
  }),
];

export const projects = [
  { id: 'yogurt', name: 'yogurTLS', en: { note: 'TLS certificate checker. Open source.', href: 'https://github.com/hache-cervera/yogurtls' }, es: { note: 'Comprobador de certificados TLS. Open source.', href: 'https://github.com/hache-cervera/yogurtls' } },
  { id: 'server', name: 'hacheserver', en: { note: 'Home server. 8 services, 0 open ports.', href: '/work/homelab/' }, es: { note: 'Servidor en casa. 8 servicios, 0 puertos abiertos.', href: '/work/es/homelab/' } },
  { id: 'bike', name: { en: 'Bike computer', es: 'Ciclocomputador' }, en: { note: 'ESP32-S3, GPS and e-ink. In progress.' }, es: { note: 'ESP32-S3, GPS y tinta electrónica. En construcción.' } },
  { id: 'deck', name: 'Cyberdeck', en: { note: 'PSP-3004 and ESP32-S3. In progress.' }, es: { note: 'PSP-3004 y ESP32-S3. En construcción.' } },
  { id: 'phone', name: 'Android 17', en: { note: 'On an iPhone 6s Plus.' }, es: { note: 'En un iPhone 6s Plus.' } },
  { id: 'radio', name: 'Meshtastic', en: { note: 'Encrypted messages over LoRa radio.' }, es: { note: 'Mensajes cifrados por radio LoRa.' } },
  { id: 'card', name: 'devilfruittcg', en: { note: 'One Piece TCG site, self-hosted.', href: '/work/devilfruittcg/' }, es: { note: 'Web de One Piece TCG, autoalojada.', href: '/work/es/devilfruittcg/' } },
];

export const brands = [['Cofidis', 'cofidis'], ['Benimar', 'benimar'], ['APM Terminals', 'apm-terminals']];

export const copy = {
  en: {
    home: '/', research: '/research/', work: '/work/', other: 'es',
    title: 'Hache Cervera | Web, infrastructure and security',
    desc: 'Research and projects by Ada (Hache) Cervera: web, infrastructure, security and electronics. Valencia.',
    researchDesc: 'Studies by Hache Cervera on web security, infrastructure and performance, with their method and data.',
    skip: 'Skip to content', menu: 'Main', theme: 'Switch between light and dark',
    nav: { research: 'Research', projects: 'Projects', about: 'About' },
    h1: ["I don't make pretty things.", 'I make things that work,', 'and happen to be pretty.'],
    field: 'Web, infrastructure and security',
    all: `See all ${studies.length}`,
    researchNote: 'Each one with its method, its limits and its data.',
    brands: 'I have worked for brands such as',
    client: 'Client work', clientNote: 'Websites, migrations and tools.',
    facts: [
      ['Work', ['Web platform', 'Infrastructure', 'Security', 'WordPress']],
      ['Before', ['Neurona Digital, 2024 to 2026', 'Jump Yard, 2024 to 2025']],
      ['Studies', ['Graphic design', "Master's in digital marketing and big data"]],
      ['Languages', ['Spanish', 'Valencian', 'English']],
    ],
    learning: ['Learning', 'Hardware and electronics'],
  },
  es: {
    home: '/es/', research: '/research/es/', work: '/work/es/', other: 'en',
    title: 'Hache Cervera | Web, infraestructura y seguridad',
    desc: 'Investigaciones y proyectos de Ada (Hache) Cervera: web, infraestructura, seguridad y electrónica. Valencia.',
    researchDesc: 'Estudios de Hache Cervera sobre seguridad, infraestructura y rendimiento web, con su método y sus datos.',
    skip: 'Saltar al contenido', menu: 'Principal', theme: 'Cambiar entre claro y oscuro',
    nav: { research: 'Investigaciones', projects: 'Proyectos', about: 'Sobre mí' },
    h1: ['No hago cosas bonitas.', 'Hago cosas que funcionan,', 'y de paso son bonitas.'],
    field: 'Web, infraestructura y seguridad',
    all: `Ver las ${studies.length}`,
    researchNote: 'Cada una con su método, sus límites y sus datos.',
    brands: 'He trabajado para marcas como',
    client: 'Para clientes', clientNote: 'Webs, migraciones y herramientas.',
    facts: [
      ['Trabajo', ['Plataforma web', 'Infraestructura', 'Seguridad', 'WordPress']],
      ['Antes', ['Neurona Digital, 2024 a 2026', 'Jump Yard, 2024 a 2025']],
      ['Estudios', ['Diseño gráfico', 'Máster en marketing digital y big data']],
      ['Idiomas', ['Castellano', 'Valenciano', 'Inglés']],
    ],
    learning: ['Aprendiendo', 'Hardware y electrónica'],
  },
};
