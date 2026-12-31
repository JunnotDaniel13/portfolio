import type { WorkCopy } from './work.en'

export const work: WorkCopy = {
  heading: 'Chez Solar Transit Ltd',
  source: 'D’après ma lettre de recommandation.',
  link: 'Lire la lettre',
  compass: {
    kind: 'Mon propre site',
    text: 'Un site de tutoriels sur les tableurs que j’ai développé avec React, Vite et TanStack Router. Ses pages sont générées en HTML complet et servies par Cloudflare. Des vidéos Excel et Google Sheets, chacune avec un fichier d’exercice.',
    link: 'Voir sheetcompass.com',
    alt: 'Page d’accueil de Sheet Compass : des tutoriels Excel avec un fichier d’exercice pour chaque vidéo',
  },
  items: [
    { name: 'Application de conception solaire et de simulation de toiture', role: 'L’un des deux principaux développeurs', text: 'Placement interactif de panneaux solaires avec gestion des collisions avec les obstacles, visualiseur de toiture en trois dimensions et intégration des capacités de simulation PVGIS.' },
    { url: 'https://pvgis.com/fr', linkLabel: 'Voir pvgis.com', name: 'Plateforme client PVGIS', role: 'Développement', text: 'Inscription et connexion via les réseaux sociaux, gestion de dossiers, abonnements et paiements, authentification unique avec Solar Site Visit (SSV) et appairage d’appareils en temps réel.' },
    { name: 'Moteur PDF en temps réel', role: 'Co-développement', text: 'L’application de consultation de PDF et son API, avec diffusion en direct de la progression, prise en charge des langues écrites de droite à gauche et internationalisation.' },
    { name: 'Infrastructure applicative réutilisable', role: 'Développement', text: 'Fonctions partagées de notification, de workflow et de traduction au sein d’un socle Laravel utilisé par plusieurs applications.' },
    { name: 'Solar Rent et systèmes opérationnels', role: 'Contribution', text: 'Workflows SMS, pré-validation de financement et import de factures en masse, ainsi que des tableaux de bord analytiques ERP et Odoo.' },
  ],
}
