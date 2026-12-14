export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Factura fonctionne-t-elle sans connexion Internet ?',
    answer:
      'Oui. Toutes vos données (catalogue, factures, profil et photos) sont stockées localement sur votre appareil via SQLite. Aucune connexion Internet ni aucun compte utilisateur ne sont nécessaires.',
  },
  {
    question: 'Mes données sont-elles envoyées vers un serveur ou un cloud ?',
    answer:
      'Non. Factura ne dispose d’aucun serveur distant et ne collecte aucune donnée personnelle ou analytique. Vous gardez le contrôle total via l’export et la restauration JSON.',
  },
  {
    question: 'Sous quels formats puis-je exporter mes factures ?',
    answer:
      'Chaque facture peut être exportée en PDF (format A4 multi-pages avec tableau détaillé et pied de page) ou en images PNG haute résolution (144 DPI, une image par page) pour un partage rapide par messagerie.',
  },
  {
    question: 'Comment installer Factura sur Android ?',
    answer:
      'Téléchargez le fichier .apk depuis la page Téléchargement, ouvrez-le sur votre téléphone Android et autorisez l’installation depuis votre navigateur si demandé. Vous pouvez vérifier l’empreinte SHA-256 fournie.',
  },
  {
    question: 'Comment installer Factura sur iPhone (iOS) sans App Store ?',
    answer:
      'Lorsqu’un fichier .ipa non signé est publié dans une release GitHub, vous pouvez l’installer sur iPhone à l’aide d’un outil de sideloading gratuit comme AltStore, SideStore ou Sideloadly.',
  },
  {
    question: 'Comment transférer mes factures vers un nouveau téléphone ?',
    answer:
      'Ouvrez l’onglet Sauvegardes dans Factura, créez une sauvegarde JSON (qui inclut aussi vos photos et votre logo), transférez ce fichier sur le nouvel appareil puis utilisez « Restaurer une sauvegarde ».',
  },
];
