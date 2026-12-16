/* ============================================================
   BAOL ÉLECTRONIQUE — Script du site
   1) CONFIG    : coordonnées (à personnaliser ici)
   2) CATALOGUE : chargé depuis assets/catalogue.js
   3) Logique   : panier WhatsApp, devis, filtres, FAQ…
   ============================================================ */
"use strict";

/* ---------- 1. COORDONNÉES ---------- */
const CONFIG = {
  whatsapp: "221772358616", // numéro WhatsApp au format international, sans "+" ni espaces
  telephones: ["+221 77 235 86 16", "+221 76 990 79 36"],
  adresse: "Tamba, Sénégal",
  horaires: "Lundi – Samedi : 9h00 – 20h00",
  devise: "FCFA"
};

/* ---------- 2. CATÉGORIES & CATALOGUE ---------- */
const CATS = {
  ecran: "Écrans LCD",
  batterie: "Batteries",
  telephone: "Téléphones",
  audio: "Audio & Connectés",
  charge: "Chargeurs & Câbles",
  accessoire: "Accessoires"
};

/* Les produits sont définis dans assets/catalogue.js.
   Ce fichier peut aussi être modifié à la main.
   prix  : nombre en FCFA, ou null pour « Prix sur demande »
   from  : true affiche « À partir de » devant le prix
   stock : nombre disponible (0 = rupture, null = non précisé)
   photo : image (data URL / chemin) ou null → illustration dorée
   actif : false masque le produit du site */
let PRODUITS = Array.isArray(window.BAOL_PRODUITS) ? window.BAOL_PRODUITS : [];
PRODUITS = PRODUITS
  .filter(function (p) { return p && typeof p.nom === "string"; })
  .map(function (p, i) {
    return Object.assign(
      { cat: "accessoire", badge: "", desc: "", prix: null, from: false, stock: null, photo: null, actif: true, mots: "" },
      p,
      { id: Number(p.id) || i + 1 }
    );
  });

const CATALOGUE = PRODUITS.filter(function (p) { return p.actif !== false; });

/* ---------- 3. OUTILS ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

const waLink = (message) => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(message);

function formatCFA(montant) {
  return new Intl.NumberFormat("fr-FR").format(montant).replace(/[\u202F\u00A0]/g, " ") + " " + CONFIG.devise;
}

function esc(valeur) {
  return String(valeur == null ? "" : valeur).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

/* Photo du produit si elle existe, sinon illustration dorée */
function visuelProduit(p) {
  if (p.photo) {
    return '<img class="product-photo" src="' + esc(p.photo) + '" alt="' + esc(p.nom) + '" loading="lazy">';
  }
  return illustration(p.cat);
}

/* Statut de stock : null = non précisé (rien affiché) */
function stockInfo(p) {
  if (p.stock === null || p.stock === undefined || p.stock === "") return null;
  const n = Number(p.stock);
  if (!Number.isFinite(n)) return null;
  if (n <= 0) return { cls: "stock-out", label: "Rupture" };
  if (n <= 3) return { cls: "stock-low", label: "Stock limité (" + n + ")" };
  return { cls: "stock-in", label: "En stock" };
}

function enRupture(p) {
  return p.stock !== null && p.stock !== undefined && p.stock !== "" && Number(p.stock) <= 0;
}

