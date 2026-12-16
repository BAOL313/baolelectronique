/* ============================================================
   BAOL ÉLECTRONIQUE — Catalogue des produits
   ------------------------------------------------------------
   ⚠ Ce fichier est généré par l'espace administrateur
     (admin.html → « Publier le catalogue »).
     Vous pouvez aussi le modifier à la main si besoin.

   Champs :
     id     : identifiant unique (nombre)
     cat    : ecran | batterie | telephone | audio | charge | accessoire
     badge  : petite étiquette dorée (peut être vide)
     nom    : nom du produit
     desc   : description courte
     prix   : prix en FCFA, ou null pour « Prix sur demande »
     from   : true affiche « À partir de »
     stock  : nombre en stock (0 = rupture, null = non précisé)
     photo  : image (data URL ou chemin) ou null → illustration dorée
     actif  : false masque le produit du site
     mots   : mots-clés pour la recherche
   ============================================================ */
window.BAOL_PRODUITS = [
  { id: 1, cat: "ecran", badge: "Best-seller", nom: "Écran iPhone (XR → 13)", desc: "LCD / OLED haute définition, testé avant la pose. Remplacement express à l’atelier.", prix: 25000, from: true, stock: null, photo: null, actif: true, mots: "iphone xr 11 12 13 pro max lcd oled vitre tactile apple" },
  { id: 2, cat: "ecran", badge: "Large stock", nom: "Écran Samsung Galaxy A & S", desc: "A05, A12, A15, A23, A30, A50, A51, A71… Affichage net et tactile réactif.", prix: 15000, from: true, stock: null, photo: null, actif: true, mots: "samsung galaxy a05 a12 a15 a23 a30 a50 a51 a71 a03 a06 a16 a22 a30s a146" },
  { id: 3, cat: "ecran", badge: "Tout modèle", nom: "Écran Tecno, Infinix & Itel", desc: "Spark, Camon, Pop, Hot, Smart… un large choix de références disponibles en stock.", prix: 12000, from: true, stock: null, photo: null, actif: true, mots: "tecno infinix itel spark camon pop hot smart lcd" },
  { id: 4, cat: "ecran", badge: "Qualité Pro", nom: "Écran Xiaomi, Redmi, Oppo & Realme", desc: "Redmi A3, Note, Reno 10, Realme C53… Pièces de qualité, pose possible en boutique.", prix: 15000, from: true, stock: null, photo: null, actif: true, mots: "xiaomi redmi oppo realme reno c53 note poco lcd" },
  { id: 5, cat: "ecran", badge: "Sur mesure", nom: "Écran Huawei, ZTE & autres marques", desc: "Vous ne trouvez pas votre modèle ? Nous commandons la pièce adaptée à votre appareil.", prix: null, from: false, stock: null, photo: null, actif: true, mots: "huawei zte nova villaone autre marque" },

  { id: 6, cat: "batterie", badge: "Neuve", nom: "Batterie iPhone (7 → 12 Pro Max)", desc: "Batterie neuve à haute capacité, testée à la pose. Retrouvez une journée complète d’autonomie.", prix: null, from: false, stock: null, photo: null, actif: true, mots: "batterie iphone xr 11 12 pro max 7 8 autonomie" },
  { id: 7, cat: "batterie", badge: "Neuve", nom: "Batterie Samsung, Tecno, Oppo & Redmi", desc: "Références courantes en stock : A03S, Tecno KD7 / BG6, Oppo BLP-803, Redmi BN56…", prix: null, from: false, stock: null, photo: null, actif: true, mots: "batterie samsung tecno oppo redmi bn56 blp 803 kd7 bg6 autonomie" },

  { id: 8, cat: "telephone", badge: "Comme neuf", nom: "iPhone 13 — 128 Go", desc: "État impeccable, batterie excellente, aucun défaut. Chargeur offert et garantie boutique.", prix: 265000, from: false, stock: null, photo: null, actif: true, mots: "iphone 13 apple telephone smartphone 128 go" },
  { id: 9, cat: "telephone", badge: "Neuf scellé", nom: "Samsung Galaxy A15 — 128 Go", desc: "6 Go de RAM, écran Super AMOLED, double SIM. Garantie boutique.", prix: 105000, from: false, stock: null, photo: null, actif: true, mots: "samsung galaxy a15 telephone smartphone neuf 128 go" },
  { id: 10, cat: "telephone", badge: "Neuf scellé", nom: "Tecno Spark 20 — 256 Go", desc: "8 Go de RAM, écran fluide 90 Hz, appareil photo 50 MP. Neuf, scellé.", prix: 85000, from: false, stock: null, photo: null, actif: true, mots: "tecno spark 20 telephone smartphone neuf 256 go" },
  { id: 11, cat: "telephone", badge: "Sur commande", nom: "Autres smartphones neufs & reconditionnés", desc: "Samsung, Tecno, Infinix, Itel, Redmi… Dites-nous le modèle et votre budget sur WhatsApp.", prix: null, from: false, stock: null, photo: null, actif: true, mots: "telephone smartphone samsung infinix itel redmi xiaomi neuf occasion" },

  { id: 12, cat: "audio", badge: "Populaire", nom: "Écouteurs Bluetooth (AirPods & hybrides)", desc: "Oraimo FreePods C3, Langeer LGE-MINI, Calus M03 Max… Son puissant, compatibles iOS et Android.", prix: 12000, from: true, stock: null, photo: null, actif: true, mots: "ecouteurs airpods bluetooth sans fil oraimo langeer calus oreillettes" },
  { id: 13, cat: "audio", badge: "Bon plan", nom: "Casque P9 Pro Max + AirPods 3", desc: "Le pack audio complet : casque circum-auriculaire + écouteurs sans fil, autonomie longue durée.", prix: null, from: false, stock: null, photo: null, actif: true, mots: "casque p9 pro max airpods pack audio" },
  { id: 14, cat: "audio", badge: "Nouveau", nom: "Montre connectée Triple Watch LGE-869", desc: "Appels Bluetooth, suivi d’activité, notifications. Compatible Android et iPhone.", prix: null, from: false, stock: null, photo: null, actif: true, mots: "montre connectee smartwatch triple watch lge-869 bracelet" },

  { id: 15, cat: "charge", badge: "Qualité Sup", nom: "Chargeur rapide 25W (Type-C / Lightning)", desc: "Tête + câble haute protection. Charge rapide et sécurisée pour iPhone et Android.", prix: 8000, from: false, stock: null, photo: null, actif: true, mots: "chargeur rapide 25w usb-c lightning cable iphone samsung adaptateur" },
  { id: 16, cat: "charge", badge: "Puissance", nom: "Chargeur 65W QC 3.0", desc: "Pour téléphones, tablettes et ordinateurs compatibles USB-C. Puissance et sécurité.", prix: null, from: false, stock: null, photo: null, actif: true, mots: "chargeur 65w qc3 usb-c rapide adaptateur" },
  { id: 17, cat: "charge", badge: "Durable", nom: "Câble de charge rapide 240W", desc: "Câble renforcé haute durabilité, compatible USB-C. Idéal pour un usage quotidien.", prix: null, from: false, stock: null, photo: null, actif: true, mots: "cable charge rapide 240w usb-c type-c cordon" },
  { id: 18, cat: "charge", badge: "Indispensable", nom: "Power bank Oraimo & Calus", desc: "Grande capacité, charge rapide, format compact. Fini les pannes de batterie en déplacement.", prix: null, from: false, stock: null, photo: null, actif: true, mots: "power bank batterie externe oraimo calus opb p5101 mp31s" },

  { id: 19, cat: "accessoire", badge: "Protection", nom: "Pack coque + verre trempé", desc: "Protection intégrale anti-choc et anti-rayures. Pose du verre offerte en boutique.", prix: 5000, from: false, stock: null, photo: null, actif: true, mots: "coque verre trempe protection pochette silicone etui" },
  { id: 20, cat: "accessoire", badge: "Créateur", nom: "Trépied Live-P9 & accessoires", desc: "Trépied télescopique avec télécommande pour vos photos, vidéos et lives.", prix: null, from: false, stock: null, photo: null, actif: true, mots: "trepied tripied live p9 support accessoire photo video" }
];
