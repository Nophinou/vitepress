import{ht as e,it as t,lt as n,vt as r}from"./chunks/framework.DG7cchuX.js";var i=JSON.parse(`{"title":"","description":"","frontmatter":{"layout":"home","hero":{"name":"Noph","text":"Narrative design et écriture interactive","tagline":"Passionné par les aspects techniques de la conception et de l'écriture d'expériences interactives","image":{"src":"/test.png","alt":"Noph"}},"features":[{"title":"À propos de moi","details":"Anciennement dans le marketing. J'aime l'écriture et l'adaptation d'une narration à des structures interactives et la glace au chocolat.","icon":{"light":"/darkabout.svg","dark":"/lightabout.svg"}},{"title":"Ce à quoi je joue","icon":{"dark":"/whitegamepad.svg","light":"/blackgamepad.svg"},"details":"Soit je passe cinq cent heures sur des jeux typés arcade (Celeste, Spelunky, Risk of Rain) de façon éparpillée, soit je sacrifie mes nuits pour faire d'une traite (ou presque) des jeux narratifs comme Omori, Citizen Sleeper, ou OneShot."}]},"headers":[],"relativePath":"fr/index.md","filePath":"fr/index.md"}`),a=n({name:`fr/index.md`,setup(n){return e(()=>{let e=document.querySelector(`.VPImage.image-src`),t;function n(n){let r=n.clientX,i=n.clientY,a=r-t.x,o=i-t.y,s={x:a-160,y:o-160},c=Math.sqrt(s.x**2+s.y**2);e.style.transform=`
    translate(-50%,-50%)
    scale3d(1.2,1.2,1.2)
    rotate3d(
      ${s.y/100},
      ${-s.x/100},
      0,
      ${Math.log(c)*4}deg
    )
  `}e.addEventListener(`mouseenter`,()=>{t=e.getBoundingClientRect(),document.addEventListener(`mousemove`,n)}),e.addEventListener(`mouseleave`,()=>{document.removeEventListener(`mousemove`,n),e.style.transform=``}),e.querySelector(`.VPImage.image-src`).style=`
    radial-gradient(
      circle at
      ${center.x*2}px
      ${center.y*2}px,
      #ffffff55,
      #0000000f
    )
  `}),(e,n)=>(r(),t(`div`))}});export{i as __pageData,a as default};