/* Illustrations SVG des produits (aucune photo nécessaire) */
function illustration(cat) {
  const or = "#F2C94C";
  switch (cat) {
    case "ecran":
      return '<svg viewBox="0 0 160 120" aria-hidden="true"><rect x="30" y="24" width="64" height="82" rx="8" transform="rotate(-8 62 65)" fill="rgba(242,201,76,.08)" stroke="rgba(242,201,76,.45)" stroke-width="1.6"/><rect x="58" y="12" width="68" height="92" rx="9" fill="#101014" stroke="' + or + '" stroke-width="2.2"/><rect x="64" y="18" width="56" height="80" rx="5" fill="rgba(242,201,76,.16)"/><path d="M67 85 111 30" stroke="rgba(255,255,255,.34)" stroke-width="6" stroke-linecap="round"/><path d="M86 86 116 48" stroke="rgba(255,255,255,.15)" stroke-width="4" stroke-linecap="round"/><rect x="84" y="9" width="16" height="4" rx="2" fill="' + or + '"/><path d="M133 20l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="' + or + '"/></svg>';
    case "batterie":
      return '<svg viewBox="0 0 160 120" aria-hidden="true"><rect x="44" y="26" width="64" height="72" rx="11" fill="rgba(255,255,255,.035)" stroke="' + or + '" stroke-width="2.2"/><rect x="64" y="17" width="24" height="9" rx="3" fill="' + or + '"/><rect x="52" y="44" width="48" height="10" rx="4" fill="rgba(242,201,76,.85)"/><rect x="52" y="60" width="48" height="10" rx="4" fill="rgba(242,201,76,.5)"/><rect x="52" y="76" width="27" height="10" rx="4" fill="rgba(242,201,76,.25)"/><path d="M121 33l-12 23h10l-4 21 17-27h-11z" fill="' + or + '"/><circle cx="30" cy="44" r="3" fill="rgba(242,201,76,.5)"/><circle cx="132" cy="90" r="2.5" fill="rgba(242,201,76,.4)"/></svg>';
    case "telephone":
      return '<svg viewBox="0 0 160 120" aria-hidden="true"><rect x="55" y="8" width="50" height="104" rx="11" fill="rgba(255,255,255,.035)" stroke="' + or + '" stroke-width="2.2"/><rect x="60" y="14" width="40" height="92" rx="7" fill="rgba(242,201,76,.13)"/><rect x="70" y="11" width="20" height="5" rx="2.5" fill="' + or + '"/><rect x="64" y="20" width="18" height="16" rx="4" fill="rgba(10,10,12,.55)" stroke="rgba(242,201,76,.6)" stroke-width="1"/><circle cx="69" cy="25" r="2.2" fill="' + or + '"/><circle cx="77" cy="25" r="2.2" fill="' + or + '"/><circle cx="69" cy="32" r="2.2" fill="' + or + '"/><circle cx="77" cy="32" r="2.2" fill="' + or + '"/><rect x="64" y="48" width="32" height="6" rx="3" fill="rgba(255,255,255,.35)"/><rect x="64" y="59" width="22" height="6" rx="3" fill="rgba(255,255,255,.18)"/><rect x="64" y="74" width="32" height="22" rx="5" fill="rgba(242,201,76,.22)" stroke="rgba(242,201,76,.5)" stroke-width="1"/><circle cx="26" cy="34" r="12" fill="none" stroke="rgba(242,201,76,.4)" stroke-width="1.4"/><path d="M26 28v12M20 34h12" stroke="' + or + '" stroke-width="1.6" stroke-linecap="round"/><path d="M112 92c10-8 20-8 30 0" fill="none" stroke="rgba(242,201,76,.45)" stroke-width="1.6" stroke-linecap="round"/></svg>';
    case "audio":
      return '<svg viewBox="0 0 160 120" aria-hidden="true"><path d="M36 72v-8a44 44 0 0 1 88 0v8" stroke="' + or + '" stroke-width="2.4" fill="none" stroke-linecap="round"/><rect x="22" y="64" width="26" height="44" rx="11" fill="rgba(242,201,76,.18)" stroke="' + or + '" stroke-width="2.2"/><rect x="112" y="64" width="26" height="44" rx="11" fill="rgba(242,201,76,.18)" stroke="' + or + '" stroke-width="2.2"/><rect x="28" y="75" width="6" height="22" rx="3" fill="' + or + '"/><rect x="126" y="75" width="6" height="22" rx="3" fill="' + or + '"/><circle cx="80" cy="38" r="3" fill="rgba(242,201,76,.55)"/></svg>';
    case "charge":
      return '<svg viewBox="0 0 160 120" aria-hidden="true"><path d="M70 80c0 22 26 24 44 18 12-4 18-12 20-24" fill="none" stroke="rgba(242,201,76,.55)" stroke-width="2.2" stroke-linecap="round"/><rect x="44" y="24" width="52" height="56" rx="12" fill="rgba(255,255,255,.04)" stroke="' + or + '" stroke-width="2.2"/><rect x="57" y="10" width="8" height="16" rx="2.5" fill="' + or + '"/><rect x="75" y="10" width="8" height="16" rx="2.5" fill="' + or + '"/><path d="M75 37l-11 17h9l-4 15 14-20h-9z" fill="' + or + '"/><rect x="62" y="80" width="16" height="14" rx="5" fill="rgba(242,201,76,.2)" stroke="' + or + '" stroke-width="2"/><circle cx="130" cy="34" r="3" fill="rgba(242,201,76,.5)"/><circle cx="24" cy="52" r="2.5" fill="rgba(242,201,76,.4)"/></svg>';
    default:
      return '<svg viewBox="0 0 160 120" aria-hidden="true"><rect x="42" y="12" width="50" height="96" rx="11" fill="rgba(255,255,255,.035)" stroke="' + or + '" stroke-width="2.2"/><rect x="48" y="20" width="38" height="80" rx="5" fill="rgba(242,201,76,.12)"/><path d="M111 26l23 8v21c0 17-10 29-23 35-13-6-23-18-23-35V34z" fill="rgba(16,16,20,.94)" stroke="' + or + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M100 56l8 8 14-15" fill="none" stroke="' + or + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
}

/* ---------- 4. APPLICATION DES COORDONNÉES ---------- */
function appliquerConfig() {
  $$("[data-phone]").forEach(el => {
    const num = CONFIG.telephones[Number(el.dataset.phone)];
    if (num) el.textContent = num;
  });
  $$("a[data-tel]").forEach(a => {
    const num = CONFIG.telephones[Number(a.dataset.tel)];
    if (num) a.href = "tel:" + num.replace(/\s+/g, "");
  });
  $$("[data-wa]").forEach(el => {
    el.href = waLink(el.dataset.wa);
  });
  const annee = $("#year");
  if (annee) annee.textContent = String(new Date().getFullYear());
}

/* ---------- 5. BOUTIQUE : recherche, filtres, affichage ---------- */
let categorieActive = "tous";
let recherche = "";

function prixHTML(p) {
  if (p.prix == null) return '<div class="product-price quote"><strong>Prix sur demande</strong></div>';
  return '<div class="product-price">' + (p.from ? '<span class="from">À partir de</span>' : '') + '<strong>' + formatCFA(p.prix) + '</strong></div>';
}

function messageProduit(p) {
  let m = "Bonjour Baol Électronique, je suis intéressé(e) par : " + p.nom;
  if (p.prix != null) m += " (" + (p.from ? "à partir de " : "") + formatCFA(p.prix) + ")";
  return m + ". Est-il disponible ?";
}

function carteHTML(p, index) {
  const st = stockInfo(p);
  const rupture = enRupture(p);
  const badge = p.badge ? '<span class="product-badge">' + esc(p.badge) + "</span>" : "";
  const stock = st ? '<span class="product-stock ' + st.cls + '">' + esc(st.label) + "</span>" : "";
  const bouton = rupture
    ? '<button type="button" class="btn-add is-out" disabled><svg class="ic" aria-hidden="true"><use href="#i-x"/></svg> Rupture de stock</button>'
    : '<button type="button" class="btn-add" data-add="' + p.id + '"><svg class="ic" aria-hidden="true"><use href="#i-plus"/></svg> Ajouter au panier</button>';

  return (
    '<article class="product-card' + (rupture ? " out-of-stock" : "") + '" style="animation-delay:' + (index * 40) + 'ms">' +
      '<div class="product-visual">' +
        badge + stock +
        visuelProduit(p) +
      '</div>' +
      '<div class="product-info">' +
        '<span class="product-cat">' + esc(CATS[p.cat] || "Produit") + '</span>' +
        '<h3 class="product-title">' + esc(p.nom) + '</h3>' +
        '<p class="product-desc">' + esc(p.desc) + '</p>' +
        '<div class="product-foot">' +
          prixHTML(p) +
          '<div class="product-actions">' +
            bouton +
            '<a class="btn-wa-ico" href="' + waLink(messageProduit(p)) + '" target="_blank" rel="noopener" aria-label="Commander ' + esc(p.nom) + ' sur WhatsApp" title="Commander sur WhatsApp"><svg class="ic" aria-hidden="true"><use href="#i-wa"/></svg></a>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

function renderProduits() {
  const grille = $("#products-grid");
  if (!grille) return;

  if (!CATALOGUE.length) {
    grille.innerHTML =
      '<div class="empty-state">' +
        '<svg class="ic" aria-hidden="true"><use href="#i-bag"/></svg>' +
        '<h3>Catalogue en cours de mise à jour</h3>' +
        '<p>Nos produits arrivent très bientôt. En attendant, contactez-nous sur WhatsApp pour connaître les disponibilités.</p>' +
        '<a class="btn btn-wa btn-sm" href="' + waLink("Bonjour Baol Électronique, je souhaite connaître vos produits disponibles.") + '" target="_blank" rel="noopener"><svg class="ic" aria-hidden="true"><use href="#i-wa"/></svg> Demander sur WhatsApp</a>' +
      '</div>';
    return;
  }

  const q = recherche.trim().toLowerCase();
  const liste = CATALOGUE.filter(p => {
    const okCat = categorieActive === "tous" || p.cat === categorieActive;
    const texte = (p.nom + " " + p.desc + " " + p.mots + " " + CATS[p.cat]).toLowerCase();
    return okCat && (!q || texte.includes(q));
  });

  const compteur = $("#result-count");
  if (compteur) {
    compteur.innerHTML = liste.length
      ? "<strong>" + liste.length + "</strong> produit" + (liste.length > 1 ? "s" : "") + " affiché" + (liste.length > 1 ? "s" : "")
      : "";
  }

  if (!liste.length) {
    grille.innerHTML =
      '<div class="empty-state">' +
        '<svg class="ic" aria-hidden="true"><use href="#i-search"/></svg>' +
        '<h3>Aucun produit trouvé</h3>' +
        '<p>Essayez un autre mot-clé ou réinitialisez les filtres : nous avons certainement ce que vous cherchez.</p>' +
        '<button type="button" class="btn btn-dark btn-sm" id="reset-filters"><svg class="ic" aria-hidden="true"><use href="#i-refresh"/></svg> Réinitialiser la recherche</button>' +
      '</div>';
    return;
  }
  grille.innerHTML = liste.map(carteHTML).join("");
}

function resetFiltres() {
  categorieActive = "tous";
  recherche = "";
  const input = $("#search-input");
  if (input) input.value = "";
  const clear = $("#search-clear");
  if (clear) clear.classList.remove("show");
  $$(".filter").forEach(b => b.classList.toggle("active", b.dataset.filter === "tous"));
  renderProduits();
}

function initBoutique() {
  $$(".filter").forEach(btn => {
    const f = btn.dataset.filter;
    const n = f === "tous" ? CATALOGUE.length : CATALOGUE.filter(p => p.cat === f).length;
    const c = $(".count", btn);
    if (c) c.textContent = String(n);
  });

  const filters = $("#filters");
  if (filters) {
    filters.addEventListener("click", e => {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      categorieActive = btn.dataset.filter;
      $$(".filter", filters).forEach(b => b.classList.toggle("active", b === btn));
      renderProduits();
    });
  }

  const input = $("#search-input");
  const clear = $("#search-clear");
  if (input) {
    input.addEventListener("input", () => {
      recherche = input.value;
      if (clear) clear.classList.toggle("show", recherche.length > 0);
      renderProduits();
    });
  }
  if (clear) {
    clear.addEventListener("click", () => {
      recherche = "";
      if (input) { input.value = ""; input.focus(); }
      clear.classList.remove("show");
      renderProduits();
    });
  }

  const grille = $("#products-grid");
  if (grille) {
    grille.addEventListener("click", e => {
      const add = e.target.closest("[data-add]");
      if (add) { ajouterAuPanier(Number(add.dataset.add)); return; }
      if (e.target.closest("#reset-filters")) resetFiltres();
    });
  }
  renderProduits();
}

/* ---------- 6. PANIER & COMMANDE WHATSAPP ---------- */
const CART_KEY = "baol_panier_v1";
let panier = chargerPanier();
let dernierFocus = null;
let toastTimer = null;

function chargerPanier() {
  try {
    const brut = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(brut)) return [];
    return brut
      .filter(it => it && CATALOGUE.some(p => p.id === Number(it.id)) && Number(it.q) > 0)
      .map(it => ({ id: Number(it.id), q: Math.min(99, Math.floor(Number(it.q))) }));
  } catch (e) {
    return [];
  }
}

function sauverPanier() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(panier)); } catch (e) { /* stockage indisponible */ }
}

