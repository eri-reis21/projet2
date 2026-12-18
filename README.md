# TROK' : ici, rien ne se perd, tout se TROK

Site étudiant pour **donner, troquer ou vendre à petit prix** des vêtements, des fournitures et des objets entre étudiants d'un même campus. Les échanges se font **en main propre sur le campus** : pas de livraison et pas de colis.

- **Site en ligne :** https://trok.emu.isfsc.be/
- **Dépôt :** https://github.com/eri-reis21/projet2
- **Cadre :** cours Projet digital 2 (DFEF) et Déploiement IA, bachelier en Écriture multimédia, ISFSC, 2026-2027
- **Équipe n° 7 :** Erica Reis ([@eri-reis21](https://github.com/eri-reis21)) et Sarah ([@Sarah-tamri-ISFSC](https://github.com/Sarah-tamri-ISFSC))

---

## 1. Ce que fait le site

| Page | Ce qu'on y trouve |
|---|---|
| Accueil | Bandeau avec le slogan, onglets « Acheter / Vendre » en 4 étapes, carte des points TROK, recommandations, partenaires |
| Annonces | Annonces rangées par catégorie (Meubles, Informatique, Décoration, Vêtements, Livres, Autres), en carrousel |
| Partager un contenu (Vendre) | Formulaire de dépôt avec photo et **Assistant augmenté** (IA) |
| Contenus partagés | Annonces envoyées par les visiteurs, publiées après relecture |
| Panier | Articles choisis, total, recommandations |
| Comment ça marche ? | « Qui sommes-nous ? » et parcours en 4 étapes |
| Mon compte | Informations, Mes favoris, Mes commandes, Mes annonces, Mes abonnements, Mes messages |
| Contact, Données personnelles, Politique de confidentialité, Mentions légales et crédits | Pages obligatoires (RGPD, crédits, IA) |

---

## 2. Nos décisions et pourquoi

### Un thème enfant de Twenty Twenty-Five
Toutes nos modifications sont dans le thème enfant `trok`. Une mise à jour du thème parent ne les efface pas.

### Des pages en blocs Gutenberg, stylées par des classes
Les pages sont construites avec les blocs natifs de WordPress (Groupe, Colonnes, Boucle de requête, Onglets…). On leur ajoute une classe (Avancé › Classes CSS additionnelles, par ex. `trok-hero`, `trok-parcours`). Le contenu reste donc modifiable dans l'éditeur sans toucher au code.

### Un design system dans `theme.json`, relié à Figma
Les couleurs, les polices, les tailles de texte et les espacements de la maquette Figma sont des **tokens** dans `theme.json`. Le CSS les utilise avec `var(--wp--preset--color--…)`. Depuis le 17/12 (PR #45), il ne reste **aucune couleur écrite en dur** dans nos CSS.

- **Couleurs :** principale `#494C29` (vert olive), secondaire `#959663`, accent `#DB79C2` (rose), accent-clair `#FFDCF6`, fond, fond-secondaire, erreur, et 7 couleurs de détail (noir, vert-clair, vert-pale, olive-gris, bordure, icone, fond-vendre).
- **Polices :** Tanker pour les titres, Milligram pour le texte.
- **Tailles :** de `tres-petite` à `titre-1` ; **espacements :** `xs`, `s`, `m`, `l`.

### Un fichier CSS par composant
Chaque partie du site a son fichier dans `assets/css/components/`. `functions.php` charge automatiquement tous les fichiers de ce dossier, sur le site **et** dans l'éditeur. On sait toujours où chercher un style.

### Mobile d'abord
Le site est pensé d'abord pour le téléphone : menu replié, cartes en carrousel qu'on fait glisser au doigt. Sur ordinateur, les grilles s'élargissent. Testé à 375, 768 et 1280 px et en zoom à 200 %.

### Un site sobre (éco-conception)
- **Pas de livraison :** l'échange en main propre évite les colis et les transports.
- **JavaScript sans bibliothèque :** un seul fichier, `main.js`, chargé en `defer`. Pas de jQuery ni de Bootstrap (interrupteurs laissés sur `false`). Seule la carte, dans son propre fichier, utilise des bibliothèques (voir plus bas).
- **Carte chargée seulement quand on s'en approche :** le temps de blocage est passé de 2 800 ms à 470 ms, et le score Performance de 79 à 88.
- **IA limitée :** 20 demandes par visiteur toutes les 10 minutes, et une même demande est servie depuis le cache pendant 24 h.

### Une carte libre, sans clé d'API
La carte des points TROK (`assets/carte/carte-trok.html`) utilise **Leaflet** et **MapLibre** avec les données **OpenStreetMap**. C'est libre, gratuit et sans clé à cacher.

### L'IA : un assistant qui aide à rédiger l'annonce
- **Le parcours :** sur la page Vendre, l'utilisateur importe une photo de son objet et remplit les champs (titre, description, état, campus, prix, catégorie). Il clique sur « Assistant augmenté » : l'IA (Claude, d'Anthropic) reformule sa description et la classe dans une des catégories du site. Il choisit de garder son texte original ou la version de l'IA, puis envoie son annonce.
- **Ce qui part vers l'IA :** seulement le titre et la description. La photo et les autres champs ne lui sont jamais envoyés.
- **La modération reste humaine :** l'annonce arrive dans l'onglet « Contributions » de WordPress. C'est l'équipe qui décide de la publier ou non. Pour l'instant, c'est la modération la plus sûre.
- **Une seule fonctionnalité, mais aboutie :** au départ, nous voulions aussi la fonctionnalité **Caméra** (reconnaître l'objet sur la photo). Elle venait en plus de notre fonctionnalité de base. Nous en avons parlé avec Mme Bouchat : il fallait d'abord une fonctionnalité qui marche avant d'en ajouter une autre. Par manque de temps, pour limiter les risques et pour ne pas bâcler le travail, nous nous sommes concentrées sur l'Assistant augmenté. La photo reste dans le formulaire, mais sans IA : elle sert à montrer le produit pour donner envie à l'acheteur.
- **L'extension Eco IA :** elle a été écrite par les professeurs de Déploiement IA et de Front-end. La version 1 nous a servi à tester les cas limites de notre site avec l'IA. La version 2 a ajouté un changement léger mais très important : l'import d'une vraie image et sa mise en place dans l'annonce. Grâce à elle, notre formulaire de vente fonctionne réellement.
- **Sécurité :** la réponse s'affiche avec `textContent`, jamais `innerHTML`. Aucune clé d'API n'est dans le dépôt : elle est gérée dans WordPress.
- **Les 4 états :** attente (bouton désactivé, message annoncé aux lecteurs d'écran), réponse, erreur, et **plan B** (le formulaire fonctionne sans IA).
- **Transparence :** les annonces écrites avec l'aide de l'IA portent la mention « Texte rédigé avec l'aide d'une IA » et sont relues par l'équipe avant publication.

---

## 3. Comment le code fonctionne

### Les fichiers

```
trok/
├── style.css               En-tête du thème enfant (nom, thème parent)
├── theme.json              Design system : couleurs, polices, tailles, espacements
├── functions.php           Chargement du CSS et du JS, réglages des annonces (l'IA passe par l'extension Eco IA)
├── assets/
│   ├── css/components/     Un fichier CSS par composant (20 fichiers)
│   ├── js/main.js          Toutes les interactions du site
│   └── carte/carte-trok.html   Carte des points TROK (Leaflet + OpenStreetMap)
└── docs/
    ├── fiche-technique.md  Ce qu'on a prévu de construire et pourquoi
    ├── blocs/              Copies du code Gutenberg de nos blocs (pied de page, messagerie…)
    └── maquette-html/      Premières maquettes en HTML
```

### `functions.php`
Il part du fichier de référence du cours (*Eco Starter Pack*), avec ses interrupteurs. Nous y avons ajouté 4 fonctions TROK :

| Fonction | Ce qu'elle fait |
|---|---|
| `trok_annonces_publiques` | L'extension IA enregistre les annonces dans un type de contenu privé (`eco_contribution`). Ce filtre le rend public : chaque annonce a sa page `/annonce/nom-de-l-annonce/` et ses catégories. |
| `trok_ranger_annonce` | À l'enregistrement, l'annonce arrive en texte simple (« État du produit : … », « Prix : … »). La fonction la range dans les mêmes blocs que nos cartes (état et campus, description, prix, boutons panier et favori), coche la catégorie et protège le texte avec `esc_html()`. |
| `trok_annonces_dans_les_boucles` | Les Boucles de requête affichent les annonces des visiteurs avec nos articles. |
| `trok_annonces_dans_les_categories` | Les pages de catégorie montrent aussi les annonces. |

Seules les annonces **publiées** apparaissent. Celles qui attendent la relecture restent cachées.

### `main.js`

| Partie | Ce qu'elle fait |
|---|---|
| Cœur et panier des cartes | S'allument au clic, utilisables au clavier, avec `aria-pressed` pour les lecteurs d'écran. Sur « Mes favoris », retirer le cœur efface la carte en fondu. |
| Panier flottant et compteur | Une pastille rose compte les articles. Le panier flottant apparaît quand l'en-tête sort de l'écran. Petite animation au clic (0,4 s). |
| Carrousel | Les rangées de cartes défilent au doigt sur téléphone, avec des points cliquables sur ordinateur. |
| Liste « Catégorie » du formulaire Vendre | Version adaptée au téléphone. |
| Carte en différé | L'`iframe` de la carte a un `data-src` : un `IntersectionObserver` la charge à 300 px de l'écran. |

Le formulaire de l'Assistant augmenté (envoi `fetch`, 4 états, plan B) est géré par l'**extension Eco IA** du cours Déploiement IA. Elle n'est pas dans ce dépôt.

### Les animations
Toutes durent entre 0,3 et 0,4 s et sont coupées si l'utilisateur a choisi « réduire les animations » (`prefers-reduced-motion`).

---

## 4. Installer le projet en local

1. Installer **Local WP** et créer un site WordPress.
2. Cloner le dépôt dans `wp-content/themes/` :
   `git clone https://github.com/eri-reis21/projet2.git trok`
3. Installer le thème parent **Twenty Twenty-Five**, puis activer **TROK** (Apparence › Thèmes).
4. Installer et activer l'extension **Eco IA** (version 2) fournie par les professeurs. La clé de l'IA se règle dans WordPress, jamais dans le code.
5. **Récupérer les pages et les annonces.** Elles ne sont pas dans ce dépôt : elles sont dans la base de données de WordPress. Nous avons gardé une sauvegarde du site en ligne :
   - **un export WordPress** (fichier `.xml`, fait avec Outils › Exporter › Tout le contenu) : pages, articles, annonces, menus et motifs. Dans le site local, Outils › Importer › WordPress, puis choisir ce fichier. Activer l'extension Eco IA **avant** l'import, sinon les annonces des visiteurs (`eco_contribution`) ne sont pas reconnues ;
   - **les images** : le dossier `wp-content/uploads/` téléchargé avec FileZilla, à recopier dans le même dossier du site local ;
   - **l'en-tête et le pied de page** : leur code Gutenberg copié à part. Dans l'Éditeur de site, ouvrir la partie de modèle, passer en éditeur de code (Ctrl + Maj + Alt + M) et coller le code. Le code d'autres blocs est dans `docs/blocs/`.

---

## 5. Comment on travaille (conventions)

- **Branches :** jamais de travail direct sur `main`. `feature/…`, `fix/…`, `docs/…`, `style/…`
- **Commits :** `feat:`, `fix:`, `docs:`, `refactor:`, suivis d'un message court
- **Fichiers :** minuscules, tirets, sans accent ni espace (ex. `panier-flottant.css`)
- **Parcours :** tâche → branche → commit → push → pull request → relecture par l'autre membre → fusion
- **Issues :** un problème = une issue (ex. #38 à #44 après l'audit du 17/12)

### Qui a fait quoi

| Tâche | Responsable |
|---|---|
| Mise en place WordPress : code, CSS, JavaScript, réglages complexes | Sarah |
| Contenu et visuel du site, maquettes Figma interactives | Erica |
| Quelques pages dans WordPress, pour faire gagner du temps à Sarah | Erica |
| Logique de l'IA (lien avec le cours Déploiement IA) | Erica |
| Mise en place de l'Assistant augmenté | Sarah |
| Tests de l'IA et recherche des cas limites | Erica |
| Documentation, cahier des charges, planning, audits | Les deux, ensemble |

**Sarah** a fait la plus grande partie de la mise en place, parce que le fonctionnement du site était la priorité du travail. C'est pour cela que la plupart des commits sont les siens.

**Erica** s'est concentrée sur le contenu et le visuel. Elle a rendu les maquettes Figma interactives pour que Sarah ait une vision globale du site final. Elle a peu committé, mais elle a suivi l'avancement du code avec Sarah et a relu et approuvé les modifications.

**Ensemble**, nous avons compris la logique de l'IA en suivant les commandes conseillées en classe. Sarah la mettait en place, Erica la testait et se posait des questions pour éviter un maximum de cas limites. Nous nous sommes aussi entraidées pour la documentation et les audits de tous les cours.

---

## 6. Audit et ce qu'il reste à faire

Audit du 16 et 17/12 (Lighthouse, WAVE, validateur W3C, test au clavier) :

| | Accueil | Page Vendre |
|---|---|---|
| Performance | 88 | 87 |
| Accessibilité | 94 | 96 |
| Bonnes pratiques | 100 | 100 |
| SEO | 92 | 92 |

**Corrigé :** carte en différé, textes alternatifs, console vide, contraste des onglets et du badge IA, couleurs en tokens, animations, survol bloqué au toucher sur Samsung Internet et Brave, pages du compte sur téléphone (PR #37, #45, #46).

**Reste à faire (issues ouvertes) :**
- #38 : 3 textes en contraste trop faible sur l'accueil
- #39 : h1 manquants, `<header>` et `<footer>` imbriqués
- #40 : title de l'accueil et meta descriptions
- #43 : images en WebP, police en woff2

---

## 7. Crédits et usage de l'IA

- **Polices :** Tanker (Indian Type Foundry, Fontshare), gratuite ; Milligram (Adobe Fonts), utilisée avec nos comptes étudiants Adobe, avec l'accord de nos professeurs. Le site est un projet étudiant, sans activité professionnelle.
- **Icônes :** Free Icon Pack 1800+ (Leonid Tsvetkov, Figma Community), SVG Repo
- **Carte :** © contributeurs OpenStreetMap, Leaflet, MapLibre
- **Base du code :** *Eco Starter Pack* (fichier `functions.php` fourni par le cours)
- **IA dans le site :** Claude (Anthropic) pour l'Assistant augmenté.

### Notre usage de l'IA pendant le projet
Nous avons utilisé l'IA seulement quand c'était nécessaire, comme un assistant pour perdre le moins de temps possible. **Tous nos contenus et nos idées viennent de nous.** Nous l'avons utilisée pour :
- **mettre en page nos documents**, pour un rendu professionnel ;
- **nous poser des questions** pour compléter nos documents de façon claire et précise. Cela nous a aidées à approfondir la logique du site et à préparer le jury ;
- **renommer les calques de la maquette Figma**, pour retrouver facilement chaque élément ;
- **vérifier le site** : corrections de code simples et relecture du code, pour une syntaxe plus propre mais que nous comprenons ;
- **comprendre certains sujets de cours** quand il nous manquait des informations ;
- **rédiger ce README** à partir de notre code, de notre fiche technique et de nos réponses. Nous l'avons relu et complété.
