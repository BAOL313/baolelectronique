# Baol Électronique — Site vitrine

Site officiel de **Baol Électronique** (Tamba, Sénégal) : téléphones, écrans, batteries, accessoires, réparation express, décodage et déblocage.

Site **100 % statique** (HTML, CSS, JavaScript) : aucune installation serveur, aucun build. Il fonctionne aussi bien en ligne qu'ouvert directement depuis un ordinateur.

## Contenu du dépôt

```
.
├── index.html              Page unique du site (accueil, boutique, services, devis, avis, FAQ, contact)
├── 404.html                Page « introuvable » personnalisée
├── robots.txt              Autorisation d'indexation pour les moteurs de recherche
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

## Mise en ligne sur GitHub Pages

1. Créer un dépôt **public** nommé `baol-electronique` sur [github.com](https://github.com).
2. Envoyer **tout le contenu de ce dossier** à la racine du dépôt (bouton **Add file → Upload files**, ou GitHub Desktop).
   - Le fichier `.nojekyll` doit être présent : s'il n'apparaît pas dans l'explorateur Windows, créez-le sur GitHub via **Add file → Create new file** en tapant `.nojekyll`.
3. Aller dans **Settings → Pages**.
4. **Build and deployment** : Source = *Deploy from a branch*, Branch = `main`, dossier = `/ (root)`, puis **Save**.
5. Après 1 à 2 minutes, le site est en ligne à l'adresse :
   `https://VOTRE-IDENTIFIANT.github.io/baol-electronique/`

### Après la première mise en ligne

- Remplacer, si besoin, `/baol-electronique/` dans `404.html` par `/nom-du-depot/` (ou par `/` en cas de nom de domaine personnalisé).
- Ajouter l'URL définitive dans `index.html` : `<meta property="og:url" content="…">` et utiliser l'URL absolue pour `og:image` / `twitter:image` afin que l'aperçu s'affiche correctement sur WhatsApp et Facebook.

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

## Nom de domaine personnalisé (optionnel)

1. Réserver un domaine (par exemple `baolelectronique.sn` chez NIC Sénégal, ou `.com` chez un registrar international).
2. Dans GitHub : **Settings → Pages → Custom domain**, saisir le domaine, puis cocher **Enforce HTTPS**.
3. Chez le registrar : ajouter un enregistrement `CNAME` pour `www` vers `VOTRE-IDENTIFIANT.github.io` et des enregistrements `A` pour le domaine nu vers `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
4. Mettre à jour les balises `og:url`, `og:image`, `twitter:image` et le lien de `404.html` avec le domaine.

## Licence

© Baol Électronique — Tamba, Sénégal. Tous droits réservés.
