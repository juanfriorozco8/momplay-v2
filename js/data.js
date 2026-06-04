/* =========================================================
   data.js — Base de datos de juegos de MomPlay
   ---------------------------------------------------------
   steamId  -> portada oficial de Steam (imagen real del juego)
   palette  -> colores para el fallback SVG si la imagen falla
   ========================================================= */

const GAMES = [
  { id:1, name:'Stardew Valley', steamId:413150, art:'farm',
    palette:['#7EC850','#4A9D3F','#2D6B28'],
    tags:['Granja','Relajante','Sin presion'], genre:'relax', minutes:20,
    rating:4.9, reviews:1240, price:7.49, oldPrice:14.99, discount:50,
    desc:'Construye la granja de tus suenos, cultiva, pesca y hazte amiga de los aldeanos. Perfecto para sesiones cortas de relajacion total.', new:false },
  { id:2, name:'Unpacking', steamId:1135690, art:'boxes',
    palette:['#D4A5C8','#A87BB8','#7A5599'],
    tags:['Puzzle','Zen','Ordenar'], genre:'relax', minutes:15,
    rating:4.9, reviews:870, price:19.99, oldPrice:null, discount:null,
    desc:'Un juego meditativo en el que desempacas cajas y decoras habitaciones a traves de diferentes etapas de vida. Sin limite de tiempo.', new:false },
  { id:3, name:'Overcooked! 2', steamId:728880, art:'kitchen',
    palette:['#FFB347','#FF8C42','#E85D04'],
    tags:['Cocina','Cooperativo','Divertido'], genre:'coop', minutes:18,
    rating:4.8, reviews:620, price:12.49, oldPrice:24.99, discount:50,
    desc:'Cocina con amigas o con tu familia en este caos delicioso. Ideal para jugar en pareja o con ninos. Risas garantizadas.', new:false },
  { id:4, name:'Animal Crossing', steamId:null, art:'island',
    cover:'https://upload.wikimedia.org/wikipedia/en/1/1f/Animal_Crossing_New_Horizons.jpg',
    palette:['#5EC9E8','#3DA9C7','#2E8BA8'],
    tags:['Social','Isla','Relajante'], genre:'relax', minutes:30,
    rating:4.8, reviews:2100, price:39.99, oldPrice:59.99, discount:33,
    desc:'Construye tu isla paradisiaca, decora tu casa y socializa con adorables personajes. No hay forma de perder, solo de disfrutar.', new:false },
  { id:5, name:'Coffee Talk', steamId:914800, art:'coffee',
    palette:['#C89B7B','#9C6B4A','#6B4226'],
    tags:['Historia','Narrativa','Relajante'], genre:'story', minutes:25,
    rating:4.7, reviews:410, price:12.99, oldPrice:null, discount:null,
    desc:'Atiende una cafeteria nocturna, escucha las historias de tus clientes y prepara bebidas calientes en este ambiente acogedor.', new:false },
  { id:6, name:'Minecraft', steamId:null, art:'blocks',
    cover:'https://upload.wikimedia.org/wikipedia/en/5/51/Minecraft_cover.png',
    palette:['#8BC34A','#689F38','#558B2F'],
    tags:['Construccion','Creativo','Aventura'], genre:'story', minutes:30,
    rating:4.9, reviews:3500, price:26.95, oldPrice:null, discount:null,
    desc:'Construye cualquier cosa que imagines. El modo creativo es ideal para relajarse y construir sin restricciones ni limites.', new:false },
  { id:7, name:'Cozy Grove', steamId:1458100, art:'campfire',
    palette:['#F4A261','#E76F51','#C44536'],
    tags:['Aventura','Espiritus','Diario'], genre:'relax', minutes:20,
    rating:4.6, reviews:290, price:14.99, oldPrice:null, discount:null,
    desc:'Ayuda a espiritus atrapados en una isla encantada. Disenado para jugar un poco cada dia, como un diario interactivo.', new:false },
  { id:8, name:'A Short Hike', steamId:1055540, art:'mountain',
    palette:['#90BE6D','#43AA8B','#277DA1'],
    tags:['Exploracion','Rapido','Naturaleza'], genre:'quick', minutes:10,
    rating:4.8, reviews:560, price:7.99, oldPrice:null, discount:null,
    desc:'Escala una montana, habla con excursionistas y descubre secretos. Una experiencia completa y hermosa en una sola tarde.', new:true },
  { id:9, name:'Spiritfarer', steamId:972660, art:'boat',
    palette:['#7B9ACC','#5A6FAA','#3D4C88'],
    tags:['Historia','Emotivo','Gestion'], genre:'story', minutes:30,
    rating:4.7, reviews:480, price:29.99, oldPrice:null, discount:null,
    desc:'Eres la guardiana de los espiritus que parten al mas alla. Un juego sobre el amor, las despedidas y cuidar a quienes amamos.', new:false },
  { id:10, name:'Potion Craft', steamId:1210320, art:'potion',
    palette:['#B07BCC','#8E54A8','#6B2D8A'],
    tags:['Crafteo','Alquimia','Relajante'], genre:'relax', minutes:20,
    rating:4.5, reviews:210, price:17.99, oldPrice:null, discount:null,
    desc:'Dirige tu propia tienda de pociones medieval. Mezcla ingredientes y experimenta con recetas a tu propio ritmo.', new:false },
  { id:11, name:'Garden Story', steamId:1062140, art:'garden',
    palette:['#A8D88A','#7CB342','#558B2F'],
    tags:['Aventura','Jardin','RPG'], genre:'story', minutes:25,
    rating:4.4, reviews:175, price:19.99, oldPrice:null, discount:null,
    desc:'Eres una uva joven que defiende su pueblo. Explora, cultiva y construye relaciones en este adorable RPG colorido.', new:false },
  { id:12, name:'My Time at Portia', steamId:666140, art:'workshop',
    palette:['#F4C95D','#E8A33D','#C97B1A'],
    tags:['Construccion','Artesania','Simulacion'], genre:'relax', minutes:35,
    rating:4.5, reviews:320, price:29.99, oldPrice:39.99, discount:25,
    desc:'Reconstruye el taller de tu padre, haz amigos, explora ruinas y construye maquinas increibles en una ciudad llena de vida.', new:false },
  { id:13, name:'Firewatch', steamId:383870, art:'forest',
    palette:['#E07A5F','#C75B39','#9C3D1E'],
    tags:['Historia','Exploracion','Misterio'], genre:'story', minutes:40,
    rating:4.6, reviews:890, price:9.99, oldPrice:19.99, discount:50,
    desc:'Seras guardabosques en Wyoming. Camina por el bosque, habla por radio y descubre un misterio que cambiara tu perspectiva.', new:false },
  { id:14, name:'Cats Organized Neatly', steamId:1267910, art:'cats',
    palette:['#FFCA8B','#FF9F45','#E87A22'],
    tags:['Puzzle','Gatos','Rapido'], genre:'quick', minutes:10,
    rating:4.7, reviews:150, price:2.99, oldPrice:null, discount:null,
    desc:'Acomoda gatos en una cuadricula. Simple, adorable y absolutamente adictivo. Ideal para unos minutos de descanso mental.', new:true },
  { id:15, name:'Townscaper', steamId:1291340, art:'town',
    palette:['#88C9E8','#5AA8CC','#3D7FA8'],
    tags:['Creativo','Ciudad','Sin objetivo'], genre:'quick', minutes:5,
    rating:4.8, reviews:430, price:5.99, oldPrice:null, discount:null,
    desc:'Construye ciudades coloridas sobre el agua. No hay objetivo ni forma de perder. Solo construyes y disfrutas del resultado.', new:false },
  { id:16, name:'Dorfromantik', steamId:1455840, art:'tiles',
    palette:['#9CCC65','#7CB342','#558B2F'],
    tags:['Puzzle','Paisaje','Tranquilo'], genre:'quick', minutes:15,
    rating:4.7, reviews:380, price:12.99, oldPrice:null, discount:null,
    desc:'Coloca piezas hexagonales para construir paisajes hermosos. Extremadamente relajante, perfecto para despejar la mente.', new:false },
  { id:17, name:'Kind Words', steamId:1070710, art:'letters',
    palette:['#C8A8E8','#A87BC7','#8254A8'],
    tags:['Social','Bienestar','Lo-fi'], genre:'relax', minutes:10,
    rating:4.5, reviews:120, price:4.99, oldPrice:null, discount:null,
    desc:'Escribe cartas anonimas de apoyo a personas del mundo. Escucha musica lo-fi y recibe palabras amables a cambio.', new:false },
  { id:18, name:'Wytchwood', steamId:1310410, art:'witch',
    palette:['#A8C8A0','#6B9B6B','#3D6B4A'],
    tags:['Aventura','Crafteo','Cuento'], genre:'story', minutes:25,
    rating:4.4, reviews:95, price:19.99, oldPrice:null, discount:null,
    desc:'Una bruja del bosque recolecta ingredientes y crea hechizos en un mundo de cuento de hadas oscuro y encantador.', new:true }
];

const LIBRARY = {
  owned:   [1, 2, 3, 6, 5],
  favs:    [1, 2, 3],
  progress:{ 1:65, 2:100, 3:45, 5:30, 6:20 },
  played:  { 1:'Hace 2 horas', 2:'Ayer', 3:'Ayer', 5:'Hace 3 dias', 6:'Hace 1 semana' },
  hours:   { 1:'12h 30m', 2:'8h 45m', 3:'6h 20m', 5:'3h 10m', 6:'2h 00m' }
};

function getGame(id){ return GAMES.find(g => g.id === id); }
function priceLabel(p){ return p === 0 ? 'Gratis' : '$' + p.toFixed(2); }
function minutesLabel(m){ return m + ' min por sesion'; }

function steamCover(g){
  if(g.cover) return g.cover;
  if(g.steamId) return 'https://cdn.cloudflare.steamstatic.com/steam/apps/'+g.steamId+'/capsule_616x353.jpg';
  return null;
}
function steamHeader(g){
  if(g.steamId) return 'https://cdn.cloudflare.steamstatic.com/steam/apps/'+g.steamId+'/header.jpg';
  return null;
}
