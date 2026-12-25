---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: "Nophinou"
  text: "Technical and educational writing"
  tagline: Educational pieces about specialized software and practices, exploring new grounds and creating stuff in public.<br><br>
  image:
    src: /test.png
    alt: Noph
  actions:
  - theme: brand
    text: Latest changes
    link: /LatestChanges.md
  - theme: brand
    text: View github repo
    link: https://github.com/Nophinou/vitepress

features:
  - title: What's on this site
    icon:
      src: /content.svg
    details: <b><u>Three main axes</u></b> <br>- writeups about specialized software, their constitutional elements and how to approach the discipline they're used in<br>- core notes about concepts, principles, practices I learn about<br>- (small) projects and works I realize live and then make public
  - title: In public ?
    icon:
      src: /public.svg
    details: I stream not only the redaction of this blog and the research I do for it on my twitch page, but also the small projects I apply this knowledge to. Final files, intermediary assets, content, everything is available to <a href="/Notes/License" class="homeLink">download, edit and reuse</a>.
  - title: Inspirations
    icon:
      src: /inspirations.svg
    details: Partially inspired by sebsauvage's  <span class="homeLink"><a href="https://sebsauvage.net/wiki/doku.php?id=accueil">wiki</a></span>, Nicole van der Hoeven's <span class="homeLink"><a href="https://www.youtube.com/watch?v=IE94ZZo6IVw">Learning in public</a></span> and a bunch of similar digital gardens.
  - title: About me
    icon: 
      src: /lightabout.svg
    details: I like writing, failing and learning stuff. I maintain a small incoherent section about random freeform stuff <a href="/Notes/Perso/About" class="homeLink">here</a>


---

<!-- 
z

<script setup lang="ts">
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
</script> 


-->


