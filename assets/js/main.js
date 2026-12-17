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

/* Carrousel des cartes (téléphone, et ordinateur dès 5 annonces dans
   « Fraîchement trokés ») : les points sous la rangée.
   Le défilement est fait en CSS (card.css) ; ici on ajoute seulement
   les points qui montrent où on en est. Un point = une position où la
   rangée peut s'arrêter. Mes favoris garde sa grille : pas de carrousel. */
document.querySelectorAll(".wp-block-post-template.is-layout-grid").forEach(function (rangee) {
  if (rangee.closest(".trok-favoris") || rangee.children.length < 3) {
    return;
  }
  var points = document.createElement("div");
  points.className = "trok-carrousel__points";
  points.setAttribute("aria-hidden", "true"); // décoratif : les cartes restent lisibles normalement
  rangee.after(points);

  // Sur ordinateur, on ne peut pas glisser au doigt : cliquer sur un point
  // fait défiler la rangée jusqu'à cette position. (Au clavier, Tab passe
  // d'une carte à l'autre et la rangée suit toute seule.)
  points.addEventListener("click", function (evenement) {
    var i = Array.prototype.indexOf.call(points.children, evenement.target);
    if (i >= 0) {
      rangee.scrollTo({ left: i * pas() });
    }
  });

  // Largeur d'un pas = une carte + l'écart entre les cartes
  function pas() {
    var ecart = parseFloat(getComputedStyle(rangee).columnGap) || 0;
    return rangee.children[0].offsetWidth + ecart;
  }

  function mettreAJour() {
    var fin = rangee.scrollWidth - rangee.clientWidth; // jusqu'où la rangée peut défiler
    if (fin < 4) {
      points.hidden = true; // tout tient à l'écran (4 cartes ou moins) : pas de points
      return;
    }
    points.hidden = false;
    // Nombre de positions : on ne peut pas faire défiler jusqu'à la dernière
    // carte (elle s'arrête au bord droit), d'où le calcul à partir de « fin »
    // et pas du nombre de cartes.
    var nombre = Math.ceil(fin / pas() - 0.05) + 1;
    if (points.children.length !== nombre) {
      points.innerHTML = "<span></span>".repeat(nombre);
    }
    // Au bout de la rangée : le dernier point s'allume (sinon il ne s'allumait jamais)
    var actif = rangee.scrollLeft >= fin - 4
      ? nombre - 1
      : Math.min(Math.round(rangee.scrollLeft / pas()), nombre - 2);
    Array.prototype.forEach.call(points.children, function (point, i) {
      point.classList.toggle("trok-carrousel__point--actif", i === actif);
    });
  }
  rangee.addEventListener("scroll", mettreAJour, { passive: true });
  window.addEventListener("resize", mettreAJour);
  mettreAJour();
});

/* Formulaire Vendre : la liste « Catégorie » sur téléphone.
   Sur ordinateur, elle s'ouvre avec :focus-within (voir vendre.css). Mais sur
   téléphone, toucher un bouton radio ne lui donne pas le focus (Safari, et
   souvent Chrome au doigt) : la liste ne s'ouvrait jamais. On ajoute donc la
   classe « is-open » nous-mêmes : toucher la boîte ouvre la liste, toucher un
   choix (ou à côté) la referme. Délégation sur document : le formulaire est
   écrit par l'extension Eco IA, on ne sait pas quand il apparaît. */
document.addEventListener("click", function (evenement) {
  // Toucher un libellé déclenche aussi un 2e clic sur son bouton radio : on l'ignore.
  if (evenement.target.matches(".ecologis__question input")) {
    return;
  }
  var ouverte = document.querySelector(".ecologis__question.is-open");
  var liste = evenement.target.closest(".ecologis__question");
  var choix = evenement.target.closest(".ecologis__question label");
  if (ouverte && ouverte !== liste) {
    ouverte.classList.remove("is-open"); // on a touché ailleurs : on ferme
  }
  if (!choix) {
    return;
  }
  if (!liste.classList.contains("is-open") && choix.querySelector("input:checked")) {
    evenement.preventDefault(); // la boîte fermée : on ouvre sans rien cocher
    liste.classList.add("is-open");
  } else {
    liste.classList.remove("is-open"); // un choix est fait : on ferme
    setTimeout(function () {
      // Sur ordinateur, le bouton radio garde le focus (:focus-within) : on le
      // lui retire pour que la liste se referme aussi.
      if (liste.contains(document.activeElement)) {
        document.activeElement.blur();
      }
    }, 0);
  }
});

/* Accueil : la carte des points TROK ne se charge que quand on s'en approche.
   Elle utilise des bibliothèques lourdes (Leaflet + MapLibre, près de 1 Mo) :
   les charger dès l'ouverture de la page ralentissait l'accueil (Lighthouse).
   Dans Gutenberg, l'<iframe> a « data-src » à la place de « src » : sans
   adresse, le navigateur ne charge rien. Quand la carte arrive à 300px de
   l'écran, on recopie data-src dans src et elle se charge. */
var observateur = new IntersectionObserver(function (entrees) {
  entrees.forEach(function (entree) {
    if (entree.isIntersecting) {
      entree.target.src = entree.target.dataset.src;
      observateur.unobserve(entree.target); // une seule fois
    }
  });
}, { rootMargin: "300px" });
document.querySelectorAll("iframe[data-src]").forEach(function (carte) {
  observateur.observe(carte);
});