function detailsPanier() {
  return panier
    .map(it => {
      const p = CATALOGUE.find(x => x.id === it.id);
      return p ? Object.assign({}, p, { q: it.q }) : null;
    })
    .filter(Boolean);
}

function toast(texte) {
  const t = $("#toast");
  const txt = $("#toast-text");
  if (!t || !txt) return;
  txt.textContent = texte;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
}

function majPanier(avecAnimation) {
  const items = detailsPanier();
  const nb = items.reduce((s, i) => s + i.q, 0);
  const total = items.reduce((s, i) => s + (i.prix != null ? i.prix * i.q : 0), 0);
  const aSurDevis = items.some(i => i.prix == null);

  const badge = $("#cart-count");
  if (badge) {
    badge.textContent = String(nb);
    badge.hidden = nb === 0;
    if (avecAnimation) {
      badge.classList.remove("bump");
      void badge.offsetWidth;
      badge.classList.add("bump");
    }
  }

  const titreCount = $("#cart-title-count");
  if (titreCount) titreCount.textContent = nb ? "(" + nb + ")" : "";

  const drawer = $("#cart-drawer");
  if (drawer) drawer.classList.toggle("has-items", items.length > 0);

  const totalEl = $("#cart-total");
  if (totalEl) totalEl.textContent = nb === 0 ? formatCFA(0) : (aSurDevis && total === 0 ? "Sur devis" : formatCFA(total));

  const note = $("#cart-total-note");
  if (note) note.hidden = !(aSurDevis && items.length > 0);

  const conteneur = $("#cart-items");
  if (conteneur) {
    if (!items.length) {
      conteneur.innerHTML =
        '<div class="cart-empty">' +
          '<span class="cart-empty-ic" aria-hidden="true"><svg class="ic"><use href="#i-cart"/></svg></span>' +
          '<h4>Votre panier est vide</h4>' +
          '<p>Parcourez la boutique et ajoutez vos articles pour commander sur WhatsApp.</p>' +
          '<button type="button" class="btn btn-dark btn-sm" data-go-shop>Voir la boutique</button>' +
        '</div>';
    } else {
      conteneur.innerHTML = items.map(item =>
        '<div class="cart-item">' +
          '<div class="cart-thumb">' + (item.photo ? '<img src="' + esc(item.photo) + '" alt="">' : illustration(item.cat)) + '</div>' +
          '<div class="cart-info"><strong>' + esc(item.nom) + '</strong><span>' + (item.prix != null ? formatCFA(item.prix) : "Prix sur demande") + '</span></div>' +
          '<div class="cart-item-right">' +
            '<div class="qty">' +
              '<button type="button" data-qty="-1" data-id="' + item.id + '" aria-label="Diminuer la quantité">−</button>' +
              '<span>' + item.q + '</span>' +
              '<button type="button" data-qty="1" data-id="' + item.id + '" aria-label="Augmenter la quantité">+</button>' +
            '</div>' +
            '<button type="button" class="cart-remove" data-remove="' + item.id + '" aria-label="Retirer ' + esc(item.nom) + ' du panier"><svg class="ic" aria-hidden="true"><use href="#i-trash"/></svg></button>' +
          '</div>' +
        '</div>'
      ).join("");
    }
  }
  sauverPanier();
}

