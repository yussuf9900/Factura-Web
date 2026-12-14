export interface FeatureModule {
  id: 'catalogue' | 'factures' | 'profil' | 'sauvegardes';
  tone: 'cobalt' | 'jade' | 'plum' | 'navy';
  badge: string;
  title: string;
  summary: string;
  highlights: string[];
  benefit: string;
}

export const FACTURA_MODULES: FeatureModule[] = [
  {
    id: 'catalogue',
    tone: 'cobalt',
    badge: 'Catalogue',
    title: 'Organisez vos produits et services avec photos recadrées',
    summary:
      'Enregistrez vos articles en Produit ou Service avec prix en F CFA, basculez entre vue Liste et vue Grille, et ajoutez des photos nettes.',
    highlights: [
      'Recadrage carré interactif (zoom 1× à 4× et règle des tiers)',
      'Import depuis la galerie ou prise de photo directe',
      'Compression JPEG optimisée en arrière-plan pour économiser le stockage',
      'Reprise automatique sur Android si la caméra interrompt l’application',
    ],
    benefit: 'Retrouvez instantanément vos tarifs et illustrez vos factures sans effort.',
  },
  {
    id: 'factures',
    tone: 'jade',
    badge: 'Factures',
    title: 'Créez des factures multi-lignes et exportez en PDF ou PNG',
    summary:
      'Sélectionnez vos articles du catalogue, ajustez les quantités (1 à 999), calculez le total en direct et partagez des documents prêts à imprimer.',
    highlights: [
      'Export PDF A4 multi-pages avec polices DejaVuSans embarquées',
      'Export PNG haute résolution (144 DPI) page par page pour partage WhatsApp',
      'Option pour inclure ou masquer les miniatures photo dans chaque facture',
      'Numérotation séquentielle automatique (0001, 0002…) et historique complet',
    ],
    benefit: 'Envoyez une facture claire et professionnelle au client en moins de 30 secondes.',
  },
  {
    id: 'profil',
    tone: 'plum',
    badge: 'Profil',
    title: 'Affichez l’identité complète de votre entreprise',
    summary:
      'Personnalisez chaque document avec votre logo recadré, vos coordonnées et vos mentions légales ou fiscales locales.',
    highlights: [
      'Logo d’entreprise avec recadrage carré intégré',
      'Raison sociale, activité ou slogan, téléphone, e-mail, adresse et site web',
      'Champ dédié aux identifiants fiscaux : RCCM, NINEA, IFU',
      'Pied de facture personnalisable (mentions légales ou remerciements)',
    ],
    benefit: 'Renforcez votre crédibilité commerciale sur chaque PDF et PNG généré.',
  },
  {
    id: 'sauvegardes',
    tone: 'navy',
    badge: 'Sauvegardes',
    title: 'Sauvegardez et restaurez toutes vos données en un fichier',
    summary:
      'Exportez votre catalogue, vos factures, votre profil et toutes vos photos dans une archive JSON autonome, sans aucun serveur externe.',
    highlights: [
      'Fichier unique daté (factura-sauvegarde-AAAA-MM-JJ.json)',
      'Validation stricte de l’intégrité avant toute restauration',
      'Restauration transactionnelle en base SQLite locale',
      'Nettoyage automatique des fichiers orphelins',
    ],
    benefit: 'Changez de téléphone ou archivez votre activité en toute sérénité.',
  },
];
