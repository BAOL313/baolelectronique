# Baol Électronique — Site vitrine

Site officiel de **Baol Électronique** (Tamba, Sénégal) : téléphones, écrans, batteries, accessoires, réparation express, décodage et déblocage.

🌐 **En ligne :** https://baol313.github.io/baolelectronique/

Site **100 % statique** (HTML, CSS, JavaScript) : aucune installation serveur, aucun build. Il fonctionne aussi bien en ligne qu'ouvert directement depuis un ordinateur.

## Contenu du dépôt

```
.
├── index.html              Page unique du site (accueil, boutique, services, devis, avis, FAQ, contact)
├── 404.html                Page « introuvable » personnalisée
├── robots.txt              Autorisation d'indexation + lien vers le sitemap
├── sitemap.xml             Plan du site pour les moteurs de recherche
├── .nojekyll               Demande à GitHub Pages de publier les fichiers tels quels
└── assets/
    ├── styles.css          Design complet (thème sombre & or, responsive mobile → grand écran)
    ├── app.js              Catalogue, filtres, recherche, panier, commande WhatsApp, FAQ, animations
    ├── catalogue.js        Catalogue publié : produits, prix, photos et stocks
    ├── logo.png            Logo (partages, réseaux sociaux)
    ├── logo-192.png        Logo (icône, écran de chargement)
    ├── favicon.png         Favicon
    ├── apple-touch-icon.png  Icône iOS / Android
    └── partage.png         Image d'aperçu 1200 × 630 pour les partages (WhatsApp, Facebook…)
```

> ⚠️ **Important :** le dossier `assets/` doit être présent à la racine du dépôt, au même niveau que `index.html`. Sans lui, le site s'affiche sans style, sans produits et sans logo.

## Mise à jour du site sur GitHub

1. Ouvrir le dépôt : https://github.com/baol313/baolelectronique
2. **Add file → Upload files**
3. Glisser les fichiers modifiés (ils remplacent automatiquement les anciens) puis **Commit changes**.
4. GitHub Pages republie le site en une minute environ (recharger avec `Ctrl + F5`).

## Mettre à jour le catalogue (photos, prix, stocks)

Le catalogue du site est le fichier **`assets/catalogue.js`**. Pour le modifier :

1. Ouvrir l'espace administrateur **sur l'ordinateur de la boutique** (fichier local, non publié ici).
2. Ajouter les photos (elles sont automatiquement optimisées en WebP, 1000 px max), renseigner les stocks et les prix.
3. Cliquer sur **Publier le catalogue** : un fichier `catalogue.js` est téléchargé.
4. Sur GitHub, ouvrir `assets/catalogue.js` → icône crayon (ou **Upload files** pour remplacer le fichier) → coller / déposer le nouveau contenu → **Commit changes**.
5. Le site en ligne est mis à jour automatiquement en une minute environ (penser à vider le cache ou recharger avec `Ctrl + F5`).

> Les photos sont intégrées directement dans `catalogue.js`. Un fichier de 20 produits avec photos optimisées pèse généralement moins de 2 Mo, ce qui reste très raisonnable pour GitHub Pages.

## Personnalisation rapide

| À modifier | Où |
|---|---|
| Numéro WhatsApp, téléphones, adresse, horaires | `assets/app.js`, objet `CONFIG` en tête de fichier |
| Couleurs, polices, espacements | `assets/styles.css`, variables `:root` |
| Produits, prix, descriptions | `assets/catalogue.js` |
| Titre, description, référencement | `index.html`, balises `<title>`, `meta description`, JSON-LD |
| Adresse du site (partages, canonical, sitemap) | `index.html`, `404.html`, `robots.txt`, `sitemap.xml` |

## Nom de domaine personnalisé (optionnel)

1. Réserver un domaine (par exemple `baolelectronique.sn` chez NIC Sénégal, ou `.com` chez un registrar international).
2. Dans GitHub : **Settings → Pages → Custom domain**, saisir le domaine, puis cocher **Enforce HTTPS**.
3. Chez le registrar : ajouter un enregistrement `CNAME` pour `www` vers `baol313.github.io` et des enregistrements `A` pour le domaine nu vers `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
4. Mettre à jour l'adresse dans `index.html` (`og:url`, `og:image`, `twitter:image`, `canonical`, JSON-LD), `404.html`, `robots.txt` et `sitemap.xml`.

## Licence

© Baol Électronique — Tamba, Sénégal. Tous droits réservés.
