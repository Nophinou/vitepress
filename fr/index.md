---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: "Nophinou"
  text: "Ecriture technique et articles pédagogiques"
  tagline: Des contenus long format sur des outils et pratiques spécialisés, de la découverte de nouveaux sujets et des projets réalisés en public.
  image:
    src: /test.png
    alt: Noph
  actions:
  - theme: brand
    text: Dernières modifications
    link: /fr/LatestChanges.md
  - theme: brand
    text: Voir le dépôt github
    link: https://github.com/Nophinou/vitepress

features:
  - title: Il y a quoi, sur ce site ?
    icon:
      src: /content.svg
    details: <b><u>Trois grands axes</u></b> <br>- des articles explicatifs sur des logiciels spécialisés, leurs éléments constitutifs et comment approcher la discipline à laquelle ils se rattachent<br>- des notes d'apprentissage sur des concepts, des principes, des pratiques que je découvre<br>- des (petits) projets et oeuvres que je réalise en live et que je rends public
  - title: En public ?
    icon:
      src: /public.svg
    details: Je streame sur twitch la rédaction de ce blog et la recherche qui en est à l'origine, ainsi que les petits projets que je réalise pour appliquer ce que j'apprends. Les fichiers finaux, les assets intermédiaires, le contenu produit, tout est disponible <a href="/fr/Notes/License" class="homeLink">au téléchargement, à la modification et à la redistribution</a>.
  - title: Inspirations
    details: En partie inspiré du <span class="homeLink"><a href="https://sebsauvage.net/wiki/doku.php?id=accueil">wiki</a></span> de sebsauvage, de la philosophie du <span class="homeLink"><a href="https://www.youtube.com/watch?v=IE94ZZo6IVw">Learning in public</a></span> de Nicole van der Hoeven et d'un paquet d'autre jardins numériques.
    icon: 
      src: /inspirations.svg
  - title: À propos de moi
    details: J'aime écrire, rater des trucs et apprendre. Je maintiens une petite section de trucs randoms sous forme libre <a href="/fr/Notes/Perso/About" class="homeLink">ici</a>
    icon: 
      light: /lightabout.svg
      dark: /lightabout.svg




---

<!-- <script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {

const $card = document.querySelector('.VPImage.image-src');
let bounds;

function rotateToMouse(e) {
  const mouseX = e.clientX;
  const mouseY = e.clientY;
  const leftX = mouseX - bounds.x;
  const topY = mouseY - bounds.y;
  const center = {
    x: leftX - 320/2,
    y: topY - 320/2
  }
  const distance = Math.sqrt(center.x**2 + center.y**2);
  
$card.style.transform = `
    translate(-50%,-50%)
    scale3d(1.2,1.2,1.2)
    rotate3d(
      ${center.y / 100 },
      ${-center.x / 100 },
      0,
      ${Math.log(distance) * 4}deg
    )
  `;

}

$card.addEventListener('mouseenter', () => {
  bounds = $card.getBoundingClientRect();
  document.addEventListener('mousemove', rotateToMouse);
});

$card.addEventListener('mouseleave', () => {
  document.removeEventListener('mousemove', rotateToMouse);
  $card.style.transform = '';

});


 $card.querySelector('.VPImage.image-src').style = `
    radial-gradient(
      circle at
      ${center.x * 2}px
      ${center.y * 2 }px,
      #ffffff55,
      #0000000f
    )
  `;


})
</script> -->