function ajouterAuPanier(id) {
  const p = CATALOGUE.find(x => x.id === id);
  if (!p) return;
  if (enRupture(p)) {
    toast("Ce produit est en rupture. Commandez-le sur WhatsApp, nous vous préviendrons.");
    return;
  }
  const ligne = panier.find(it => it.id === id);
  const stockMax = p.stock != null && p.stock !== "" ? Number(p.stock) : null;
  if (stockMax != null && ligne && ligne.q >= stockMax) {
    toast("Stock maximum atteint pour cet article (" + stockMax + ").");
    return;
  }
  if (ligne) ligne.q = Math.min(99, ligne.q + 1);
  else panier.push({ id: id, q: 1 });
  majPanier(true);
  toast("« " + p.nom + " » ajouté au panier");
}

function modifierQuantite(id, delta) {
  const ligne = panier.find(it => it.id === id);
  if (!ligne) return;
  if (delta > 0) {
    const p = CATALOGUE.find(x => x.id === id);
    if (p && p.stock != null && p.stock !== "" && ligne.q >= Number(p.stock)) {
      toast("Stock maximum atteint pour cet article (" + Number(p.stock) + ").");
      return;
    }
  }
  ligne.q += delta;
  if (ligne.q <= 0) panier = panier.filter(it => it.id !== id);
  majPanier(false);
}

