// SkyMemories — galeria demonstracyjna. Po wdrożeniu API pobierze listę z Worker.
const API_BASE = ""; // Wpisz adres Cloudflare Worker po wdrożeniu.
const gallery = document.querySelector("#gallery");
const dialog = document.querySelector("#video-dialog");
const video = document.querySelector("#video");
document.querySelector("#year").textContent = new Date().getFullYear();

async function loadVideos(){
  if(!API_BASE){ return; }
  try{
    const response = await fetch(`${API_BASE}/api/videos`);
    if(!response.ok) throw new Error("Nie udało się pobrać galerii");
    const items = await response.json();
    renderVideos(items);
  }catch(error){ console.error(error); }
}
function renderVideos(items){
  gallery.innerHTML = "";
  if(!items.length){ gallery.innerHTML = '<article class="empty-state"><h3>Galeria jest jeszcze pusta</h3><p>Wróć tu, gdy autor doda pierwsze nagrania.</p></article>'; return; }
  for(const item of items){
    const card = document.createElement("article");
    card.className = "video-card"; card.dataset.category = item.category || "inne";
    const img = document.createElement("img"); img.src = item.thumbnailUrl || "assets/placeholder.svg"; img.alt = "";
    const info = document.createElement("div"); info.className = "card-info";
    const title = document.createElement("h3"); title.textContent = item.title;
    const desc = document.createElement("p"); desc.textContent = `${item.width || 3840} × ${item.height || 2160} · ${item.fps || 60} FPS`;
    info.append(title,desc); card.append(img,info);
    card.addEventListener("click",()=>openVideo(item)); gallery.append(card);
  }
}
function openVideo(item){
  document.querySelector("#video-title").textContent = item.title;
  document.querySelector("#video-quality").textContent = "Oryginalny plik · bez transkodowania";
  video.src = item.playbackUrl; dialog.showModal();
}
document.querySelector(".close").addEventListener("click",()=>{video.pause();video.removeAttribute("src");video.load();dialog.close();});
dialog.addEventListener("click",e=>{if(e.target===dialog){video.pause();video.removeAttribute("src");video.load();dialog.close();}});
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===button));
  document.querySelectorAll(".video-card").forEach(card=>card.hidden=button.dataset.filter!=="all"&&card.dataset.category!==button.dataset.filter);
}));
loadVideos();