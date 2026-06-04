/* =========================================================
   covers.js — Sistema de portadas con imagen real + fallback
   ---------------------------------------------------------
   1. Intenta cargar la portada OFICIAL de Steam (imagen real).
   2. Si falla (404/bloqueo), intenta el header de Steam.
   3. Si tambien falla, usa arte SVG generado (nunca falla).
   Devuelve un <img> con cadena de respaldo en onerror.
   ========================================================= */

/* Genera el <img> de portada con respaldo automatico.
   Usa data-attributes + handler global para evitar conflictos de comillas. */
function coverImg(game, cls){
  const real = steamCover(game) || svgCover(game);
  const header = steamHeader(game) || '';
  const svg = svgCover(game);
  return `<img class="${cls}" src="${real}" alt="${escAttr(game.name)}" loading="lazy"
    data-h="${escAttr(header)}" data-svg="${escAttr(svg)}" onerror="coverFallback(this)">`;
}

/* Cadena de respaldo: header de Steam -> SVG */
function coverFallback(img){
  const h = img.getAttribute('data-h');
  const svg = img.getAttribute('data-svg');
  if(h && img.src !== h && !img.dataset.triedH){
    img.dataset.triedH = '1';
    img.src = h;
  } else {
    img.onerror = null;
    img.src = svg;
  }
}