function retirerDuPanier(id) {
  const p = CATALOGUE.find(x => x.id === id);
  panier = panier.filter(it => it.id !== id);
  majPanier(false);
  if (p) toast("« " + p.nom + " » retiré du panier");
}

function ouvrirPanier() {
  dernierFocus = document.activeElement;
  const overlay = $("#cart-overlay");
  if (!overlay) return;
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(() => { const c = $("#cart-close"); if (c) c.focus(); }, 140);
}

function fermerPanier() {
  const overlay = $("#cart-overlay");
  if (!overlay) return;
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (dernierFocus && typeof dernierFocus.focus === "function") dernierFocus.focus();
}

function validerCommande(e) {
  e.preventDefault();
  const items = detailsPanier();
  if (!items.length) { toast("Votre panier est vide."); return; }

  const nom = $("#client-nom").value.trim();
  const tel = $("#client-tel").value.trim();
  const ville = $("#client-ville").value.trim();
  const paiement = $("#client-paiement").value;
  const total = items.reduce((s, i) => s + (i.prix != null ? i.prix * i.q : 0), 0);
  const aSurDevis = items.some(i => i.prix == null);

  let msg = "*NOUVELLE COMMANDE — BAOL ÉLECTRONIQUE*\n\n";
  msg += "👤 *Client :* " + nom + "\n";
  msg += "📞 *Téléphone :* " + tel + "\n";
  msg += "📍 *Livraison :* " + ville + "\n";
  msg += "💳 *Paiement :* " + paiement + "\n\n";
  msg += "🛒 *Articles commandés :*\n";
  items.forEach(i => {
    msg += "• " + i.q + " x " + i.nom + " — " + (i.prix != null ? formatCFA(i.prix * i.q) : "prix à confirmer") + "\n";
  });
  msg += "\n💰 *Total" + (aSurDevis ? " (hors articles à confirmer)" : "") + " : " + formatCFA(total) + "*";
  msg += "\n\nMerci de me confirmer la disponibilité et le montant final.";

  window.open(waLink(msg), "_blank", "noopener");
  toast("WhatsApp s’ouvre avec votre commande…");
}

