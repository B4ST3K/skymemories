// SkyMemories — zastępuje cały plik app.js w głównym katalogu GitHub Pages
(() => {
  const api = 'https://skymemories-api.bastek69610-2017.workers.dev';
  const gallery = document.getElementById('gallery');
  const admin = document.querySelector('.admin-link');
  if (admin) admin.href = api + '/admin';
  document.getElementById('year').textContent = new Date().getFullYear();
  const search = document.createElement('input');
  search.type = 'search';
  search.placeholder = 'Szukaj po tytule lub dacie';
  search.setAttribute('aria-label',search.placeholder);
  search.style.cssText = 'background:#111c22;color:white;border:1px solid #35454a;border-radius:8px;padding:13px;width:min(100%,420px);margin-bottom:20px;font-size:16px';
  gallery.before(search);
  const filters = document.querySelector('.filters');
  const other = document.createElement('button');
  other.className='filter'; other.dataset.filter='inne'; other.textContent='Pozostałe';
  filters.append(other);
  let selected='all', videos=[];
  function render(){
    const q=search.value.toLowerCase().trim();
    gallery.replaceChildren();
    for(const v of videos){
      const date=v.recorded_on.split('-').reverse().join('.');
      if(selected!=='all' && selected!==v.category)continue;
      if(!(v.title+' '+v.recorded_on+' '+date).toLowerCase().includes(q))continue;
      const link=document.createElement('a');
      link.className='video-card'; link.href=api+'/film/'+v.id;
      const img=new Image();
      img.src=v.thumbnailUrl||'assets/placeholder.svg'; img.alt=''; img.loading='lazy';
      const text=document.createElement('div');text.className='card-info';
      const title=document.createElement('h3');title.textContent=v.title;
      const when=document.createElement('p');when.textContent=date;
      text.append(title,when);link.append(img,text);gallery.append(link);
    }
    if(!gallery.children.length)gallery.textContent=videos.length?'Brak wyników.':'Tu pojawią się pierwsze filmy.';
  }
  filters.querySelectorAll('button').forEach(button=>button.onclick=()=>{
    selected=button.dataset.filter;
    filters.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===button));
    render();
  });
  search.oninput=render;
  gallery.textContent='Ładowanie nagrań…';
  fetch(api+'/api/videos').then(r=>{
    if(!r.ok)throw Error();
    return r.json();
  }).then(data=>{
    if(!Array.isArray(data))throw Error();
    videos=data; render();
  }).catch(()=>{gallery.textContent='Nie udało się pobrać filmów. Odśwież stronę za chwilę.'});
})();
