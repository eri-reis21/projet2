<?php
/**
 * Title: Bandeau d'accueil
 * Slug: trok/bandeau-accueil
 * Categories: banner
 * Description: Grande photo avec le slogan TROK, un texte court et deux boutons (maquette Figma : HOME > Section hero).
 * Keywords: hero, bandeau, accueil
 */

/*
 * COMMENT LIRE CE FICHIER ?
 * - Le bloc commentaire du haut (Title, Slug…) : WordPress le lit pour afficher
 *   la composition dans Gutenberg (bouton + > Compositions > Bannières).
 * - Le reste, ce sont des blocs Gutenberg écrits en HTML :
 *   chaque <!-- wp:... --> ouvre un bloc, chaque <!-- /wp:... --> le ferme.
 * - Les classes "trok-hero..." sont stylées dans assets/css/components/bandeau-accueil.css
 */

$trok_image = get_stylesheet_directory_uri() . '/assets/img/photo-ai-hero.png';
?>
<!-- wp:cover {"url":"<?php echo esc_url( $trok_image ); ?>","dimRatio":30,"customOverlayColor":"#000000","isUserOverlayColor":true,"align":"full","className":"trok-hero"} -->
<div class="wp-block-cover alignfull trok-hero"><span aria-hidden="true" class="wp-block-cover__background has-background-dim-30 has-background-dim" style="background-color:#000000"></span><img class="wp-block-cover__image-background" alt="" src="<?php echo esc_url( $trok_image ); ?>" data-object-fit="cover"/><div class="wp-block-cover__inner-container"><!-- wp:heading {"level":1,"className":"trok-hero__titre"} -->
<h1 class="wp-block-heading trok-hero__titre">Ici, rien ne se perd,<br>tout se TROK</h1>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"trok-hero__texte"} -->
<p class="trok-hero__texte">Un truc dont tu ne te sers plus ? Quelqu'un en a besoin ! Donne, troque ou vends à petit prix, entre étudiants du même campus, et repars avec un bon plan.</p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"className":"trok-hero__boutons"} -->
<div class="wp-block-buttons trok-hero__boutons"><!-- wp:button {"className":"trok-hero__btn-principal"} -->
<div class="wp-block-button trok-hero__btn-principal"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/vendre/' ) ); ?>">Je trok’ un objet</a></div>
<!-- /wp:button -->

<!-- wp:button {"className":"trok-hero__btn-secondaire"} -->
<div class="wp-block-button trok-hero__btn-secondaire"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/annonces/' ) ); ?>">Je cherche un objet</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons -->

<!-- wp:paragraph {"className":"trok-hero__credit"} -->
<p class="trok-hero__credit">Généré par IA</p>
<!-- /wp:paragraph --></div></div>
<!-- /wp:cover -->