function initPanier() {
  const open = $("#cart-open");
  const close = $("#cart-close");
  const overlay = $("#cart-overlay");
  const items = $("#cart-items");
  const form = $("#checkout-form");

  if (open) open.addEventListener("click", ouvrirPanier);
  if (close) close.addEventListener("click", fermerPanier);
  if (overlay) overlay.addEventListener("click", e => { if (e.target === overlay) fermerPanier(); });

  if (items) {
    items.addEventListener("click", e => {
      const q = e.target.closest("[data-qty]");
      if (q) { modifierQuantite(Number(q.dataset.id), Number(q.dataset.qty)); return; }
      const r = e.target.closest("[data-remove]");
      if (r) { retirerDuPanier(Number(r.dataset.remove)); return; }
      if (e.target.closest("[data-go-shop]")) {
        fermerPanier();
        const cible = $("#boutique");
        if (cible) cible.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
  if (form) form.addEventListener("submit", validerCommande);
  majPanier(false);
}

/* ---------- 7. DEVIS EXPRESS ---------- */
function initDevis() {
  const form = $("#devis-form");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    const nom = $("#devis-nom").value.trim();
    const tel = $("#devis-tel").value.trim();
    const modele = $("#devis-modele").value.trim();
    const service = $("#devis-service").value;
    const details = $("#devis-details").value.trim();

    let msg = "*DEMANDE DE DEVIS — BAOL ÉLECTRONIQUE*\n\n";
    msg += "👤 *Nom :* " + nom + "\n";
    msg += "📞 *Téléphone :* " + tel + "\n";
    msg += "📱 *Appareil :* " + modele + "\n";
    msg += "🔧 *Service :* " + service + "\n";
    if (details) msg += "📝 *Détails :* " + details + "\n";
    msg += "\nMerci de me communiquer le tarif, le délai et la disponibilité.";

    window.open(waLink(msg), "_blank", "noopener");
    toast("WhatsApp s’ouvre avec votre demande de devis…");
  });

  // Boutons des cartes "Services" : pré-remplissent le formulaire et y font défiler
  $$("[data-service]").forEach(btn => {
    btn.addEventListener("click", () => {
      const select = $("#devis-service");
      const service = btn.dataset.service;
      if (select && Array.from(select.options).some(o => o.value === service)) select.value = service;

      const quote = $("#devis");
      if (quote) {
        quote.scrollIntoView({ behavior: "smooth", block: "center" });
        quote.classList.remove("pulse");
        void quote.offsetWidth;
        quote.classList.add("pulse");
      }
      setTimeout(() => {
        const champ = $("#devis-modele");
        if (champ && !champ.value) champ.focus({ preventScroll: true });
      }, 650);
    });
  });
}

/* ---------- 8. FAQ (accordéon) ---------- */
function initFaq() {
  const items = $$(".faq-item");
  if (!items.length) return;

  const fermer = (item) => {
    item.classList.remove("open");
    const b = $(".faq-q", item);
    const p = $(".faq-a", item);
    if (b) b.setAttribute("aria-expanded", "false");
    if (p) p.style.maxHeight = "0px";
  };

  items.forEach(item => {
    const btn = $(".faq-q", item);
    const panel = $(".faq-a", item);
    if (!btn || !panel) return;

    if (item.classList.contains("open")) {
      btn.setAttribute("aria-expanded", "true");
      panel.style.maxHeight = panel.scrollHeight + "px";
    } else {
      btn.setAttribute("aria-expanded", "false");
      panel.style.maxHeight = "0px";
    }

    btn.addEventListener("click", () => {
      const etaitOuvert = item.classList.contains("open");
      items.forEach(fermer);
      if (!etaitOuvert) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  window.addEventListener("resize", () => {
    const ouvert = $(".faq-item.open .faq-a");
    if (ouvert) ouvert.style.maxHeight = ouvert.scrollHeight + "px";
  });
}

/* ---------- 9. NAVIGATION, EN-TÊTE, RETOUR EN HAUT ---------- */
function initNav() {
  const header = $("#header");
  const burger = $("#burger");
  const menu = $("#nav-links");

  const fermerMenu = () => {
    if (!menu || !burger) return;
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Ouvrir le menu");
  };

  if (burger && menu) {
    burger.addEventListener("click", () => {
      const ouvert = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", ouvert ? "true" : "false");
      burger.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    });
    menu.addEventListener("click", e => { if (e.target.closest("a")) fermerMenu(); });
    document.addEventListener("click", e => {
      if (menu.classList.contains("open") && !e.target.closest("#nav-links") && !e.target.closest("#burger")) fermerMenu();
    });
  }

  const backTop = $("#back-top");
  const surScroll = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
    if (backTop) backTop.classList.toggle("show", window.scrollY > 650);
  };
  window.addEventListener("scroll", surScroll, { passive: true });
  surScroll();

  if (backTop) backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Lien actif dans le menu (scrollspy)
  const liens = $$(".nav-links a[href^='#']:not(.nav-mobile-cta)");
  const sections = liens.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(ent => {
        if (!ent.isIntersecting) return;
        const id = "#" + ent.target.id;
        liens.forEach(a => a.classList.toggle("active", a.getAttribute("href") === id));
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(s => spy.observe(s));
  }

  // Touche Échap : ferme le panier et le menu
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const overlay = $("#cart-overlay");
    if (overlay && overlay.classList.contains("open")) fermerPanier();
    fermerMenu();
  });
}

/* ---------- 10. ANIMATIONS À L'APPARITION ---------- */
function initReveal() {
  const els = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(ent => {
      if (ent.isIntersecting) {
        ent.target.classList.add("in");
        io.unobserve(ent.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
  els.forEach(el => io.observe(el));
}

/* ---------- DÉMARRAGE ---------- */
document.addEventListener("DOMContentLoaded", () => {
  appliquerConfig();
  initBoutique();
  initPanier();
  initDevis();
  initFaq();
  initNav();
  initReveal();
});
