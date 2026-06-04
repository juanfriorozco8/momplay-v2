/* =========================================================
   app.js — Logica principal de MomPlay v2
   ========================================================= */
'use strict';

/* ── Reloj de la barra de estado ────────────────────────── */
function tickClock(){
  document.querySelectorAll('.sb-time').forEach(el=>{
    const d=new Date();
    el.textContent = String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  });
}
tickClock(); setInterval(tickClock, 15000);

/* ── Estado de navegacion ───────────────────────────────── */
const SCREENS = ['login','home','store','search','games','profile','detail'];
let current = 'login';
let history = [];
let detailId = null;
let savedSet = new Set();   // juegos guardados en esta sesion

function el(id){ return document.getElementById(id); }
function screenEl(name){ return el('s-'+name); }

function navigate(target, opts){
  opts = opts || {};
  if(target === current && !opts.force) return;

  const from = screenEl(current);
  const to   = screenEl(target);
  if(!to) return;

  if(!opts.back) history.push(current);

  from.classList.add(opts.back ? 'leave-right' : 'leave-left');
  from.classList.remove('active');
  setTimeout(()=> from.classList.remove('leave-left','leave-right'), 300);

  to.classList.remove('leave-left','leave-right');
  to.classList.add('active');
  if(opts.back){ to.classList.add('enter-left'); setTimeout(()=>to.classList.remove('enter-left'),10); }

  current = target;

  const body = to.querySelector('.scroll');
  if(body) body.scrollTop = 0;

  // Render dinamico
  if(target==='home')    renderHome();
  if(target==='store')   renderStore();
  if(target==='games'){  renderGames(); setTimeout(animProgress,300); setTimeout(animStats,150);}
  if(target==='profile') renderProfile();
  if(target==='detail'){ detailId=opts.id||1; renderDetail(detailId); setTimeout(animProgress,250);}
  if(target==='search'){ setTimeout(()=>{const f=el('search-input'); if(f){f.value='';f.focus();} clearSearchUI();},80);}

  updateNav(target);
}

function goBack(){
  if(history.length){ const prev=history.pop(); navigate(prev,{back:true,force:true}); }
  else navigate('home',{back:true});
}

function updateNav(target){
  document.querySelectorAll('.tabbar .tab').forEach(t=>{
    t.classList.toggle('active', t.dataset.screen===target);
  });
}

/* ── Helpers de render ──────────────────────────────────── */
function coverDiv(game, cls){
  return coverImg(game, cls);
}
function tagsHTML(tags,max){ max=max||3; return tags.slice(0,max).map(t=>`<span class="tag">${t}</span>`).join(''); }
function starRow(rating){
  const full=Math.round(rating);
  let s='';
  for(let i=1;i<=5;i++) s+=`<span class="star${i<=full?'':' off'}">&#9733;</span>`;
  return `<span class="stars">${s}</span>`;
}

/* ── HOME ───────────────────────────────────────────────── */
let homeFilter='all';
function renderHome(){
  // Quick session cards
  drawHomeQuick(homeFilter);

  // Trending
  const trend=[...GAMES].sort((a,b)=>b.reviews-a.reviews).slice(0,6);
  el('home-trending').innerHTML = trend.map(g=>`
    <div class="card-h" onclick="navigate('detail',{id:${g.id}})">
      ${coverDiv(g,'card-h-img')}
      <div class="card-h-name">${g.name}</div>
      <div class="card-h-meta">${g.rating.toFixed(1)} / 5</div>
    </div>`).join('');

  // Recommended (story)
  const rec=GAMES.filter(g=>g.genre==='story').slice(0,4);
  el('home-rec').innerHTML = rec.map(g=>`
    <div class="card-list" onclick="navigate('detail',{id:${g.id}})">
      ${coverDiv(g,'card-list-img')}
      <div class="card-list-info">
        <div class="card-list-name">${g.name}</div>
        <div class="card-list-desc">${g.desc}</div>
        <div class="row-tags">${tagsHTML(g.tags)}</div>
      </div>
    </div>`).join('');

  // Filter chips
  const chips=document.querySelectorAll('#s-home .chip');
  chips.forEach(chip=>{
    chip.onclick=()=>{
      const f=chip.dataset.filter;
      if(f==='duration'){
        chip.classList.toggle('active');
        el('dur-panel').classList.toggle('open');
        return;
      }
      chips.forEach(c=>{ if(c.dataset.filter!=='duration') c.classList.remove('active'); });
      chip.classList.add('active');
      homeFilter=f;
      drawHomeQuick(f);
    };
  });

  // Duration radios filter quick list
  document.querySelectorAll('#dur-panel input').forEach(r=>{
    r.onchange=()=>{
      const max=r.value==='15'?15:r.value==='30'?30:r.value==='60'?60:999;
      const list=GAMES.filter(g=>g.minutes<=max).slice(0,6);
      paintQuick(list);
    };
  });
}
function drawHomeQuick(f){
  let list = f==='all'
    ? GAMES.filter(g=>['relax','quick'].includes(g.genre))
    : GAMES.filter(g=>g.genre===f);
  if(!list.length) list=GAMES.slice(0,4);
  paintQuick(list.slice(0,6));
}
function paintQuick(list){
  el('home-quick').innerHTML = list.map(g=>`
    <div class="card-sm" onclick="navigate('detail',{id:${g.id}})">
      <div class="card-sm-imgwrap">
        ${coverDiv(g,'card-sm-img')}
        <span class="card-sm-time">${g.minutes} min</span>
      </div>
      <div class="card-sm-body">
        <div class="card-sm-name">${g.name}</div>
        <div class="row-tags">${tagsHTML(g.tags,2)}</div>
      </div>
    </div>`).join('');
}

