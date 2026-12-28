import type { SeoCopy } from './seo.en'

export const seo: SeoCopy = {
  title: 'SEO technique pour React et Next.js | Junnot Daniel',
  description: 'Audits et corrections SEO techniques par un développeur web. Je trouve ce qui empêche Google de lire votre site, je corrige le code et je vérifie.',
  breadcrumb: 'SEO technique',
  hero: {
    status: 'Spécialiste SEO technique | Audits et corrections | React et Next.js',
    heading: 'Des audits SEO techniques, corrigés dans le code, puis vérifiés.',
    lede: 'Je suis développeur web et je travaille sur le SEO technique. Je trouve ce qui empêche Google de lire ou de comprendre votre site, je le corrige dans le code et je vous montre la vérification avant et après.',
    ask: 'Parler de votre site',
    cases: 'Voir les études de cas',
    promise: 'Je ne garantis ni classement ni trafic. Personne ne peut le faire honnêtement.',
  },
  nav: { services: 'Services', method: 'Méthode', cases: 'Études de cas', tools: 'Outils', why: 'Pourquoi moi', contact: 'Contact' },
  services: {
    heading: 'Services',
    meta: 'Ce que je fais',
    items: [
      { title: 'Audit SEO technique', body: 'Indexation, URL canoniques, sitemap, robots.txt, liens internes, titres et données structurées. Vous recevez une liste de problèmes classés, avec une preuve pour chacun.' },
      { title: 'Corrections SEO dans le code', body: 'Je réalise moi-même les changements convenus, au lieu de vous laisser un rapport à transmettre. Vous validez chaque changement avant sa mise en ligne.' },
      { title: 'SEO pour React et Next.js', body: 'Des pages dont le contenu est déjà dans le HTML, le bon titre et la bonne URL canonique sur chaque route, un sitemap correct et de vraies pages 404.' },
      { title: 'Vitesse et Core Web Vitals', body: 'Chargement lent, contenu qui bouge, images lourdes et cache, mesurés avant et après sur les mêmes pages.' },
    ],
    excluded: 'Non proposés : achat ou création de liens, garantie de classement et contenu en masse.',
  },
  method: {
    heading: 'Ma méthode',
    meta: '6 étapes',
    steps: [
      { title: 'Comprendre', body: 'Votre site, vos objectifs et ce que vous avez déjà remarqué.' },
      { title: 'Auditer', body: 'Une exploration du site, un test de vitesse et, si vous m’y donnez accès, vos données Search Console.' },
      { title: 'Vérifier', body: 'Je contrôle les résultats à la main. Les outils signalent de faux problèmes et peuvent sous-estimer des erreurs graves.' },
      { title: 'Prioriser', body: 'Vous recevez un plan court, classé par impact, effort et risque. Vous choisissez ce qui sera fait.' },
      { title: 'Corriger', body: 'Je travaille sur une copie ou une branche séparée, avec une sauvegarde. Rien n’arrive sur votre site en ligne sans votre accord.' },
      { title: 'Valider', body: 'Je teste à nouveau les pages en ligne et j’indique ce qui est corrigé, ce qui ne l’est pas et la suite possible.' },
    ],
  },
  cases: {
    heading: 'Études de cas',
    meta: '2 sites personnels, 1 audit exemple',
    intro: 'Deux études portent sur mes propres sites et la troisième est un audit exemple. Aucune n’est un travail client, et chacune précise ce qui a été vérifié ou non.',
    measure: 'Contrôle',
    before: 'Avant',
    after: 'Après',
    details: 'Lire l’étude complète',
    visit: 'Voir le site',
    items: [
      {
        id: 'sheetcompass',
        name: 'SheetCompass : de 14 problèmes d’audit à zéro',
        kind: 'Mon propre site',
        href: 'https://sheetcompass.com/',
        overview: 'Un site de tutoriels sur les tableurs, que j’ai créé avec React, Vite et TanStack Router. Ses pages sont générées en HTML complet et servies par Cloudflare.',
        table: {
          caption: 'SheetCompass, audits du site des 28 et 29 novembre 2026',
          rows: [
            { label: 'Problèmes sur les 13 mêmes pages', before: '14', after: '0' },
            { label: 'Mots sur la page du modèle', before: '115', after: '317' },
            { label: 'Pages sans lien interne', before: '1', after: '0' },
          ],
        },
        blocks: [
          { title: 'Point de départ', items: ['Un nouveau site avec des pages peu fournies, des titres trop longs et des descriptions trop courtes.', 'La plupart des problèmes étaient mineurs : 2 avertissements et 12 remarques.'] },
          { title: 'Identifié, par ordre de priorité', items: ['Deux pages avec trop peu de contenu.', 'Une page de comparaison accessible seulement par le sitemap.', 'Des titres et descriptions hors de la longueur utile.', 'Des dates de vidéo sans fuseau horaire, signalées par Search Console.', 'Des fichiers durables servis sans mise en cache.'] },
          { title: 'Réalisé', items: ['Des pages plus complètes, avec des titres et descriptions réécrits.', 'Des tests automatiques qui refusent un titre ou une description de mauvaise longueur.', 'Des liens vers la page isolée depuis l’accueil et des pages proches.', 'Les dates de vidéo, le cache et les en-têtes de sécurité corrigés.'] },
          { title: 'Validé', items: ['Un second audit des 13 mêmes pages n’a trouvé aucun problème.', 'Un audit après l’ajout des liens n’a trouvé aucune page isolée.', 'Les dates et les en-têtes ont été vérifiés sur le site en ligne.'] },
          { title: 'Non démontré et encore ouvert', items: ['Le site est récent et n’a presque pas encore de trafic de recherche. Cette étude montre une qualité technique, pas une croissance.', 'Une des 10 pages vérifiées dans Google le 28 décembre n’était pas encore indexée.'] },
        ],
      },
      {
        id: 'portfolio',
        name: 'Ce portfolio : chaque page envoyait Google vers une adresse morte',
        kind: 'Mon propre site, ma propre erreur',
        overview: 'Ce site indiquait aux moteurs de recherche une autre adresse officielle, qui renvoyait une erreur 404. L’outil d’audit y voyait une simple remarque, et Lighthouse donnait toujours 100 en SEO.',
        table: {
          caption: 'Ce portfolio, vérifié le 28 décembre 2026. La colonne « Après » correspond au site en ligne après la correction, vérifié le même jour.',
          rows: [
            { label: 'URL canoniques et liens de langue', before: 'Adresse morte', after: 'Bonne adresse' },
            { label: 'Sitemap et robots.txt', before: 'Adresse morte', after: 'Bonne adresse' },
            { label: 'Test contre une nouvelle erreur', before: 'Aucun', after: 'Ajouté' },
            { label: 'Remarques de l’audit', before: '3', after: '1' },
          ],
        },
        blocks: [
          { title: 'Point de départ', items: ['Des pages rapides et accessibles en anglais et en français, avec 100 en performance, accessibilité et SEO.', 'Une recherche sur l’adresse du site n’affichait aucune de ses pages.'] },
          { title: 'Identifié, par ordre de priorité', items: ['Les URL canoniques, les liens de langue et l’adresse de partage indiquaient une adresse qui n’existait plus.', 'Le sitemap et robots.txt indiquaient la même adresse morte.', 'Aucune image de partage, et un titre français légèrement trop long.'] },
          { title: 'Réalisé', items: ['La bonne adresse dans les six fichiers qui indiquaient l’ancienne.', 'La même correction dans les réglages de l’hébergeur, puis une nouvelle mise en ligne.', 'Un test qui échoue si l’un d’eux indique une autre adresse.', 'Une image de partage pour chaque page et chaque langue.'] },
          { title: 'Validé', items: ['Les tests unitaires, navigateur et d’accessibilité réussissent.', 'La première mise en ligne a corrigé le sitemap et robots.txt, mais pas les balises des pages : un ancien réglage de l’hébergeur prenait le pas sur le code. La vérification en ligne l’a montré.', 'Une fois le réglage corrigé, les deux langues, le sitemap et robots.txt indiquent la bonne adresse.', 'Un second audit des mêmes 4 URL ne signale plus les remarques sur les URL canoniques.'] },
          { title: 'Non démontré et encore ouvert', items: ['L’effet sur l’index de Google n’est pas encore connu.', 'Le titre français est encore légèrement trop long.'] },
        ],
      },
      {
        id: 'sample',
        name: 'Audit exemple : une petite entreprise de services sur WordPress',
        kind: 'Audit indépendant, non commandé',
        overview: 'J’ai audité le site d’une vraie entreprise, de ma propre initiative, pour montrer le contenu d’un rapport. Elle n’est pas cliente, son nom n’est pas cité et rien n’a été modifié sur son site.',
        blocks: [
          { title: 'Point de départ', items: ['14 pages explorées en décembre 2026.', 'HTTPS, redirections, robots.txt, sitemap et URL canoniques fonctionnaient déjà sur les pages principales. Un bon audit dit aussi ce qu’il ne faut pas toucher.'] },
          { title: 'Identifié, par ordre de priorité', items: ['La page des tarifs affichait des coordonnées fictives : un acheteur prêt à payer ne pouvait pas joindre l’entreprise.', 'Des titres génériques, et aucune description sur les pages principales.', 'Les données structurées donnaient une adresse e-mail comme nom d’entreprise.', 'Des pages de modèle vides dans le sitemap et un lien cassé en pied de page sur 9 pages.', 'Une vitesse mobile inégale : des scores Lighthouse de 67 à 96.'] },
          { title: 'Recommandé', items: ['Corriger d’abord les coordonnées. C’est plus important que tout changement SEO.', 'Ensuite, réécrire les titres et descriptions, corriger les données structurées et supprimer les pages vides.', 'Enfin, redimensionner les images et fixer leurs dimensions sur les pages lentes.'] },
          { title: 'Réalisé et validé', items: ['Rien. C’est un audit seul, donc sans avant et après.'] },
        ],
      },
    ],
  },
  tools: {
    heading: 'Outils',
    meta: 'Ce que j’utilise, et pourquoi',
    groups: [
      { title: 'Trouver', items: ['Robot d’audit de site', 'Google Search Console', 'Lighthouse'] },
      { title: 'Corriger', items: ['React', 'Next.js', 'TanStack Start', 'TypeScript', 'Claude Code'] },
      { title: 'Vérifier', items: ['Playwright', 'axe', 'Vitest'] },
    ],
    ai: 'Claude Code est un assistant IA. Il m’aide à enquêter et à écrire les corrections plus vite. Je relis les changements et je les teste avant la livraison.',
  },
  why: {
    heading: 'Pourquoi travailler avec moi',
    meta: 'À quoi vous attendre',
    items: [
      { title: 'Une seule personne, du problème à la correction', body: 'Je suis développeur full-stack. La personne qui trouve le problème peut aussi modifier le code.' },
      { title: 'Des preuves vérifiables', body: 'Chaque résultat est fourni avec la page, la preuve et un moyen de le tester vous-même.' },
      { title: 'Votre site traité avec soin', body: 'Sauvegardes, accès limités et votre accord avant tout changement en ligne. Un audit seul ne demande aucun accès.' },
      { title: 'Français et anglais', body: 'Je peux travailler et rédiger mes rapports dans les deux langues.' },
    ],
  },
  contact: {
    heading: 'Parler de votre site',
    meta: 'Réponse par e-mail',
    intro: 'Envoyez-moi l’adresse de votre site et ce qui vous inquiète. Je vous dirai si je peux vous aider. N’envoyez pas de mot de passe.',
  },
}
