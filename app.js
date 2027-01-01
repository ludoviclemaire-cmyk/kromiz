(function(){
"use strict";
var KROMIZ_PAGE="https://kromiz.com/dhluct2o1mstda/b/kromiz/1518723232";
var PLAYER_URL="https://sharecloudy.com/iframe/7b012e48";
var movies=[
{id:"focker",title:"Mon beau-père, ma belle-fille et moi",year:"2026",genre:"Comédie",meta:"2026 · 1 h 45 · Comédie, Romance",description:"Henry Focker, fils de Greg et Pam, fait face au chaos familial lorsqu'il décide d'épouser une femme têtue qui semble totalement incompatible avec lui.",url:KROMIZ_PAGE,poster:"poster-one"},
{id:"hunger",title:"Hunger Games : Lever de soleil sur la moisson",year:"2026",genre:"Aventure",meta:"2026 · À l'affiche · Aventure",description:"Titre référencé dans la sélection des films en tendance de Kromiz.",url:KROMIZ_PAGE,poster:"poster-two"},
{id:"digger",title:"Digger",year:"2026",genre:"Action",meta:"2026 · À l'affiche",description:"Titre référencé dans la sélection des films en tendance de Kromiz.",url:KROMIZ_PAGE,poster:"poster-three"},
{id:"ghost",title:"Ghost Soldier",year:"2026",genre:"Action",meta:"2026 · Action",description:"Titre référencé dans la sélection des films en tendance de Kromiz.",url:KROMIZ_PAGE,poster:"poster-four"},
{id:"scarface",title:"Scarface",year:"1983",genre:"Action",meta:"1983 · Action",description:"Classique référencé parmi les derniers ajouts de Kromiz.",url:KROMIZ_PAGE,poster:"poster-five"}
];
var currentMovie=movies[0],previousScreen="detail-screen",lastFocus=null;
var screens=["home-screen","catalogue-screen","genres-screen","search-screen","detail-screen","player-screen"];
function $(id){return document.getElementById(id)}
function showScreen(id){screens.forEach(function(s){$(s).classList.toggle("active",s===id)});var navAction=id.replace("-screen","");document.querySelectorAll(".nav-btn").forEach(function(b){b.classList.toggle("active",b.dataset.action===navAction||(id==="home-screen"&&b.dataset.action==="home"))});var first=$(id).querySelector("button,input");if(first){first.focus()}window.scrollTo(0,0)}
function card(movie){return '<button class="movie-card focusable" data-movie="'+movie.id+'"><span class="poster '+movie.poster+'"><small>'+movie.genre.toUpperCase()+'</small><b>'+movie.title.replace(/&/g,"&amp;")+'</b></span><span class="movie-title">'+movie.title+'</span><span class="movie-meta">'+movie.year+' · '+movie.genre+'</span></button>'}
function renderCatalogue(list){$("catalogue-grid").innerHTML=list.map(card).join("");bindMovieButtons($("catalogue-grid"))}
function bindMovieButtons(scope){scope.querySelectorAll("[data-movie]").forEach(function(b){b.addEventListener("click",function(){openDetail(b.dataset.movie)})})}
function openDetail(id){currentMovie=movies.find(function(m){return m.id===id})||movies[0];$("detail-title").textContent=currentMovie.title;$("detail-genre").textContent=currentMovie.genre.toUpperCase();$("detail-meta").textContent=currentMovie.meta;$("detail-description").textContent=currentMovie.description;$("detail-poster").className="detail-poster "+currentMovie.poster;previousScreen="detail-screen";showScreen("detail-screen")}
function openPlayer(){previousScreen="detail-screen";$("player-title").textContent=currentMovie.title.toUpperCase();$("video-frame").src=PLAYER_URL;$("player-fallback").classList.remove("show");showScreen("player-screen");setTimeout(function(){if($("player-screen").classList.contains("active"))$("player-fallback").classList.add("show")},9000)}
function back(){var active=screens.find(function(s){return $(s).classList.contains("active")});if(active==="player-screen"){ $("video-frame").src="about:blank";showScreen("detail-screen")}else if(active==="detail-screen"){showScreen("catalogue-screen")}else if(active!=="home-screen"){showScreen("home-screen")}else{return false}return true}
document.querySelectorAll("[data-action]").forEach(function(b){b.addEventListener("click",function(){var a=b.dataset.action;if(a==="home")showScreen("home-screen");else if(a==="catalogue") {renderCatalogue(movies);showScreen("catalogue-screen")}else if(a==="genres")showScreen("genres-screen");else if(a==="search")showScreen("search-screen");else if(a==="featured")openDetail("focker");else if(a==="back")back()})});
document.querySelectorAll("[data-genre]").forEach(function(b){b.addEventListener("click",function(){var genre=b.dataset.genre;document.querySelectorAll(".chip").forEach(function(c){c.classList.toggle("selected",c.dataset.genre===genre)});renderCatalogue(genre==="Tous"?movies:movies.filter(function(m){return m.genre===genre}));showScreen("catalogue-screen")})});
$("play-button").addEventListener("click",openPlayer);
$("open-kromiz").addEventListener("click",function(){window.open(currentMovie.url,"_blank")});
$("fallback-open").addEventListener("click",function(){window.open(currentMovie.url,"_blank")});
$("search-input").addEventListener("input",function(){var q=this.value.toLowerCase();$("search-results").innerHTML=movies.filter(function(m){return m.title.toLowerCase().indexOf(q)!==-1}).map(card).join("");bindMovieButtons($("search-results"))});
renderCatalogue(movies);
bindMovieButtons(document);
var keyMap={37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",13:"Enter",8:"Backspace",27:"Escape",461:"Backspace"};
document.addEventListener("keydown",function(e){
var key=keyMap[e.keyCode]||e.key;
if(key==="Backspace"||key==="Escape"){if(back()){e.preventDefault()}return}
if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].indexOf(key)===-1)return;
var active=document.activeElement;if(active&&active.tagName==="INPUT")return;
var focusables=Array.prototype.slice.call(document.querySelectorAll(".screen.active button:not([disabled]),.screen.active input")).filter(function(el){return el.offsetParent!==null});
if(!focusables.length)return;
var idx=focusables.indexOf(active);if(idx<0)idx=0;
var cols=key==="ArrowLeft"||key==="ArrowRight"?1:Math.max(1,Math.floor($("catalogue-grid").clientWidth/180));
var next=idx+(key==="ArrowRight"?1:key==="ArrowLeft"?-1:key==="ArrowDown"?cols:-cols);
if(next>=0&&next<focusables.length){e.preventDefault();focusables[next].focus()}
});
$("home-screen").addEventListener("click",function(e){var b=e.target.closest("[data-movie]");if(b)openDetail(b.dataset.movie)});
})();