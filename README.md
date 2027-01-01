Bertrand Solution Terrassement

Site vitrine consacré à une entreprise de terrassement et de travaux publics intervenant dans les Alpes-Maritimes et le Var. Le projet présente les prestations, les zones d’intervention et les informations de contact, avec un parcours permettant de découvrir les services disponibles dans une commune et d’envoyer une demande de devis.

Il met en pratique le développement d’interfaces React avec Next.js, l’intégration d’une carte interactive et la construction d’une architecture de référencement local organisée par service et par ville.

Technologies utilisées

Versions résolues dans pnpm-lock.yaml :

- Next.js 16.0.10 avec l’App Router.
- React et React DOM 19.2.1.
- TypeScript 5.9.3 avec le mode strict activé.
- Tailwind CSS 3.4.19 pour les styles et les mises en page responsive.
- Framer Motion 12.23.26 pour les animations.
- Leaflet 1.9.4 et React Leaflet 5.0.0 pour la cartographie.
- React Icons 5.5.0 pour les icônes.
- next-sitemap 4.2.3 pour la génération de fichiers de référencement.
- ESLint 9.39.1 avec la configuration Next.js.

Le gestionnaire de paquets déclaré est pnpm 10.11.0. Vercel Analytics et Speed Insights sont intégrés au layout ; des scripts Google Tag Manager et Google Analytics y sont également présents.

Fonctionnalités réalisées

- Accueil présentant l’entreprise, ses prestations, sa zone d’intervention, des témoignages et une FAQ.
- Pages consacrées au terrassement, à l’assainissement, aux piscines et à l’aménagement paysager.
- Pages locales combinant un service et une commune.
- Page de présentation de l’entreprise et page de mentions légales.
- Formulaire de contact relié à Formspree, avec champs obligatoires, état d’envoi, confirmation et gestion des erreurs réseau.
- Navigation adaptée aux petits et grands écrans.
- Animations d’apparition au défilement, réalisées avec Framer Motion et des composants utilisant Intersection Observer.
- Affichage des photographies avec next/image et intégration des polices Geist avec next/font.

Carte interactive

La page /zones-d-intervention affiche une carte Leaflet utilisant les fonds OpenStreetMap. Les communes configurées sont représentées par des marqueurs disposant d’une fenêtre d’information et d’un lien vers leur page de terrassement.

La carte est chargée par import dynamique, uniquement dans le navigateur, pour isoler les API de Leaflet qui dépendent du DOM. Le zoom à la molette est désactivé afin de préserver le défilement de la page. Une liste de liens vers les communes complète la carte.

Référencement naturel technique et local

Le projet associe plusieurs mécanismes de référencement :

- Métadonnées globales définies avec l’API Metadata de Next.js : titre, description, Open Graph, Twitter et consignes d’indexation.
- Titres et descriptions calculés pour les pages locales avec generateMetadata.
- Trois routes dynamiques par commune : terrassement, assainissement et piscine, à partir de huit communes configurées dans app/data/cities.ts.
- Contenus locaux composés depuis les données de terrain, de sol, de contraintes et de prestations associées à chaque commune.
- Maillage interne entre les services d’une même commune et entre les communes pour un même service.
- Fil d’Ariane visible et données structurées BreadcrumbList.
- Données structurées JSON-LD LocalBusiness, Service et GeoShape pour décrire l’entreprise, ses prestations et les zones géographiques.
- Routes natives robots.txt et sitemap.xml, avec un inventaire des pages principales, des services et des pages locales.
- Réponse 404 pour les communes absentes de la configuration des pages locales.

Ce travail constitue un volet technique et local avancé par la combinaison des routes, des contenus, du maillage et des données structurées. Il ne garantit pas une position dans les moteurs de recherche. Plusieurs domaines restent présents dans les configurations et les schémas ; les URL canoniques, les listes de communes et les deux mécanismes de génération des sitemaps restent à harmoniser avant de considérer le référencement comme entièrement validé.

Architecture

```text
app/                          Pages et routes de l’App Router
app/services/                 Pages de services et routes locales par ville
app/components/layout/        Structure commune et contexte de thème
app/components/navigation/    Navigation principale
app/components/pages/home/    Sections de la page d’accueil
app/components/geo/           Carte, marqueurs et données cartographiques
app/components/forms/         Formulaire, champs et hook d’envoi
app/components/seo/           Maillage, fil d’Ariane et données structurées
app/components/ui/            Composants d’interface et animations
app/data/                     Données éditoriales et communes des pages locales
app/lib/seo/                  Utilitaires de données structurées et géographiques
app/lib/seo.ts                Composition des textes locaux
app/styles/                   Styles globaux
public/                       Images, logos et ressources Leaflet
```

Les pages locales exploitent les composants serveur et les paramètres de route asynchrones. Les interactions, le formulaire, la carte et les animations sont gérés par des composants clients. Les contenus et les listes de communes sont regroupés dans des fichiers de données pour alimenter les vues et les liens.

Installation et développement

Installer Node.js dans une version compatible avec Next.js 16 et utiliser pnpm 10.11.0.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Le serveur de développement est accessible sur http://localhost:3000. Aucune variable d’environnement n’est actuellement lue par le code applicatif. Le formulaire utilise toutefois un point d’envoi Formspree existant : ne pas soumettre de message de test sans accord.

Commandes de vérification et de production

```bash
pnpm lint
pnpm exec tsc --noEmit --incremental false
pnpm build
```

Le lint analyse le code avec ESLint. La commande TypeScript vérifie les types sans produire de fichiers. Le build compile l’application pour la production.

Après compilation, lancer le serveur de production :

```bash
pnpm start
```

Le script postbuild déclaré dans package.json appelle next-sitemap. Il est également accessible directement :

```bash
pnpm postbuild
```

La présence simultanée de ce script et des routes natives app/sitemap.ts et app/robots.ts nécessite une vérification de leur cohérence avant déploiement.

Configuration et services externes

Les URL publiques, les coordonnées et les informations de référencement sont réparties entre le layout, les pages et les composants SEO. Les données cartographiques et celles des pages locales se trouvent dans des fichiers distincts. Les paramètres du formulaire sont définis dans app/components/forms/useContactForm.ts.

Les intégrations Formspree, Google et Vercel restent liées à leurs services existants. Leur présence dans le code ne prouve pas la bonne configuration des comptes ni la réception des messages. Les données locales, les informations légales et les autorisations de diffusion des contenus doivent être validées avec l’entreprise avant publication ou réutilisation.