function escAttr(s){ return String(s).replace(/"/g,'&quot;'); }

/* SVG de respaldo como data-URI */
function svgCover(game, w, h){
  w = w || 460; h = h || 215;
  const [c1,c2,c3] = game.palette;
  const scene = ART[game.art] ? ART[game.art](c1,c2,c3,w,h) : '';
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='${c1}'/><stop offset='100%' stop-color='${c3}'/>
    </linearGradient></defs>
    <rect width='${w}' height='${h}' fill='url(#g)'/>${scene}
    <text x='${w/2}' y='${h-14}' fill='#FFFFFF' fill-opacity='0.92' font-size='15' font-weight='800'
      text-anchor='middle' font-family='Nunito,sans-serif'>${escapeXml(game.name)}</text>
  </svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

function escapeXml(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

/* ── Escenas de arte (respaldo) ─────────────────────────── */
const ART = {
  farm:(a,b,c,w,h)=>`<circle cx='${w*0.82}' cy='${h*0.26}' r='${h*0.13}' fill='#FFE082' opacity='0.9'/>
    <path d='M0 ${h*0.62} Q ${w*0.5} ${h*0.5} ${w} ${h*0.64} L ${w} ${h} L 0 ${h} Z' fill='${c}' opacity='0.5'/>
    ${rows(w,h,0.7,'#FFFFFF',0.22)}${plant(w*0.2,h*0.74)}${plant(w*0.45,h*0.8)}${plant(w*0.72,h*0.76)}`,
  boxes:(a,b,c,w,h)=>`${box(w*0.32,h*0.4,w*0.13,'#FFFFFF',0.3)}${box(w*0.48,h*0.3,w*0.14,'#FFFFFF',0.22)}
    ${box(w*0.4,h*0.52,w*0.15,'#FFFFFF',0.35)}${box(w*0.6,h*0.48,w*0.11,'#FFFFFF',0.28)}`,
  kitchen:(a,b,c,w,h)=>`<ellipse cx='${w*0.5}' cy='${h*0.62}' rx='${w*0.18}' ry='${h*0.14}' fill='#FFFFFF' opacity='0.3'/>
    <path d='M ${w*0.42} ${h*0.36} Q ${w*0.5} ${h*0.18} ${w*0.58} ${h*0.36}' stroke='#FFD54F' stroke-width='7' fill='none' opacity='0.85'/>
    <circle cx='${w*0.5}' cy='${h*0.44}' r='${h*0.09}' fill='#FF7043' opacity='0.85'/>`,
  island:(a,b,c,w,h)=>`<ellipse cx='${w*0.5}' cy='${h*0.78}' rx='${w*0.36}' ry='${h*0.14}' fill='#F4D58D' opacity='0.85'/>
    <rect x='${w*0.48}' y='${h*0.4}' width='7' height='${h*0.34}' fill='#8D6E63'/>
    <path d='M ${w*0.5} ${h*0.4} Q ${w*0.36} ${h*0.28} ${w*0.28} ${h*0.36}' stroke='#66BB6A' stroke-width='9' fill='none'/>
    <path d='M ${w*0.5} ${h*0.4} Q ${w*0.64} ${h*0.28} ${w*0.72} ${h*0.36}' stroke='#66BB6A' stroke-width='9' fill='none'/>
    <circle cx='${w*0.82}' cy='${h*0.22}' r='${h*0.1}' fill='#FFF59D' opacity='0.85'/>`,
  coffee:(a,b,c,w,h)=>`<rect x='${w*0.38}' y='${h*0.36}' width='${w*0.24}' height='${h*0.38}' rx='8' fill='#FFFFFF' opacity='0.85'/>
    <path d='M ${w*0.62} ${h*0.42} h 26 a 15 15 0 0 1 0 30 h -26' stroke='#FFFFFF' stroke-width='7' fill='none' opacity='0.7'/>
    <rect x='${w*0.38}' y='${h*0.36}' width='${w*0.24}' height='9' fill='#6D4C41' opacity='0.6'/>${steam(w*0.46,h*0.3)}${steam(w*0.55,h*0.28)}`,
  blocks:(a,b,c,w,h)=>`${cube(w*0.34,h*0.42,w*0.13,'#A1887F')}${cube(w*0.5,h*0.34,w*0.13,'#8D6E63')}
    ${cube(w*0.5,h*0.55,w*0.13,'#795548')}${cube(w*0.64,h*0.48,w*0.13,'#6D4C41')}`,
  campfire:(a,b,c,w,h)=>`<ellipse cx='${w*0.5}' cy='${h*0.78}' rx='${w*0.15}' ry='${h*0.07}' fill='#FFFFFF' opacity='0.2'/>
    <path d='M ${w*0.5} ${h*0.32} Q ${w*0.42} ${h*0.56} ${w*0.5} ${h*0.72} Q ${w*0.58} ${h*0.56} ${w*0.5} ${h*0.32}' fill='#FFD54F' opacity='0.9'/>
    <path d='M ${w*0.5} ${h*0.46} Q ${w*0.45} ${h*0.6} ${w*0.5} ${h*0.72} Q ${w*0.55} ${h*0.6} ${w*0.5} ${h*0.46}' fill='#FF7043' opacity='0.9'/>`,
  mountain:(a,b,c,w,h)=>`<path d='M0 ${h} L ${w*0.34} ${h*0.28} L ${w*0.58} ${h*0.6} L ${w*0.8} ${h*0.34} L ${w} ${h} Z' fill='#FFFFFF' opacity='0.25'/>
    <path d='M ${w*0.24} ${h*0.46} L ${w*0.34} ${h*0.28} L ${w*0.44} ${h*0.46} Z' fill='#FFFFFF' opacity='0.5'/>
    <circle cx='${w*0.8}' cy='${h*0.2}' r='${h*0.09}' fill='#FFF59D' opacity='0.85'/>`,
  boat:(a,b,c,w,h)=>`<path d='M0 ${h*0.68} Q ${w*0.5} ${h*0.6} ${w} ${h*0.68} L ${w} ${h} L 0 ${h} Z' fill='#FFFFFF' opacity='0.2'/>
    <path d='M ${w*0.38} ${h*0.58} L ${w*0.62} ${h*0.58} L ${w*0.56} ${h*0.74} L ${w*0.44} ${h*0.74} Z' fill='#FFFFFF' opacity='0.7'/>
    <rect x='${w*0.49}' y='${h*0.26}' width='5' height='${h*0.32}' fill='#FFFFFF' opacity='0.8'/>
    <path d='M ${w*0.5} ${h*0.28} L ${w*0.5} ${h*0.52} L ${w*0.64} ${h*0.46} Z' fill='#FFFFFF' opacity='0.6'/>`,
  potion:(a,b,c,w,h)=>`<path d='M ${w*0.45} ${h*0.3} L ${w*0.45} ${h*0.44} L ${w*0.38} ${h*0.72} Q ${w*0.5} ${h*0.82} ${w*0.62} ${h*0.72} L ${w*0.55} ${h*0.44} L ${w*0.55} ${h*0.3} Z' fill='#FFFFFF' opacity='0.4'/>
    <path d='M ${w*0.4} ${h*0.6} Q ${w*0.5} ${h*0.68} ${w*0.6} ${h*0.6} L ${w*0.62} ${h*0.72} Q ${w*0.5} ${h*0.82} ${w*0.38} ${h*0.72} Z' fill='#FFD54F' opacity='0.8'/>
    <rect x='${w*0.43}' y='${h*0.24}' width='${w*0.14}' height='9' rx='3' fill='#FFFFFF' opacity='0.7'/>`,
  garden:(a,b,c,w,h)=>`<path d='M0 ${h*0.66} Q ${w*0.5} ${h*0.58} ${w} ${h*0.66} L ${w} ${h} L 0 ${h} Z' fill='#FFFFFF' opacity='0.2'/>
    ${flower(w*0.25,h*0.6,'#FF8A80')}${flower(w*0.5,h*0.54,'#FFD54F')}${flower(w*0.75,h*0.6,'#FF80AB')}`,
  workshop:(a,b,c,w,h)=>`${cube(w*0.3,h*0.46,w*0.12,'#A1887F')}
    <circle cx='${w*0.6}' cy='${h*0.48}' r='${h*0.16}' fill='none' stroke='#FFFFFF' stroke-width='6' opacity='0.6'/>
    <circle cx='${w*0.6}' cy='${h*0.48}' r='4' fill='#FFFFFF' opacity='0.8'/>`,
  forest:(a,b,c,w,h)=>`${tree(w*0.2,h*0.78,h*0.4)}${tree(w*0.45,h*0.82,h*0.48)}${tree(w*0.72,h*0.78,h*0.4)}
    <circle cx='${w*0.84}' cy='${h*0.2}' r='${h*0.08}' fill='#FFF59D' opacity='0.7'/>`,
  cats:(a,b,c,w,h)=>`${cat(w*0.32,h*0.5)}${cat(w*0.6,h*0.44)}${cat(w*0.48,h*0.66)}`,
  town:(a,b,c,w,h)=>`<path d='M0 ${h*0.68} Q ${w*0.5} ${h*0.62} ${w} ${h*0.68} L ${w} ${h} L 0 ${h} Z' fill='#FFFFFF' opacity='0.18'/>
    ${house(w*0.3,h*0.46,'#FFFFFF',0.6)}${house(w*0.5,h*0.4,'#FFFFFF',0.5)}${house(w*0.68,h*0.48,'#FFFFFF',0.55)}`,
  tiles:(a,b,c,w,h)=>`${hex(w*0.35,h*0.45,h*0.16,'#FFFFFF',0.3)}${hex(w*0.5,h*0.34,h*0.16,'#FFFFFF',0.25)}
    ${hex(w*0.5,h*0.56,h*0.16,'#FFFFFF',0.35)}${hex(w*0.65,h*0.46,h*0.16,'#FFFFFF',0.28)}`,
  letters:(a,b,c,w,h)=>`${envelope(w*0.32,h*0.42,w*0.16)}${envelope(w*0.52,h*0.36,w*0.16)}${envelope(w*0.42,h*0.56,w*0.16)}`,
  witch:(a,b,c,w,h)=>`<ellipse cx='${w*0.5}' cy='${h*0.56}' rx='${w*0.16}' ry='${h*0.16}' fill='#FFFFFF' opacity='0.3'/>
    <path d='M ${w*0.36} ${h*0.5} Q ${w*0.5} ${h*0.8} ${w*0.64} ${h*0.5} Z' fill='#FFFFFF' opacity='0.4'/>
    <ellipse cx='${w*0.5}' cy='${h*0.5}' rx='${w*0.14}' ry='${h*0.05}' fill='#FFD54F' opacity='0.6'/>${steam(w*0.46,h*0.4)}`
};

function box(x,y,s,col,op){return `<rect x='${x}' y='${y}' width='${s}' height='${s}' rx='4' fill='${col}' opacity='${op}'/>`;}
function cube(x,y,s,col){return `<polygon points='${x},${y} ${x+s/2},${y-s/3} ${x+s},${y} ${x+s},${y+s*0.7} ${x+s/2},${y+s} ${x},${y+s*0.7}' fill='${col}' opacity='0.7'/>`;}
function plant(x,y){return `<path d='M ${x} ${y} L ${x} ${y-16}' stroke='#FFFFFF' stroke-width='3' opacity='0.5'/><circle cx='${x}' cy='${y-18}' r='5' fill='#FFFFFF' opacity='0.6'/>`;}
function steam(x,y){return `<path d='M ${x} ${y} q -6 -10 0 -18 q 6 -10 0 -18' stroke='#FFFFFF' stroke-width='3' fill='none' opacity='0.4'/>`;}
function rows(w,h,start,col,op){let s='';for(let i=0;i<3;i++){const y=h*(start+i*0.08);s+=`<line x1='0' y1='${y}' x2='${w}' y2='${y}' stroke='${col}' stroke-width='2' opacity='${op}'/>`;}return s;}
function flower(x,y,col){return `<line x1='${x}' y1='${y}' x2='${x}' y2='${y-20}' stroke='#FFFFFF' stroke-width='3' opacity='0.5'/><circle cx='${x}' cy='${y-24}' r='7' fill='${col}' opacity='0.85'/>`;}
function tree(x,y,size){return `<rect x='${x-4}' y='${y}' width='8' height='${size*0.4}' fill='#5D4037' opacity='0.6'/><polygon points='${x},${y-size} ${x-size*0.4},${y} ${x+size*0.4},${y}' fill='#FFFFFF' opacity='0.4'/>`;}
function cat(x,y){return `<circle cx='${x}' cy='${y}' r='18' fill='#FFFFFF' opacity='0.5'/><polygon points='${x-13},${y-11} ${x-5},${y-20} ${x-1},${y-11}' fill='#FFFFFF' opacity='0.5'/><polygon points='${x+13},${y-11} ${x+5},${y-20} ${x+1},${y-11}' fill='#FFFFFF' opacity='0.5'/>`;}
function house(x,y,col,op){return `<rect x='${x}' y='${y}' width='34' height='38' fill='${col}' opacity='${op*0.6}'/><polygon points='${x-4},${y} ${x+17},${y-17} ${x+38},${y}' fill='${col}' opacity='${op}'/>`;}
function hex(x,y,r,col,op){const pts=[0,60,120,180,240,300].map(a=>`${x+Math.cos(a*Math.PI/180)*r},${y+Math.sin(a*Math.PI/180)*r}`).join(' ');return `<polygon points='${pts}' fill='${col}' opacity='${op}'/>`;}
function envelope(x,y,s){return `<rect x='${x}' y='${y}' width='${s}' height='${s*0.66}' rx='3' fill='#FFFFFF' opacity='0.6'/><path d='M ${x} ${y} L ${x+s/2} ${y+s*0.33} L ${x+s} ${y}' stroke='#FFFFFF' stroke-width='2' fill='none' opacity='0.8'/>`;}
