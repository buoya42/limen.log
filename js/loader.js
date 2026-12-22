const loader=document.querySelector("#limenLoader");
const loaderWord=document.querySelector("#loaderWord");
const words=[
  {text:"unreal",lang:"en"},
  {text:"irreal",lang:"es"},
  {text:"irréel",lang:"fr"},
  {text:"unwirklich",lang:"de"},
  {text:"irreale",lang:"it"},
  {text:"onwerkelijk",lang:"nl"},
  {text:"nerealnyy",lang:"ru"},
  {text:"ghayr waqii",lang:"ar",dir:"ltr"},
  {text:"higenjitsuteki",lang:"ja"},
  {text:"bihyeonsiljeogin",lang:"ko"},
  {text:"bu zhenshi",lang:"zh"}
];
const wait=milliseconds=>new Promise(resolve=>window.setTimeout(resolve,milliseconds));

async function showLanguageSequence(){
  // English is always first; randomize the other translations without bias.
  const remaining=words.slice(1);
  for(let i=remaining.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [remaining[i],remaining[j]]=[remaining[j],remaining[i]];
  }
  const sequence=[words[0],...remaining];
  for(let i=1;i<sequence.length;i++){
    await wait(1500);
    loaderWord.classList.add("is-changing");
    await wait(680);
    loaderWord.textContent=sequence[i].text;
    loaderWord.lang=sequence[i].lang;
    loaderWord.dir=sequence[i].dir||"auto";
    loaderWord.classList.remove("is-changing");
  }
  // Let the final translation remain visible before the LIMEN.LOG title appears.
  await wait(900);
}

async function waitForImage(image){
  // Force every gallery image to load now, including the initially lazy images.
  if(image.loading==="lazy")image.loading="eager";

  // Do not reveal the page because a timer expired: wait for this image to load or fail.
  if(!image.complete){
    await new Promise(resolve=>{
      let settled=false;
      const finish=()=>{
        if(settled)return;
        settled=true;
        image.removeEventListener("load",finish);
        image.removeEventListener("error",finish);
        resolve();
      };

      image.addEventListener("load",finish);
      image.addEventListener("error",finish);
      // Cover images that completed between the first check and listener setup.
      if(image.complete)finish();
    });
  }

  // A load event means the bytes arrived; decode ensures the image is ready to paint.
  if(image.naturalWidth>0&&typeof image.decode==="function"){
    try{await image.decode()}catch(error){}
  }
}

async function waitForFonts(){
  if(!document.fonts)return;
  try{
    await Promise.all([
      document.fonts.load('italic 400 3rem "EB Garamond"'),
      document.fonts.load('400 3rem "IM Fell English SC"'),
      document.fonts.ready
    ]);
  }catch(error){}
}

async function revealLimen(){
  if(!loader||!loaderWord)return;

  const images=[bannerAsset,...document.querySelectorAll("#gallery img")];
  const assetsReady=Promise.all([
    Promise.all(images.map(waitForImage)),
    waitForFonts()
  ]);

  // Wait for every image to load/decode (or fail), as well as the complete multilingual sequence.
  await Promise.all([assetsReady,showLanguageSequence()]);

  resetPageScroll();
  loaderWord.classList.add("is-changing");
  await wait(190);
  loaderWord.textContent="limen.log";
  loaderWord.lang="en";
  loaderWord.dir="ltr";
  loaderWord.classList.remove("is-changing");
  await wait(1100);

  loader.classList.add("is-leaving");
  document.body.classList.remove("loading");
  await wait(1100);
  loader.remove();
}

function startLimen(){
  revealLimen().catch(error=>{
    console.error("LIMEN.LOG loader error:",error);
    document.body.classList.remove("loading");
    if(loader)loader.remove();
  });
}

// Start immediately instead of waiting for window.load.
// The load event can be delayed by the very images this screen is waiting for.
startLimen();
