(() => {
  "use strict";
  const KROMIZ_URL = "https://kromiz.com/dhluct2o1mstda/b/kromiz/1518723232";
  // Catalogue de démonstration : remplacez ces entrées par les titres et liens autorisés.
  const films = [
    {id:"beau-pere",title:"Mon beau-père, ma belle-fille et moi",genre:"Comédie",year:"",description:"Fiche de démonstration. Ouvrez Kromiz pour retrouver le contenu correspondant.",tone:"#73522d"},
    {id:"hunger-games",title:"Hunger Games",genre:"Action",year:"",description:"Fiche de démonstration. Le flux réel doit être fourni par une source autorisée.",tone:""},
    {id:"digger",title:"Digger",genre:"Drame",year:"",description:"Fiche de démonstration. Les informations du catalogue ne sont pas extraites automatiquement.",tone:""},
    {id:"ghost-soldier",title:"Ghost Soldier",genre:"Action",year:"",description:"Fiche de démonstration. Ouvrez Kromiz pour consulter la fiche d'origine.",tone:""},
    {id:"scarface",title:"Scarface",genre:"Crime",year:"",description:"Fiche de démonstration. Aucun lien de lecture réel n'est associé à cet exemple.",tone:""}
  ];
  const $ = s => document.querySelector(s);
  let currentFilm = films[0], previousScreen = "catalogue", focusIndex = 0;
  const screens = ["home","catalogue","search","detail","player"];
  function posterMarkup(f) {
    return `<div class="poster-art"><span class="poster-k">KROMIZ • CINÉMA</span><strong>${escapeHtml(f.title)}</strong><small>${escapeHtml(f.genre.toUpperCase())}</small></div>`;
  }
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function card(f){return `<button class="poster-card" data-film="${f.id}" aria-label="${escapeHtml(f.title)}">${posterMarkup(f)}<span class="poster-name">${escapeHtml(f.title)}</span></button>`;}
  function render(){
    $("#featured").innerHTML=films.slice(0,5).map(card).join("");
    $("#catalogue-grid").innerHTML=films.map(card).join("");
    renderSearch("");
  }
  function show(name, remember=true){
    if(remember && ["home","catalogue","search"].includes(name)) previousScreen=name;
    screens.forEach(s=>$("#"+s).classList.toggle("active",s===name));
    document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.screen===name));
    focusIndex=0;
    requestAnimationFrame(()=>focusFirst());
  }
  function focusables(){
    const active=$(".screen.active");
    if(!active)return [];
    return [...active.querySelectorAll('button:not([disabled]),input:not([disabled])')].filter(e=>e.offsetParent!==null);
  }
  function focusFirst(){const els=focusables();if(els.length){els[0].focus();}}
  function openFilm(id){
    currentFilm=films.find(f=>f.id===id)||films[0];
    $("#detail-title").textContent=currentFilm.title;
    $("#detail-description").textContent=currentFilm.description;
    $("#detail-poster").innerHTML=posterMarkup(currentFilm);
    show("detail",false);
  }
  function renderSearch(q){
    const results=films.filter(f=>f.title.toLowerCase().includes(q.toLowerCase()));
    $("#search-results").innerHTML=results.length?results.map(card).join(""):'<p class="hint">Aucun titre trouvé.</p>';
  }
  function openPlayer(){
    $("#player-title").textContent=currentFilm.title.toUpperCase();
    $("#stream-url").value="";
    $("#native-video").classList.remove("ready");
    $("#native-video").removeAttribute("src");
    $("#video-empty").style.display="block";
    $("#player-message").textContent="Aucun flux vidéo associé. Le lecteur natif VIDAA attend une URL vidéo autorisée.";
    show("player",false);
  }
  function loadStream(){
    const url=$("#stream-url").value.trim();
    if(!url){$("#player-message").textContent="Saisissez une adresse vidéo avant de charger.";return;}
    try {const u=new URL(url); if(!["http:","https:"].includes(u.protocol)) throw new Error();}
    catch(e){$("#player-message").textContent="Adresse invalide : utilisez une URL http ou https.";return;}
    const v=$("#native-video");
    v.src=url; v.classList.add("ready"); $("#video-empty").style.display="none";
    $("#player-message").textContent="Chargement demandé au lecteur HTML5 de VIDAA. Si la lecture échoue, le format, le serveur ou les protections du flux peuvent être incompatibles.";
    v.load(); const p=v.play(); if(p&&p.catch)p.catch(()=>{$("#player-message").textContent="VIDAA n'a pas démarré automatiquement la vidéo. Appuyez sur Lecture dans les commandes du lecteur."});
  }
  document.addEventListener("click",e=>{
    const f=e.target.closest("[data-film]"); if(f){openFilm(f.dataset.film);return;}
    const n=e.target.closest("[data-screen]");if(n){show(n.dataset.screen);return;}
    const a=e.target.closest("[data-action]");if(a){
      const act=a.dataset.action;
      if(act==="catalogue")show("catalogue");
      if(act==="kromiz")window.location.href=KROMIZ_URL;
      if(act==="back")show(previousScreen,false);
    }
  });
  $("#play-button").addEventListener("click",openPlayer);
  $("#load-stream").addEventListener("click",loadStream);
  $("#search-input").addEventListener("input",e=>renderSearch(e.target.value));
  // VIDAA/TV remote: prevent browser scrolling and move DOM focus, not a mouse pointer.
  document.addEventListener("keydown",e=>{
    const key=e.key;
    if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter","Escape","Backspace"].includes(key)) {
      if(key!=="Backspace" && !(document.activeElement && document.activeElement.tagName==="INPUT")) e.preventDefault();
    }
    if(key==="Escape"||key==="Backspace"){
      if($("#player").classList.contains("active")){show("detail",false);return;}
      if($("#detail").classList.contains("active")){show(previousScreen,false);return;}
      if(!$("#home").classList.contains("active")){show("home");return;}
    }
    if(key==="Enter"){
      const el=document.activeElement;
      if(el&&el.tagName==="BUTTON")el.click();
      return;
    }
    if(!key.startsWith("Arrow"))return;
    const els=focusables();if(!els.length)return;
    const current=Math.max(0,els.indexOf(document.activeElement));
    const cols=window.innerWidth<560?2:(window.innerWidth<850?3:5);
    let next=current;
    if(key==="ArrowRight")next=Math.min(els.length-1,current+1);
    if(key==="ArrowLeft")next=Math.max(0,current-1);
    if(key==="ArrowDown")next=Math.min(els.length-1,current+cols);
    if(key==="ArrowUp")next=Math.max(0,current-cols);
    els[next].focus({preventScroll:false});
  },true);
  // Start with a predictable focus target for remote controls.
  render();
  window.addEventListener("load",()=>setTimeout(focusFirst,250));
})();