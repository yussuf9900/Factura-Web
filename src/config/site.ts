export const SITE = {
  name: 'Factura',
  tagline: 'Catalogue, factures PDF et sauvegarde locale — 100 % hors-ligne.',
  description:
    'Application mobile de gestion de catalogue produits & services, génération de factures PDF/PNG en F CFA et sauvegarde locale autonome, sans compte ni cloud.',
  locale: 'fr_FR',
  lang: 'fr',
  github: {
    owner: 'yussuf9900',
    appRepo: 'Factura',
    webRepo: 'Factura-Web',
    appUrl: 'https://github.com/yussuf9900/Factura',
    webUrl: 'https://github.com/yussuf9900/Factura-Web',
    releasesApiUrl: 'https://api.github.com/repos/yussuf9900/Factura/releases',
    releasesHtmlUrl: 'https://github.com/yussuf9900/Factura/releases',
    issuesUrl: 'https://github.com/yussuf9900/Factura/issues',
  },
  maintainer: {
    name: 'yussuf9900',
    email: 'yussuf9900@gmail.com',
  },
  nav: [
    { label: 'Accueil', href: '/' },
    { label: 'Fonctionnalités', href: '/fonctionnalites' },
    { label: 'Téléchargement', href: '/telechargement' },
    { label: 'Changelog', href: '/changelog' },
    { label: 'Assistance', href: '/assistance' },
  ],
  legalNav: [
    { label: 'Confidentialité', href: '/confidentialite' },
    { label: 'Conditions', href: '/conditions' },
    { label: 'Mentions légales', href: '/mentions-legales' },
  ],
} as const;
