console.log("Thème enfant OK");

/* Cartes : le cœur (eco-favori) et le panier (eco-panier) s'allument / s'éteignent au clic.
   Visuel seulement : rien n'est encore enregistré (pas de vrais favoris ni de vrai panier). */
document.querySelectorAll(".eco-favori .wp-block-button__link, .eco-panier .wp-block-button__link").forEach(function (bouton) {
  // Le bouton WordPress n'a pas de lien : on le rend utilisable au clavier et lisible par les lecteurs d'écran
  bouton.setAttribute("role", "button");
  bouton.setAttribute("tabindex", "0");
  // Page « Mes favoris » (groupe avec la classe trok-favoris) : les cœurs démarrent allumés
  var carte = bouton.closest(".eco-card, .is-style-eco-card");
  var pageFavoris = bouton.closest(".eco-favori") && bouton.closest(".trok-favoris");
  bouton.setAttribute("aria-pressed", pageFavoris ? "true" : "false");

  function basculer(evenement) {
    evenement.preventDefault();
    var actif = bouton.getAttribute("aria-pressed") === "true";
    bouton.setAttribute("aria-pressed", actif ? "false" : "true");
    signalerClic(bouton, !actif); // petit effet + compteur du panier (voir plus bas)

    // Sur « Mes favoris », retirer le cœur fait disparaître la carte (fondu, voir favoris.css).
    // Rien n'est enregistré : les cartes reviennent quand on recharge la page.
    if (pageFavoris && actif && carte) {
      carte.classList.add("trok-favoris__retire");
      setTimeout(function () {
        carte.hidden = true;
      }, 300);
    }
  }

  bouton.addEventListener("click", basculer);
  bouton.addEventListener("keydown", function (evenement) {
    if (evenement.key === "Enter" || evenement.key === " ") {
      basculer(evenement);
    }
  });
});


/* ==========================================================================
   Panier flottant (styles dans panier-flottant.css)
   Quand on descend dans la page et que le header n'est plus visible,
   un bouton panier apparaît en bas à droite de l'écran.
   Comment savoir où on se trouve sur la page ? On ne calcule pas la
   position du scroll : on demande au navigateur de SURVEILLER le header
   (IntersectionObserver). Il nous prévient quand le header sort de l'écran
   ou y revient, et on ajoute ou retire une classe CSS.
   Visuel seulement : le compteur n'est pas enregistré, il revient à 0
   quand on change de page.
   ========================================================================== */
var entete = document.querySelector("header.wp-block-template-part");
var lienPanier = document.querySelector('header .trok-entete__outils a[href*="/panier/"]');
var panierFlottant = null;
var compteurPanier = 0;

/* Fabrique une pastille rose (cachée tant que le compteur vaut 0).
   La même pastille est posée à trois endroits, tous mis à jour ensemble :
   le panier flottant, l'icône panier du header (ordinateur) et le lien
   « Panier » du menu burger (téléphone). */
function creerPastille(parent, variante) {
  var pastille = document.createElement("span");
  pastille.className = "trok-compteur" + (variante ? " trok-compteur--" + variante : "");
  pastille.setAttribute("aria-hidden", "true"); // le nombre est lu via aria-label
  pastille.hidden = true;
  parent.appendChild(pastille);
}

if (entete && lienPanier) {
  // On fabrique le bouton : même lien et même icône que le panier du header
  panierFlottant = document.createElement("a");
  panierFlottant.className = "trok-panier-flottant";
  panierFlottant.href = lienPanier.href;
  panierFlottant.setAttribute("aria-label", "Mon panier");
  var icone = lienPanier.querySelector("img");
  if (icone) {
    panierFlottant.appendChild(icone.cloneNode(true));
  }
  creerPastille(panierFlottant);
  document.body.appendChild(panierFlottant);

  // Les pastilles du header : sur l'icône panier, et à côté du lien « Panier » du menu burger
  lienPanier.classList.add("trok-entete__panier");
  creerPastille(lienPanier, "entete");
  document.querySelectorAll('header .wp-block-navigation a[href*="/panier/"] .wp-block-navigation-item__label').forEach(function (libelle) {
    creerPastille(libelle, "menu");
  });

  // Le header sort de l'écran → le panier apparaît ; il revient → le panier disparaît
  new IntersectionObserver(function (entrees) {
    panierFlottant.classList.toggle("trok-panier-flottant--visible", !entrees[0].isIntersecting);
  }).observe(entete);
}

/* Relance une petite animation CSS (voir panier-flottant.css).
   On retire la classe, on force le navigateur à recalculer (offsetWidth),
   puis on la remet : sinon l'animation ne se rejouerait pas au 2e clic. */
function animer(element, classe) {
  element.classList.remove(classe);
  void element.offsetWidth;
  element.classList.add(classe);
}

/* Appelée à chaque clic sur un cœur ou un panier d'une carte */
function signalerClic(bouton, active) {
  if (bouton.closest(".eco-favori")) {
    if (active) {
      animer(bouton, "trok-coeur-bat"); // le cœur « bat » quand on l'ajoute aux favoris
    }
    return;
  }
  if (active) {
    animer(bouton, "trok-pop"); // le panier de la carte « rebondit »
  }
  if (!panierFlottant) {
    return;
  }

  // Le compteur : le même nombre dans toutes les pastilles
  compteurPanier = Math.max(0, compteurPanier + (active ? 1 : -1));
  document.querySelectorAll(".trok-compteur").forEach(function (pastille) {
    pastille.textContent = compteurPanier;
    pastille.hidden = compteurPanier === 0;
  });
  var libelle = compteurPanier ? "Mon panier, " + compteurPanier + " article(s)" : "Mon panier";
  panierFlottant.setAttribute("aria-label", libelle);
  lienPanier.setAttribute("aria-label", libelle);

  if (active) {
    animer(panierFlottant, "trok-pop");                         // le panier flottant rebondit
    animer(lienPanier.closest("figure") || lienPanier, "trok-pop"); // et celui du header aussi
  }
}
