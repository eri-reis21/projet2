console.log("Thème enfant OK");

/* Cartes : le cœur (eco-favori) et le panier (eco-panier) s'allument / s'éteignent au clic.
   Visuel seulement : rien n'est encore enregistré (pas de vrais favoris ni de vrai panier). */
document.querySelectorAll(".eco-favori .wp-block-button__link, .eco-panier .wp-block-button__link").forEach(function (bouton) {
  // Le bouton WordPress n'a pas de lien : on le rend utilisable au clavier et lisible par les lecteurs d'écran
  bouton.setAttribute("role", "button");
  bouton.setAttribute("tabindex", "0");
  bouton.setAttribute("aria-pressed", "false");

  function basculer(evenement) {
    evenement.preventDefault();
    var actif = bouton.getAttribute("aria-pressed") === "true";
    bouton.setAttribute("aria-pressed", actif ? "false" : "true");
  }

  bouton.addEventListener("click", basculer);
  bouton.addEventListener("keydown", function (evenement) {
    if (evenement.key === "Enter" || evenement.key === " ") {
      basculer(evenement);
    }
  });
});
