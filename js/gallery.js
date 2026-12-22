/* Always start LIMEN.LOG at the beginning of the page. */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
function resetPageScroll(){
  document.documentElement.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  if (document.body) document.body.scrollTop = 0;
}
resetPageScroll();
window.addEventListener("pageshow", resetPageScroll);
</script>
<style>
:root{color-scheme:dark;--bg:#050403;--ink:#f4f0e9;--line:#ffffff2b}
*{box-sizing:border-box}
html{background:var(--bg);scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"EB Garamond",Georgia,serif}
.wrap{width:min(1100px,94vw);margin:auto}
.hero{
  position:relative;
  padding:0 0 2rem;
  min-height:570px;
  display:grid;
  align-content:start;
}
.hero::before{
  content:"";
  display:block;
  width:100%;
  height:min(520px,calc(min(94vw,1100px)*.5625));
  pointer-events:none;
  user-select:none;
  background-image:
    linear-gradient(to bottom,transparent 48%,rgba(5,4,3,.18) 68%,#050403 100%),
    linear-gradient(to right,#050403 0%,rgba(5,4,3,.78) 5%,transparent 17%,transparent 83%,rgba(5,4,3,.78) 95%,#050403 100%),
    radial-gradient(ellipse at 50% 42%,transparent 38%,rgba(5,4,3,.28) 100%),
    url("https://buoya42.github.io/limen.log/assets/banner.png");
  background-repeat:no-repeat;
  background-position:center top;
  background-size:100% 100%,100% 100%,100% 100%,contain;
}
.intro{
  position:relative;
  z-index:1;
  margin-top:-3rem;
  padding:0 5%;
  text-shadow:0 2px 18px #000;
}
h1{font:400 clamp(3rem,8vw,6rem)/.95 "IM Fell English SC",Georgia,serif;margin:0 0 1.2rem;letter-spacing:.02em}
.definition{max-width:460px;margin-left:clamp(0px,4vw,48px);font-size:clamp(1rem,2vw,1.3rem);line-height:1.35}
.word{font-size:1.1rem;margin:0 0 .4rem}
.word em{font-size:1.7rem}
.definition p{margin:0}
.gallery-area{padding:1rem 0 5rem}
.gallery{display:flex;gap:10px;height:min(70vh,680px);min-height:300px}
.tile{
  display:block;
  flex:1 1 0;
  min-width:0;
  min-height:0;
  padding:0;
  appearance:none;
  -webkit-appearance:none;
  position:relative;
  overflow:hidden;
  border:1px solid var(--line);
  border-radius:18px;
  background:#100e0b;
  color:var(--ink);
  cursor:pointer;
  line-height:normal;
  text-align:left;
  transition:border-color 220ms ease;
  touch-action:manipulation;
}
.tile img{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  display:block;
  object-fit:cover;
  object-position:center;
  border-radius:inherit;
  filter:none;
  transform:none;
  pointer-events:none;
  user-select:none;
  -webkit-user-drag:none;
}
.tile::after{
  content:"";
  position:absolute;
  inset:0;
  z-index:1;
  pointer-events:none;
  background:linear-gradient(to top,rgba(4,3,2,.94) 0%,rgba(4,3,2,.72) 27%,rgba(4,3,2,.12) 68%,transparent 100%);
  opacity:.22;
  transition:opacity 1050ms cubic-bezier(.22,1,.36,1);
}
.tile-info{
  position:absolute;
  z-index:2;
  left:clamp(16px,2.2vw,30px);
  right:clamp(16px,2.2vw,30px);
  bottom:clamp(18px,3vw,34px);
  display:flex;
  flex-direction:column;
  align-items:flex-start;
  gap:clamp(6px,.8vw,11px);
  max-width:32rem;
  opacity:0;
  transition:opacity 220ms ease;
  pointer-events:none;
}
.tile-kicker{
  color:rgba(244,240,233,.68);
  font:400 .68rem/1.2 "IM Fell English SC",Georgia,serif;
  letter-spacing:.22em;
  text-transform:uppercase;
}
.tile-title{
  color:#f4f0e9;
  font:italic 400 clamp(1.6rem,3.2vw,2.8rem)/1.02 "EB Garamond",Georgia,serif;
  letter-spacing:.015em;
  text-wrap:balance;
}
.tile-description{
  color:rgba(244,240,233,.78);
  font:400 clamp(.98rem,1.3vw,1.15rem)/1.35 "EB Garamond",Georgia,serif;
  max-width:32ch;
}
.tile-hint{
  margin-top:5px;
  color:rgba(244,240,233,.47);
  font:400 .62rem/1.2 "IM Fell English SC",Georgia,serif;
  letter-spacing:.2em;
  text-transform:uppercase;
}
.tile:focus-visible{border-color:#ffffffa0;outline:2px solid rgba(244,240,233,.55);outline-offset:3px}
.tile.is-active{flex:5 1 0;border-color:#ffffff80;transition-delay:0s}
.tile.is-active::after{opacity:1}
.tile.is-active .tile-info{opacity:1}
@media(hover:hover) and (pointer:fine){
  .tile{transition:flex 260ms ease,border-color 220ms ease}
  .tile:hover{flex:5 1 0;border-color:#ffffff80;outline:none;transition-delay:0s}
  .tile:hover::after,.tile:focus-visible::after{opacity:1}
  .tile:hover .tile-info,.tile:focus-visible .tile-info{opacity:1}
}
footer{padding:0 0 30px;color:#ffffff80;font-size:.95rem;display:flex;justify-content:space-between;gap:1rem}
footer a{color:inherit}
/* Tablet layout: turn the desktop accordion into a clean image grid. */
@media(max-width:900px){
  .hero{min-height:0;padding-bottom:1.2rem}
  .intro{margin-top:-1.6rem;padding:0 clamp(4px,2vw,22px)}
  h1{font-size:clamp(3rem,7vw,4.8rem);margin-bottom:1rem}
  .definition{max-width:40rem;font-size:clamp(1.05rem,2.1vw,1.25rem)}
  .gallery-area{padding:1rem 0 3.5rem}
  .gallery{
    display:grid;
    grid-template-columns:repeat(3,minmax(0,1fr));
    height:auto;
    min-height:0;
    gap:clamp(9px,1.6vw,14px);
  }
  .tile{
    width:100%;
    min-width:0;
    min-height:0;
    aspect-ratio:4/5;
    flex:none;
    border-radius:16px;
  }
  .tile-info{left:16px;right:16px;bottom:19px;gap:7px}
  .tile-kicker{font-size:.62rem}
  .tile-title{font-size:clamp(1.45rem,3.1vw,2rem)}
  .tile-description{font-size:1rem}
  .tile-hint{font-size:.58rem}
}

/* Phones: two larger columns, compact copy and touch-friendly viewer controls. */
@media(max-width:600px){
  .wrap{width:calc(100% - 32px)}
  .hero{padding-bottom:.8rem}
  .hero::before{height:clamp(170px,56vw,270px)}
  .intro{margin-top:-.65rem;padding:0 2px}
  h1{
    font-size:clamp(2.65rem,12.5vw,4rem);
    line-height:.98;
    letter-spacing:.015em;
    margin-bottom:.85rem;
  }
  .definition{
    max-width:100%;
    margin-left:2px;
    font-size:clamp(1rem,4.35vw,1.16rem);
    line-height:1.38;
  }
  .word{font-size:1rem;margin-bottom:.3rem}
  .word em{font-size:1.45rem}
  .gallery-area{padding:1rem 0 2.6rem}
  .gallery{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
  .tile{aspect-ratio:4/5;border-radius:13px}
  .tile-info{left:13px;right:13px;bottom:15px;gap:6px}
  .tile-kicker{font-size:.56rem;letter-spacing:.17em}
  .tile-title{font-size:clamp(1.25rem,6vw,1.8rem)}
  .tile-description{font-size:clamp(.88rem,3.5vw,1rem);line-height:1.28}
  .tile-hint{font-size:.52rem;margin-top:3px}
  footer{flex-direction:column;gap:.45rem;padding-bottom:calc(22px + env(safe-area-inset-bottom))}
}

/* Very narrow phones and short landscape screens. */
@media(max-width:360px){
  .wrap{width:calc(100% - 24px)}
  .gallery{gap:7px}
  .tile{border-radius:11px}
  .tile-info{left:10px;right:10px;bottom:12px;gap:5px}
  .tile-kicker{font-size:.5rem;letter-spacing:.13em}
  .tile-title{font-size:1.15rem}
  .tile-description{font-size:.82rem;line-height:1.22}
  .tile-hint{font-size:.48rem;letter-spacing:.12em}
  .intro{margin-top:-.45rem}
  h1{font-size:clamp(2.45rem,12vw,2.9rem)}
  .viewer button{width:42px;height:42px;min-width:42px;min-height:42px}
}

/* Keep the composition usable when a phone is rotated horizontally. */
@media(max-height:500px) and (orientation:landscape){
  .hero{min-height:0;padding-bottom:.5rem}
  .hero::before{height:clamp(135px,42vw,260px)}
  .intro{margin-top:-.5rem}
  h1{font-size:clamp(2.25rem,7vw,3.8rem);margin-bottom:.55rem}
  .definition{font-size:1rem;line-height:1.25}
  .gallery{height:auto;grid-template-columns:repeat(3,minmax(0,1fr))}
  .tile{aspect-ratio:16/10}
}
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{transition:none!important;scroll-behavior:auto!important}
}

.gallery-heading{
  display:flex;
  align-items:flex-end;
  justify-content:space-between;
  gap:20px;
  margin:0 3px 28px;
}
.gallery-heading-copy p{
  margin:7px 0 0;
  color:rgba(244,240,233,.78);
  font:italic 400 clamp(1.2rem,2.4vw,1.7rem)/1.1 "EB Garamond",Georgia,serif;
}
.section-readout{
  display:flex;
  align-items:baseline;
  gap:8px;
  color:rgba(244,240,233,.43);
  font:400 .8rem/1 "IM Fell English SC",Georgia,serif;
  letter-spacing:.12em;
  white-space:nowrap;
}
.section-readout #activeSection{color:var(--ink);font-size:1.08rem}
.readout-divider{opacity:.38}
.manifesto{
  margin:clamp(70px,11vw,138px) 0 clamp(78px,11vw,140px);
  padding-top:14px;
  border-top:1px solid rgba(244,240,233,.18);
}
.manifesto-rule{display:flex;justify-content:space-between;gap:16px;color:rgba(244,240,233,.42);font:400 .63rem/1 "IM Fell English SC",Georgia,serif;letter-spacing:.22em}
.manifesto-content{
  display:grid;
  grid-template-columns:1.08fr .92fr;
  gap:clamp(42px,9vw,130px);
  align-items:end;
  padding:clamp(50px,7vw,92px) 0 0;
}
.manifesto-heading h2{
  margin:17px 0 0;
  color:var(--ink);
  font:400 clamp(2.5rem,6.6vw,5.6rem)/.98 "EB Garamond",Georgia,serif;
  letter-spacing:-.025em;
}
.manifesto-heading h2 em{font-weight:400}
.manifesto-copy{max-width:440px;padding-bottom:7px}
.manifesto-copy p{margin:0;color:rgba(244,240,233,.72);font-size:clamp(1.05rem,1.7vw,1.25rem);line-height:1.5}
.manifesto-copy span{
  display:block;
  margin-top:22px;
  color:rgba(244,240,233,.38);
  font:400 .62rem/1.4 "IM Fell English SC",Georgia,serif;
  letter-spacing:.2em;
}
.site-footer{
  position:relative;
  z-index:1;
  padding:28px 0 calc(42px + env(safe-area-inset-bottom));
  border-top:1px solid rgba(244,240,233,.12);
  color:rgba(244,240,233,.52);
  font-size:.95rem;
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:1rem;
}
.footer-mark{color:rgba(244,240,233,.36);font:400 .62rem/1.3 "IM Fell English SC",Georgia,serif;letter-spacing:.18em}
.footer-mark i{padding:0 5px;color:rgba(244,240,233,.2)}
.reveal-on-scroll{opacity:1;transform:none}
.motion-ready .reveal-on-scroll{
  opacity:0;
  transform:translateY(22px);
  transition:opacity 850ms ease var(--reveal-delay,0ms),transform 900ms cubic-bezier(.16,1,.3,1) var(--reveal-delay,0ms);
}
.motion-ready .reveal-on-scroll.is-in-view{opacity:1;transform:translateY(0)}
@media(max-width:900px){
  .selected-note{grid-template-columns:130px minmax(0,1fr)}
  .manifesto-content{gap:36px}
}
@media(max-width:600px){
  .gallery-heading{margin:0 1px 14px;align-items:flex-end}
  .gallery-heading-copy p{font-size:1.22rem}
  .eyebrow{font-size:.58rem;letter-spacing:.19em}
  .selected-note{grid-template-columns:1fr;gap:19px;margin-top:26px;padding:26px 18px}
  .selected-note-side{flex-direction:row;align-items:center}
  .selected-note-mark{font-size:1.2rem}
  .selected-note-copy h2{font-size:2rem}
  .selected-note-copy p{font-size:1.02rem}
  .selected-note-copy .selected-note-extra{font-size:.94rem}
  .manifesto{margin:72px 0 82px}
  .manifesto-rule{font-size:.56rem;letter-spacing:.16em}
  .manifesto-content{grid-template-columns:1fr;gap:32px;padding-top:46px}
  .manifesto-heading h2{font-size:clamp(2.8rem,12vw,4rem)}
  .manifesto-copy{max-width:100%}
  .site-footer{align-items:flex-start;flex-direction:column;gap:9px;padding-bottom:calc(32px + env(safe-area-inset-bottom))}
}
@media(prefers-reduced-motion:reduce){
  .motion-ready .reveal-on-scroll{opacity:1;transform:none;transition:none}
}


/* Give the page more room: a calmer, airier editorial rhythm after the loader. */
main.wrap{width:min(1160px,90vw)}
.hero{padding-bottom:clamp(3rem,7vw,6.5rem)}
.hero::before{height:min(560px,calc(min(90vw,1160px)*.5625))}
.intro{margin-top:-2rem;padding:0 7%}
.definition{max-width:510px;line-height:1.55}
.definition p{line-height:1.55}
.gallery-area{padding:clamp(2rem,4vw,3.8rem) 0 clamp(6rem,10vw,9rem)}
.gallery-heading{margin:0 5px clamp(26px,4vw,46px)}
.gallery{gap:clamp(12px,1.5vw,19px);height:min(72vh,720px)}
.tile-info{gap:clamp(9px,1vw,14px);bottom:clamp(24px,4vw,42px)}
.selected-note{margin-top:clamp(48px,7vw,82px);padding:clamp(42px,6vw,72px) clamp(28px,5vw,58px);gap:clamp(38px,7vw,105px)}
.manifesto{margin:clamp(100px,15vw,180px) 0 clamp(100px,15vw,180px);padding-top:20px}
.manifesto-content{gap:clamp(55px,10vw,150px);padding-top:clamp(65px,9vw,115px)}
.site-footer{padding:36px 0 calc(58px + env(safe-area-inset-bottom))}
@media(max-width:900px){
  main.wrap{width:92vw}
  .hero{padding-bottom:3rem}
  .intro{padding:0 4%}
  .gallery-area{padding:2rem 0 5rem}
  .gallery{gap:clamp(12px,2vw,18px)}
  .manifesto{margin:90px 0 100px}
  .manifesto-content{padding-top:65px}
}
@media(max-width:600px){
  main.wrap{width:calc(100% - 36px)}
  .hero{padding-bottom:1.8rem}
  .hero::before{height:clamp(190px,60vw,290px)}
  .intro{margin-top:-.6rem;padding:0 2px}
  .definition{line-height:1.48}
  .gallery-area{padding:1.7rem 0 3.8rem}
  .gallery-heading{margin:0 1px 20px}
  .gallery{gap:11px}
  .selected-note{margin-top:32px;padding:32px 20px}
  .manifesto{margin:78px 0 88px;padding-top:16px}
  .manifesto-content{padding-top:50px}
  .site-footer{padding:30px 0 calc(42px + env(safe-area-inset-bottom))}
}
/* LIMEN.LOG opening sequence — a single centered composition. */
body.loading{overflow:hidden}
.limen-loader{
  position:fixed;
  inset:0;
  z-index:99999;
  display:grid;
  place-items:center;
  width:100%;
  height:100vh;
  height:100svh;
  overflow:hidden;
  padding:clamp(22px,5vw,56px);
  color:var(--ink);
  background:#050403;
  opacity:1;
  visibility:visible;
  transition:opacity 1050ms cubic-bezier(.22,.7,.18,1),visibility 1050ms;
}
.limen-loader::after{
  content:"";
  position:absolute;
  inset:0;
  pointer-events:none;
  display:none;
}
.loader-content{
  position:relative;
  z-index:1;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  width:min(100%,560px);
  min-height:238px;
  margin:0 auto;
  text-align:center;
}
.loader-word-stage{
  display:grid;
  place-items:center;
  width:100%;
  min-height:clamp(66px,10vw,104px);
  margin:0;
}
.loader-word{
  display:block;
  width:100%;
  padding:0 8px;
  color:rgba(244,240,233,.91);
  font:italic 400 clamp(2.15rem,6vw,3.8rem)/1.12 "EB Garamond",Georgia,serif;
  letter-spacing:.045em;
  text-align:center;
  text-wrap:balance;
  opacity:1;
  transition:opacity 240ms ease;
}
.loader-word.is-changing{
  opacity:0;
}
.loader-progress{
  position:relative;
  width:min(224px,54vw);
  height:2px;
  margin:26px auto 0;
  overflow:hidden;
  border-radius:10px;
  background:rgba(244,240,233,.13);
}
.loader-progress span{
  position:absolute;
  top:0;
  bottom:0;
  left:-38%;
  width:34%;
  border-radius:inherit;
  background:rgba(244,240,233,.55);
}
.loader-status{
  margin-top:14px;
  color:rgba(244,240,233,.48);
  font:400 .72rem/1 "IM Fell English SC",Georgia,serif;
  letter-spacing:.32em;
  text-transform:uppercase;
}
.limen-loader.is-leaving{opacity:0;visibility:hidden;pointer-events:none}
@media(max-width:520px){
  .loader-content{min-height:210px}
  .loader-progress{margin-top:22px}
}
@media(prefers-reduced-motion:reduce){
  .limen-loader,.loader-word{transition:none!important}
  .loader-progress span{animation:none!important;left:0;width:100%;background:rgba(244,240,233,.55)}
}

/* A quiet, custom-feeling page scrollbar that stays native and accessible. */
html{
  scrollbar-width:thin;
  scrollbar-color:rgba(190,177,116,.34) #090705;
}
html::-webkit-scrollbar{width:7px;height:7px}
html::-webkit-scrollbar-track{background:#090705}
html::-webkit-scrollbar-thumb{
  background:rgba(190,177,116,.28);
  border:2px solid #090705;
  border-radius:999px;
}
html::-webkit-scrollbar-thumb:hover{background:rgba(211,194,139,.48)}
html::-webkit-scrollbar-corner{background:#090705}


/* Touch accordion layouts: portrait phones stack panels vertically;
   tablets and rotated phones use the desktop-style horizontal accordion. */
@media(max-width:900px){
  .gallery{
    display:flex;
    flex-direction:row;
    gap:clamp(10px,1.5vw,16px);
    height:min(66svh,620px);
    min-height:360px;
  }
  .gallery .tile{
    flex:1 1 0;
    min-width:0;
    min-height:0;
    width:auto;
    height:auto;
    aspect-ratio:auto;
    border-radius:16px;
  }
  .gallery .tile.is-active{flex:5 1 0}
  /* Keep the touch accordion animated; use gentle easing rather than snapping. */
  .gallery .tile{
    transition:flex 460ms cubic-bezier(.22,1,.36,1),border-color 240ms ease;
  }
  .gallery .tile-info{
    opacity:0;
    transform:translateY(9px);
    transition:opacity 300ms ease,transform 420ms cubic-bezier(.22,1,.36,1);
  }
  .gallery .tile.is-active .tile-info{
    opacity:1;
    transform:translateY(0);
    transition-delay:80ms;
  }
  .gallery .tile::after{opacity:.22}
  .gallery .tile.is-active::after{opacity:1}
}
@media(max-width:600px) and (orientation:portrait){
  .gallery{
    flex-direction:column;
    height:min(72svh,760px);
    min-height:490px;
    gap:9px;
  }
  .gallery .tile{
    flex:1 1 0;
    width:100%;
    min-height:0;
    border-radius:13px;
  }
  .gallery .tile.is-active{flex:5 1 0}
  .gallery .tile-info{left:16px;right:16px;bottom:15px;gap:6px}
  .gallery .tile-kicker{font-size:.56rem;letter-spacing:.17em}
  .gallery .tile-title{font-size:clamp(1.25rem,6vw,1.8rem)}
  .gallery .tile-description{font-size:clamp(.88rem,3.5vw,1rem);line-height:1.28}
  .gallery .tile-hint{font-size:.52rem;margin-top:3px}
}
@media(max-width:600px) and (orientation:landscape){
  .gallery{
    flex-direction:row;
    height:min(68svh,460px);
    min-height:250px;
  }
  .gallery .tile{flex:1 1 0;border-radius:12px}
  .gallery .tile.is-active{flex:5 1 0}
  .gallery .tile-info{left:10px;right:10px;bottom:12px;gap:5px}
  .gallery .tile-title{font-size:clamp(1rem,3vw,1.5rem)}
  .gallery .tile-description{font-size:clamp(.75rem,2vw,.92rem)}
  .gallery .tile-kicker{font-size:.48rem;letter-spacing:.12em}
  .gallery .tile-hint{font-size:.46rem;letter-spacing:.12em}
}

</style>
</head>
<body class="loading">
<div class="limen-loader" id="limenLoader" role="status" aria-label="Loading LIMEN.LOG">
  <div class="loader-content">
    <div class="loader-word-stage" aria-hidden="true">
      <span class="loader-word" id="loaderWord" lang="en" dir="auto">unreal</span>
    </div>
    <div class="loader-progress" aria-hidden="true"><span></span></div>
    <div class="loader-status">loading...</div>
  </div>
</div>
<noscript><style>.limen-loader{display:none!important}body.loading{overflow:auto!important}</style></noscript>

<main class="wrap">
<header class="hero">
<div class="intro"><h1>LIMEN.LOG</h1><div class="definition"><div class="word"><em>liminal</em> <span>/ˈlɪm.ɪ.nəl/</span></div><p>From Latin <i>līmen</i> (“threshold”), an eerie, endless transitional space suspended just outside normal reality.</p></div></div>
</header>
<section class="gallery-area" aria-label="About us"><div class="gallery-heading"><div class="gallery-heading-copy"><span class="eyebrow">A CLOSER LOOK</span><p>Six fragments. One unfolding story.</p></div><div class="section-readout" id="sectionReadout" aria-live="polite" aria-label="No gallery card selected, 6 total"><span id="activeSection">—</span><span class="readout-divider">/</span><span>06</span></div></div><div class="gallery" id="gallery"></div></section><section class="manifesto" aria-label="A note about this space"><div class="manifesto-rule"><span>AN OPEN NOTE</span><span>06 / 06</span></div><div class="manifesto-content"><div class="manifesto-heading"><span class="eyebrow">BEYOND THE SURFACE</span><h2>A little more<br><em>about this place.</em></h2></div><div class="manifesto-copy"><p>The story behind this space belongs here: who you are, what brings you together, and what you hope people take away from it.</p><span>YOUR STORY · YOUR WORDS · YOUR SPACE</span></div></div></section>
<footer class="site-footer"><span>Somewhere between here and elsewhere.</span><span class="footer-mark">LIMEN.LOG <i>—</i> THE SPACE BETWEEN</span></footer>
</main>
<script>
const sources=[1,2,3,4,5,6].map(n=>"https://buoya42.github.io/limen.log/images/limen.log%20("+n+").png");
const bannerAsset=new Image();
bannerAsset.decoding="async";
bannerAsset.src="https://buoya42.github.io/limen.log/assets/banner.png";

const gallery=document.querySelector("#gallery");
const activeSection=document.querySelector("#activeSection");
const sectionReadout=document.querySelector("#sectionReadout");
let hoveredSection=null;
let keyboardSection=null;

function refreshActiveSection(){
  const pinned=gallery.querySelector(".tile.is-active");
  const pinnedIndex=pinned?Number(pinned.dataset.index):null;
  const index=hoveredSection??keyboardSection??pinnedIndex;
  activeSection.textContent=index===null?"—":String(index+1).padStart(2,"0");
  if(sectionReadout){
    sectionReadout.setAttribute(
      "aria-label",
      index===null?"No gallery card selected, 6 total":`Gallery card ${index+1} of 6`
    );
  }
}
// Temporary copy: replace these titles and descriptions with your own text later.
const canHover=window.matchMedia("(hover:hover) and (pointer:fine)").matches;
const sections=sources.map((src,index)=>({
  kicker:String(index+1).padStart(2,"0")+" / ABOUT",
  title:"Your title goes here",
  description:"Your text about this part of your purpose will appear here.",
  extra:""
}));

sources.forEach((src,index)=>{
  const section=sections[index];
  const panel=document.createElement("button");
  panel.className="tile";
  panel.dataset.index=String(index);
  panel.type="button";
  panel.setAttribute("aria-expanded","false");
  panel.setAttribute("aria-label","Reveal details for section "+(index+1));

  const image=document.createElement("img");
  image.src=src;
  image.alt="";
  image.loading=index===0?"eager":"lazy";
  image.decoding="async";
  image.draggable=false;
  if(index===0)image.fetchPriority="high";

  const info=document.createElement("span");
  info.className="tile-info";

  const kicker=document.createElement("span");
  kicker.className="tile-kicker";
  kicker.textContent=section.kicker;

  const title=document.createElement("span");
  title.className="tile-title";
  title.textContent=section.title;

  const description=document.createElement("span");
  description.className="tile-description";
  description.textContent=section.description;

  const hint=document.createElement("span");
  hint.className="tile-hint";
  hint.textContent=canHover?"Hover to explore":"Tap to explore";

  info.append(kicker,title,description,hint);
  panel.append(image,info);
  panel.addEventListener("click",()=>toggleSection(panel,hint,index));
  panel.addEventListener("pointerenter",()=>{
    if(canHover){
      hoveredSection=index;
      refreshActiveSection();
    }
  });
  panel.addEventListener("pointerleave",()=>{
    if(canHover&&hoveredSection===index){
      hoveredSection=null;
      refreshActiveSection();
    }
  });
  panel.addEventListener("focus",()=>{
    if(panel.matches(":focus-visible")){
      keyboardSection=index;
      refreshActiveSection();
    }
  });
  panel.addEventListener("blur",()=>{
    if(keyboardSection===index){
      keyboardSection=null;
      refreshActiveSection();
    }
  });
  gallery.append(panel);
});

function toggleSection(panel,hint,index){
  const wasOpen=panel.classList.contains("is-active");

  gallery.querySelectorAll(".tile.is-active").forEach(other=>{
    other.classList.remove("is-active");
    other.setAttribute("aria-expanded","false");
    other.querySelector(".tile-hint").textContent=canHover?"Hover to explore":"Tap to explore";
  });

  if(!wasOpen){
    panel.classList.add("is-active");
    panel.setAttribute("aria-expanded","true");
    hint.textContent="Click to close";
    refreshActiveSection();
  }else{
    refreshActiveSection();
  }
}