/* ── STORE ──────────────────────────────────────────────── */
let storeFilter='ofertas';
function renderStore(){
  drawStore(storeFilter);
  const chips=document.querySelectorAll('#s-store .chip');
  chips.forEach(chip=>{
    chip.onclick=()=>{
      chips.forEach(c=>c.classList.remove('active'));
      chip.classList.add('active');
      storeFilter=chip.dataset.sfilter;
      drawStore(storeFilter);
    };
  });
}
function drawStore(f){
  let featured;
  if(f==='ofertas')      featured=GAMES.filter(g=>g.discount);
  else if(f==='gratuitos')featured=GAMES.filter(g=>g.price===0);
  else if(f==='novedades')featured=GAMES.filter(g=>g.new);
  else if(f==='top')     featured=[...GAMES].sort((a,b)=>b.rating-a.rating).slice(0,5);
  else if(f==='relajante')featured=GAMES.filter(g=>g.genre==='relax');  // Cozy
  else if(f==='puzzle')  featured=GAMES.filter(g=>g.genre==='quick');   // Casual
  else                   featured=GAMES.filter(g=>g.tags.map(t=>t.toLowerCase()).includes(f));
  if(!featured||!featured.length) featured=GAMES.slice(0,4);

  el('store-feat').innerHTML = featured.slice(0,4).map(g=>storeRow(g)).join('');
  el('store-all').innerHTML = GAMES.map(g=>`
    <div class="tile" onclick="navigate('detail',{id:${g.id}})">
      ${coverDiv(g,'tile-img')}
      <div class="tile-name">${g.name}</div>
      <div class="tile-meta">${g.rating.toFixed(1)} / 5 &middot; ${g.minutes} min</div>
      <div class="tile-price">${priceLabel(g.price)}${g.discount?`<span class="tile-disc">-${g.discount}%</span>`:''}</div>
    </div>`).join('');
}
function storeRow(g){
  const isSaved=savedSet.has(g.id);
  return `
  <div class="store-item" onclick="navigate('detail',{id:${g.id}})">
    <div class="store-item-imgwrap">
      ${coverDiv(g,'store-item-img')}
      ${g.new?'<span class="badge-new">Nuevo</span>':''}
    </div>
    <div class="store-item-info">
      <div class="store-item-name">${g.name}</div>
      <div class="store-item-meta">${g.minutes} min &middot; ${starRow(g.rating)} ${g.rating.toFixed(1)}</div>
      <div class="store-item-price">
        ${g.oldPrice?`<span class="price-old">$${g.oldPrice.toFixed(2)}</span>`:''}
        <span class="price-now">${priceLabel(g.price)}</span>
        ${g.discount?`<span class="badge-disc">-${g.discount}%</span>`:''}
      </div>
    </div>
    <button class="btn-save${isSaved?' saved':''}" title="Agregar a mi lista" onclick="event.stopPropagation();saveGame(${g.id},this)">
      ${isSaved
        ? '<svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg> Guardado'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="13" height="13"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg> Guardar'}
    </button>
  </div>`;
}

/* ── SAVE GAME (H1) ─────────────────────────────────────── */
function saveGame(id, btn){
  savedSet.add(id);
  if(btn){
    btn.classList.add('saved');
    btn.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg> Guardado';
  }
  const g=getGame(id);
  toast('store-toast', 'Juego agregado a tu lista');
}
function saveDetail(){
  if(!detailId) return;
  savedSet.add(detailId);
  const btn=el('detail-save');
  btn.classList.add('saved');
  btn.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg> Guardado';
  const g=getGame(detailId);
  toast('detail-toast', 'Juego agregado a tu lista');
}
function toast(id, text){
  const t=el(id); if(!t) return;
  if(text) t.querySelector('.toast-text').textContent=text;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer=setTimeout(()=>t.classList.remove('show'),2600);
}

