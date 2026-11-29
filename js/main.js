const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
// Portada + días juntos
$('#heroImg').src=CONFIG.heroPhoto;$('#finImg').src=CONFIG.finalPhoto;
function updateDaysTogether(){
  const start=new Date(CONFIG.startDate);
  const today=new Date();
  const startUtc=Date.UTC(start.getFullYear(),start.getMonth(),start.getDate());
  const todayUtc=Date.UTC(today.getFullYear(),today.getMonth(),today.getDate());
  const days=Math.max(0,Math.floor((todayUtc-startUtc)/86400000));
  $('#cd').textContent=days;
}
updateDaysTogether();
$('#start').onclick=()=>$('#historia').scrollIntoView({behavior:'smooth'});
// Timeline
$('#tlIntro').textContent=CONFIG.timelineIntro;
$('#tl').innerHTML=CONFIG.timeline.map(e=>`<div class="card reveal"><div class="d">${e.date}</div><h3>${e.title}</h3><p>${e.text}</p><div class="mini">${e.video?`<video class="timeline-video" src="${e.video}" controls playsinline webkit-playsinline preload="metadata" aria-label="Video de ${e.title}">Tu navegador no puede reproducir este video.</video>`:e.photos.length?e.photos.map(p=>`<img src="${p}" alt="" loading="lazy">`).join(''):'<div class="ph">Espacio para foto</div>'}</div></div>`).join('');
$$('#tl .timeline-video').forEach(video=>video.addEventListener('error',()=>{if(video.parentElement.querySelector('.video-note'))return;const note=document.createElement('p');note.className='video-note';note.textContent='Para ver este recuerdo, abre la página con iniciador.bat o desde su enlace publicado; algunos navegadores bloquean el vídeo si abres index.html directamente.';video.insertAdjacentElement('afterend',note)}));
CONFIG.fitParagraphs.forEach(text=>{const p=document.createElement('p');p.textContent=text;$('#fitText').appendChild(p)});
// Canción
const S=CONFIG.song;$('#sTitle').textContent=S.title;$('#sArtist').textContent=S.artist;
if(S.audioSrc){$('#player').innerHTML=`<audio id="au" src="${S.audioSrc}" preload="none"></audio><button class="btn" id="pp">▶ Escucharla</button> <button class="btn" id="mu" aria-label="Silenciar o activar el sonido">🔊</button><br><input type="range" id="vol" min="0" max="1" step=".05" value=".7" aria-label="Volumen" style="margin-top:14px">`;
const au=$('#au');au.volume=.7;$('#pp').onclick=()=>au.paused?au.play():au.pause();au.onplay=()=>{$('#disc').classList.add('spin');$('#pp').textContent='⏸ Pausarla un momento'};au.onpause=()=>{$('#disc').classList.remove('spin');$('#pp').textContent='▶ Escucharla'};$('#vol').oninput=e=>au.volume=e.target.value;$('#mu').onclick=()=>{au.muted=!au.muted;$('#mu').textContent=au.muted?'🔇':'🔊'}}
else $('#player').innerHTML=`<a class="btn" target="_blank" rel="noopener" href="${S.spotify}">Ponerla en Spotify</a> <a class="btn" target="_blank" rel="noopener" href="${S.youtube}">Buscarla en YouTube</a>`;
// Tarjetas personalidad
$$('.pc').forEach(c=>c.onclick=()=>c.classList.toggle('open'));
// Galería
$('#gal').innerHTML=CONFIG.photos.map((p,i)=>`<figure class="polaroid ${p.featured?'feat':''}" data-i="${i}"><img src="${p.src}" alt="${p.caption}" loading="lazy"><span>${p.caption}</span></figure>`).join('');
let cur=0;const lb=$('#lb');const show=i=>{cur=(i+CONFIG.photos.length)%CONFIG.photos.length;const p=CONFIG.photos[cur];$('#lbi').src=p.src;$('#lbc').textContent=p.caption;lb.classList.add('on')};
$$('#gal .polaroid').forEach(f=>f.onclick=()=>show(+f.dataset.i));
$('.cl').onclick=()=>lb.classList.remove('on');$('.pv').onclick=()=>show(cur-1);$('.nx').onclick=()=>show(cur+1);
lb.onclick=e=>{if(e.target===lb)lb.classList.remove('on')};
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(cur+(d<0?1:-1))});
// Detalles
$('#facts').innerHTML=CONFIG.details.map(d=>`<div class="card reveal"><b>${d[0]}</b><h3>${d[1]}</h3><p>${d[2]}</p></div>`).join('');
// Planes
let done=store.get('planes',{});
function drawPlans(){$('#plans').innerHTML=CONFIG.plans.map((p,i)=>`<div class="card plan ${done[i]?'done':''}" data-i="${i}"><span class="ic">${p[0]}</span><h3>${p[1]}</h3><span class="st">${done[i]?'Ya lo vivimos ✓':'Por vivir'}</span></div>`).join('');
$$('.plan').forEach(e=>e.onclick=()=>{done[e.dataset.i]=!done[e.dataset.i];store.set('planes',done);drawPlans()})}drawPlans();
// Frasco
const mine=()=>store.get('razones',[]),all=()=>CONFIG.reasons.concat(mine());let last=-1;
$('#jar').onclick=()=>{const a=all();let i;do i=Math.floor(Math.random()*a.length);while(a.length>1&&i===last);last=i;const p=$('#paper');p.style.animation='none';p.offsetHeight;p.style.animation='';p.textContent=a[i];
const h=document.createElement('span');h.className='up';h.textContent='❤';h.style.left='50%';$('#jar').appendChild(h);setTimeout(()=>h.remove(),3e3)};
$('#addr').onclick=()=>{const v=$('#nr').value.trim();if(!v){$('#paper').textContent='Escríbeme una razón primero, quiero guardarla 💌';return}const m=mine();m.push(v);store.set('razones',m);$('#nr').value='';$('#paper').textContent='Ya guardé tu razón con mucho cariño 💌'};
// Revelado al scroll, poema progresivo, conexión
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
$$('.reveal,#link').forEach(e=>io.observe(e));
const vio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const v=e.target;[...v.querySelectorAll('.v')].forEach((s,i)=>setTimeout(()=>s.classList.add('in'),i*650));vio.unobserve(v)}}),{threshold:.1});
$$('#poem > p').forEach(p=>vio.observe(p));
// Carta secreta
const norm=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
$('#sf').onsubmit=e=>{e.preventDefault();const w=CONFIG.secretWord;
if(!w){$('#msg').textContent='Todavía no he puesto nuestra palabra secreta. La puedes añadir en js/config.js 💌';return}
if(norm($('#sw').value)===norm(w)){$('#env').classList.add('open');$('#sf').style.display='none';$('#msg').textContent='';setTimeout(()=>{$('#letter').classList.add('on');$('#letter').scrollIntoView({behavior:'smooth'});setTimeout(()=>{$('#final').style.display='flex';hearts()},1500)},900)}
else{$('#env').classList.add('shake');setTimeout(()=>$('#env').classList.remove('shake'),400);$('#msg').textContent='Esa no era, amor… intenta otra vez 💭'}};
function hearts(){setInterval(()=>{const h=document.createElement('div');h.className='fp';h.textContent='❤';h.style.left=Math.random()*100+'vw';h.style.animationDuration=6+Math.random()*5+'s';document.body.appendChild(h);setTimeout(()=>h.remove(),11e3)},900)}