/* ── MY GAMES ───────────────────────────────────────────── */
function renderGames(){
  const owned=LIBRARY.owned.map(getGame).filter(Boolean);
  el('games-count').textContent = owned.length+' juegos en tu biblioteca';

  el('games-recent').innerHTML = owned.map(g=>{
    const pct=LIBRARY.progress[g.id]||0;
    return `
    <div class="game-row" onclick="navigate('detail',{id:${g.id}})">
      ${coverDiv(g,'game-row-img')}
      <div class="game-row-info">
        <div class="game-row-name">${g.name}</div>
        <div class="game-row-played">${LIBRARY.played[g.id]||''} &middot; ${LIBRARY.hours[g.id]||''}</div>
        <div class="prog">
          <div class="prog-head"><span class="prog-lbl">Progreso completado</span><span class="prog-pct">${pct}%</span></div>
          <div class="prog-track"><div class="prog-fill" data-w="${pct}"></div></div>
          <div class="prog-tip">${pct}% del contenido principal explorado</div>
        </div>
      </div>
      <button class="btn-round" onclick="event.stopPropagation();navigate('detail',{id:${g.id}})">
        <svg viewBox="0 0 24 24" fill="white" width="12" height="12"><polygon points="5 3 19 12 5 21 5 3"/></svg>
      </button>
    </div>`;
  }).join('');

  const favs=LIBRARY.favs.map(getGame).filter(Boolean);
  el('games-fav').innerHTML = favs.map(g=>{
    const pct=LIBRARY.progress[g.id]||0;
    return `
    <div class="fav" onclick="navigate('detail',{id:${g.id}})">
      <div class="fav-imgwrap">${coverDiv(g,'fav-img')}<span class="fav-pct">${pct}%</span></div>
      <div class="fav-name">${g.name}</div>
      <div class="fav-meta">${g.rating.toFixed(1)} / 5</div>
    </div>`;
  }).join('');
}

/* ── PROFILE ────────────────────────────────────────────── */
function renderProfile(){
  const colors=['#5cb85c','#9b59b6','#1abc9c'];
  const recent=LIBRARY.owned.slice(0,3).map(getGame).filter(Boolean);
  el('profile-activity').innerHTML = recent.map((g,i)=>`
    <div class="act-row">
      <span class="act-dot" style="background:${colors[i]}"></span>
      ${coverDiv(g,'act-img')}
      <div><div class="act-name">${g.name}</div><div class="act-time">${LIBRARY.played[g.id]||'Reciente'}</div></div>
    </div>`).join('');
}

/* ── DETAIL ─────────────────────────────────────────────── */
function renderDetail(id){
  const g=getGame(id); if(!g) return;
  // Hero: imagen real de Steam con respaldo SVG
  const heroImg=el('detail-hero-img');
  const real=steamCover(g), header=steamHeader(g), svg=svgCover(g,500,360);
  heroImg.onerror=function(){
    if(header && heroImg.src!==header){ heroImg.onerror=function(){heroImg.onerror=null;heroImg.src=svg;}; heroImg.src=header; }
    else { heroImg.onerror=null; heroImg.src=svg; }
  };
  heroImg.src=real||svg;

  el('detail-title').textContent=g.name;
  el('detail-rating').textContent=g.rating.toFixed(1);
  el('detail-stars').innerHTML=starRow(g.rating);
  el('detail-reviews').textContent='('+g.reviews.toLocaleString()+')';
  el('detail-time').textContent=g.minutes+' min por sesion';
  el('detail-price').textContent=priceLabel(g.price);
  el('detail-desc').textContent=g.desc;
  el('detail-tags').innerHTML=tagsHTML(g.tags);

  const pct=LIBRARY.progress[id]||0;
  const block=el('detail-prog');
  if(pct>0){
    block.style.display='block';
    el('detail-pct').textContent=pct+'%';
    el('detail-tip').textContent=pct+'% del contenido principal explorado';
    const bar=el('detail-bar'); bar.style.width='0';
    setTimeout(()=>bar.style.width=pct+'%',200);
  } else block.style.display='none';

  const saveBtn=el('detail-save');
  if(savedSet.has(id)){
    saveBtn.classList.add('saved');
    saveBtn.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg> Guardado';
  }else{
    saveBtn.classList.remove('saved');
    saveBtn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="14" height="14"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg> Guardar en mi lista';
  }

  // Capturas: screenshots reales de Steam con respaldo a variaciones SVG
  el('detail-shots').innerHTML=[0,1,2].map(i=>{
    const variant={...g, palette:[g.palette[i%3],g.palette[(i+1)%3],g.palette[(i+2)%3]]};
    const fb=svgCover(variant,260,160);
    let src=fb;
    if(g.steamId){
      src=`https://cdn.cloudflare.steamstatic.com/steam/apps/${g.steamId}/ss_${i+1}.jpg`;
    }
    return `<div class="shot"><img src="${src}" alt="captura" data-svg="${escAttr(fb)}" onerror="this.onerror=null;this.src=this.getAttribute('data-svg')"></div>`;
  }).join('');

  // Similar
  const sim=GAMES.filter(x=>x.genre===g.genre&&x.id!==g.id).slice(0,4);
  el('detail-similar').innerHTML=sim.map(s=>`
    <div class="card-h" onclick="navigate('detail',{id:${s.id}})">
      ${coverDiv(s,'card-h-img')}
      <div class="card-h-name">${s.name}</div>
      <div class="card-h-meta">${s.rating.toFixed(1)} / 5</div>
    </div>`).join('');
}

/* ── SEARCH ─────────────────────────────────────────────── */
function onSearch(q){
  if(!q.trim()){ clearSearchUI(); return; }
  el('search-empty').style.display='none';
  const res=el('search-results'); res.style.display='block';
  const t=q.toLowerCase();
  const hits=GAMES.filter(g=>
    g.name.toLowerCase().includes(t) ||
    g.tags.some(x=>x.toLowerCase().includes(t)) ||
    g.desc.toLowerCase().includes(t));
  if(!hits.length){
    res.innerHTML=`<p class="search-none">Sin resultados para "${q}"</p>`;
    return;
  }
  res.innerHTML=hits.map(g=>`
    <div class="card-list" onclick="navigate('detail',{id:${g.id}})">
      ${coverDiv(g,'card-list-img')}
      <div class="card-list-info">
        <div class="card-list-name">${g.name}</div>
        <div class="card-list-desc">${g.desc}</div>
        <div class="row-tags">${tagsHTML(g.tags)}</div>
      </div>
    </div>`).join('');
}
function clearSearch(){ const f=el('search-input'); if(f){f.value='';f.focus();} clearSearchUI(); }
function clearSearchUI(){
  el('search-empty').style.display='flex';
  el('search-results').style.display='none';
  el('search-results').innerHTML='';
}

/* ── LOGIN ──────────────────────────────────────────────── */
function initLogin(){
  const btn=el('login-btn'), email=el('login-email'), pass=el('login-pass');
  const err=el('login-error'), grp=el('login-email-group'), eye=el('login-eye');
  let visible=false;

  eye.onclick=()=>{
    visible=!visible;
    pass.type=visible?'text':'password';
    el('eye-icon').innerHTML=visible
      ? '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>'
      : '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  };
  btn.onclick=()=>{
    const v=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    if(!v){
      email.classList.add('err');
      err.classList.add('show');
      grp.style.animation='none';
      setTimeout(()=>grp.style.animation='shake .4s ease',10);
      return;
    }
    email.classList.remove('err'); err.classList.remove('show');
    btn.textContent='Entrando...';
    btn.classList.add('loading');
    setTimeout(()=>{ btn.textContent='Iniciar sesion'; btn.classList.remove('loading'); navigate('home'); },650);
  };
  email.oninput=()=>{ email.classList.remove('err'); err.classList.remove('show'); };
}

/* ── ANIMACIONES ────────────────────────────────────────── */
function animProgress(){
  document.querySelectorAll('.active .prog-fill, .active .detail-bar').forEach(b=>{
    const t=parseInt(b.dataset.w)||0;
    b.style.width='0%';
    requestAnimationFrame(()=>requestAnimationFrame(()=>b.style.width=t+'%'));
  });
}
function animStats(){
  document.querySelectorAll('.active .stat-num[data-target]').forEach(s=>{
    const t=parseFloat(s.dataset.target), suf=s.dataset.suffix||'';
    const start=performance.now();
    (function tick(now){
      const p=Math.min((now-start)/900,1), e=1-Math.pow(1-p,3);
      s.textContent=Math.round(e*t)+suf;
      if(p<1) requestAnimationFrame(tick);
    })(start);
  });
}

/* ── RIPPLE ─────────────────────────────────────────────── */
function ripple(node){
  const r=node.getBoundingClientRect(), d=Math.max(node.clientWidth,node.clientHeight);
  const s=document.createElement('span');
  s.className='ripple';
  s.style.cssText=`width:${d}px;height:${d}px;left:${event.clientX-r.left-d/2}px;top:${event.clientY-r.top-d/2}px`;
  node.appendChild(s);
  setTimeout(()=>s.remove(),550);
}

/* ── BOOT ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded',()=>{
  initLogin();
  screenEl('login').classList.add('active');
});
