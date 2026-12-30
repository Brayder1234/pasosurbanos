
/* ---------- píxel de Meta (dataset KORVEN) ---------- */
const PIXEL_ID='1797394721350650';
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init',PIXEL_ID);fbq('track','PageView');
function px(ev,d){try{window.fbq&&fbq('track',ev,Object.assign({currency:'COP'},d||{}))}catch(e){}}
/* =========================================================
   CONFIGURACIÓN DE LA TIENDA — edita aquí
   ========================================================= */
const CONFIG = {
  whatsapp: '573213714416',                                 // número con indicativo, sin + ni espacios
  instagram: 'https://www.instagram.com/korvenstore_/', instagramUser: '@korvenstore_',
  tiktok: 'https://www.tiktok.com/@korvenstore_', tiktokUser: '@korvenstore_',   // vacío = no se muestra
  canal: 'https://whatsapp.com/channel/0029Vb9LlON5kg6yvuAyrt3y',              // canal de difusión de WhatsApp (vacío = no se muestra)
  facebook: '',                                                              // página de Facebook (vacío = no se muestra)
  api: 'https://velora-tienda.sarmientobrayder10.workers.dev',                                        // plataforma: de aquí salen los productos y aquí llegan los pedidos
  seccion: 'calzado',
  sitio: 'https://korvenoficial.store'
};
const LOGO_K = 'https://brayder1234.github.io/korven-tienda/img/logo-korven-negro.png?v=0b4f2760';

/* ---------- utilidades ---------- */
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const fmt=n=>(n<0?'−':'')+'$'+Math.abs(Math.round(n||0)).toLocaleString('es-CO');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB=()=>matchMedia('(max-width:860px)').matches;
const waLink=t=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
const SV=(d,w=2)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}">${d}</svg>`;
const ICON={
  arrow:'<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back:SV('<path d="M15 5l-7 7 7 7"/>',2.2), l:SV('<path d="M15 6l-6 6 6 6"/>'), r:SV('<path d="M9 6l6 6-6 6"/>'),
  x:SV('<path d="M6 6l12 12M18 6 6 18"/>'), plus:SV('<path d="M12 5v14M5 12h14"/>'),
  check:SV('<path d="m5 12.5 4.5 4.5L19 7.5"/>',2.4),
  bag:SV('<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',1.7),
  bagPlus:SV('<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2M12 11v6M9 14h6"/>',1.7),
  share:SV('<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',1.8),
  cash:SV('<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>',1.7),
  shield:SV('<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',1.8),
  truck:SV('<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',1.7),
  chat:SV('<path d="M4 5h16v11H8l-4 4V5Z"/><path d="M8 10h8M8 13h5"/>',1.7),
  pin:SV('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',1.8),
  tag:SV('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',1.7),
  bolt:SV('<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',1.8),
  ruler:SV('<path d="M3 17 17 3l4 4L7 21l-4-4Z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',1.7),
  wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"/></svg>',
  ig:SV('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/>',1.7),
  tt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.2a7.6 7.6 0 0 1-4-1.2v6.4a5.9 5.9 0 1 1-5.9-5.9c.3 0 .6 0 .9.1v3.3a2.7 2.7 0 1 0 1.8 2.5V3h3.2Z"/></svg>',
  zoom:SV('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',1.8),
  bank:SV('<path d="M3 10h18L12 4 3 10Z"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',1.7),
  arrowR:SV('<path d="M5 12h14M13 6l6 6-6 6"/>',2)
};
let toastT;function toast(t,btn,fn,warn){$('#toastT').textContent=t;const b=$('#toastB');b.textContent=btn||'';b.onclick=fn||null;const el=$('#toast');el.classList.toggle('warn',!!warn);el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),btn?4200:2600)}
const isNum=n=>/^\d+(\.\d+)?$/.test(String(n));
const titleCase=t=>String(t||'').toLowerCase().replace(/(^|[\s\-])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase());
// nombres parejos: «NUMERIS BLANCO BLUE» → «Numeris Blanco Blue», «Samba animal print» → «Samba Animal Print» (siglas como SB o DN quedan igual)
const PEQ=new Set(['de','del','la','las','el','los','y','con','en','para','a','por']);
const bonito=t=>{t=String(t||'').trim();const todo=t===t.toUpperCase();return t.split(/\s+/).map((w,i)=>{if(todo&&w.length>3)w=w.toLowerCase();return i&&PEQ.has(w)?w:w.replace(/^\p{Ll}/u,m=>m.toUpperCase())}).join(' ')};
const API=CONFIG.api, SECCION=CONFIG.seccion;
const imgUrl=h=>!h?'':/^(https?:|data:|img\/)/.test(h)?h:`${API}/img/${h}`;
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();

/* ---------- ofertas: fechas, barra de avisos y cronómetro ---------- */
const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const fechaOf=ms=>{const d=new Date(ms-5*3600e3);return d.getUTCDate()+' de '+MESES[d.getUTCMonth()]};      // hora de Colombia (UTC-5)
const cdTxt=ms=>{let t=Math.max(0,Math.floor((ms-Date.now())/1000));const d=Math.floor(t/86400);t%=86400;const h=Math.floor(t/3600),m=Math.floor(t%3600/60),sg=t%60,z=n=>String(n).padStart(2,'0');return (d?d+'d ':'')+z(h)+':'+z(m)+':'+z(sg)};
let annT=null;
function renderAnn(){const fin=PRODUCTS.filter(p=>p.before).map(p=>p.until).sort()[0];
  const msgs=[...(fin?[[ICON.tag,'Ofertas hasta el '+fechaOf(fin)]]:[]),[ICON.cash,'Paga con tarjeta, PSE o a cuotas con Addi'],[ICON.truck,'Envíos a toda Colombia'],[ICON.chat,'Pago 100 % seguro en nuestra web']];
  const a=$('#ann');a.innerHTML=msgs.map(([i,t],k)=>`<div class="it${k?'':' on'}">${i}<span>${t}</span></div>`).join('');
  const its=$$('.it',a);let k=0;clearInterval(annT);if(!RM)annT=setInterval(()=>{if(document.hidden)return;its[k].classList.remove('on');its[k].classList.add('out');const o=its[k];setTimeout(()=>o.classList.remove('out'),700);k=(k+1)%its.length;its[k].classList.add('on')},3600)}
let expirada=false;
function tick(){
  $$('[data-cd]').forEach(e=>e.textContent=cdTxt(+e.dataset.cd));
  const fin=Math.min(...PRODUCTS.filter(p=>p.before).map(p=>p.until));
  if(isFinite(fin)&&fin<=Date.now()&&!expirada){expirada=true;fetchCatalog().then(j=>{if(j){applyCatalog(j);refreshAll()}})}}
setInterval(tick,1000);

/* ---------- catálogo (viene de la plataforma) ---------- */
let PRODUCTS=[], byId={}, EXTRAS=[], exById={}, CAT_OK=false, CAT_TS=0;   // CAT_TS = «actualizado» del catálogo que se está mostrando
const CAT_KEY='pu_cat_v2';
function sizeItemsOf(p){const b=p.b||null, talla=b&&/talla/i.test(b.tipo||'')?b:null;let s=talla?talla.items.slice():[];if(s.length&&s.every(z=>isNum(z.nombre)))s.sort((x,y)=>x.nombre-y.nombre);return {talla,opt:b&&!talla?b:null,s}}
/* fotos de estudio en fondo blanco (dic-2026): van primero; las fotos reales siguen en la galería */
const ESTUDIO={"af1-white":["https://brayder1234.github.io/korven-tienda/img/estudio/af1-white-0.webp?v=d9c5eed3","https://brayder1234.github.io/korven-tienda/img/estudio/af1-white-1.webp?v=90ed0646"],"pmvdgvjn9ohri":["https://brayder1234.github.io/korven-tienda/img/estudio/pmvdgvjn9ohri-0.webp?v=ff1889cd","https://brayder1234.github.io/korven-tienda/img/estudio/pmvdgvjn9ohri-1.webp?v=1502b176"],"pmxs69kyeytfv":["https://brayder1234.github.io/korven-tienda/img/estudio/pmxs69kyeytfv-0.webp?v=17e706ce","https://brayder1234.github.io/korven-tienda/img/estudio/pmxs69kyeytfv-1.webp?v=c61f8565"],"pmxs6g9i7t17i":["https://brayder1234.github.io/korven-tienda/img/estudio/pmxs6g9i7t17i-0.webp?v=11b9be7b","https://brayder1234.github.io/korven-tienda/img/estudio/pmxs6g9i7t17i-1.webp?v=aca9d0a8"],"pmxs6os7txi60":["https://brayder1234.github.io/korven-tienda/img/estudio/pmxs6os7txi60-0.webp?v=699aacf5","https://brayder1234.github.io/korven-tienda/img/estudio/pmxs6os7txi60-1.webp?v=cfd75db7"],"pmxs6sfltx2vc":["https://brayder1234.github.io/korven-tienda/img/estudio/pmxs6sfltx2vc-0.webp?v=c1ddc6d7","https://brayder1234.github.io/korven-tienda/img/estudio/pmxs6sfltx2vc-1.webp?v=a06069ea"],"pmxs6vhxk2869":["https://brayder1234.github.io/korven-tienda/img/estudio/pmxs6vhxk2869-0.webp?v=a5b47267","https://brayder1234.github.io/korven-tienda/img/estudio/pmxs6vhxk2869-1.webp?v=a5f284e3"],"pmxs6yvnh9ynw":["https://brayder1234.github.io/korven-tienda/img/estudio/pmxs6yvnh9ynw-0.webp?v=a40e22dd","https://brayder1234.github.io/korven-tienda/img/estudio/pmxs6yvnh9ynw-1.webp?v=e356e889"],"pmxs7248u11gf":["https://brayder1234.github.io/korven-tienda/img/estudio/pmxs7248u11gf-0.webp?v=316391fd","https://brayder1234.github.io/korven-tienda/img/estudio/pmxs7248u11gf-1.webp?v=dae2000d"],"pmxs74b1gjcv5":["https://brayder1234.github.io/korven-tienda/img/estudio/pmxs74b1gjcv5-0.webp?v=1105845c","https://brayder1234.github.io/korven-tienda/img/estudio/pmxs74b1gjcv5-1.webp?v=9fb421ab"]};
const SHOP={"tienda":"jend5i-ct.myshopify.com","v":{"taf1-white-36":69245896261869,"taf1-white-37":69245896294637,"taf1-white-38":69245896327405,"taf1-white-39":69245896360173,"taf1-white-40":69245896392941,"taf1-white-41":69245896425709,"taf1-white-42":69245896458477,"taf1-white-43":69245896491245,"taf1-white-44":69245896524013,"pmv7chr3nn09l":69245913792749,"pmv7chr3nm7k1":69245913825517,"pmv7ckwkowf15":69245913858285,"pmv7cmsz7rdau":69245913891053,"pmv7cnvioonpb":69245913923821,"pmvdgwozc3zii":69245913956589,"pmvdgwp5rw2gy":69245913989357,"pmxi6ju03irwt":69245914022125,"pmvdgwprk3uj6":69245914054893,"pmvdh4enmt78l":69245914087661,"pmvdh4f1ig1as":69245914120429,"pmvdh4f9dcczt":69245914153197,"pmvdh4fdketol":69245914185965,"pmvdh4fip3xfj":69245914218733,"pmvdh7qj5juhv":69245914251501,"pmvdh7qr2yw98":69245914284269,"pmvdh7qwihhip":69245914317037,"pmvdh7rtejb9h":69245914349805,"pmvdh7rngubvq":69245914382573,"pmvhmdn4aej72":69245914546413,"pmvhmdn99qq8b":69245914579181,"pmvhmdnfe28of":69245914611949,"pmvhmdnouqp14":69245914644717,"pmxs6lskyf3su":69245914677485,"pmxs6lsv5sule":69245914710253,"pmxs6lt4upwxu":69245914743021,"pmxs6lubg964m":69245914775789,"pmxs6lupcf00e":69245914808557,"pmxs6lv3owtqv":69245914841325,"pmxs6lvfq55wx":69245914874093,"pmxs6lvtlddrl":69245914906861,"pmxs6lw4pzb05":69245914939629,"pmxs6mb6e1p0w":69245914972397,"pmxs6mbkaon65":69245915005165,"pmxs6mbxpnq86":69245915037933,"pmxs6mcaojq49":69245915070701,"pmxs6mcmpcdfe":69245915103469,"pmxs6mcyqq2jg":69245915136237,"pmxs6mdab60uu":69245915169005,"pmxs6mdlwz2ji":69245915201773,"pmxs6mdwjlckl":69245915234541,"pmxs6mev9cao1":69245915267309,"pmxs6o8yd7oru":69245915300077,"pmxs6o93qkeq0":69245915332845,"pmxs6o99bdueg":69245915365613,"pmxs6o9fupvu8":69245915398381,"pmxs6pwld1n79":69245917757677,"pmxs6pwukpie4":69245917790445,"pmxs6pwzq40tx":69245917823213,"pmxs6px82538r":69245917855981,"pmxs6sape3eti":69245917921517,"pmxs6sa5hvnx2":69245917954285,"pmxs6sadrhebi":69245917987053,"pmxs6sb45h13m":69245918019821,"pmxs6sba5a1d2":69245918052589,"pmxs6ub4tdj8u":69245918085357,"pmxs6uas6qmvk":69245918118125,"pmxs6ubbbn4w9":69245918150893,"pmxs6uc093xih":69245918183661,"pmxs6ubkh8ast":69245918216429,"pmxs6x5j7sd59":69245918281965,"pmxs6x5o4di85":69245918314733,"pmxs6x5w3jy9e":69245918347501,"pmxs6x622cop2":69245918380269,"pmxs6x682tukj":69245918413037,"pmxs6zz5vr25x":69245918478573,"pmxs6zzf1x1ux":69245918511341,"pmxs6zzmj1sj3":69245918544109,"pmxs6zzs2f9y0":69245918576877,"pmxs73qg6zhgl":69245918609645,"pmxs73pzyjz5p":69245918642413,"pmxs73q5160g5":69245918675181,"pmxs73qnkh8li":69245918707949,"pmxs73quxe173":69245918740717,"pmxs75nhtrnml":69245918773485,"pmxs75o3jkrmq":69245918806253,"pmxs75occome6":69245918839021,"pmxs75p7edbj9":69245918871789,"pmxs75ov7w8d5":69245918904557,"pmxs75pddgg9q":69245918937325,"pmxs75q1wxo68":69245918970093,"pmxs75q60zk1b":69245919002861,"pmxs75pt3rw23":69245919035629,"pmxs77ed29uxu":69245919068397,"pmxs77e01fy79":69245919101165,"pmxs77f8ysni2":69245919133933,"pmxs77esb5ls9":69245919166701,"pmxs77exubwt6":69245919199469,"pmxs7bra6qz3q":69245919363309,"pmxs7brhg7oes":69245919396077,"pmxs7bsedfcdn":69245919428845,"pmxs7bs70g9wu":69245919461613,"pmxhz9k1vjtce":69246225514733,"pmxhz9kes85l6":69246225547501,"pmxhz9kqtr1tt":69246225580269,"pmxhz9l2ccbui":69246225613037}};   // pago en Shopify: talla de Billon → variante de Shopify
function shopUrl(lines){if(!SHOP||!lines.length||lines.some(([id,q])=>!id||!(q>0)))return '';const u=new URL(`https://${SHOP.tienda}/cart/${lines.map(([id,q])=>id+':'+q).join(',')}`);u.searchParams.set('ref','korvenoficial.store');return u.href}
// la página ya no pide datos: la bolsa va directo al pago seguro de Shopify (ahí el cliente pone sus datos y elige el envío)
function pagoUrl(){return exLines().length||comboAhorro()?'':shopUrl(BAG.map(i=>[SHOP&&SHOP.v[i.sizeId||i.optId]||0,i.q]))}
function irAPagar(){if(!BAG.length)return openBag();const u=pagoUrl();
  if(u){toast('Abriendo el pago seguro…',0,0,1);px('InitiateCheckout',{content_ids:BAG.map(i=>String(i.id)),content_type:'product',value:bagTotal(),num_items:BAG.reduce((n,i)=>n+i.q,0)});location.href=u;return}
  const t=`Hola Korven \u{1F44B} Quiero hacer este pedido:\n\n`+BAG.map(i=>`• ${i.q} x ${full(byId[i.id])}${lineLabel(i)?' ('+lineLabel(i)+')':''} — ${fmt(linePrice(i)*i.q)}`).join('\n')+exLines().map(l=>`\n• ${l.q} x ${l.ex.nombre} — ${fmt(l.ex.precio*l.q)}`).join('')+(comboAhorro()?`\nPromo: −${fmt(comboAhorro())}`:'')+`\n\nTotal productos: ${fmt(bagTotal())}\nEnvíenme el link de pago, por favor.`;
  window.open(waLink(t),'_blank','noopener')}
function normalize(p,i){
  const est=ESTUDIO[String(p.id)]||[];
  const photos=[...est,...(p.imgs||[]).map(imgUrl).filter(Boolean)];
  const {opt,s:sizeItems}=sizeItemsOf(p);
  const names=sizeItems.map(z=>z.nombre), nums=names.filter(isNum).map(Number);
  const gender=['Mujer','Hombre','Unisex'].includes(p.genero)?p.genero:nums.length&&nums.length===names.length?(Math.max(...nums)<=39?'Mujer':Math.min(...nums)>=40?'Hombre':'Unisex'):'Unisex';
  return {id:String(p.id),brand:titleCase(p.marca)||'Korven',name:bonito(p.nombre),color:p.color||'',price:+p.precio||0,before:(+p.antes>+p.precio&&p.hasta&&Date.parse(p.hasta)>Date.now())?+p.antes:0,until:p.hasta?Date.parse(p.hasta):0,combo:p.combo||null,tag:p.etiqueta||'',desc:p.desc||'',
    photos:photos.length?photos:[LOGO_K],thumb:est[0]||(p.th?imgUrl(p.th):(photos[0]||LOGO_K)),rank:i,agotado:!!p.agotado,proximo:!(p.precio>0),propio:!!p.propio,
    a:p.a||null,opt,sizeItems,sizes:names,nums,gender,shoe:nums.length>0&&nums.every(n=>n>=20&&n<=50)};
}
function applyCatalog(j){CAT_TS=Date.parse(j&&j.actualizado)||0;PRODUCTS=(j.productos||[]).map(normalize).filter(p=>!p.agotado&&!(p.sizeItems.length&&p.sizeItems.every(z=>z.agotado)));   // los agotados no se muestran
  byId=Object.fromEntries(PRODUCTS.map(p=>[p.id,p]));
  EXTRAS=(j.extras||[]).filter(e=>e&&e.id&&e.precio>0);exById=Object.fromEntries(EXTRAS.map(e=>[e.id,e]));CAT_OK=true}
async function fetchCatalog(fresco){const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),9000);
  try{const r=await fetch(`${API}/catalog?seccion=${encodeURIComponent(SECCION)}`,{signal:ctl.signal,cache:fresco?'no-cache':'default'});if(!r.ok)throw 0;const j=await r.json();if(!j||!j.ok||!Array.isArray(j.productos))throw 0;store.set(CAT_KEY,j);return j}
  catch(e){return null}finally{clearTimeout(t)}}
const full=p=>{const n=norm(p.name),b=norm(p.brand),w=n.split(' ')[0];return n.startsWith(b)||n.startsWith('air jordan')||b===w+'s'?p.name:p.brand+' '+p.name};   // «Camisas» + «Camisa…» no se repite
const sizeLabel=p=>{const n=p.nums;return n.length?(Math.min(...n)===Math.max(...n)?String(n[0]):Math.min(...n)+'–'+Math.max(...n)):''};
const enOferta=p=>!!(p.before||p.combo);
const pct=p=>p.before?Math.round((1-p.price/p.before)*100):0;
const comboChip=p=>p.combo?`<i class="c2">${p.combo.n} por ${fmt(p.combo.total)}</i>`:'';
const priceHTML=p=>comboChip(p)+(p.before?`<span class="pn"><b class="sale">${fmt(p.price)}</b><s>${fmt(p.before)}</s></span>`:`<b>${p.proximo?'Muy pronto':fmt(p.price)}</b>`);
const tagOf=p=>p.proximo?['Próximamente','w']:p.agotado?['Agotado','w']:null;   // sin etiquetas de marketing (Nuevo, Más vendido…): el usuario las quitó el 1-nov

/* ---------- guía de tallas ---------- */
const TALLAS={m:[[36,'22.5 – 23.0'],[37,'23.0 – 23.5'],[38,'24.0 – 24.5'],[39,'24.5 – 25.0']],h:[[40,'25.5 – 26.0'],[41,'26.0 – 26.5'],[42,'27.0 – 27.5'],[43,'27.5 – 28.0'],[44,'28.5 – 29.0']]};
function sizeTable(lst){return `<div class="rows">${lst.map(([s,cm],i)=>`<div class="szr"><b>${s}</b><div class="bar"><i style="--i:${i};--s:${(.42+(s-36)*.07).toFixed(2)}"></i></div><span>${cm} cm</span></div>`).join('')}</div>`}
const TIP=`${ICON.ruler.replace('<svg','<svg style="width:18px;height:18px;flex:none;margin-top:2px;color:var(--ink)"')}`;

/* ---------- envíos ---------- */
// Despachamos desde Soledad. Domicilio: Barranquilla y Soledad. Resto del país: transportadora con tarifa por zona.
// Transportadora: tabla oficial publicada por Coordinadora (Mensajería, paquetes hasta 5 kg) + 1% de manejo sobre el valor declarado.
// Fuente: coordinadora.com/envios/tarifas-e-informacion-general (consultada 2026-10-10). Cada par en su caja ≈ 1 kg.
const ENVIO={
  domicilio:{baq:{ciudad:'Barranquilla',precio:10000},sol:{ciudad:'Soledad',precio:12000}},
  transportadora:{local:[9000,9000,12820,16230,16230],regional:[10450,10450,16070,19610,19610],nacional:[17830,17830,25420,29270,29270],especial:[42150,42150,61430,65730,65730]},
  manejo:.01,
  metro:['malambo','puerto colombia','galapa'],
  capitales:['bogota','medellin','cali','bucaramanga','cucuta','pereira','manizales','armenia','ibague','neiva','villavicencio','pasto','popayan','tunja','yopal','florencia','quibdo','bello','envigado','itagui','soacha','palmira','buenaventura','barrancabermeja','floridablanca','girardot','duitama','sogamoso','rionegro','tulua','cartago','zipaquira','chia','facatativa','fusagasuga','dosquebradas','apartado','turbo','caucasia'],
  regional:['malambo','puerto colombia','galapa','baranoa','sabanalarga','santo tomas','palmar de varela','sabanagrande','ponedera','polonuevo','juan de acosta','tubara','usiacuri','luruaco','repelon','campo de la cruz','manati','candelaria','santa lucia','suan','piojo','cartagena','turbaco','arjona','magangue','el carmen de bolivar','santa marta','cienaga','fundacion','el banco','plato','zona bananera','aracataca','valledupar','aguachica','agustin codazzi','bosconia','la jagua de ibirico','monteria','cerete','lorica','sahagun','montelibano','planeta rica','sincelejo','corozal','tolu','covenas','san marcos','riohacha','maicao','uribia','fonseca','san juan del cesar','villanueva','albania'],
  especial:['san andres','providencia','leticia','puerto narino','mitu','inirida','puerto inirida','puerto carreno','san jose del guaviare','la pedrera','nuqui','bahia solano','guapi','timbiqui','lopez de micay','tumaco','mocoa','puerto asis','puerto leguizamo','la macarena','cumaribo'],
  ciudades:['Bogotá','Medellín','Cali','Cartagena','Santa Marta','Valledupar','Montería','Sincelejo','Riohacha','Maicao','Bucaramanga','Cúcuta','Pereira','Manizales','Armenia','Ibagué','Neiva','Villavicencio','Pasto','Popayán','Tunja','Yopal','Florencia','Quibdó','Bello','Envigado','Itagüí','Soacha','Palmira','Buenaventura','Barrancabermeja','Malambo','Puerto Colombia','Galapa','Sabanalarga','Baranoa','Ciénaga','Magangué','Turbaco','Aguachica','Cereté','Lorica','San Andrés','Leticia','Tumaco','Mocoa']};
const SKEY='pu_envio_v1';
let SHIP=store.get(SKEY,{modo:'',ciudad:''});
const normC=t=>norm(t).replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim();
function zonaDe(ciudad){const c=normC(ciudad);if(!c)return '';
  if(/^(barranquilla|soledad)$/.test(c))return 'domicilio';
  if(ENVIO.metro.some(x=>c===x||c.startsWith(x+' ')))return 'local';
  if(ENVIO.especial.some(x=>c===x||c.startsWith(x+' ')))return 'especial';
  if(ENVIO.regional.some(x=>c===x||c.startsWith(x+' ')))return 'regional';
  return 'nacional'}
// Devuelve {ok, costo, tipo, ciudad, etiqueta, estimado}
function envioCalc(pares,sub){if(pares==null){pares=BAG.reduce((a,b)=>a+b.q,0)||1;sub=bagTotal()}
  const d=ENVIO.domicilio[SHIP.modo];
  if(d)return {ok:true,costo:d.precio,tipo:'domicilio',ciudad:d.ciudad,etiqueta:`Domicilio ${d.ciudad}`,estimado:false};
  if(SHIP.modo==='otra'){const z=zonaDe(SHIP.ciudad);
    if(z==='domicilio'){const k=normC(SHIP.ciudad)==='soledad'?'sol':'baq';SHIP.modo=k;SHIP.ciudad='';store.set(SKEY,SHIP);return envioCalc(pares,sub)}
    if(z&&normC(SHIP.ciudad).length>=3){const kg=Math.min(5,Math.max(1,pares));
      const costo=Math.round((ENVIO.transportadora[z][kg-1]+sub*ENVIO.manejo)/100)*100;
      const estimado=z==='nacional'&&!ENVIO.capitales.includes(normC(SHIP.ciudad));
      return {ok:true,costo,tipo:'transportadora',zona:z,ciudad:SHIP.ciudad.trim(),etiqueta:`Transportadora a ${SHIP.ciudad.trim()}`,estimado}}}
  return {ok:false,costo:0}}
// Forma de pago: pago anticipado en todos los envíos (coordinado por WhatsApp)
const payMode=()=>SHIP.modo?'pre':'';   // desde 28-dic-2026 todo es pago anticipado (ya no hay contraentrega)
const WA_FMT=CONFIG.whatsapp.replace(/^57/,'').replace(/(\d{3})(\d{3})(\d{4})/,'$1 $2 $3');
const payShort=()=>({cod:'Pagas al recibir',pre:'Pago anticipado'})[payMode()]||'';
const ZONA_TXT={local:'Área metropolitana',regional:'Región Caribe',nacional:'Envío nacional',especial:'Destino especial'};
function shipHTML(e,title){
  const op=(k,t,sub,pr)=>`<button type="button" class="op${SHIP.modo===k?' on':''}" data-ship="${k}"><i></i><span><b>${t}</b><small>${sub}</small></span><em>${pr}</em></button>`;
  return `<div class="ship${SHIP.modo==='otra'?' otra':''}" data-shipbox>${title?`<h6>${title}</h6>`:''}<div class="opts">
    ${op('baq','Barranquilla','Domicilio',fmt(ENVIO.domicilio.baq.precio))}
    ${op('sol','Soledad','Domicilio',fmt(ENVIO.domicilio.sol.precio))}
    ${op('otra','Otra ciudad','Transportadora','Según destino')}</div>
    <div class="city"><input data-shipc list="shipL" maxlength="60" autocomplete="address-level2" placeholder="Escribe tu ciudad o municipio" value="${esc(SHIP.ciudad||'')}">
    <div class="res" data-shipr>${shipRes(e)}</div></div></div>`}
function shipRes(e){if(SHIP.modo!=='otra')return '';if(!e.ok)return 'Escribe tu ciudad para calcular el envío.';
  return `${ZONA_TXT[e.zona]} por Coordinadora · <b>${e.estimado?'aprox. ':''}${fmt(e.costo)}</b>${e.estimado?'. Te confirmamos el valor exacto por WhatsApp.':'. Incluye el seguro del envío.'} <b>Pago anticipado por transferencia:</b> te enviamos los datos por WhatsApp antes de despachar.`}
function bindShip(root,calc,onChange){const box=$('[data-shipbox]',root);if(!box)return;const ci=$('[data-shipc]',box),res=$('[data-shipr]',box);
  const upd=()=>{const e=calc();res.innerHTML=shipRes(e);$$('[data-ship]',box).forEach(x=>x.classList.toggle('on',x.dataset.ship===SHIP.modo));box.classList.toggle('otra',SHIP.modo==='otra');onChange&&onChange(e)};
  $$('[data-ship]',box).forEach(b=>b.onclick=()=>{SHIP.modo=b.dataset.ship;store.set(SKEY,SHIP);box.classList.remove('bad');
    if(SHIP.modo==='otra'){ci.value=SHIP.ciudad||'';setTimeout(()=>ci.focus(),60)}upd()});
  ci.addEventListener('input',()=>{SHIP.ciudad=ci.value;store.set(SKEY,SHIP);box.classList.remove('bad');upd()})}
document.body.insertAdjacentHTML('beforeend',`<datalist id="shipL">${ENVIO.ciudades.map(c=>`<option value="${c}">`).join('')}</datalist>`);

/* ---------- historial: atrás del celular cierra la capa abierta ---------- */
const UI={pv:null,bag:false,fs:false,mn:false,tf:false};
function urlFor(s){const u=new URL(location.href);if(s.pv)u.searchParams.set('p',s.pv);else u.searchParams.delete('p');return u.pathname+u.search+u.hash}
function go(patch,replace){const s={...(history.state||{}),...patch};Object.keys(s).forEach(k=>{if(s[k]==null||s[k]===false)delete s[k]});
  (replace?history.replaceState:history.pushState).call(history,s,'',urlFor(s));sync(s)}
function closeLayer(flag){const s=history.state||{};if(s[flag]&&s.__pushed&&s.__pushed.includes(flag)){history.back();return}
  const n={...s};delete n[flag];history.replaceState(n,'',urlFor(n));sync(n)}
function openLayer(patch){const s={...(history.state||{}),...patch};s.__pushed=[...((history.state||{}).__pushed||[]),...Object.keys(patch)];history.pushState(s,'',urlFor(s));sync(s)}
addEventListener('popstate',e=>sync(e.state||{}));
let afterClose=null;   // acción pendiente para cuando ya no quede ninguna capa abierta (p. ej. ir a una categoría desde el menú)
let catPend=null;      // catálogo nuevo que llegó mientras la bolsa, los filtros o «Encuentra tu talla» estaban abiertos
function sync(s){
  if(s.pv){if(UI.pv!==s.pv)showProduct(s.pv)}else if(UI.pv)hideProduct();
  if(s.bag&&!UI.bag)showBag();else if(!s.bag&&UI.bag)hideBag();
  if(s.fs&&!UI.fs)showFS();else if(!s.fs&&UI.fs)hideFS();
  if(s.mn&&!UI.mn)showMenu();else if(!s.mn&&UI.mn)hideMenu();
  if(s.tf&&!UI.tf)showTF();else if(!s.tf&&UI.tf)hideTF();
  const any=!!(s.pv||s.bag||s.fs||s.mn||s.tf);any?lockBody():unlockBody();$('#ov').classList.toggle('on',!!(s.bag||s.fs||s.mn||s.tf));onScroll();
  if(!any&&afterClose){const f=afterClose;afterClose=null;setTimeout(f,40)}
  if(catPend&&!(s.bag||s.fs||s.tf)){const j=catPend;catPend=null;setTimeout(()=>{if((Date.parse(j.actualizado)||0)>CAT_TS)aplicarVivo(j)},80)}}
let lockY=0;
function lockBody(){if(document.body.classList.contains('lock'))return;lockY=scrollY;document.body.style.top=-lockY+'px';document.body.classList.add('lock')}
function unlockBody(){if(!document.body.classList.contains('lock'))return;document.body.classList.remove('lock');document.body.style.top='';const h=document.documentElement;h.style.scrollBehavior='auto';scrollTo(0,lockY);h.style.scrollBehavior=''}
$('#ov').onclick=()=>{if(UI.tf)closeLayer('tf');else if(UI.fs)closeLayer('fs');else if(UI.bag)closeLayer('bag');else if(UI.mn)closeLayer('mn')};
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if($('#lb').classList.contains('on'))return $('#lb').classList.remove('on');if(UI.tf)closeLayer('tf');else if(UI.fs)closeLayer('fs');else if(UI.bag)closeLayer('bag');else if(UI.mn)closeLayer('mn');else if(UI.pv)closeLayer('pv')});

/* ---------- catálogo: filtros ---------- */
const PRANGES=[['all','Todos los precios',()=>true],['a','Hasta $120.000',n=>n<=120000],['b','$120.000 a $150.000',n=>n>120000&&n<=150000],['c','Más de $150.000',n=>n>150000]];
const SORTS=[['feat','Destacados'],['asc','Precio: menor a mayor'],['desc','Precio: mayor a menor'],['az','Nombre: A – Z']];
const F={g:'all',b:'all',pr:'all',s:'feat',q:'',o:false,t:''};
// ¿el modelo tiene disponible esta talla? (para «Mi talla» y el filtro de tallas)
const hasSize=(p,t)=>!p.proximo&&!p.agotado&&p.sizeItems.some(z=>String(z.nombre)===String(t)&&!z.agotado);
const tallasDisp=()=>[...new Set(PRODUCTS.filter(p=>p.shoe&&!p.agotado&&!p.proximo).flatMap(p=>p.sizeItems.filter(z=>!z.agotado).map(z=>String(z.nombre))))].sort((a,b)=>a-b);
const brands=()=>{const c={};PRODUCTS.forEach(p=>c[p.brand]=(c[p.brand]||0)+1);return Object.entries(c).sort((a,b)=>b[1]-a[1])};
function filtered(){const q=norm(F.q).trim(),pr=PRANGES.find(x=>x[0]===F.pr)[2];
  let l=PRODUCTS.filter(p=>(!F.o||enOferta(p))&&(!F.t||hasSize(p,F.t))&&(F.g==='all'||p.gender===F.g||p.gender==='Unisex')&&(F.b==='all'||p.brand===F.b)&&(F.pr==='all'||(!p.proximo&&pr(p.price)))&&(!q||q.split(/\s+/).every(w=>norm(`${p.brand} ${p.name} ${p.color} ${p.tag} ${p.gender}`).includes(w))));
  if(F.s==='asc')l.sort((a,b)=>(a.proximo-b.proximo)||a.price-b.price||a.rank-b.rank);else if(F.s==='desc')l.sort((a,b)=>(a.proximo-b.proximo)||b.price-a.price||a.rank-b.rank);else if(F.s==='az')l.sort((a,b)=>full(a).localeCompare(full(b)));
  else l.sort((a,b)=>(a.proximo-b.proximo)||(a.agotado-b.agotado)||(enOferta(b)-enOferta(a))||(b.propio-a.propio)||a.rank-b.rank);
  return l}
function activeCount(){return (F.o?1:0)+(F.b!=='all')+(F.pr!=='all')+(F.s!=='feat')+(F.g!=='all')+(F.q?1:0)+(F.t?1:0)}
function renderChips(){const el=$('#chips');
  const g=[['all','Todos'],['Hombre','Hombre'],['Mujer','Mujer']].map(([v,l])=>`<button class="chip${F.g===v?' on':''}" data-k="g" data-v="${v}">${l}</button>`).join('');
  const b=brands().slice(0,12).map(([n,c])=>`<button class="chip${F.b===n?' on':''}" data-k="b" data-v="${esc(n)}">${esc(n)}<sup>${c}</sup></button>`).join('');
  const nOf=PRODUCTS.filter(enOferta).length;
  const of=nOf?`<button class="chip of${F.o?' on':''}" data-k="o" data-v="1">Ofertas<sup>${nOf}</sup></button>`:'';
  const tl=F.t?`<button class="chip on" data-k="t" data-v="" aria-label="Quitar talla ${esc(F.t)}">Talla ${esc(F.t)}<i>✕</i></button>`:(PRODUCTS.some(p=>p.shoe)?`<button class="chip tl" data-k="tf">${ICON.ruler}Mi talla</button>`:'');
  el.innerHTML=of+g+tl+'<span class="chip sp">·</span>'+b;
  el.onclick=e=>{const c=e.target.closest('.chip');if(!c||!c.dataset.k)return;const k=c.dataset.k,v=c.dataset.v;if(k==='tf'){openTF(null);return}
    if(k==='o')F.o=!F.o;else if(k==='t')F.t='';else F[k]=(k==='b'&&F.b===v)?'all':v;renderChips();renderGrid(true);
    if(k==='b'&&F.b!=='all')requestAnimationFrame(()=>$(`.chip[data-k="b"].on`,el)?.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'}))};
  const k=activeCount()-(F.g!=='all')-(F.q?1:0)-(F.o?1:0),kk=$('#fK');kk.textContent=k;kk.classList.toggle('on',k>0);
  $('#clr').hidden=!activeCount();
  const ss=$('#sortSel');if(ss){if(!ss.options.length)ss.innerHTML=SORTS.map(([v,l])=>`<option value="${v}">${l}</option>`).join('');ss.value=F.s}
  $$('#mRow .mk').forEach(m=>m.classList.toggle('on',m.dataset.go==='b:'+F.b))}
$('#sortSel').onchange=e=>{F.s=e.target.value;renderChips();renderGrid(true)};
function renderFS(){const opt=(k,v,l,n)=>`<button class="chip${F[k]===v?' on':''}" data-k="${k}" data-v="${esc(v)}">${esc(l)}${n!=null?`<sup>${n}</sup>`:''}</button>`;
  $('#fsB').innerHTML=`<div><h6>Ordenar por</h6><div class="wrapc">${SORTS.map(([v,l])=>opt('s',v,l)).join('')}</div></div>
   <div><h6>Para</h6><div class="wrapc">${[['all','Todos'],['Hombre','Hombre'],['Mujer','Mujer']].map(([v,l])=>opt('g',v,l)).join('')}</div></div>
   <div><h6>Precio</h6><div class="wrapc">${PRANGES.map(([v,l])=>opt('pr',v,l)).join('')}</div></div>
   <div><h6>Marca</h6><div class="wrapc">${opt('b','all','Todas')}${brands().map(([n,c])=>opt('b',n,n,c)).join('')}</div></div>
   ${tallasDisp().length?`<div><h6>Tu talla</h6><div class="wrapc">${opt('t','','Todas')}${tallasDisp().map(s=>opt('t',s,s)).join('')}</div></div>`:''}`;
  $('#fsGo').textContent=`Ver ${filtered().length} modelos`}
$('#fsB').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;F[c.dataset.k]=c.dataset.v;renderFS()};
$('#fsClr').onclick=()=>{Object.assign(F,{g:'all',b:'all',pr:'all',s:'feat',t:''});renderFS()};
let fsScroll=false;
$('#fsGo').onclick=()=>{fsScroll=true;closeLayer('fs')};
$('#fsX').onclick=()=>closeLayer('fs');
$('#fBtn').onclick=()=>{renderFS();openLayer({fs:true})};
function showFS(){UI.fs=true;$('#fs').classList.add('on')}
function hideFS(){UI.fs=false;$('#fs').classList.remove('on');renderChips();renderGrid(false);if(fsScroll){fsScroll=false;setTimeout(scrollToGrid,60)}}
$('#clr').onclick=()=>{Object.assign(F,{g:'all',b:'all',pr:'all',s:'feat',q:'',o:false,t:''});['#qM','#qD','#qN'].forEach(s=>$(s).value='');renderChips();renderGrid(true)};
(function(){let t;const on=e=>{clearTimeout(t);const v=e.target.value,src=e.target;t=setTimeout(()=>{F.q=v;['#qM','#qD','#qN'].forEach(s=>{const i=$(s);if(i!==src)i.value=v});renderChips();renderGrid(true);
    if(src.id==='qN'&&$('#grid').getBoundingClientRect().top>innerHeight*.75)scrollToGrid()},220)};$('#qM').oninput=on;$('#qD').oninput=on;$('#qN').oninput=on;
  const openS=()=>{const s=$('#srchM');s.classList.add('on');setTimeout(()=>$('#qM').focus(),50)};
  $('#tbSearch').onclick=()=>{const s=$('#srchM');if(s.classList.contains('on')&&!$('#qM').value){s.classList.remove('on')}else openS()};
  $('#srchBtn').onclick=()=>{scrollToGrid();setTimeout(()=>{if(MOB())openS();else $('#qD').focus()},450)};
  [$('#qM'),$('#qD'),$('#qN')].forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.target.blur();scrollToGrid()}}))})();
function scrollToGrid(){const y=$('#cnt').getBoundingClientRect().top+scrollY-$('#nav').offsetHeight-$('#catalogo .toolbar').offsetHeight-6;if(Math.abs(scrollY-y)>4)scrollTo({top:Math.max(0,y),behavior:RM?'auto':'smooth'})}

/* ---------- catálogo: tarjetas ---------- */
const PAGE=24;let LIST=[],SHOWN=0;
const CM=`<span class="cm">${ICON.cash.replace('stroke-width="1.7"','stroke-width="2"')}Envío a toda Colombia</span>`;
function cardHTML(p,i){const t=tagOf(p);const sz=sizeLabel(p);const ok=!p.proximo&&!p.agotado;
  return `<article class="pc" data-id="${esc(p.id)}" style="--d:${(i%4)*60}ms"><a href="?p=${encodeURIComponent(p.id)}" aria-label="${esc(full(p))}">
    <div class="media"><div class="badges">${p.before?`<span class="rib">−${pct(p)}%</span>`:''}${t?`<span class="badge ${t[1]}">${esc(t[0])}</span>`:''}</div>
      <img src="${esc(p.thumb)}" alt="${esc(full(p)+(p.color?' '+p.color:''))}" loading="lazy" decoding="async"></div>
    <div class="info"><h3>${esc(p.name)}</h3>
      <div class="pr">${priceHTML(p)}</div>
      <div class="pb${ok?'':' na'}"><u>${p.proximo?'Muy pronto':p.agotado?'Agotado':p.sizeItems.length?'Elegir talla':'Ver detalles'}</u>${sz&&ok?`<span class="sz">Tallas ${sz}</span>`:''}</div></div></a></article>`}
const gridIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');gridIO.unobserve(e.target)}}),{rootMargin:'0px 0px -4% 0px',threshold:.04});
function skeleton(n){return Array.from({length:n},()=>`<div class="pc in skel"><div class="media"></div><div class="ln s"></div><div class="ln"></div></div>`).join('')}
function renderGrid(anim){const g=$('#grid');
  if(!CAT_OK){g.innerHTML=skeleton(MOB()?6:8);return}
  if(!PRODUCTS.length){g.innerHTML=catError();bindCatError();$('#cnt').textContent='';return}
  LIST=filtered();SHOWN=0;catTitle();
  $('#cnt').innerHTML=LIST.length?`<span><b>${LIST.length}</b> ${LIST.length===1?'modelo':'modelos'}${F.b!=='all'?' de '+esc(F.b):''}</span>`:'';
  const draw=()=>{g.innerHTML='';if(!LIST.length){g.innerHTML=`<div class="empty"><b>Sin resultados</b>Prueba con otra marca o borra la búsqueda.<br><button class="btn btn-o" id="emClr">Ver todos los modelos</button></div>`;$('#emClr').onclick=()=>$('#clr').click();$('#moreBtn').hidden=true;return}appendPage()};
  if(anim&&!RM){g.style.transition='opacity .22s';g.style.opacity='0';setTimeout(()=>{draw();g.style.opacity='1'},200)}else draw()}
function catTitle(){const parts=[F.o?'Ofertas':'',F.g!=='all'?F.g:'',F.b!=='all'?F.b:'',F.t?'Talla '+F.t:''].filter(Boolean);
  $('#catT').textContent=parts.length?parts.join(' · '):F.q?'Resultados':'Todos los modelos'}
function appendPage(){const g=$('#grid');const sl=LIST.slice(SHOWN,SHOWN+PAGE);g.insertAdjacentHTML('beforeend',sl.map((p,i)=>cardHTML(p,i)).join(''));
  $$('.pc:not(.in)',g).forEach(c=>gridIO.observe(c));SHOWN+=sl.length;const left=LIST.length-SHOWN;const mb=$('#moreBtn');mb.hidden=left<=0;mb.textContent=`Ver más (${left})`}
$('#moreBtn').onclick=appendPage;
// carga automática hasta 72 modelos; después, botón «Ver más» para poder llegar a las preguntas y al pie
new IntersectionObserver(es=>{if(es[0].isIntersecting&&CAT_OK&&SHOWN<LIST.length&&SHOWN<72)appendPage()},{rootMargin:'0px 0px 900px 0px'}).observe($('#sent'));
document.addEventListener('load',e=>{if(e.target.tagName==='IMG')e.target.classList.add('ok')},true);
document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&!i.dataset.fb){i.dataset.fb=1;i.src=LOGO_K;i.style.objectFit='contain';i.style.padding='30%'}},true);
function cardClick(e){const a=e.target.closest('.pc a');if(!a||e.metaKey||e.ctrlKey)return;e.preventDefault();const c=a.closest('.pc');openProduct(c.dataset.id,$('img',c))}
$('#grid').addEventListener('click',cardClick);
function catError(){return `<div class="err-cat"><b>No pudimos cargar los modelos</b>Revisa tu conexión e intenta de nuevo, o pídelos por WhatsApp.<div class="ctas"><button class="btn btn-w" id="reCat">Reintentar</button><a class="btn btn-o" target="_blank" rel="noopener" href="${waLink('Hola Korven \u{1F44B} Quiero ver los modelos disponibles.')}">WhatsApp</a></div></div>`}
function bindCatError(){const b=$('#reCat');if(b)b.onclick=async()=>{b.disabled=true;b.textContent='Cargando…';const j=await fetchCatalog();if(j){applyCatalog(j);refreshAll()}else{b.disabled=false;b.textContent='Reintentar'}}}

/* ---------- página de producto ---------- */
let curP=null,sel={};
const PX='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';   // imagen vacía: la foto real se pone cuando termina de bajar
const priceOf=(p,vr)=>vr&&vr.precio?vr.precio:p.price;
function sizeGroups(p){const it=p.sizeItems;
  if(it.some(z=>z.g)){const gs=[];['Mujer','Hombre'].forEach(n=>{const a=it.filter(z=>z.g===n);if(a.length)gs.push([n,a])});const o=it.filter(z=>!z.g);if(o.length)gs.push([gs.length?'Otras tallas':'Talla',o]);return gs}
  const num=it.filter(z=>isNum(z.nombre)),oth=it.filter(z=>!isNum(z.nombre));
  const kid=num.filter(z=>+z.nombre<=35),lo=num.filter(z=>+z.nombre>=36&&+z.nombre<=39),hi=num.filter(z=>+z.nombre>=40);
  const rng=a=>a.length>1?`${a[0].nombre} – ${a.at(-1).nombre}`:a[0].nombre;
  const g=[];if(kid.length)g.push(['Niños · '+rng(kid),kid]);if(lo.length)g.push([(hi.length?'Mujer · ':'')+rng(lo),lo]);if(hi.length)g.push([(lo.length?'Hombre · ':'')+rng(hi),hi]);if(oth.length)g.push([num.length?'Otras':'Talla',oth]);
  return g}
function related(p){const r=PRODUCTS.filter(x=>x.id!==p.id&&!x.proximo&&!x.agotado);
  const sc=x=>(x.brand===p.brand?3:0)+(x.gender===p.gender||x.gender==='Unisex'?1:0)+(Math.abs(x.price-p.price)<=20000?1:0)+(x.propio?.5:0);
  return r.map(x=>[sc(x),x]).sort((a,b)=>b[0]-a[0]||a[1].rank-b[1].rank).slice(0,8).map(x=>x[1])}
// otros colores del mismo modelo: misma marca y nombre casi igual (Numeris Blanco Blue / Numeris Blanco Negro, Super Star / SuperStar Panda)
function siblings(p){const key=x=>{let n=norm(x.name).replace(/[^a-z0-9]/g,'');const b=norm(x.brand).replace(/[^a-z0-9]/g,'');return b&&n.startsWith(b)&&n.length>b.length?n.slice(b.length):n};
  const k=key(p);if(k.length<5)return [];
  return PRODUCTS.filter(x=>{if(x.id===p.id||x.proximo||x.brand!==p.brand)return false;const y=key(x);let i=0;while(i<k.length&&i<y.length&&k[i]===y[i])i++;return i>=6}).slice(0,7)}
const cap=t=>{t=String(t||'').trim();return t===t.toUpperCase()?bonito(t):t.charAt(0).toUpperCase()+t.slice(1)};
// puntos con ✓ de la ficha: frases de la descripción + color + tallas disponibles
function factsOf(p){const f=[];
  String(p.desc||'').split(/\n+/).flatMap(l=>l.match(/[^.!?]+[.!?]*/g)||[]).map(s=>s.trim()).filter(s=>s.length>2).slice(0,3).forEach(s=>f.push(s));
  if(p.color)f.push('Color: '+cap(p.color));
  const av=p.sizeItems.filter(z=>!z.agotado).map(z=>z.nombre);
  if(av.length)f.push((p.shoe?'Tallas disponibles: ':'Disponible en: ')+av.join(', '));
  return f}
// escasez real: solo aparece si ya se agotaron tallas y quedan 3 o menos
const pocas=p=>{const t=p.sizeItems.length,a=p.sizeItems.filter(z=>!z.agotado).length;return t>3&&a>0&&a<=3?`<div class="pocas"><i></i>${a===1?'¡Queda solo 1 talla disponible!':`Quedan solo ${a} tallas disponibles`}</div>`:''};
const ctaHTML=()=>'Comprar ahora';
const needTxt=p=>p.sizeItems.length?'Elige tu talla':(p.opt||p.a)?'Elige una opción':'';
function productHTML(p){const t=tagOf(p);const groups=p.sizeItems.length?sizeGroups(p):[];
  const grp=(key,lab,arr)=>`<div>${lab?`<small>${esc(lab)}</small>`:''}<div class="sbtns">${arr.map(z=>`<button type="button" class="sbtn" data-g="${key}" data-id="${esc(z.id)}" ${z.agotado?'disabled aria-disabled="true"':''}>${esc(z.nombre)}</button>`).join('')}</div></div>`;
  let opts='';if(groups.length)opts+=groups.map(([l,a])=>grp('size',groups.length>1?l:'',a)).join('');if(p.opt)opts+=grp('opt',p.opt.tipo,p.opt.items);if(p.a)opts+=grp('vr',p.a.tipo||'Opción',p.a.items);
  const need=p.sizeItems.length?'tu talla':'una opción';const ok=!p.proximo&&!p.agotado;const n=p.photos.length;
  const e1=envioCalc(1,p.price);const sib=siblings(p);const facts=factsOf(p);
  const first=ctaHTML(p,null);
  return `<div class="pv-top"><button class="back" id="pvBack" aria-label="Volver al catálogo">${ICON.back}<span>Volver</span></button><span class="sp1"></span><a class="pvlogo" href="./" id="pvLogo" aria-label="Korven inicio"><img src="${LOGO_K}" alt=""><span class="w">KORVEN</span></a>
      <button class="ib" id="pvShare" aria-label="Compartir">${ICON.share}</button><button class="ib bagb" id="pvBag" aria-label="Abrir bolsa">${ICON.bag}<span class="n bagN"></span></button></div>
    <div class="pv-in">
      <div class="pg"><div class="pg-main"><div class="pg-sl" id="pgSl">${p.photos.map((s,i)=>`<img src="${esc(i?PX:p.thumb)}" alt="${esc(full(p))} — foto ${i+1}" ${i?'':`fetchpriority="high" id="pgFirst" style="background-image:url('${esc(p.thumb)}')"`}>`).join('')}</div>
        ${n>1?`<span class="pg-ct" id="pgCt">1 / ${n}</span><button class="pg-nav p" aria-label="Foto anterior">${ICON.l}</button><button class="pg-nav n" aria-label="Foto siguiente">${ICON.r}</button>`:''}
        <button class="pg-zoom" id="pgZoom" aria-label="Ampliar foto">${ICON.zoom}</button></div>
        ${n>1?`<div class="pg-th">${p.photos.map((s,i)=>`<button data-i="${i}" class="${i?'':'on'}" aria-label="Foto ${i+1}"><img src="${esc(i?PX:p.thumb)}" alt=""></button>`).join('')}</div>`:''}</div>
      <div class="pi"><div class="pcard">
        <div>${t?`<div class="bdg"><span class="badge ${t[1]}">${esc(t[0])}</span></div>`:''}
          <h1>${esc(p.name)}</h1></div>
        <div><div class="pz"><b id="pPrice"${p.before?' class="sale"':''}>${p.proximo?'Muy pronto':fmt(p.price)}</b>${p.before?`<s>${fmt(p.before)}</s><em class="save">Ahorras ${fmt(p.before-p.price)}</em>`:''}</div>
          ${ok?'<div class="pcod" id="pCodL"></div>':''}</div>
        ${p.combo&&ok?`<div class="combo-tip">Llévate <b>${p.combo.n} por ${fmt(p.combo.total)}</b> · ahorras ${fmt(p.price*p.combo.n-p.combo.total)}. Agrega ${p.combo.n} pares a tu bolsa.</div>`:''}
        ${p.before?`<div class="cdl"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>La oferta termina en <b data-cd="${p.until}"></b></div>`:''}
        ${sib.length?`<div class="sib"><small>Otros colores <b>${sib.length+1}</b></small><div class="sibs">${[p,...sib].map(x=>`<button type="button" data-pid="${esc(x.id)}" class="${x===p?'on':''}${x.agotado?' ag':''}" aria-label="${esc(full(x))}${x.agotado?' (agotado)':''}" title="${esc(x.name)}${x.agotado?' · agotado':''}"><img src="${esc(x.thumb)}" alt="" loading="lazy"></button>`).join('')}</div></div>`:''}
        ${opts&&ok?`<div id="pSzW">${pocas(p)}<div class="lab"><span>${p.sizeItems.length?'Talla':'Opción'}: <b id="pSzN">${needTxt(p)}</b></span>${p.sizeItems.length&&p.shoe?`<button type="button" id="pGuide">${ICON.ruler}Guía de tallas</button>`:''}</div><div class="sgrp" id="pSz">${opts}<span class="hint">Selecciona ${need} para continuar</span></div></div>`:''}
        ${ok?`<div class="pacts" id="pActs"><div class="qty" id="pQty"><button type="button" data-q="-1" aria-label="Menos">−</button><span>1</span><button type="button" data-q="1" aria-label="Más">+</button></div><button class="btn btn-g" id="pBuy">${first}</button><button class="btn btn-o" id="pAdd">${ICON.bagPlus}Agregar a la bolsa</button></div>
          <div class="pagos"><small>Paga con tarjeta o a cuotas con Addi y Sistecrédito</small><div>${PAGOS.map(([t,u])=>`<img src="${u}" alt="${t}" width="38" height="24">`).join('')}</div></div>
          <ul class="trust"><li>${ICON.cash}<span><b>Paga como quieras</b>Tarjeta, PSE, Nequi o a cuotas con Addi y Sistecrédito</span></li><li>${ICON.truck}<span><b>Envío de $12.000</b>A cualquier ciudad de Colombia</span></li><li>${ICON.chat}<span><b>Pago 100 % seguro</b>En nuestra página de pago</span></li></ul>`
          :`<div class="cod">${ICON.chat}<span>${p.proximo?'<b>Este modelo llega pronto.</b> Escríbenos y te avisamos apenas esté disponible.':'<b>Agotado por ahora.</b> Escríbenos y te avisamos cuando vuelva.'}</span></div>`}
        ${facts.length?`<ul class="facts">${facts.map(f=>`<li>${ICON.check}<span>${esc(f)}</span></li>`).join('')}</ul>`:''}
        <a class="ask" target="_blank" rel="noopener" href="${waLink(`Hola Korven \u{1F44B} Tengo una pregunta sobre ${full(p)}${p.color?' ('+p.color+')':''}: ${CONFIG.sitio}/?p=${encodeURIComponent(p.id)}`)}">${ICON.wa}<span>¿Dudas con este modelo? <u>Pregúntanos por WhatsApp</u></span></a>
        <div class="accs">
          <details class="acc"><summary>Detalles del producto<i>${ICON.plus}</i></summary><div class="ab"><dl class="dtl"><dt>Marca</dt><dd>${esc(p.brand)}</dd><dt>Modelo</dt><dd>${esc(p.name)}</dd>${p.color?`<dt>Color</dt><dd>${esc(cap(p.color))}</dd>`:''}${p.shoe?`<dt>Para</dt><dd>${p.gender==='Unisex'?'Mujer y hombre':esc(p.gender)}</dd>`:''}${p.sizes.length?`<dt>Tallas</dt><dd>${esc(p.sizes.join(', '))}</dd>`:''}</dl>${p.desc?`<p style="margin-top:12px">${esc(p.desc)}</p>`:''}</div></details>
          ${ok?`<details class="acc" id="pShipAcc"><summary>Envíos y entrega<i>${ICON.plus}</i></summary><div class="ab"><b>Envío fijo de $12.000</b> a cualquier ciudad de Colombia. Despachamos desde Soledad, Atlántico, apenas se confirma tu pago.</div></details>`:''}
          <details class="acc"><summary>Cómo funciona el pedido<i>${ICON.plus}</i></summary><div class="ab"><div class="mini-steps"><div><i>1</i>Elige tu talla y toca «Comprar ahora»</div><div><i>2</i>En el pago seguro pones tu dirección y eliges el envío</div><div><i>3</i>Pagas y despachamos apenas se confirma</div></div></div></details>
          <details class="acc"><summary>Pagos<i>${ICON.plus}</i></summary><div class="ab">Pagas antes del envío con tarjeta, PSE, Nequi, Bancolombia o a cuotas con Addi y Sistecrédito, en nuestra página de pago seguro. Nunca te pediremos dinero por chat.</div></details>
          ${p.shoe?`<details class="acc" id="pGuideAcc"><summary>Tabla de tallas<i>${ICON.plus}</i></summary><div class="ab">${p.nums.some(n=>n<=39)?`<b>Mujer · 36 a 39</b>${sizeTable(TALLAS.m)}<br>`:''}${p.nums.some(n=>n>=40)?`<b>Hombre · 40 a 44</b>${sizeTable(TALLAS.h)}`:''}<div class="tip">${TIP}<span>Mide tu pie de talón a punta. Si quedas entre dos tallas, elige la mayor.</span></div></div></details>`:''}
        </div>
      </div></div>
    </div>
    <section class="rel" id="pRel"></section>
    ${ok?`<div class="pv-bar"><div class="pp"><b id="pPrice3"${p.before?' class="sale"':''}>${fmt(p.price)}</b><small id="pPay3">${p.before?"Antes "+fmt(p.before):""}</small></div><button class="ib" id="pAdd2" aria-label="Agregar a la bolsa">${ICON.bagPlus}</button><button class="btn btn-g" id="pBuy2">${first}</button></div>`:''}`}
let pendingPV=null;
function openProduct(id,fromImg){if(!byId[id]){if(!CAT_OK){pendingPV=id;return}return}
  if(fromImg&&document.startViewTransition&&!RM&&!UI.pv){
    fromImg.style.viewTransitionName='pimg';const pv=$('#pv');pv.classList.add('nt');
    const t=document.startViewTransition(()=>{fromImg.style.viewTransitionName='';openLayer({pv:id});const f=$('#pgFirst');if(f)f.style.viewTransitionName='pimg'});
    t.finished.finally(()=>{const f=$('#pgFirst');if(f)f.style.viewTransitionName='';pv.classList.remove('nt')});return}
  openLayer({pv:id})}
let pvIO=null;
function showProduct(id){const p=byId[id];if(!p){if(!CAT_OK){pendingPV=id;return}closeLayer('pv');return}curP=p;UI.pv=id;sel={size:null,opt:null,vr:null,q:1};px('ViewContent',{content_ids:[String(p.id)],content_type:'product',content_name:p.brand+' '+p.name,value:p.price});
  const pv=$('#pv');pv.innerHTML=productHTML(p);pv.scrollTop=0;pv.classList.remove('sc','bar');
  void pv.offsetWidth;pv.classList.add('on');
  $('#pvBack').onclick=()=>closeLayer('pv');$('#pvLogo').onclick=e=>{e.preventDefault();irAlInicio()};$('#pvBag').onclick=()=>openBag();
  $('#pvShare').onclick=()=>shareProduct(p);
  const sl=$('#pgSl'),n=p.photos.length;
  // fotos en orden: miniatura → foto 1 grande → las demás de a una (en el celular, solo la siguiente a la que se está viendo).
  // Antes bajaban todas a la vez (hasta 5 MB) y la primera tardaba muchísimo en datos móviles.
  const slides=$$('img',sl),minis=$$('.pg-th img',pv),pedida=[];
  const traer=i=>i<0||i>=n?Promise.resolve():pedida[i]=pedida[i]||new Promise(ok=>{const im=new Image();im.onload=()=>{slides[i].src=im.src;if(i&&minis[i])minis[i].src=im.src;ok()};im.onerror=()=>{if(i)slides[i].src=p.photos[i];ok()};im.src=p.photos[i]});
  (async()=>{for(let i=0;i<(MOB()?2:n);i++){await traer(i);if(curP!==p)return}})();
  let cur=0;
  if(n>1){const th=$$('.pg-th button',pv),ct=$('#pgCt');
    const upd=()=>{const i=Math.round(sl.scrollLeft/sl.clientWidth);if(i===cur)return;cur=i;traer(i);traer(i+1);th.forEach((b,k)=>b.classList.toggle('on',k===i));if(ct)ct.textContent=`${i+1} / ${n}`;
      const tb=th[i],row=tb&&tb.parentElement;if(tb&&row&&row.scrollWidth>row.clientWidth)row.scrollTo({left:tb.offsetLeft-row.clientWidth/2+tb.offsetWidth/2,behavior:RM?'auto':'smooth'})};
    sl.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});
    const to=i=>sl.scrollTo({left:((i+n)%n)*sl.clientWidth,behavior:RM?'auto':'smooth'});
    $('.pg-nav.p',pv).onclick=()=>to(cur-1);$('.pg-nav.n',pv).onclick=()=>to(cur+1);th.forEach(b=>b.onclick=()=>to(+b.dataset.i))}
  const zoom=k=>{$('#lb img').src=p.photos[k]||p.photos[0];$('#lb').classList.add('on')};
  sl.onclick=e=>{const k=slides.indexOf(e.target);if(k>=0)zoom(k)};
  $('#pgZoom').onclick=()=>zoom(cur);
  pv.onscroll=()=>pv.classList.toggle('sc',pv.scrollTop>(MOB()?innerWidth*.8:120));
  // barra fija del celular: solo aparece cuando los botones de la ficha no se ven (como en las tiendas grandes)
  if(pvIO){pvIO.disconnect();pvIO=null}
  const acts=$('#pActs');if(acts&&'IntersectionObserver' in window){pvIO=new IntersectionObserver(([en])=>pv.classList.toggle('bar',!en.isIntersecting),{root:pv});pvIO.observe(acts)}else pv.classList.add('bar');
  const lists={size:p.sizeItems,opt:p.opt?p.opt.items:[],vr:p.a?p.a.items:[]};
  const missing=()=>(p.sizeItems.length&&!sel.size)||(p.opt&&!sel.opt)||(p.a&&!sel.vr);
  // el botón siempre dice «Comprar ahora»; la línea de abajo guía (elige talla → talla elegida)
  const updCTA=()=>{const m=missing(),lab=m?ctaHTML(p,null):ctaHTML(p,sel.size?sel.size.nombre:sel.opt?sel.opt.nombre:sel.vr?sel.vr.nombre:'');['#pBuy','#pBuy2'].forEach(s=>{const b=$(s);if(b)b.innerHTML=lab});
    const nn=$('#pSzN');if(nn)nn.textContent=sel.size?sel.size.nombre:sel.opt?sel.opt.nombre:needTxt(p)};
  $$('#pSz .sbtn').forEach(b=>b.onclick=()=>{const g=b.dataset.g;sel[g]=lists[g].find(z=>z.id===b.dataset.id)||null;
    $$(`#pSz .sbtn[data-g="${g}"]`).forEach(x=>x.classList.toggle('on',x===b));$('#pSz').classList.remove('bad');
    const pr=fmt(priceOf(p,sel.vr));['#pPrice','#pPrice3'].forEach(s=>{const el=$(s);if(el)el.textContent=pr});payUI(priceOf(p,sel.vr));updCTA()});
  const need=()=>{const g=$('#pSz');if(!g)return;g.classList.remove('bad');void g.offsetWidth;g.classList.add('bad');$('#pSzW').scrollIntoView({block:'center',behavior:RM?'auto':'smooth'});toast(p.sizeItems.length?'Elige tu talla para continuar':'Elige una opción para continuar',0,0,1)};
  const add=buy=>{if(missing())return need();addToBag(p,sel,$('#pgFirst')||$('#pgSl img'),buy)};
  ['#pAdd','#pAdd2'].forEach(s=>{const b=$(s);if(b)b.onclick=()=>add(false)});['#pBuy','#pBuy2'].forEach(s=>{const b=$(s);if(b)b.onclick=()=>add(true)});
  const qy=$('#pQty');if(qy)qy.onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;sel.q=Math.max(1,Math.min(9,(sel.q||1)+ +b.dataset.q));$('span',qy).textContent=sel.q};
  const gd=$('#pGuide');if(gd)gd.onclick=()=>openTF(p);
  $$('.sibs button',pv).forEach(b=>b.onclick=()=>{if(b.dataset.pid!==p.id)openLayer({pv:b.dataset.pid})});
  const pay=()=>payUI(priceOf(p,sel.vr));pay();
  if($('[data-shipbox]',pv))bindShip(pv,()=>envioCalc(1,priceOf(p,sel.vr)),pay);
  const rel=related(p);const R=$('#pRel');if(rel.length){R.innerHTML=`<h3>Te recomendamos</h3><div class="rr">${rel.map(cardHTML).join('')}</div>`;R.onclick=e=>{const a=e.target.closest('.pc a');if(!a)return;e.preventDefault();openLayer({pv:a.closest('.pc').dataset.id})}}
  renderBagCount();updCTA();
  document.title=`${full(p)} | KORVEN`}
function payUI(price){const m=payMode(),c=$('#pCodL');
  const t={pre:`${ICON.chat}<span><b>Pago anticipado:</b> te enviamos el link de pago solo desde nuestro WhatsApp oficial ${WA_FMT}.</span>`,
    '':`${ICON.truck}<span><b>Envíos a toda Colombia.</b> Paga con tarjeta, PSE, Nequi o a cuotas con Addi.</span>`}[m];
  if(c)c.innerHTML=t;
  const b=$('#pPay3');if(b)b.textContent=payShort()||(curP&&curP.before?'Antes '+fmt(curP.before):'');renderBagCount()}
function hideProduct(){UI.pv=null;curP=null;$('#pv').classList.remove('on');document.title='KORVEN | Sneakers · Tienda oficial'}
async function shareProduct(p){const u=new URL(CONFIG.sitio+'/');u.searchParams.set('p',p.id);if(VEND_LINK)u.searchParams.set('v',VEND_LINK);
  const data={title:full(p),text:`${full(p)} ${p.proximo?'':fmt(p.price)} · Envíos a toda Colombia`,url:u.toString()};
  try{if(navigator.share){await navigator.share(data);return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(data.url);toast('Enlace copiado')}catch(e){prompt('Copia el enlace:',data.url)}}

/* ---------- bolsa ---------- */
const BKEY='pu_bag_v2';let dView='bag',lastOrder=null;
let BAG=store.get(BKEY,[]);
const lineKey=i=>[i.id,i.sizeId||'',i.optId||'',i.vrId||''].join('|');
function linePrice(i){const p=byId[i.id];if(!p)return 0;if(i.vrId&&p.a){const v=p.a.items.find(z=>z.id===i.vrId);if(v&&v.precio)return v.precio}return p.price}
function lineLabel(i){const t=[];if(i.sizeName)t.push('Talla '+i.sizeName);if(i.optName)t.push(i.optName);if(i.vrName)t.push(i.vrName);return t.join(' · ')}
const EXKEY='pu_extras_v1';let EXSEL=store.get(EXKEY,{})||{};
const exLines=()=>BAG.length?Object.keys(EXSEL).filter(k=>EXSEL[k]&&exById[k]).map(k=>({ex:exById[k],q:EXSEL[k]})):[];
const exTotal=()=>exLines().reduce((a,l)=>a+l.ex.precio*l.q,0);
// Promo por cantidad (p. ej. 2 por $180.000): ahorro = lo que cuestan n pares sueltos menos el precio del combo
function comboFalta(){const por={};BAG.forEach(i=>{const p=byId[i.id];if(p&&p.combo&&!p.agotado)por[p.id]=(por[p.id]||{p,c:0}),por[p.id].c+=i.q});
  for(const {p,c} of Object.values(por)){const r=c%p.combo.n;if(r){const f=p.combo.n-r;return `<div class="cfalta"><div><b>Te ${f===1?'falta 1 par':'faltan '+f+' pares'}</b> de ${esc(p.name)} para la promo <b>${p.combo.n} por ${fmt(p.combo.total)}</b>.</div><div class="bar"><i style="width:${Math.round(r/p.combo.n*100)}%"></i></div><button type="button" data-cmas="${esc(p.id)}">Agregar otro par</button></div>`}}return ''}
function comboAhorro(){const por={};BAG.forEach(i=>{const p=byId[i.id];if(p&&p.combo){(por[p.id]=por[p.id]||{p,u:[]}).u.push(...Array(i.q).fill(linePrice(i)))}});
  let a=0;Object.values(por).forEach(({p,u})=>{const g=Math.floor(u.length/p.combo.n);a+=Math.max(0,u.slice(0,g*p.combo.n).reduce((x,y)=>x+y,0)-g*p.combo.total)});return a}
const bagTotal=()=>BAG.reduce((a,i)=>a+linePrice(i)*i.q,0)+exTotal()-comboAhorro();
const bagCount=()=>BAG.reduce((a,b)=>a+b.q,0);
function extrasHTML(){if(!EXTRAS.length)return '';
  return `<div class="exw"><div class="exh"><b>Agrega a tu pedido</b><small>Opcional · se suma al total</small></div>${EXTRAS.map(e=>`<label class="exi${EXSEL[e.id]?' on':''}"><input type="checkbox" data-ex="${esc(e.id)}"${EXSEL[e.id]?' checked':''}>${e.img?`<img src="${esc(imgUrl(e.img))}" alt="" loading="lazy">`:`<span class="exph">🎁</span>`}<span class="ext"><b>${esc(e.nombre)}</b>${e.desc?`<small>${esc(e.desc)}</small>`:''}</span><em>+ ${fmt(e.precio)}</em></label>`).join('')}</div>`}
function saveBag(){store.set(BKEY,BAG);renderBag()}
function addToBag(p,s,fromImg,buyNow){
  const q=Math.max(1,Math.min(9,s.q||1));
  const line={id:p.id,q,sizeId:s.size?s.size.id:'',sizeName:s.size?s.size.nombre:'',optId:s.opt?s.opt.id:'',optName:s.opt?s.opt.nombre:'',vrId:s.vr?s.vr.id:'',vrName:s.vr?s.vr.nombre:''};
  const ex=BAG.find(i=>lineKey(i)===lineKey(line));if(ex){ex.q=Math.min(9,buyNow?Math.max(ex.q,q):ex.q+q)}else BAG.push(line);
  dView=buyNow?'form':'bag';saveBag();px('AddToCart',{content_ids:[String(p.id)],content_type:'product',content_name:p.brand+' '+p.name,value:linePrice(line)*q,num_items:q});
  const target=UI.pv?$('#pvBag'):$('#bagBtn');
  if(buyNow){irAPagar();return}
  flyTo(fromImg,target,()=>{target.classList.remove('bump');void target.offsetWidth;target.classList.add('bump')});
  toast(`Agregado${q>1?' · '+q+' pares':''}${lineLabel(line)?' · '+lineLabel(line):''}`,'Ver bolsa',()=>{$('#toast').classList.remove('on');openBag()})}
function flyTo(img,target,cb){if(!img||RM||!target){cb();return}const b=target.getBoundingClientRect(),r=img.getBoundingClientRect();const f=document.createElement('div');f.className='fly';
  const w=Math.min(r.width,220),h=w*1.1;Object.assign(f.style,{left:r.left+r.width/2-w/2+'px',top:Math.max(10,r.top+r.height/2-h/2)+'px',width:w+'px',height:h+'px'});f.innerHTML=`<img src="${esc(img.currentSrc||img.src)}" alt="">`;document.body.append(f);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const fr=f.getBoundingClientRect();f.style.transform=`translate(${b.left+b.width/2-(fr.left+fr.width/2)}px,${b.top+b.height/2-(fr.top+fr.height/2)}px) scale(.08) rotate(18deg)`;f.style.opacity='.35';f.style.borderRadius='50%'}));
  setTimeout(()=>{f.remove();cb()},850)}
function openBag(form){$('#toast').classList.remove('on');if(form)return irAPagar();if(dView==='done'||dView==='form')dView='bag';renderBag();if(!UI.bag)openLayer({bag:true})}
function showBag(){UI.bag=true;$('#drawer').classList.add('on');renderBag()}
function hideBag(){UI.bag=false;$('#drawer').classList.remove('on');if(dView==='done'){dView='bag';renderBag()}else if(dView==='form')dView='bag'}
$('#bagBtn').onclick=()=>openBag();$('#dX').onclick=()=>closeLayer('bag');$('#bbGo').onclick=()=>irAPagar();
function renderBagCount(){const n=bagCount();$$('.bagN').forEach(e=>{e.textContent=n;e.classList.toggle('on',n>0)});const bt=$('#bagT');if(bt)bt.textContent=n?fmt(bagTotal()):'';
  $('#bbT').textContent=n?`${n} ${n===1?'par':'pares'} · ${fmt(bagTotal())}`:'Tu bolsa';$('#bbS').textContent='Envío $12.000 a toda Colombia';onScroll()}
function steps(k){const s=[['1','Bolsa'],['2','Pago seguro']];
  $('#dStp').innerHTML=s.map(([n,l],i)=>`${i?'<em></em>':''}<span class="${i===k?'on':i<k?'ok':''}"><i>${i<k?'✓':n}</i>${l}</span>`).join('')}
function renderBag(){renderBagCount();
  const L=$('#dL'),Fo=$('#dF');if(!CAT_OK&&BAG.length){L.innerHTML='<div class="dempty"><b>Cargando tu bolsa…</b></div>';Fo.innerHTML='';return}
  BAG=BAG.filter(i=>byId[i.id]&&!byId[i.id].proximo);
  if(dView==='done'){steps(2);$('#dTitle').textContent='¡Listo!';return renderDone(L,Fo)}
  if(!BAG.length){dView='bag';steps(0);$('#dTitle').textContent='Tu bolsa';L.innerHTML=`<div class="dempty"><img src="${LOGO_K}" alt=""><b>Tu bolsa está vacía</b><span>Explora la colección y elige tu próximo par.</span><button class="btn btn-w" id="dGo">Ver la colección</button></div>`;Fo.innerHTML='';$('#dGo').onclick=()=>{goHome();setTimeout(scrollToGrid,420)};return}
  if(dView==='form')dView='bag';
  steps(0);$('#dTitle').innerHTML=`Tu bolsa<sup>(${bagCount()})</sup>`;
  L.innerHTML=BAG.map((it,k)=>{const p=byId[it.id];return `<div class="di" style="animation-delay:${k*50}ms"><img src="${esc(p.thumb)}" alt=""><div><b>${esc(full(p))}</b>${p.color?`<small>${esc(p.color)}</small>`:''}${lineLabel(it)?`<small>${esc(lineLabel(it))}</small>`:''}<div class="q"><button data-k="${k}" data-d="-1" aria-label="Menos">−</button><span>${it.q}</span><button data-k="${k}" data-d="1" aria-label="Más">+</button></div></div><div class="r"><b>${fmt(linePrice(it)*it.q)}</b><button class="rm" data-rm="${k}">Quitar</button></div></div>`}).join('')+extrasHTML();
  $$('[data-ex]',L).forEach(c=>c.onchange=()=>{const id=c.dataset.ex;if(c.checked)EXSEL[id]=1;else delete EXSEL[id];store.set(EXKEY,EXSEL);c.closest('.exi').classList.toggle('on',c.checked);foot()});
  const foot=()=>{const sub=bagTotal(),ah=comboAhorro();Fo.innerHTML=comboFalta()+(ah?`<div class="tot sub combo"><span>Promo 2 por ${fmt(byId[BAG.find(i=>byId[i.id].combo).id].combo.total)}</span><b>−${fmt(ah)}</b></div>`:'')+`<div class="tot"><span>Subtotal</span><b>${fmt(sub)}</b></div><button class="btn btn-g" id="dNext">${pagoUrl()?'Ir a pagar':'Pedir por WhatsApp'} ${ICON.arrow}</button><div class="nb">${ICON.shield}${pagoUrl()?'Pago seguro con tarjeta, PSE, Nequi o a cuotas con Addi y Sistecrédito. Tus datos y el envío los pones al pagar.':'Te enviamos el link de pago por WhatsApp.'}</div>`;$('#dNext').onclick=irAPagar;const cm=$('[data-cmas]',Fo);if(cm)cm.onclick=()=>{const id=cm.dataset.cmas,ya=UI.pv===id;closeLayer('bag');if(!ya)setTimeout(()=>openLayer({pv:id}),320)}};
  foot();renderBagCount();
  $$('[data-d]',L).forEach(b=>b.onclick=()=>{const it=BAG[+b.dataset.k];it.q=Math.max(1,Math.min(9,it.q+ +b.dataset.d));saveBag()});
  $$('[data-rm]',L).forEach(b=>b.onclick=()=>{BAG.splice(+b.dataset.rm,1);saveBag()})}

/* ---------- pedido ---------- */
const CKEY='pu_cliente_v1';
let LOC=store.get('pu_loc_v1',null);
// Enlace de un vendedor: <dominio>/?v=CODIGO → el código SOLO cuenta si el cliente entró por ese enlace en esta visita.
let VEND_LINK='';
try{const v=new URLSearchParams(location.search).get('v');if(v)VEND_LINK=String(v).toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,12)}catch(e){}
try{localStorage.removeItem('pu_vend')}catch(e){}
const normV=t=>String(t||'').toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Z0-9]/g,'').slice(0,12);
const telDigits=t=>{let d=String(t||'').replace(/\D/g,'');if(d.length===12&&d.startsWith('57'))d=d.slice(2);return d};
function orderText(o){return `Hola Korven \u{1F44B} Hice el pedido #${o.numero} en la web:\n\n`+o.items.map(i=>`• ${i.q} x ${i.name}${i.label?' ('+i.label+')':''} — ${fmt(i.total)}`).join('\n')+(o.envio&&o.envio.ok?`\n\nSubtotal: ${fmt(o.subtotal)}\nEnvío (${o.envio.etiqueta}): ${o.envio.estimado?'aprox. ':''}${fmt(o.envio.costo)}`:'')+`\n\nTotal: ${fmt(o.total)}\nPago: anticipado (envíenme el link o los datos de pago, por favor)\n\nNombre: ${o.cliente.nombre}\nCiudad: ${o.cliente.ciudad}\nDirección: ${o.cliente.direccion}`}
function totalsHTML(){const e=envioCalc(),sub=bagTotal(),m=payMode();
  return `<div class="tot sub"><span>Productos</span><b>${fmt(sub)}</b></div><div class="tot sub"><span>Envío${e.estimado?' (aprox.)':''}</span><b>${e.ok?fmt(e.costo):'Elige tu ciudad'}</b></div><div class="tot"><span>${m==='pre'?'Total a pagar':'Total'}</span><b>${fmt(sub+(e.ok?e.costo:0))}</b></div>`}
function codBanner(){const m=payMode();
  return `${ICON.chat}<span><b>Pago anticipado.</b> Pagas con tarjeta, PSE, Nequi, Bancolombia o a cuotas con Addi y Sistecrédito antes del despacho. Te escribimos desde nuestro WhatsApp oficial (<b>${WA_FMT}</b>) con el link de pago. No pagues a ningún otro número.</span>`}
function renderForm(L,Fo){steps(1);$('#dTitle').textContent='Datos de entrega';const c=store.get(CKEY,{});
  const loc=()=>SHIP.modo==='baq'||SHIP.modo==='sol';
  L.innerHTML=`<form class="ckf" id="ckf" novalidate autocomplete="on">
    <div class="cod" id="ckCod">${codBanner()}</div>
    <div class="ckl"><label for="ckN">Nombre y apellido</label><input id="ckN" name="name" autocomplete="name" maxlength="60" value="${esc(c.nombre||'')}" placeholder="Tu nombre completo" enterkeyhint="next"><span class="er">Escribe tu nombre y apellido</span></div>
    <div class="ckl"><label for="ckT">Tu WhatsApp</label><input id="ckT" name="tel" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" value="${esc(c.tel||'')}" placeholder="300 000 0000" enterkeyhint="next"><span class="er">Escribe un celular de 10 dígitos (ej: 300 123 4567)</span></div>
    ${shipHTML(envioCalc(),'¿Dónde lo recibes?')}
    <div class="ckl"><label for="ckD">Dirección de entrega</label><input id="ckD" name="addr" autocomplete="street-address" maxlength="160" value="${esc(c.direccion||'')}" placeholder="Calle, número, barrio y referencia" enterkeyhint="done"><span class="er">Escribe tu dirección con barrio</span></div>
    <div class="ckloc" id="ckLocW" ${loc()?'':'hidden'}><button type="button" id="ckLoc" class="btn btn-o">${LOC?'✓ Ubicación compartida':ICON.pin+'Compartir mi ubicación exacta'}</button><small id="ckLocMsg">${LOC?'Gracias: el domiciliario llegará directo a tu puerta.':'Opcional: así el domiciliario te encuentra más rápido.'}</small></div>
    <details><summary>Agregar una nota (opcional)</summary><div><textarea id="ckX" maxlength="300" placeholder="Indicaciones de entrega, horario, otra talla de respaldo…"></textarea></div></details>
    <input class="hp" id="ckH" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="cksum">${BAG.map(i=>{const p=byId[i.id];return `<div><span>${i.q} × ${esc(full(p))}${lineLabel(i)?' · '+esc(lineLabel(i)):''}</span><b>${fmt(linePrice(i)*i.q)}</b></div>`}).join('')}${exLines().map(l=>`<div><span>${l.q} × ${esc(l.ex.nombre)}</span><b>${fmt(l.ex.precio*l.q)}</b></div>`).join('')}<div style="color:var(--mute)"><button type="button" id="ckEdit" style="color:var(--mute);text-decoration:underline;text-underline-offset:3px;font-size:13px">Editar mi bolsa</button></div></div>
    <div class="ckerr" id="ckErr"></div></form>`;
  const foot=()=>{Fo.innerHTML=`${totalsHTML()}<button class="btn btn-g" id="ckGo">Confirmar pedido ${ICON.arrow}</button><div class="nb">${ICON.shield}${payMode()==='pre'?'Te enviamos el link de pago por WhatsApp':'Elige dónde recibes tu pedido'}</div>`;$('#ckGo').onclick=submitOrder};
  foot();bindShip(L,()=>envioCalc(),()=>{foot();$('#ckLocW').hidden=!loc();$('#ckCod').innerHTML=codBanner();renderBagCount()});
  $('#ckEdit').onclick=()=>{dView='bag';renderBag()};
  $('#ckf').onsubmit=e=>{e.preventDefault();submitOrder()};
  $$('.ckf input').forEach(i=>i.addEventListener('input',()=>i.closest('.ckl')?.classList.remove('bad')));
  [['ckN','ckT'],['ckT',null],['ckD',null]].forEach(([a,b])=>$('#'+a).addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();b?$('#'+b).focus():e.target.blur()}}));
  const lb=$('#ckLoc');lb.onclick=()=>{const m=$('#ckLocMsg');
    if(!navigator.geolocation){m.textContent='Tu navegador no permite compartir la ubicación.';return}
    lb.disabled=true;m.textContent='Buscando tu ubicación…';
    navigator.geolocation.getCurrentPosition(p=>{LOC={lat:p.coords.latitude,lng:p.coords.longitude};store.set('pu_loc_v1',LOC);lb.disabled=false;lb.textContent='✓ Ubicación compartida';m.textContent='Gracias: el domiciliario llegará directo a tu puerta.'},
      ()=>{lb.disabled=false;m.textContent='No pudimos obtenerla. Escribe bien tu dirección y barrio.'},{enableHighAccuracy:true,timeout:10000,maximumAge:60000})};}
let sending=false;
async function submitOrder(){if(sending)return;
  const v=id=>($('#'+id)?.value||'').trim();const err=$('#ckErr');err.classList.remove('on');
  const env=envioCalc();
  const cl={nombre:v('ckN'),tel:v('ckT'),ciudad:env.ok?env.ciudad:'',direccion:v('ckD'),notas:v('ckX')};
  const td=telDigits(cl.tel);
  const bad=[];if(cl.nombre.length<3)bad.push('ckN');if(!(td.length===10&&td.startsWith('3')))bad.push('ckT');if(cl.direccion.length<5)bad.push('ckD');
  if(!env.ok){const sh=$('#dL [data-shipbox]');sh.classList.remove('bad');void sh.offsetWidth;sh.classList.add('bad')}
  if(bad.length||!env.ok){bad.forEach(id=>{const el=$('#'+id).closest('.ckl');el.classList.remove('bad');void el.offsetWidth;el.classList.add('bad')});
    const first=bad.length?$('#'+bad[0]):$('#dL [data-shipbox]');first.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'});if(bad.length)setTimeout(()=>first.focus({preventScroll:true}),300);else if(SHIP.modo==='otra')$('#dL [data-shipc]').focus();
    toast(!env.ok&&!bad.length?'Elige dónde recibes tu pedido':'Revisa los datos marcados',0,0,1);return}
  sending=true;const btn=$('#ckGo');btn.disabled=true;btn.firstChild.textContent='Enviando tu pedido… ';
  const vcod=normV(VEND_LINK);
  const pre=env.tipo!=='domicilio';
  const envTxt=`Pago anticipado | Envío: ${env.etiqueta} ${env.estimado?'aprox. ':''}${fmt(env.costo)}`;
  const body={seccion:SECCION,cliente:{...cl,notas:(envTxt+(cl.notas?' | '+cl.notas:'')).slice(0,300)},vendedor:vcod,hp:v('ckH'),ubicacion:(SHIP.modo==='baq'||SHIP.modo==='sol')&&LOC?LOC:undefined,items:BAG.map(i=>({productId:i.id,variacionId:i.vrId||'',variacionColorId:i.sizeId||i.optId||'',cantidad:i.q})).concat(exLines().map(l=>({productId:l.ex.id,cantidad:l.q})))};
  const shopLines=exLines().length||comboAhorro()?[[0,0]]:BAG.map(i=>[SHOP&&SHOP.v[i.sizeId||i.optId]||0,i.q]);
  const snap={shopLines,cliente:cl,vcod,subtotal:bagTotal(),envio:env,total:bagTotal()+env.costo,items:BAG.map(i=>({q:i.q,name:full(byId[i.id]),label:lineLabel(i),total:linePrice(i)*i.q})).concat(exLines().map(l=>({q:l.q,name:l.ex.nombre,label:'',total:l.ex.precio*l.q}))).concat(comboAhorro()?[{q:1,name:'Promo 2 por $180.000',label:'',total:-comboAhorro()}]:[])};
  const waFail=()=>waLink(orderText({...snap,numero:'—'}).replace('Hice el pedido #— en la web','Quiero hacer este pedido'));
  const reset=()=>{sending=false;btn.disabled=false;btn.firstChild.textContent='Confirmar pedido '};
  try{
    const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),15000);
    const r=await fetch(`${API}/order`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:ctl.signal});clearTimeout(t);
    const j=await r.json().catch(()=>({}));
    if(!r.ok||!j.ok){reset();err.innerHTML=esc(j.error||'No pudimos enviar tu pedido.')+` Si prefieres, <a href="${waFail()}" target="_blank" rel="noopener">pídelo por WhatsApp</a> y te atendemos igual.`;err.classList.add('on');err.scrollIntoView({block:'center',behavior:'smooth'});return}
    store.set(CKEY,{nombre:cl.nombre,tel:cl.tel,ciudad:cl.ciudad,direccion:cl.direccion});VEND_LINK='';
    try{const u=new URL(location.href);if(u.searchParams.has('v')){u.searchParams.delete('v');history.replaceState(history.state,'',u.pathname+(u.search||'')+u.hash)}}catch(e){}
    lastOrder={...snap,numero:j.numero,subtotal:j.total||snap.subtotal,total:(j.total||snap.subtotal)+env.costo,vendedor:j.vendedor||null};
    BAG=[];store.set(BKEY,BAG);EXSEL={};store.set(EXKEY,EXSEL);LOC=null;store.set('pu_loc_v1',null);dView='done';sending=false;$('#toast').classList.remove('on');renderBag();confetti();
  }catch(e){reset();err.innerHTML=`No pudimos conectar. Revisa tu internet e intenta otra vez, o <a href="${waFail()}" target="_blank" rel="noopener">pídelo por WhatsApp</a> y te atendemos igual.`;err.classList.add('on')}}
function renderDone(L,Fo){const o=lastOrder;if(!o){dView='bag';return renderBag()}L.scrollTop=0;const pay=shopUrl(o.shopLines||[],o.numero);
  L.innerHTML=`<div class="done"><div class="okc"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></div>
    <h4>¡Pedido recibido!</h4><span class="num">PEDIDO #${esc(o.numero)}</span>
    <p>Gracias, ${esc(o.cliente.nombre.split(' ')[0])}. Te escribiremos por WhatsApp al <b>${esc(o.cliente.tel)}</b> para confirmar tu pedido y el envío.</p>
    <div class="pay"><span>Siguiente paso: el pago</span><b>${pay?`Productos ${fmt(o.total-(o.envio&&o.envio.ok?o.envio.costo:0))} + envío`:`Total a pagar ${fmt(o.total)}`}</b><span>${pay?'Toca <b>Pagar ahora</b> para pagar en nuestro pago seguro. Ahí eliges el envío y despachamos apenas se confirme el pago.':`Te escribiremos desde nuestro WhatsApp oficial (${WA_FMT}) con el link o los datos de pago y despachamos apenas lo confirmemos.`}${o.envio&&o.envio.estimado?' El envío es aproximado: te confirmamos el valor exacto.':''} No pagues a ningún otro número.</span></div>
    <div class="cksum" style="width:100%;text-align:left">${o.items.map(i=>`<div><span>${i.q} × ${esc(i.name)}${i.label?' · '+esc(i.label):''}</span><b>${fmt(i.total)}</b></div>`).join('')}${o.envio&&o.envio.ok?`<div><span>Envío · ${esc(o.envio.etiqueta)}${o.envio.estimado?' (aprox.)':''}</span><b>${fmt(o.envio.costo)}</b></div>`:''}<div><span>Total</span><b>${fmt(o.total)}</b></div></div></div>`;
  const preO=true;
  if(pay){Fo.innerHTML=`<a class="btn btn-g" href="${esc(pay)}" id="dPagar">Pagar ahora ${fmt(o.total-(o.envio&&o.envio.ok?o.envio.costo:0))} + envío</a><a class="btn btn-o" href="${waLink(orderText(o))}" target="_blank" rel="noopener">${ICON.wa.replace('<svg','<svg style="width:19px;height:19px"')} Prefiero pagar por WhatsApp</a><small>Pago seguro con tarjeta, PSE, Nequi o a cuotas con Addi y Sistecrédito. Tu pedido ya quedó registrado.</small>`;return}
  Fo.innerHTML=`<a class="btn btn-g" href="${waLink(orderText(o))}" target="_blank" rel="noopener">${ICON.wa.replace('<svg','<svg style="width:19px;height:19px"')} ${preO?'Pedir los datos de pago':'Enviar mi pedido por WhatsApp'}</a><button class="btn btn-o" id="dSeguir" type="button">Seguir viendo la colección</button><small>${preO?'Tu pedido ya quedó registrado. Escríbenos para recibir los datos de pago más rápido.':'Escribirnos es opcional: adelanta la confirmación, pero tu pedido ya quedó registrado.'}</small>`;
  $('#dSeguir').onclick=goHome}
// logo de la ficha: vuelve a la página de inicio de una vez (aunque haya visto varios productos seguidos o haya entrado directo desde un anuncio)
function irAlInicio(){const limpiar=()=>{history.replaceState({},'',urlFor({}));sync({});document.body.classList.remove('navhide');scrollTo({top:0,behavior:'auto'})};
  const n=((history.state||{}).__pushed||[]).length;if(!n)return limpiar();
  addEventListener('popstate',()=>setTimeout(limpiar,0),{once:true});history.go(-n)}
function goHome(){const s=history.state||{};const n=(s.__pushed||[]).length;if(n)history.go(-n);else sync({})}
function confetti(){if(RM)return;const c=document.createElement('div');c.className='cf';const cols=['#111111','#111111','#e5141f','#9e9ea0','#111111'];
  c.innerHTML=Array.from({length:42},(_,i)=>`<i style="left:${Math.random()*100}%;background:${cols[i%cols.length]};--x:${(Math.random()-.5)*160}px;--r:${Math.random()*720-360}deg;animation-delay:${Math.random()*.35}s;animation-duration:${1.8+Math.random()*1.4}s"></i>`).join('');
  document.body.append(c);setTimeout(()=>c.remove(),3600)}

/* ---------- secciones fijas ---------- */
function renderFAQ(){const q=[
  ['¿Cómo puedo pagar?','Con tarjeta, PSE, Nequi, Bancolombia o a cuotas con Addi y Sistecrédito. El pago es anticipado: despachamos apenas lo confirmamos.'],
  ['¿Cómo y dónde pago?','Toca «Comprar ahora» en el producto o «Ir a pagar» en tu bolsa y te llevamos a nuestra página de pago seguro. Ahí pones tu dirección, eliges el envío y pagas.'],
  ['¿Cuánto cuesta el envío?','<b>$12.000</b> fijo a cualquier ciudad de Colombia. Lo ves en el pago antes de pagar.'],
  ['¿Cómo sé que mi pedido quedó registrado?','Al pagar ves la confirmación en pantalla con tu número de pedido y te llega la confirmación de la compra.'],
  ['¿Cómo elijo mi talla?','Mide tu pie de talón a punta y compáralo con nuestra <a href="#" data-tallas>guía de tallas</a>. Si quedas entre dos tallas, elige la mayor. Si tienes dudas, escríbenos por WhatsApp antes de pedir.'],
  ['¿Cómo sé que un pago es realmente para Korven?',`Los pagos se hacen solo en nuestra página de pago seguro. Nunca te pediremos dinero por chat: si alguien lo hace a nombre de Korven, no somos nosotros. Escríbenos al <b>${WA_FMT}</b> y lo verificamos.`]];
  $('#faqL').innerHTML=q.map(([a,b],i)=>`<details class="acc rv" style="--d:${i*50}ms"${i?'':' open'}><summary>${a}<i>${ICON.plus}</i></summary><div class="ab">${b}</div></details>`).join('');
  $$('#faqL .rv').forEach(el=>revIO.observe(el))}
function renderLinks(){const hi='Hola Korven \u{1F44B} Vi la tienda y quiero más información.';
  $$('.waL').forEach(a=>a.href=waLink(hi));$('#waFloat').href=waLink(hi);
  $$('.igL').forEach(a=>a.href=CONFIG.instagram);$$('.igU').forEach(e=>e.textContent=CONFIG.instagramUser);
  $$('.ttL').forEach(a=>{if(CONFIG.tiktok)a.href=CONFIG.tiktok;else a.remove()});$$('.ttU').forEach(e=>e.textContent=CONFIG.tiktokUser);
  $$('.fbL').forEach(a=>{if(CONFIG.facebook)a.href=CONFIG.facebook;else a.remove()});
  $$('.chL').forEach(a=>{if(CONFIG.canal)a.href=CONFIG.canal;else a.remove()});
  $$('.waNum').forEach(e=>e.textContent=WA_FMT);$('#yr').textContent=new Date().getFullYear()}

/* ---------- héroe, categorías y marcas (salen del catálogo de la plataforma) ---------- */
function renderHero(){const ofs=PRODUCTS.filter(p=>!p.proximo&&p.before),todos=PRODUCTS.length>0&&ofs.length===PRODUCTS.filter(p=>!p.proximo).length,mx=ofs.length?Math.max(...ofs.map(pct)):0;
  $('#heroH').innerHTML=todos?'<span class="ln"><span>Toda la tienda</span></span> <span class="ln"><span>con descuento.</span></span>':'<span class="ln"><span>Descuentos</span></span> <span class="ln"><span>de Navidad.</span></span>';
  $('#heroL').textContent=(todos?'Todos los modelos tienen precio rebajado':ofs.length+' modelos con precio rebajado')+(mx?`, hasta ${mx}% menos.`:'.');
const ps=PRODUCTS.filter(p=>p.shoe&&!p.agotado&&!p.proximo&&p.price>0).map(p=>p.price),el=$('#heroPr');
  if(!ps.length){el.hidden=true;return}$('#heroPrN').textContent=fmt(Math.min(...ps));el.hidden=false}
/* portadas de las categorías: cuadros de los videos de Instagram de KORVEN (dic-2026), como Paisa */
const CAT_IMG={'g:Hombre':'https://brayder1234.github.io/korven-tienda/img/cat-hombre.webp?v=17a3b949','g:Mujer':'https://brayder1234.github.io/korven-tienda/img/cat-mujer.webp?v=c8a6a291','all':'https://brayder1234.github.io/korven-tienda/img/cat-todos.webp?v=76b4ccc4'};
/* formas de pago que muestra la ficha (franja como Paisa) */
const PAGOS=[['Addi','data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzgiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAzOCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0icGktYWRkaSI+PHRpdGxlIGlkPSJwaS1hZGRpIj5BRERJPC90aXRsZT48cGF0aCBvcGFjaXR5PSIuMDciIGQ9Ik0zNSAwSDNDMS4zIDAgMCAxLjMgMCAzdjE4YzAgMS43IDEuNCAzIDMgM2gzMmMxLjcgMCAzLTEuMyAzLTNWM2MwLTEuNy0xLjQtMy0zLTN6IiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTM1IDFjMS4xIDAgMiAuOSAyIDJ2MThjMCAxLjEtLjkgMi0yIDJIM2MtMS4xIDAtMi0uOS0yLTJWM2MwLTEuMS45LTIgMi0yaDMyeiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yOC43MjQgMTYuMjhoMS44MzR2LTUuMzEzaC0xLjgzNHY1LjMxM3pNMzAuODIgOS4xNjFBMS4xNyAxLjE3IDAgMDAyOS42NDEgOGMtLjY1IDAtMS4xNzguNTItMS4xNzggMS4xNjFhMS4xNyAxLjE3IDAgMDAxLjE3OCAxLjE2MmMuNjUgMCAxLjE3Ny0uNTIgMS4xNzctMS4xNjJ6TTI0LjgwNyAxNC42MjZhMS4yNjUgMS4yNjUgMCAwMS0xLjI3NC0xLjI1NmMwLS42OTQuNTctMS4yNTcgMS4yNzQtMS4yNTcuNzA0IDAgMS4yNzQuNTYzIDEuMjc0IDEuMjU3IDAgLjY5My0uNTcgMS4yNTYtMS4yNzQgMS4yNTZ6bTMuMTEzLTEuMjU2VjguMzAzaC0xLjg0djIuMzYzYy0uMzQ3LS4yMi0uODE5LS4zNDMtMS4yNzMtLjM0My0xLjcxOSAwLTMuMTEzIDEuMzY0LTMuMTEzIDMuMDQ2IDAgMS42ODMgMS4zOTQgMy4wNDcgMy4xMTMgMy4wNDcgMS42NjIgMCAzLjExMy0xLjI2MSAzLjExMy0zLjA0NnpNMTcuOTc5IDE0LjYyNmExLjI2NSAxLjI2NSAwIDAxLTEuMjc0LTEuMjU2YzAtLjY5NC41Ny0xLjI1NyAxLjI3NC0xLjI1Ny43MDQgMCAxLjI3NC41NjMgMS4yNzQgMS4yNTcgMCAuNjkzLS41NyAxLjI1Ni0xLjI3NCAxLjI1NnptMy4xMTMtMS4yNTZWOC4zMDNoLTEuODR2Mi4zNjNjLS4zNDgtLjIyLS44MTktLjM0My0xLjI3My0uMzQzLTEuNzIgMC0zLjExMyAxLjM2NC0zLjExMyAzLjA0NiAwIDEuNjgzIDEuMzk0IDMuMDQ3IDMuMTEzIDMuMDQ3IDEuNjYyIDAgMy4xMTMtMS4yNjEgMy4xMTMtMy4wNDZ6TTExLjExMyAxMS44NzRjLS41ODMgMC0xLjA4LjM2LTEuMjc0Ljg2N3YtMS42ODdjMC0uNjk0LjU3LTEuMjU2IDEuMjc0LTEuMjU2LjcwMyAwIDEuMjc0LjU2MiAxLjI3NCAxLjI1NnYxLjY4OGExLjM2MiAxLjM2MiAwIDAwLTEuMjc0LS44Njh6bTEuMjc0IDEuODIzdjIuNTU1aDEuODM0di01LjA3NmMuMDAyLS4wNC4wMDUtLjA4LjAwNS0uMTIyIDAtMS42ODItMS4zOTQtMy4wNDYtMy4xMTMtMy4wNDZDOS4zOTMgOC4wMDggOCA5LjM3MiA4IDExLjA1NHY1LjE5OGgxLjgzNFYxMy42OGMuMTkyLjUxMy42OTIuODc5IDEuMjc5Ljg3OS41NzQgMCAxLjA2NS0uMzUgMS4yNjUtLjg0NmwuMDA5LS4wMTd6IiBmaWxsPSIjNEU3RUZGIi8+PC9zdmc+'],['Sistecrédito','data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzOCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDM4IDI0IiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0icGktc2lzdGVjcmVkaXRvIj48dGl0bGUgaWQ9InBpLXNpc3RlY3JlZGl0byI+U2lzdGVjcmVkaXRvPC90aXRsZT48Zz48cGF0aCBkPSJNMzUsMEgzQzEuMywwLDAsMS4zLDAsM3YxOGMwLDEuNywxLjQsMywzLDNoMzJjMS43LDAsMy0xLjMsMy0zVjNjMC0xLjctMS40LTMtMy0zWiIgc3R5bGU9ImZpbGw6IzAwMDsgaXNvbGF0aW9uOmlzb2xhdGU7IG9wYWNpdHk6LjA3OyBzdHJva2Utd2lkdGg6MHB4OyIvPjxwYXRoIGQ9Ik0zNSwxYzEuMSwwLDIsLjksMiwydjE4YzAsMS4xLS45LDItMiwySDNjLTEuMSwwLTItLjktMi0yVjNjMC0xLjEuOS0yLDItMmgzMloiIHN0eWxlPSJmaWxsOiNmZmY7IHN0cm9rZS13aWR0aDowcHg7Ii8+PHBhdGggZD0iTTExLjc4LDExLjZ2LS44NGgtLjkydi0uODdsLS42Ni4xNGMtLjAyLjEyLS4wNy4yNC0uMTQuMzUtLjEzLjIyLS4zNS4zNy0uNi40Mi0uMDEsMC0uMDMsMC0uMDQsMHYuOGguNDN2MS40NGMtLjAyLjI5LjA5LjU4LjMuNzguMi4xOC41LjI2Ljg5LjI2LjEyLDAsLjI0LS4wMS4zNS0uMDMuMTItLjAxLjIzLS4wNC4zNS0uMDd2LS44MWMtLjA3LjAyLS4xNS4wNC0uMjMuMDUtLjA3LjAxLS4xNS4wMi0uMjIuMDItLjEyLjAxLS4yNC0uMDItLjM0LS4wOS0uMDctLjA4LS4xMS0uMi0uMS0uMzF2LTEuMjVoLjkyWiIgc3R5bGU9ImZpbGw6IzAwMzY5Yzsgc3Ryb2tlLXdpZHRoOjBweDsiLz48cGF0aCBkPSJNMS41LDEzLjY4bC40OC0uNjhjLjE4LjExLjM3LjIuNTYuMjcuMTYuMDUuMzMuMDguNS4wOC4xMywwLC4yNy0uMDIuMzktLjA3LjA4LS4wMy4xNC0uMS4xNS0uMTksMC0uMDYtLjAzLS4xMi0uMDgtLjE1LS4wOC0uMDUtLjE2LS4wOC0uMjUtLjA4bC0uNjUtLjFjLS4yOC0uMDMtLjU0LS4xNC0uNzQtLjMzLS4xOC0uMTctLjI3LS40MS0uMjYtLjY1LS4wMS0uMzEuMTMtLjYuMzgtLjc4LjMtLjIxLjY3LS4zMSwxLjAzLS4yOC4yNCwwLC40OC4wNC43MS4xLjIzLjA3LjQ1LjE3LjY2LjI5bC0uNDguNjRjLS4xNi0uMS0uMzMtLjE3LS41MS0uMjMtLjE2LS4wNS0uMzItLjA3LS40OC0uMDctLjExLDAtLjIxLjAyLS4zMS4wNi0uMDcuMDMtLjExLjEtLjEyLjE3LDAsLjA2LjAzLjEyLjA5LjE2LjA5LjA1LjE5LjA4LjMuMDlsLjY1LjFjLjI4LjAzLjU0LjE0Ljc1LjMyLjE3LjE2LjI3LjQuMjYuNjMsMCwuMTUtLjA0LjMxLS4xMS40NC0uMDguMTQtLjE4LjI2LS4zMS4zNS0uMTQuMS0uMy4xOC0uNDcuMjMtLjE5LjA2LS4zOS4wOS0uNTkuMDgtLjI5LDAtLjU4LS4wMy0uODYtLjExLS4yNS0uMDYtLjQ4LS4xNy0uNjgtLjMyWiIgc3R5bGU9ImZpbGw6IzAwMzY5Yzsgc3Ryb2tlLXdpZHRoOjBweDsiLz48cGF0aCBkPSJNNi4xNSwxMy42OGwuNDgtLjY4Yy4xOC4xMS4zNy4yLjU2LjI3LjE2LjA1LjMzLjA4LjUuMDguMTMsMCwuMjctLjAyLjM5LS4wNy4wOC0uMDMuMTQtLjEuMTUtLjE5LDAtLjA2LS4wMy0uMTItLjA4LS4xNS0uMDgtLjA1LS4xNi0uMDgtLjI1LS4wOGwtLjY1LS4xYy0uMjgtLjAzLS41NC0uMTQtLjc0LS4zMy0uMTgtLjE3LS4yNy0uNDEtLjI2LS42NS0uMDEtLjMxLjEzLS42LjM4LS43OC4zLS4yMS42Ny0uMzEsMS4wMy0uMjguMjQsMCwuNDguMDQuNzEuMS4yMy4wNy40NS4xNy42Ni4yOWwtLjQ4LjY0Yy0uMTYtLjEtLjMzLS4xNy0uNTEtLjIzLS4xNi0uMDUtLjMyLS4wNy0uNDgtLjA3LS4xMSwwLS4yMS4wMi0uMzEuMDYtLjA3LjAzLS4xMS4xLS4xMi4xNywwLC4wNi4wMy4xMi4wOS4xNi4wOS4wNS4xOS4wOC4zLjA5bC42NS4xYy4yOC4wMy41NC4xNC43NS4zMi4xNy4xNi4yNy40LjI2LjYzLDAsLjE1LS4wNC4zMS0uMTEuNDQtLjA4LjE0LS4xOC4yNi0uMzEuMzUtLjE0LjEtLjMuMTgtLjQ3LjIzLS4xOS4wNi0uMzkuMDktLjU5LjA4LS4yOSwwLS41OC0uMDMtLjg2LS4xMS0uMjUtLjA2LS40OC0uMTctLjY4LS4zMmgwWiIgc3R5bGU9ImZpbGw6IzAwMzY5Yzsgc3Ryb2tlLXdpZHRoOjBweDsiLz48cGF0aCBkPSJNMTUuMTksMTMuNjFjLS4xOS4xNi0uNC4yOS0uNjMuMzgtLjI0LjA4LS40OC4xMi0uNzMuMTItLjI0LDAtLjQ4LS4wNC0uNy0uMTMtLjIxLS4wOC0uNC0uMi0uNTctLjM2LS4xNi0uMTUtLjI5LS4zNC0uMzgtLjU0LS4wOS0uMjEtLjE0LS40NC0uMTQtLjY3LDAtLjIzLjA0LS40Ni4xMy0uNjcuMDgtLjIuMjEtLjM5LjM2LS41NC4xNi0uMTUuMzQtLjI4LjU0LS4zNi4yMS0uMDkuNDQtLjEzLjY3LS4xMy40NSwwLC44OC4xOCwxLjE5LjUxLjE1LjE2LjI3LjM2LjM0LjU3LjA4LjIzLjEzLjQ3LjEyLjcydi4yNWgtMi4zNGMuMDcuMTUuMTcuMjguMzEuMzcuMTUuMS4zMi4xNS41LjE1LjEzLDAsLjI1LS4wMi4zNy0uMDcuMTEtLjA0LjItLjEuMjgtLjE4bC42Ni41OVpNMTMuNzMsMTEuNTNjLS4xNSwwLS4zLjA0LS40My4xNC0uMTIuMS0uMjEuMjMtLjI1LjM4aDEuMzdjLS4wNS0uMTUtLjE0LS4yOC0uMjYtLjM4LS4xMi0uMDktLjI3LS4xNS0uNDItLjE0WiIgc3R5bGU9ImZpbGw6IzAwMzY5Yzsgc3Ryb2tlLXdpZHRoOjBweDsiLz48cGF0aCBkPSJNNC43OCw5LjljLjAyLjMxLjI4LjU0LjU4LjUzLjI4LS4wMS41MS0uMjQuNTMtLjUzaC0xLjExWiIgc3R5bGU9ImZpbGw6IzAwMzY5Yzsgc3Ryb2tlLXdpZHRoOjBweDsiLz48cGF0aCBkPSJNNC44MywxMC43N2gxdjMuMjhoLTF2LTMuMjhaIiBzdHlsZT0iZmlsbDojMDAzNjljOyBzdHJva2Utd2lkdGg6MHB4OyIvPjxwYXRoIGQ9Ik0zMi42OSwxMS42di0uODRoLS45MnYtLjg3bC0uNjYuMTRjLS4wMi4xMi0uMDcuMjQtLjE0LjM1LS4xMy4yMi0uMzUuMzctLjYuNDItLjAxLDAtLjAzLDAtLjA0LDB2LjhoLjQzdjEuNDRjLS4wMi4yOS4wOS41OC4zLjc4LjIuMTguNS4yNi44OS4yNi4xMiwwLC4yNC0uMDEuMzUtLjAzLjEyLS4wMS4yMy0uMDQuMzUtLjA3di0uODFjLS4wNy4wMi0uMTUuMDQtLjIzLjA1LS4wNy4wMS0uMTUuMDItLjIyLjAyLS4xMi4wMS0uMjQtLjAyLS4zNC0uMDktLjA3LS4wOC0uMTEtLjItLjEtLjMxdi0xLjI1aC45MloiIHN0eWxlPSJmaWxsOiMzZWM5MmI7IHN0cm9rZS13aWR0aDowcHg7Ii8+PHBhdGggZD0iTTE3LjQ1LDEzLjI0Yy4xMywwLC4yNi0uMDMuMzgtLjA5LjEzLS4wNy4yNC0uMTYuMzMtLjI3bC41OS42MmMtLjE3LjE5LS4zNy4zNC0uNjEuNDQtLjI0LjEtLjQ5LjE2LS43NS4xNi0uMjMsMC0uNDctLjA0LS42OC0uMTMtLjY0LS4yNi0xLjA2LS44OC0xLjA1LTEuNTcsMC0uMjMuMDQtLjQ2LjEzLS42Ny4wOC0uMi4yMS0uMzkuMzctLjU0LjMzLS4zMi43OC0uNSwxLjI0LS40OS4yNiwwLC41My4wNS43Ny4xNi4yNC4xLjQ1LjI1LjYyLjQ1bC0uNjEuNjRjLS4xLS4xMi0uMjItLjIxLS4zNS0uMjgtLjEyLS4wNi0uMjYtLjA5LS40LS4wOS0uMjEsMC0uNDEuMDktLjU0LjI0LS4xNS4xNi0uMjMuMzgtLjIyLjU5LDAsLjIyLjA4LjQzLjIzLjU5LjE0LjE2LjM1LjI0LjU2LjI0aDBaIiBzdHlsZT0iZmlsbDojM2VjOTJiOyBzdHJva2Utd2lkdGg6MHB4OyIvPjxwYXRoIGQ9Ik0xOS4wNCwxNC4wNHYtMy4yOGgxdi4zM2MuMS0uMTIuMjMtLjIzLjM4LS4zLjE1LS4wNy4zMi0uMTEuNDgtLjExLjA4LDAsLjE1LDAsLjIzLjAyLjA1LDAsLjEuMDMuMTUuMDZ2Ljg3Yy0uMDctLjAzLS4xNS0uMDUtLjIyLS4wNy0uMDgtLjAyLS4xNy0uMDMtLjI1LS4wMy0uMTUsMC0uMy4wNC0uNDQuMTEtLjEzLjA3LS4yNC4xOC0uMzMuM3YyLjA4aC0xWiIgc3R5bGU9ImZpbGw6IzNlYzkyYjsgc3Ryb2tlLXdpZHRoOjBweDsiLz48cGF0aCBkPSJNMjIuNTgsOS45Yy4wMS4zMS4yNy41NC41OC41My4yOS0uMDEuNTEtLjI0LjUzLS41M2gtMS4xMVoiIHN0eWxlPSJmaWxsOiMzZWM5MmI7IHN0cm9rZS13aWR0aDowcHg7Ii8+PHBhdGggZD0iTTI0LjYsMTMuNjFjLS4xOS4xNi0uNC4yOS0uNjQuMzgtLjI0LjA4LS40OC4xMi0uNzMuMTItLjI0LDAtLjQ4LS4wNC0uNy0uMTMtLjQyLS4xNi0uNzYtLjQ5LS45NC0uOS0uMDktLjIxLS4xNC0uNDQtLjE0LS42NywwLS4yMy4wNC0uNDYuMTMtLjY3LjA4LS4yLjIxLS4zOS4zNi0uNTQuMTYtLjE1LjM0LS4yOC41NC0uMzYuMjEtLjA5LjQ0LS4xMy42Ny0uMTMuNDUsMCwuODguMTgsMS4xOS41MS4xNS4xNi4yNy4zNi4zNC41Ny4wOC4yMy4xMy40Ny4xMi43MnYuMjVoLTIuMzRjLjA3LjE1LjE3LjI4LjMxLjM3LjE1LjEuMzIuMTUuNS4xNS4xMywwLC4yNS0uMDIuMzctLjA3LjExLS4wNC4yLS4xLjI4LS4xOGwuNjYuNTlaTTIzLjE0LDExLjUzYy0uMTUsMC0uMy4wNC0uNDMuMTQtLjEyLjEtLjIxLjIzLS4yNS4zOGgxLjM3Yy0uMDUtLjE1LS4xNC0uMjgtLjI2LS4zOC0uMTItLjA5LS4yNy0uMTUtLjQyLS4xNGgwWiIgc3R5bGU9ImZpbGw6IzNlYzkyYjsgc3Ryb2tlLXdpZHRoOjBweDsiLz48cGF0aCBkPSJNMjcuNjIsMTQuMDR2LS4yNGMtLjEzLjA5LS4yNy4xNi0uNDIuMjEtLjE1LjA1LS4zMS4wNy0uNDYuMDctLjIyLDAtLjQ1LS4wNC0uNjUtLjEzLS4yLS4wOC0uMzgtLjIxLS41My0uMzYtLjE1LS4xNS0uMjctLjM0LS4zNi0uNTQtLjA5LS4yMS0uMTMtLjQzLS4xMy0uNjYsMC0uMjMuMDQtLjQ1LjEzLS42Ni4xNy0uNC41LS43Mi45LS44OS4zNS0uMTQuNzQtLjE3LDEuMTEtLjA3LjE0LjA0LjI3LjA5LjQuMTZ2LS44MmwxLS4yMnY0LjE0aC0uOTlaTTI2LjA2LDEyLjRjMCwuMjIuMDkuNDQuMjUuNTkuMTYuMTYuMzguMjQuNjEuMjQuMTMsMCwuMjYtLjAyLjM4LS4wNi4xMi0uMDQuMjItLjExLjMxLS4ydi0xLjE1Yy0uMDktLjA4LS4yLS4xNC0uMzEtLjE5LS4xMi0uMDUtLjI1LS4wNy0uMzgtLjA3LS4yMywwLS40NS4wOC0uNjEuMjQtLjE2LjE1LS4yNS4zNy0uMjUuNTloMFoiIHN0eWxlPSJmaWxsOiMzZWM5MmI7IHN0cm9rZS13aWR0aDowcHg7Ii8+PHBhdGggZD0iTTI4Ljk3LDkuOWMuMDEuMzEuMjcuNTQuNTguNTMuMjktLjAxLjUxLS4yNC41My0uNTNoLTEuMTFaIiBzdHlsZT0iZmlsbDojM2VjOTJiOyBzdHJva2Utd2lkdGg6MHB4OyIvPjxwYXRoIGQ9Ik0yOS4wMiwxMC43N2gxdjMuMjhoLTF2LTMuMjhaIiBzdHlsZT0iZmlsbDojM2VjOTJiOyBzdHJva2Utd2lkdGg6MHB4OyIvPjxwYXRoIGQ9Ik0zNS45LDExLjdjLS4wOC0uMDMtLjE2LDAtLjIuMDgsMCwwLDAsMCwwLDBsLS4xOS40NWMuMDEuMDYuMDIuMTIuMDIuMTgsMCwuMjItLjA4LjQzLS4yMy41OS0uMy4zMS0uOC4zMi0xLjExLjAyLDAsMC0uMDItLjAxLS4wMi0uMDItLjMxLS4zMy0uMzEtLjg1LDAtMS4xOC4zLS4zMS44LS4zMiwxLjExLS4wMiwwLDAsLjAyLjAyLjAyLjAyLjA1LjA1LjA5LjEuMTIuMTZsLjEyLS4yN2MuMDctLjE3LjI3LS4yNS40NS0uMTgsMCwwLDAsMCwwLDBsLjM2LjE2Yy0uMDktLjE4LS4yMS0uMzUtLjM1LS40OS0uMTYtLjE2LS4zNS0uMjgtLjU2LS4zNi0uNDUtLjE4LS45NS0uMTgtMS4zOSwwLS4yMS4wOC0uNC4yMS0uNTYuMzYtLjE2LjE1LS4yOS4zNC0uMzguNTQtLjE5LjQyLS4xOS45MSwwLDEuMzMuMDkuMi4yMi4zOS4zOC41NC4xNi4xNi4zNS4yOC41Ni4zNi40NS4xNy45NS4xNywxLjM5LDAsLjIxLS4wOC40LS4yLjU2LS4zNi4xNi0uMTUuMjktLjM0LjM4LS41NC4wOS0uMjEuMTQtLjQ0LjE0LS42NywwLS4xNi0uMDItLjMyLS4wNy0uNDdsLS41My0uMjNaIiBzdHlsZT0iZmlsbDojM2VjOTJiOyBzdHJva2Utd2lkdGg6MHB4OyIvPjwvZz48L3N2Zz4K'],['Nequi','data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHJvbGU9ImltZyIgdmlld0JveD0iMCAwIDM4IDI0IiB3aWR0aD0iMzgiIGhlaWdodD0iMjQiIGFyaWEtbGFiZWxsZWRieT0icGktbmVxdWkiPjx0aXRsZSBpZD0icGktbmVxdWkiPk5lcXVpPC90aXRsZT48cGF0aCBkPSJNMzUgMEgzQzEuMyAwIDAgMS4zIDAgM3YxOGMwIDEuNyAxLjQgMyAzIDNoMzJjMS43IDAgMy0xLjMgMy0zVjNjMC0xLjctMS40LTMtMy0zeiIgc3R5bGU9Imlzb2xhdGlvbjppc29sYXRlIiBvcGFjaXR5PSIuMDciLz48cGF0aCBkPSJNMzUgMWMxLjEgMCAyIC45IDIgMnYxOGMwIDEuMS0uOSAyLTIgMkgzYy0xLjEgMC0yLS45LTItMlYzYzAtMS4xLjktMiAyLTJoMzIiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNNC42MiA3LjA0SDMuMjdhLjI4LjI4IDAgMDAtLjI4LjI4djEuMTVjMCAuMTYuMTMuMjguMjguMjhoMS4zNWMuMTYgMCAuMjgtLjEzLjI4LS4yOFY3LjMyYS4yOC4yOCAwIDAwLS4yOC0uMjh6IiBmaWxsPSIjZmQwMDg0Ii8+PHBhdGggZD0iTTEyLjg0IDcuMDRoLTEuMTZhLjI4LjI4IDAgMDAtLjI4LjI4djQuNjRjMCAuMDktLjEyLjEzLS4xNy4wNGwtMi43LTQuODRjLS4wNC0uMDgtLjEyLS4xMi0uMjItLjEySDYuMzhhLjI4LjI4IDAgMDAtLjI4LjI4djcuNDJjMCAuMTYuMTMuMjguMjguMjhoMS4xNmMuMTYgMCAuMjgtLjEzLjI4LS4yOFY5Ljk2YzAtLjA5LjEyLS4xMy4xNy0uMDRsMi43NyA0Ljk5Yy4wNC4wOC4xMi4xMi4yMi4xMmgxLjg0Yy4xNiAwIC4yOC0uMTMuMjgtLjI4VjcuMzNhLjI4LjI4IDAgMDAtLjI4LS4yOHptNi45OCA1LjA4YzAtMi4wOS0xLjM2LTMuMTMtMi44NS0zLjEzLTEuOTQgMC0zLjA0IDEuMzUtMy4wNCAzLjE2IDAgMi4wNiAxLjM5IDMuMDUgMyAzLjA1czIuNTUtLjgzIDIuODEtMS45MmMuMDMtLjE0LS4wNC0uMjYtLjI1LS4yNmgtLjkxYy0uMSAwLS4xOS4wNS0uMjQuMTYtLjIzLjUtLjYuNzYtMS4zLjc2LS44IDAtMS4zMy0uNS0xLjQxLTEuNTJoMy45MmMuMTcgMCAuMjgtLjEyLjI4LS4zMXptLTQuMTQtLjc5Yy4xNy0uNzUuNi0xLjA4IDEuMjYtMS4wOC41OSAwIDEuMS4zNCAxLjE3IDEuMDhoLTIuNDN6bTE5LjA1LTIuMThoLTEuMTdhLjI4LjI4IDAgMDAtLjI4LjI4djUuMzFjMCAuMTYuMTMuMjguMjguMjhoMS4xN2MuMTYgMCAuMjgtLjEzLjI4LS4yOFY5LjQzYS4yOC4yOCAwIDAwLS4yOC0uMjh6bS04LjY2IDBoLTEuMTZhLjI4LjI4IDAgMDAtLjI4LjI4di4yOWMtLjM1LS40MS0uOTItLjY5LTEuNjctLjY5LTEuNjggMC0yLjU2IDEuNTItMi41NiAzLjEzIDAgMS40LjczIDIuOTggMi41MyAyLjk4LjY0IDAgMS4zMy0uMzEgMS43LS43NHYyLjI4YzAgLjE2LjEzLjI4LjI4LjI4aDEuMTZjLjE2IDAgLjI4LS4xMy4yOC0uMjhWOS40NGEuMjguMjggMCAwMC0uMjgtLjI4em0tMi42NCA0LjczYy0uNzYgMC0xLjMtLjU2LTEuMy0xLjc3cy41NC0xLjg0IDEuMy0xLjg0IDEuMy41OCAxLjMgMS44NC0uNTQgMS43Ny0xLjMgMS43N3ptOC44Mi00LjczaC0xLjE2YS4yOC4yOCAwIDAwLS4yOC4yOHYzYzAgLjk3LS40MyAxLjI1LS45OCAxLjI1cy0uOTgtLjI4LS45OC0xLjI1di0zYS4yOC4yOCAwIDAwLS4yOC0uMjhoLTEuMTZhLjI4LjI4IDAgMDAtLjI4LjI4djMuMTNjMCAxLjg2IDEuMDMgMi42MSAyLjcxIDIuNjFzMi43MS0uNzUgMi43MS0yLjYxVjkuNDNhLjI4LjI4IDAgMDAtLjI4LS4yOHoiIGZpbGw9IiMyMDAwMWIiLz48L3N2Zz4='],['Bancolombia','data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzgiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAzOCAyNCIgcm9sZT0iaW1nIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGFyaWEtbGFiZWxsZWRieT0icGktYmFuY29sb21iaWEiPjx0aXRsZSBpZD0icGktYmFuY29sb21iaWEiPkJhbmNvbG9tYmlhPC90aXRsZT48cmVjdCB3aWR0aD0iMzgiIGhlaWdodD0iMjQiIHJ4PSIzIiBmaWxsPSIjZmZmIi8+PHJlY3QgeD0iLjUiIHk9Ii41IiB3aWR0aD0iMzciIGhlaWdodD0iMjMiIHJ4PSIyIiBzdHJva2U9IiMwMDAiIHN0eWxlPSJzdHJva2Utb3BhY2l0eTogMC4wNzsgc3Ryb2tlLXdpZHRoOiAxIi8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yNC4xNjggMTYuMTA1YTY0LjgyNSA2NC44MjUgMCAwMC02LjUxNCAxLjk1OWMtLjMwNi4xMTUtLjYzOC0uMDM1LS43MTgtLjMyOS0uMTczLS42MjYtLjMyNi0xLjEwNy0uNDk3LTEuNzNhLjU0Ny41NDcgMCAwMS4zNTQtLjY0NiA1Ny42NjMgNTcuNjYzIDAgMDE2LjUxNi0xLjc4MmMuMjQ0LS4wNS41LjEzLjU4OC40MDUuMTguNTU5LjMzNSAxLjAwOS41MSAxLjU3LjA3OC4yNTQtLjAyNy41MDItLjIzOS41NTN6bS0xMS4wODUtMS4xOTZjLS4xMzEtLjY3My0uMjYzLTEuMTc4LS4zOTEtMS44NWEuNjM2LjYzNiAwIDAxLjMzMi0uNjczYzMuMjctMS40MzcgNi43Mi0yLjMwNyAxMC4yNjMtMi43NTUuMjM0LS4wMy40Ny4xNDIuNTU3LjQuMTg3LjU1My4zNDYgMSAuNTI3IDEuNTU2LjA4OC4yNjgtLjAyOC41My0uMjU3LjU2Ny0zLjYwMy41NzItNy4xMTUgMS41MzUtMTAuNDM3IDMuMDQ2LS4yNjcuMTMtLjUzOC0uMDAzLS41OTQtLjI5em0xLjU5Mi03LjY1YzIuMTkxLS42MyA0LjM3OS0xLjA0IDYuNjQxLTEuMzE2YS41NjUuNTY1IDAgMDEuNTc4LjM3NWMuMjEuNTczLjM4MiAxLjAzLjU4NyAxLjYwNi4wOTcuMjcyLS4wNDcuNTQ1LS4zMTMuNTgxLTIuMzE2LjM0LTQuNTYuODA5LTYuOCAxLjQ5Mi0uMjczLjA5MS0uNTQtLjA0Ny0uNjEtLjMxMi0uMTYzLS42MjktLjMxLTEuMTEyLS40Ny0xLjczOWEuNTg3LjU4NyAwIDAxLjM4Ny0uNjg3ek0xOSAyQzEzLjQ3NyAyIDkgNi40NzcgOSAxMnM0LjQ3NyAxMCAxMCAxMCAxMC00LjQ3NyAxMC0xMFMyNC41MjMgMiAxOSAyeiIgZmlsbD0iIzJDMkEyOSIgc3Ryb2tlPSIjMDAwIiBzdHlsZT0ic3Ryb2tlLW9wYWNpdHk6IDAuMDE7IHN0cm9rZS13aWR0aDogMC4xIi8+PC9zdmc+'],['PSE','data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzgiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAzOCAyNCIgYXJpYS1sYWJlbGxlZGJ5PSJwaS1wc2UiIHJvbGU9ImltZyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGUgaWQ9InBpLXBzZSI+UGFnb3MgRWxlY3Ryw7NuaWNvcyBTZWd1cm9zIChQU0UpPC90aXRsZT48ZyBjbGlwLXBhdGg9InVybCgjcGktY2xpcDBfMTVfMjIpIj48cGF0aCBvcGFjaXR5PSIuMDciIGQ9Ik0zNSAwSDNDMS4zIDAgMCAxLjMgMCAzdjE4YzAgMS43IDEuNCAzIDMgM2gzMmMxLjcgMCAzLTEuMyAzLTNWM2MwLTEuNy0xLjQtMy0zLTN6IiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTM1IDFjMS4xIDAgMiAuOSAyIDJ2MThjMCAxLjEtLjkgMi0yIDJIM2MtMS4xIDAtMi0uOS0yLTJWM2MwLTEuMS45LTIgMi0yaDMyeiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yNi4zMSAxNC42MzZoLTMuMDg0YS4xOC4xOCAwIDAxLS4xMjQtLjA1LjE2OC4xNjggMCAwMS0uMDM4LS4xODguMTcuMTcgMCAwMS4wOTQtLjA5NC4xODMuMTgzIDAgMDEuMDY4LS4wMTRoMy4wNjljLjExNy0uMDIzLjkyNy0uMjI1Ljk2My0xLjE2NC4wMzctLjkzLS41MDQtMS4wMjQtLjU5Mi0xLjAzM2gtMS45OGMtLjc5NC0uMTMtLjk2LS44MzUtLjkzNi0xLjIxLS4wMDUtLjk3NC44MjgtMS40MSAxLjI3LTEuNTA0YS4xOTYuMTk2IDAgMDEuMDM3LS4wMDRoMi43NzhhLjE4LjE4IDAgMDEuMTI0LjA1MS4xNjkuMTY5IDAgMDEuMDM5LjE4Ny4xNzEuMTcxIDAgMDEtLjA5NS4wOTQuMTgzLjE4MyAwIDAxLS4wNjguMDE0aC0yLjc1NmMtLjEzNS4wMzMtLjk4NS4yODMtLjk3OCAxLjE2N3YuMDEyYy0uMDAyLjAzLS4wMzkuNzI3LjYzLjg0N2gxLjk1M2MuMDEgMCAuOTc3LjA3My45MjcgMS4zOTJhMS41IDEuNSAwIDAxLS4zNTkuOTY2Yy0uMjMuMjczLS41NTIuNDYtLjkwOS41M2wtLjAzMi4wMDF6bTUuODE0LjAyaC0yLjg0N2MtLjAwNiAwLS4wMTIgMC0uMDE5LS4wMDMtLjM3NC0uMDM4LTEuMDg5LS4yOTctMS4xMDQtLjk4OC0uMDE3LS43MzUuNDgzLTIuOTcuNTA0LTMuMDY0LjAwMi0uMDA5LjAwMy0uMDE2LjAwNy0uMDIzLjAxNy0uMDQ3LjQzNS0xLjEzMyAxLjM2Mi0xLjEzM2gyLjA0OGEuMTUuMTUgMCAwMS4wNDkuMDA4Yy4wMzcuMDEuODc2LjI1Ny44NzYuOTcxIDAgLjYtLjE3NyAxLjYxNC0uMTg3IDEuNjU3YS4xNjguMTY4IDAgMDEtLjA1OC4xLjE3OC4xNzggMCAwMS0uMTExLjA0MmwtMy45NjIuMDMzYy0uMS41NTYtLjE4MyAxLjExMy0uMTc3IDEuNC4wMTMuNTM3LjY5NS42NDIuNzg0LjY1M2gyLjgzN2EuMTguMTggMCAwMS4xMjMuMDUyLjE2OC4xNjggMCAwMTAgLjI0My4xODIuMTgyIDAgMDEtLjEyNS4wNTF6bS0zLjEyNy0zLjk2OWMtLjAyLjA4OS0uMTM3LjYxOS0uMjUzIDEuMjIybDMuNzQ2LS4wMzJjLjA1LS4zLjE1Ny0xLjAxMy4xNTctMS40NTQgMC0uNDA1LS40OTItLjU5Ni0uNjAyLS42MzJoLTIuMDE5Yy0uNjQ3IDAtLjk4OS43OTctMS4wMy44OTZ6bS0xMS4xMTMgNi4yMzdsLS4wMzItLjAwM2EuMTc4LjE3OCAwIDAxLS4xMTMtLjA3Mi4xNjcuMTY3IDAgMDEtLjAyNy0uMTI4bC41NTgtMy4wNDZjLjE0LS43NjIuMjgyLTEuNTIzLjM4OC0yLjA5NS4wNTUtLjI4NS4wOTgtLjUyNC4xMzEtLjY5YTMuMzIgMy4zMiAwIDAxLjA2My0uMjg5aC0uMDAzYy4xOTctLjUzNC44MTQtMS4xMDYgMS4yNjgtMS4xNzcuNjcuMDAyIDEuMzM5IDAgMi4wMDgtLjAwMy4xNy0uMDA0IDEuMDc4LjMzNS45NzEgMS4wNDUgMCAuMDA1IDAgLjAxMy0uMDAyLjAxOGwtLjQ4OCAyLjk0NGEuMDguMDggMCAwMS0uMDA0LjAxOGMtLjAxMi4wMzgtLjI2OC45MDctMS4xMjIgMS4xNmEuMTU4LjE1OCAwIDAxLS4wNDUuMDA4bC0xLjguMDVoLS4wMmMtLjAyOS0uMDAzLS41OTgtLjA2NC0xLjA1NS0uNjMzLS4xOTUgMS4wNTEtLjM4OSAyLjEwNS0uNTA2IDIuNzVhLjE2NC4xNjQgMCAwMS0uMDU4LjEwMi4xNzUuMTc1IDAgMDEtLjExMi4wNHptLjc2OS0zLjM4N2MuMzU1LjY3LjkwNS43Ny45ODcuNzgxbDEuNzYzLS4wNWMuNjE0LS4xOTQuODM2LS44My44Ni0uOTA4bC40ODYtMi45MjJjLjA1LS4zMjYtLjQ1Ni0uNjc1LS42NjMtLjY3MmwtLjk1LjAwMmgtLjY4Yy0uMTI4IDAtLjIyIDAtLjI4Ny0uMDA1LS4yOTYuMDUtLjgyNC41MTUtLjk4Ny45NDktLjE4Ljk0LS4zNTcgMS44ODMtLjUzIDIuODI1eiIgZmlsbD0iIzA2NjBBQSIvPjxwYXRoIGQ9Ik0xNS41MTggOC42OTFhLjQ2My40NjMgMCAwMS0uMTQxLjM0LjQ5My40OTMgMCAwMS0uOC0uMTU3LjQ2My40NjMgMCAwMS0uMDM2LS4xODMuNDcuNDcgMCAwMS4xNDEtLjMzOS41MDMuNTAzIDAgMDEuMzQ4LS4xNDRjLjI3IDAgLjQ4OC4yMTYuNDg4LjQ4M3ptLTEuNTk1LTEuMTU3YS41MDcuNTA3IDAgMDAuMzQ3LS4xNDMuNDc2LjQ3NiAwIDAwLS4xNTktLjc4My41MDcuNTA3IDAgMDAtLjE4OC0uMDM4LjUwNy41MDcgMCAwMC0uMzQ4LjE0My40NzUuNDc1IDAgMDAtLjE0LjM0YzAgLjI2NS4yMTguNDguNDg4LjQ4em0tLjYyNCAxLjE1N2EuNDYzLjQ2MyAwIDAxLS4xNC4zNC40OTMuNDkzIDAgMDEtLjgzNy0uMzQuNDcuNDcgMCAwMS4xNDEtLjM0LjUwMy41MDMgMCAwMS4zNDgtLjE0M2MuMTMxLjAwMi4yNTYuMDU0LjM0Ny4xNDRhLjQ3LjQ3IDAgMDEuMTQxLjM0em0xLjY3MyA3LjA1MmEuNTA2LjUwNiAwIDAwLjM0OC0uMTQzLjQ3Ny40NzcgMCAwMC0uMTYtLjc4NC41MDguNTA4IDAgMDAtLjE4OC0uMDM4LjUwOS41MDkgMCAwMC0uMzQ4LjE0My40NzUuNDc1IDAgMDAtLjE0LjM0YzAgLjI2Ni4yMTguNDgyLjQ4OC40ODJ6bS0xLjA1Mi0xLjU0MWEuNTA4LjUwOCAwIDAwLjM0Ny0uMTQzLjQ3Ni40NzYgMCAwMC0uMTU5LS43ODMuNTA3LjUwNyAwIDAwLS4xODgtLjAzOC41MDcuNTA3IDAgMDAtLjM0OC4xNDQuNDc1LjQ3NSAwIDAwLS4xNC4zMzljMCAuMjY1LjIxOC40ODEuNDg4LjQ4MXptLTIuMTU4LS4wODJhLjQwMy40MDMgMCAwMC4zNzUtLjU1Mi4zOTMuMzkzIDAgMDAtLjIxOS0uMjE1LjQxNS40MTUgMCAwMC0uNDQzLjA4Ny4zODguMzg4IDAgMDAtLjExNi4yOGMwIC4yMi4xOC40LjQwMy40em0xLjQ4NCAxLjE0YS4zODkuMzg5IDAgMDEtLjExNy4yOC40MTYuNDE2IDAgMDEtLjI4Ny4xMi40MTUuNDE1IDAgMDEtLjI4Ny0uMTIuMzkuMzkgMCAwMS0uMTE3LS4yOGMwLS4yMi4xOC0uMzk5LjQwNC0uMzk5LjIyMyAwIC40MDQuMTc5LjQwNC40em0tMS41MTEgMi4wODhhLjQwMi40MDIgMCAwMC4zNzUtLjU1LjM5NS4zOTUgMCAwMC0uMjItLjIxNi40Mi40MiAwIDAwLS4xNTUtLjAzMS40Mi40MiAwIDAwLS4yODcuMTE4LjM5NS4zOTUgMCAwMC0uMTE3LjI4YzAgLjIyLjE4LjQuNDA0LjR6bS0xLjA0Ny0xLjc3OWEuMzI0LjMyNCAwIDAwLjIyMy0uMDkxLjMwNi4zMDYgMCAwMC0uMTAyLS41MDIuMzI2LjMyNiAwIDAwLS4xMjEtLjAyNS4zMjIuMzIyIDAgMDAtLjIyMy4wOTIuMy4zIDAgMDAtLjA5LjIxN2MwIC4xNzEuMTQuMzEuMzEzLjMxem0tMy44NS0zLjIzMmEuMzI3LjMyNyAwIDAwLjIyMi0uMDkyLjMwNi4zMDYgMCAwMDAtLjQzNS4zMjEuMzIxIDAgMDAtLjIyMi0uMDkxLjMyNS4zMjUgMCAwMC0uMjIzLjA5MS4zMDUuMzA1IDAgMDAtLjA5LjIxN2MwIC4xNzIuMTQuMzEuMzEzLjMxem0uNTYtMS42NDhhLjMyMi4zMjIgMCAwMC4yMjMtLjA5Mi4zMDEuMzAxIDAgMDAuMDY3LS4zMzQuMzA2LjMwNiAwIDAwLS4xNy0uMTY3LjMyNS4zMjUgMCAwMC0uMTItLjAyNS4zMjEuMzIxIDAgMDAtLjIyMy4wOTIuMy4zIDAgMDAtLjA5LjIxN2MwIC4xNzIuMTQxLjMwOS4zMTQuMzA5em0xLjM3NS0xLjk5OGEuMzEuMzEgMCAwMS0uNDM0LjI4NS4zMTcuMzE3IDAgMDEtLjE3LS4xNjcuMzEuMzEgMCAwMS40MTEtLjQwMi4zMTUuMzE1IDAgMDEuMTcuMTY3LjI5Ni4yOTYgMCAwMS4wMjMuMTE3ek05Ljg1IDcuMDg4YS4zMS4zMSAwIDAxLS40MzQuMjg2LjMxNy4zMTcgMCAwMS0uMTctLjE2OC4zMS4zMSAwIDAxLjI5LS40MjYuMzEuMzEgMCAwMS4zMTQuMzA4em0tLjI4MyAxMC4xN2EuMzIxLjMyMSAwIDAwLjIyMi0uMDkyLjMuMyAwIDAwLjA5LS4yMTcuMzAxLjMwMSAwIDAwLS4wOS0uMjE3LjMyMi4zMjIgMCAwMC0uMjIyLS4wOTIuMzIyLjMyMiAwIDAwLS4yMjIuMDkyLjMwMS4zMDEgMCAwMC0uMDkuMjE3YzAgLjE3Mi4xNC4zMDkuMzEyLjMwOXpNOC40OSAxNS41NjlhLjMyMS4zMjEgMCAwMC4yMjItLjA5Mi4zLjMgMCAwMC4wOS0uMjE3LjMwMS4zMDEgMCAwMC0uMDktLjIxNy4zMjIuMzIyIDAgMDAtLjIyMi0uMDkxLjMyMi4zMjIgMCAwMC0uMjIzLjA5MS4zMDEuMzAxIDAgMDAtLjA5LjIxN2MwIC4xNzEuMTQuMzEuMzEzLjMxem0tMS4xMDctMS41NGEuMzI4LjMyOCAwIDAwLjIyMy0uMDkxLjMwNS4zMDUgMCAwMC0uMTAyLS41MDMuMzI1LjMyNSAwIDAwLS4xMjEtLjAyNC4zMjEuMzIxIDAgMDAtLjIyMi4wOTIuMzAxLjMwMSAwIDAwLS4wOS4yMTdjMCAuMTcxLjE0LjMxLjMxMi4zMXptLS41OTEgMS4zOTFhLjE2Ni4xNjYgMCAwMC4xMTUtLjA0Ny4xNTYuMTU2IDAgMDAuMDQ2LS4xMTMuMTUzLjE1MyAwIDAwLS4wNDctLjExMS4xNjMuMTYzIDAgMDAtLjI2NC4wNS4xNi4xNiAwIDAwLjE1LjIyem0tMS4wMDgtMS41NGEuMTY4LjE2OCAwIDAwLjExNS0uMDQ4LjE1OC4xNTggMCAwMC0uMDU0LS4yNTkuMTY2LjE2NiAwIDAwLS4xMjQgMCAuMTY0LjE2NCAwIDAwLS4wODcuMDg2LjE2LjE2IDAgMDAuMTUuMjJ6bS0uNDYtMS44ODJhLjE1NC4xNTQgMCAwMS0uMDQ3LjExMy4xNjMuMTYzIDAgMDEtLjI2NS0uMDUyLjE2MS4xNjEgMCAwMS4xNS0uMjJjLjA4OCAwIC4xNjIuMDczLjE2Mi4xNnptLjQxMy0xLjQ1NmEuMTY3LjE2NyAwIDAwLjExNi0uMDQ3LjE1Ny4xNTcgMCAwMC0uMDUyLS4yNTkuMTY2LjE2NiAwIDAwLS4xMjUgMCAuMTYxLjE2MSAwIDAwLS4wODcuMDg2LjE2LjE2IDAgMDAuMTQ5LjIyek02LjgzIDguODY2YS4xNjcuMTY3IDAgMDAuMTE1LS4wNDguMTU3LjE1NyAwIDAwLjAzNS0uMTcyLjE1Ny4xNTcgMCAwMC0uMDg3LS4wODYuMTY3LjE2NyAwIDAwLS4wNjMtLjAxMy4xNjcuMTY3IDAgMDAtLjExNS4wNDcuMTU3LjE1NyAwIDAwLS4wNDYuMTEzLjE2LjE2IDAgMDAuMTYxLjE1OXptMi43MjMgNS4yNTRhLjQwMy40MDMgMCAwMC4zNzQtLjU1Mi4zOTQuMzk0IDAgMDAtLjIxOC0uMjE1LjQxOC40MTggMCAwMC0uMTU2LS4wMzEuNDE4LjQxOCAwIDAwLS4yODcuMTE4LjM5NC4zOTQgMCAwMC0uMTE3LjI4YzAgLjIyLjE4LjQuNDA0LjR6TTguNDE0IDEyLjQzYS40MDEuNDAxIDAgMDAuMzc1LS41NS4zOTIuMzkyIDAgMDAtLjIxOS0uMjE2LjQyLjQyIDAgMDAtLjE1Ni0uMDMxLjQyLjQyIDAgMDAtLjI4Ny4xMTguMzkyLjM5MiAwIDAwLS4xMTcuMjhjMCAuMjIxLjE4MS4zOTkuNDA0LjM5OXptMS41MjYtMi4wNWEuMzg5LjM4OSAwIDAxLS4xMTcuMjguNDE2LjQxNiAwIDAxLS4yODcuMTE3LjQxNi40MTYgMCAwMS0uMjg3LS4xMTguMzg5LjM4OSAwIDAxLS4xMTctLjI3OWMwLS4yMjEuMTgxLS40LjQwNC0uNC4yMjQgMCAuNDA0LjE4LjQwNC40em0uNzE4LTEuMjkxYS40MDEuNDAxIDAgMDAuMzc1LS41NS4zOTMuMzkzIDAgMDAtLjIyLS4yMTYuNDIuNDIgMCAwMC0uMTU1LS4wMzIuNDIuNDIgMCAwMC0uMjg4LjExOS4zOTQuMzk0IDAgMDAtLjExNi4yOGMwIC4yMi4xOC4zOTkuNDA0LjM5OXptMS4wNjItMS42MzFhLjQuNCAwIDAwLjM3NC0uNTUuMzkzLjM5MyAwIDAwLS4yMTgtLjIxNy40Mi40MiAwIDAwLS4xNTYtLjAzMi40Mi40MiAwIDAwLS4yODguMTE5LjM5My4zOTMgMCAwMC0uMTE2LjI4YzAgLjIyLjE4LjQuNDA0LjR6bS0xLjA5IDUuMDU1YS41MDYuNTA2IDAgMDAuMzQ3LS4xNDMuNDc2LjQ3NiAwIDAwLS4xNTktLjc4My41MDcuNTA3IDAgMDAtLjE4OC0uMDM3LjUwOS41MDkgMCAwMC0uMzQ4LjE0My40NzUuNDc1IDAgMDAtLjE0LjMzOWMwIC4yNjUuMjE4LjQ4MS40ODguNDgxem0xLjA5LTEuNjUyYS41MDkuNTA5IDAgMDAuMzQ4LS4xNDMuNDc1LjQ3NSAwIDAwLS4xNi0uNzgyLjUwOC41MDggMCAwMC0uMTg4LS4wMzguNTA3LjUwNyAwIDAwLS4zNDcuMTQzLjQ3Ni40NzYgMCAwMC0uMTQxLjMzOGMwIC4yNjYuMjE4LjQ4Mi40ODguNDgyem0yLjIgNi41N2EuNTA2LjUwNiAwIDAwLjM0Ny0uMTQ0LjQ3NS40NzUgMCAwMC0uMTU5LS43ODIuNTA3LjUwNyAwIDAwLS4xODgtLjAzOC41MDguNTA4IDAgMDAtLjM0Ny4xNDMuNDc3LjQ3NyAwIDAwLS4xNDEuMzM4YzAgLjI2Ny4yMTguNDgyLjQ4OC40ODJ6IiBmaWxsPSIjRkRCNzE4Ii8+PHBhdGggZD0iTTE4LjExIDExLjg2MmgtNy4yMzR2LjI5Nmg3LjIzNHYtLjI5NnptLTMuNzU0LTEuNjNIMTIuMDh2LjI5N2gyLjI3NXYtLjI5NnoiIGZpbGw9IiNGREI3MTgiLz48cGF0aCBkPSJNMTUuNjIyIDEyLjE0MWwtMS41NC0xLjkwOGguNDI5bDEuNTQgMS45MDhoLS40Mjl6bS4xNTYgMS40MzFoLTEuNDI3di4yOTdoMS40Mjd2LS4yOTZ6IiBmaWxsPSIjRkRCNzE4Ii8+PHBhdGggZD0iTTE1LjE4NCAxMy44NjlsMS41My0xLjcyOWguNDRsLTEuNTI3IDEuNzI5aC0uNDQzeiIgZmlsbD0iI0ZEQjcxOCIvPjwvZz48ZGVmcz48Y2xpcFBhdGggaWQ9InBpLWNsaXAwXzE1XzIyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDM4djI0SDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PC9zdmc+'],['Visa','data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHJvbGU9ImltZyIgdmlld0JveD0iMCAwIDM4IDI0IiB3aWR0aD0iMzgiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIGFyaWEtbGFiZWxsZWRieT0icGktdmlzYSI+PHRpdGxlIGlkPSJwaS12aXNhIj5WaXNhPC90aXRsZT48cmVjdCB4PSIuNSIgeT0iLjUiIHdpZHRoPSIzNyIgaGVpZ2h0PSIyMyIgcng9IjIuNSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utb3BhY2l0eT0iLjA3IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTM1IDBIM0MxLjMgMCAwIDEuMyAwIDNWMjFDMCAyMi43IDEuNCAyNCAzIDI0SDM1QzM2LjcgMjQgMzggMjIuNyAzOCAyMVYzQzM4IDEuMyAzNi42IDAgMzUgMFoiIGZpbGw9IiMxNDJGQkQiIHN0eWxlPSJmaWxsOiMxNDJGQkQ7ZmlsbDpjb2xvcihkaXNwbGF5LXAzIDAuMDc4NCAwLjE4NDMgMC43NDEyKTtmaWxsLW9wYWNpdHk6MTsiLz48cGF0aCBkPSJNMzUgMUMzNi4xIDEgMzcgMS45IDM3IDNWMjFDMzcgMjIuMSAzNi4xIDIzIDM1IDIzSDNDMS45IDIzIDEgMjIuMSAxIDIxVjNDMSAxLjkgMS45IDEgMyAxSDM1WiIgZmlsbD0iIzE1MzJDQiIgc3R5bGU9ImZpbGw6IzE1MzJDQjtmaWxsOmNvbG9yKGRpc3BsYXktcDMgMC4wODI0IDAuMTk2MSAwLjc5NjEpO2ZpbGwtb3BhY2l0eToxOyIvPjxwYXRoIGQ9Ik0yOS41OTQ0IDEwLjIxNjdIMjkuMjc3OEMyOC44NTU2IDExLjI3MjIgMjguNTM4OSAxMS44IDI4LjIyMjIgMTMuMzgzM0gzMC4yMjc4QzI5LjkxMTEgMTEuOCAyOS45MTExIDExLjA2MTEgMjkuNTk0NCAxMC4yMTY3VjEwLjIxNjdaTTMyLjY1NTYgMTYuNDQ0NEgzMC44NjExQzMwLjc1NTYgMTYuNDQ0NCAzMC43NTU2IDE2LjQ0NDQgMzAuNjUgMTYuMzM4OUwzMC40Mzg5IDE1LjM4ODlMMzAuMzMzMyAxNS4xNzc4SDI3LjhDMjcuNjk0NCAxNS4xNzc4IDI3LjU4ODkgMTUuMTc3OCAyNy41ODg5IDE1LjM4ODlMMjcuMjcyMiAxNi4zMzg5QzI3LjI3MjIgMTYuNDQ0NCAyNy4xNjY3IDE2LjQ0NDQgMjcuMTY2NyAxNi40NDQ0SDI0Ljk1TDI1LjE2MTEgMTUuOTE2N0wyOC4yMjIyIDguNzM4ODlDMjguMjIyMiA4LjIxMTExIDI4LjUzODkgOCAyOS4wNjY3IDhIMzAuNjVDMzAuNzU1NiA4IDMwLjg2MTEgOCAzMC44NjExIDguMjExMTFMMzIuMzM4OSAxNS4wNzIyQzMyLjQ0NDQgMTUuNDk0NCAzMi41NSAxNS44MTExIDMyLjU1IDE2LjIzMzNDMzIuNjU1NiAxNi4zMzg5IDMyLjY1NTYgMTYuMzM4OSAzMi42NTU2IDE2LjQ0NDRWMTYuNDQ0NFpNMTguNTExMSAxNi4xMjc4TDE4LjkzMzMgMTQuMjI3OEMxOS4wMzg5IDE0LjIyNzggMTkuMTQ0NCAxNC4zMzMzIDE5LjE0NDQgMTQuMzMzM0MxOS44ODMzIDE0LjY1IDIwLjYyMjIgMTQuODYxMSAyMS4zNjExIDE0Ljc1NTZDMjEuNTcyMiAxNC43NTU2IDIxLjg4ODkgMTQuNjUgMjIuMSAxNC41NDQ0QzIyLjYyNzggMTQuMzMzMyAyMi42Mjc4IDEzLjgwNTYgMjIuMjA1NiAxMy4zODMzQzIxLjk5NDQgMTMuMTcyMiAyMS42Nzc4IDEzLjA2NjcgMjEuMzYxMSAxMi44NTU2QzIwLjkzODkgMTIuNjQ0NCAyMC41MTY3IDEyLjQzMzMgMjAuMiAxMi4xMTY3QzE4LjkzMzMgMTEuMDYxMSAxOS4zNTU2IDkuNTgzMzMgMjAuMDk0NCA4Ljg0NDQ0QzIwLjcyNzggOC40MjIyMiAyMS4wNDQ0IDggMjEuODg4OSA4QzIzLjE1NTYgOCAyNC41Mjc4IDggMjUuMTYxMSA4LjIxMTExSDI1LjI2NjdDMjUuMTYxMSA4Ljg0NDQ0IDI1LjA1NTYgOS4zNzIyMiAyNC44NDQ0IDEwLjAwNTZDMjQuMzE2NyA5Ljc5NDQ0IDIzLjc4ODkgOS41ODMzMyAyMy4yNjExIDkuNTgzMzNDMjIuOTQ0NCA5LjU4MzMzIDIyLjYyNzggOS41ODMzMyAyMi4zMTExIDkuNjg4ODlDMjIuMSA5LjY4ODg5IDIxLjk5NDQgOS43OTQ0NCAyMS44ODg5IDkuOUMyMS42Nzc4IDEwLjExMTEgMjEuNjc3OCAxMC40Mjc4IDIxLjg4ODkgMTAuNjM4OUwyMi40MTY3IDExLjA2MTFDMjIuODM4OSAxMS4yNzIyIDIzLjI2MTEgMTEuNDgzMyAyMy41Nzc4IDExLjY5NDRDMjQuMTA1NiAxMi4wMTExIDI0LjYzMzMgMTIuNTM4OSAyNC43Mzg5IDEzLjE3MjJDMjQuOTUgMTQuMTIyMiAyNC42MzMzIDE0Ljk2NjcgMjMuNzg4OSAxNS42QzIzLjI2MTEgMTYuMDIyMiAyMy4wNSAxNi4yMzMzIDIyLjMxMTEgMTYuMjMzM0MyMC44MzMzIDE2LjIzMzMgMTkuNjcyMiAxNi4zMzg5IDE4LjcyMjIgMTYuMDIyMkMxOC42MTY3IDE2LjIzMzMgMTguNjE2NyAxNi4yMzMzIDE4LjUxMTEgMTYuMTI3OFYxNi4xMjc4Wk0xNC44MTY3IDE2LjQ0NDRDMTQuOTIyMiAxNS43MDU2IDE0LjkyMjIgMTUuNzA1NiAxNS4wMjc4IDE1LjM4ODlDMTUuNTU1NiAxMy4wNjY3IDE2LjA4MzMgMTAuNjM4OSAxNi41MDU2IDguMzE2NjdDMTYuNjExMSA4LjEwNTU2IDE2LjYxMTEgOCAxNi44MjIyIDhIMTguNzIyMkMxOC41MTExIDkuMjY2NjcgMTguMyAxMC4yMTY3IDE3Ljk4MzMgMTEuMzc3OEMxNy42NjY3IDEyLjk2MTEgMTcuMzUgMTQuNTQ0NCAxNi45Mjc4IDE2LjEyNzhDMTYuOTI3OCAxNi4zMzg5IDE2LjgyMjIgMTYuMzM4OSAxNi42MTExIDE2LjMzODlMMTQuODE2NyAxNi40NDQ0Wk01IDguMjExMTFDNSA4LjEwNTU2IDUuMjExMTEgOCA1LjMxNjY3IDhIOC45MDU1NkM5LjQzMzMzIDggOS44NTU1NiA4LjMxNjY3IDkuOTYxMTEgOC44NDQ0NEwxMC45MTExIDEzLjQ4ODlDMTAuOTExMSAxMy41OTQ0IDEwLjkxMTEgMTMuNTk0NCAxMS4wMTY3IDEzLjdDMTEuMDE2NyAxMy41OTQ0IDExLjEyMjIgMTMuNTk0NCAxMS4xMjIyIDEzLjU5NDRMMTMuMzM4OSA4LjIxMTExQzEzLjIzMzMgOC4xMDU1NiAxMy4zMzg5IDggMTMuNDQ0NCA4SDE1LjY2MTFDMTUuNjYxMSA4LjEwNTU2IDE1LjY2MTEgOC4xMDU1NiAxNS41NTU2IDguMjExMTFMMTIuMjgzMyAxNS45MTY3QzEyLjE3NzggMTYuMTI3OCAxMi4xNzc4IDE2LjIzMzMgMTIuMDcyMiAxNi4zMzg5QzExLjk2NjcgMTYuNDQ0NCAxMS43NTU2IDE2LjMzODkgMTEuNTQ0NCAxNi4zMzg5SDkuOTYxMTFDOS44NTU1NiAxNi4zMzg5IDkuNzUgMTYuMzM4OSA5Ljc1IDE2LjEyNzhMOC4wNjExMSA5LjU4MzMzQzcuODUgOS4zNzIyMiA3LjUzMzMzIDkuMDU1NTYgNy4xMTExMSA4Ljk1QzYuNDc3NzggOC42MzMzMyA1LjMxNjY3IDguNDIyMjIgNS4xMDU1NiA4LjQyMjIyTDUgOC4yMTExMVoiIGZpbGw9IndoaXRlIiBzdHlsZT0iZmlsbDp3aGl0ZTtmaWxsLW9wYWNpdHk6MTsiLz48L3N2Zz4K'],['Mastercard','data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHJvbGU9ImltZyIgdmlld0JveD0iMCAwIDM4IDI0IiB3aWR0aD0iMzgiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIGFyaWEtbGFiZWxsZWRieT0icGktbWFzdGVyIj48dGl0bGUgaWQ9InBpLW1hc3RlciI+TWFzdGVyY2FyZDwvdGl0bGU+PHJlY3QgeD0iLjUiIHk9Ii41IiB3aWR0aD0iMzciIGhlaWdodD0iMjMiIHJ4PSIyLjUiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLW9wYWNpdHk9Ii4wNyIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0zNSAwSDNDMS4zIDAgMCAxLjMgMCAzVjIxQzAgMjIuNyAxLjQgMjQgMyAyNEgzNUMzNi43IDI0IDM4IDIyLjcgMzggMjFWM0MzOCAxLjMgMzYuNiAwIDM1IDBaIiBmaWxsPSIjMUMxQzFDIiBzdHlsZT0iZmlsbDojMUMxQzFDO2ZpbGw6Y29sb3IoZGlzcGxheS1wMyAwLjEwOTggMC4xMDk4IDAuMTA5OCk7ZmlsbC1vcGFjaXR5OjE7Ii8+PHBhdGggZD0iTTM1IDFDMzYuMSAxIDM3IDEuOSAzNyAzVjIxQzM3IDIyLjEgMzYuMSAyMyAzNSAyM0gzQzEuOSAyMyAxIDIyLjEgMSAyMVYzQzEgMS45IDEuOSAxIDMgMUgzNVoiIGZpbGw9IiMyMzIzMjMiIHN0eWxlPSJmaWxsOiMyMzIzMjM7ZmlsbDpjb2xvcihkaXNwbGF5LXAzIDAuMTM3MyAwLjEzNzMgMC4xMzczKTtmaWxsLW9wYWNpdHk6MTsiLz48cGF0aCBkPSJNMTQuNjM2NCAxOS4yNzI3QzE4Ljg1MzggMTkuMjcyNyAyMi4yNzI3IDE1Ljg1MzggMjIuMjcyNyAxMS42MzY0QzIyLjI3MjcgNy40MTg5MiAxOC44NTM4IDQgMTQuNjM2NCA0QzEwLjQxODkgNCA3IDcuNDE4OTIgNyAxMS42MzY0QzcgMTUuODUzOCAxMC40MTg5IDE5LjI3MjcgMTQuNjM2NCAxOS4yNzI3WiIgZmlsbD0iI0VCMDAxQiIgc3R5bGU9ImZpbGw6I0VCMDAxQjtmaWxsOmNvbG9yKGRpc3BsYXktcDMgMC45MjE2IDAuMDAwMCAwLjEwNTkpO2ZpbGwtb3BhY2l0eToxOyIvPjxwYXRoIGQ9Ik0yMy4zNjM3IDE5LjI3MjdDMjcuNTgxMSAxOS4yNzI3IDMxIDE1Ljg1MzggMzEgMTEuNjM2NEMzMSA3LjQxODkyIDI3LjU4MTEgNCAyMy4zNjM3IDRDMTkuMTQ2MiA0IDE1LjcyNzMgNy40MTg5MiAxNS43MjczIDExLjYzNjRDMTUuNzI3MyAxNS44NTM4IDE5LjE0NjIgMTkuMjcyNyAyMy4zNjM3IDE5LjI3MjdaIiBmaWxsPSIjRjc5RTFCIiBzdHlsZT0iZmlsbDojRjc5RTFCO2ZpbGw6Y29sb3IoZGlzcGxheS1wMyAwLjk2ODYgMC42MTk2IDAuMTA1OSk7ZmlsbC1vcGFjaXR5OjE7Ii8+PHBhdGggZD0iTTIyLjI3MjcgMTEuNjM2MkMyMi4yNzI3IDkuMDE3OTcgMjAuOTYzNyA2LjcyNzA2IDE5IDUuNDE3OTdDMTcuMDM2NCA2LjgzNjE1IDE1LjcyNzMgOS4xMjcwNiAxNS43MjczIDExLjYzNjJDMTUuNzI3MyAxNC4xNDUyIDE3LjAzNjQgMTYuNTQ1MiAxOSAxNy44NTQzQzIwLjk2MzcgMTYuNTQ1MiAyMi4yNzI3IDE0LjI1NDMgMjIuMjcyNyAxMS42MzYyWiIgZmlsbD0iI0ZGNUYwMCIgc3R5bGU9ImZpbGw6I0ZGNUYwMDtmaWxsOmNvbG9yKGRpc3BsYXktcDMgMS4wMDAwIDAuMzcyNSAwLjAwMDApO2ZpbGwtb3BhY2l0eToxOyIvPjwvc3ZnPgo=']];   // íconos oficiales de pago (los mismos que usa Shopify/Paisa)
function renderCats(){const av=PRODUCTS.filter(p=>!p.proximo&&!p.agotado),sec=$('#cats');
  if(av.length<2){sec.hidden=true;return}
  const used=new Set(),pick=f=>{const x=av.find(p=>f(p)&&!used.has(p.id));if(x)used.add(x.id);return x},cards=[];
  [['Hombre','Tallas 40 a 44'],['Mujer','Tallas 36 a 39']].forEach(([g,l])=>{if(!av.some(p=>p.gender===g||p.gender==='Unisex'))return;
    const x=pick(p=>p.gender===g&&p.shoe)||pick(p=>p.gender===g)||pick(p=>p.gender==='Unisex'&&p.shoe);if(x)cards.push(['g:'+g,g,l,x])});
  const y=pick(()=>true)||av[0];cards.push(['all','Todos los modelos',`${av.length} modelos disponibles`,y]);
  $('#catRow').innerHTML=cards.map(([go,t,s,x])=>`<a class="cat" href="#catalogo" data-go="${esc(go)}"><img src="${esc(CAT_IMG[go]||x.thumb)}" alt="" loading="lazy" decoding="async"><span class="ct"><small>${esc(s)}</small><b>${esc(t)}${ICON.arrowR}</b></span></a>`).join('');
  sec.hidden=false}
/* logos de las marcas (trazos de Simple Icons); las que no tienen logo salen con su letra */
const LOGO_P={"nike": "M24 7.8L6.442 15.276c-1.456.616-2.679.925-3.668.925-1.12 0-1.933-.392-2.437-1.177-.317-.504-.41-1.143-.28-1.918.13-.775.476-1.6 1.036-2.478.467-.71 1.232-1.643 2.297-2.8a6.122 6.122 0 00-.784 1.848c-.28 1.195-.028 2.072.756 2.632.373.261.886.392 1.54.392.522 0 1.11-.084 1.764-.252L24 7.8z", "adidas": "m24 19.535-8.697-15.07-4.659 2.687 7.145 12.383Zm-8.287 0L9.969 9.59 5.31 12.277l4.192 7.258ZM4.658 14.723l2.776 4.812H1.223L0 17.41Z", "jordan": "M13.55 2.194v-.075c0-.35.113-.663.338-.938.225-.275.512-.412.862-.412s.663.112.938.337.425.525.45.9c.025.375-.088.688-.338.938s-.55.375-.9.375l-.225.075.075.112-.075.413-.15 1.2c.05.05.075.1.075.15l-.15.75c-.05.1-.1.175-.15.225l-.075.3a22.59 22.59 0 01-.45 1.575v.15c-.05.25-.087.45-.112.6-.025.15-.113.4-.263.75-.1.2-.1.525 0 .975l.075.075c0 .15.063.325.188.525s.187.375.187.525c.05 1-.025 1.85-.225 2.55l.15.45c.6.3.775.625.525.975l.375.15c.6.3 1.025.562 1.275.787.25.225.5.463.75.713.2.05.35.125.45.225l.225.075c1.05.7 2.1 1.55 3.15 2.55l.3.225v.075l-.075.15.225.15h.075c.15.1.25.15.3.15h.075c.05 0 .1-.025.15-.075l.15-.075c.1-.1.2-.175.3-.225h.3c.05 0 .05.025 0 .075l-.3.15-.375.45h.525l.525.075c.15-.05.275-.1.375-.15l.375-.225c.15-.05.3 0 .45.15h.075c.05.05.025.125-.075.225l-.9.825c-.25.2-.475.325-.675.375l-.975.675c-.05.05-.1.05-.15 0l-.225-.3-.15-.3-.188-.263-.225-.3-.187-.225-.15-.187-.3-.225c-.1 0-.2-.025-.3-.075l-.975-.75c-.15 0-.325-.075-.525-.225-.75-.65-1.25-1.05-1.5-1.2l-.45-.3-.9-.15c-.3-.05-.7-.2-1.2-.45l-.6-.3c-.4-.2-.675-.3-.825-.3l-.3-.15c-.2-.05-.35-.1-.45-.15l-.15-.15c-.1 0-.2.025-.3.075l-1.5.75-1.875.825c-.5.4-.975.725-1.425.975l-.825.375-1.275.9c-.1.1-.2.1-.3 0l-.15.15c-.15.05-.25.075-.3.075l-.3.15v.15H3.2l-.15.225c-.1.2-.2.312-.3.337-.1.025-.162.063-.187.113a.434.434 0 01-.075.112l-.15.15-.225.15-.338-.037-.45.075-.3.075c-.25.05-.45.012-.6-.113-.15-.125-.275-.312-.375-.562-.1-.15-.05-.275.15-.375l.075-.075c.05-.05.125-.075.225-.075h.45l.6-.225.3-.075c0-.1.025-.175.075-.225.05-.05.125-.075.225-.075v-.075a.666.666 0 01-.075-.3c-.05-.1-.063-.175-.037-.225.025-.05.05-.075.075-.075h.037l.075.225c.05.25.125.325.225.225l.075-.15c.05-.1.125-.15.225-.15l.15.15.15-.15-.075-.075c0-.05.025-.075.075-.075l.3-.3c.25-.3.55-.575.9-.825.7-.55 1.45-.975 2.25-1.275.25-.25.525-.375.825-.375.2-.35.5-.725.9-1.125.35-.25.6-.425.75-.525.1-.2.225-.3.375-.3h.075l.15-.15c.1-.05.175-.1.225-.15v-.375c0-.25.025-.45.075-.6.05-.15.175-.225.375-.225l.3-.3c-.1-.2-.15-.425-.15-.675h-.075c-.1-.15-.15-.3-.15-.45-.15-.25-.25-.45-.3-.6H9.65c-.05.15-.175.25-.375.3l-.075.15c-.2.35-.375.612-.525.787-.15.175-.425.388-.825.638-.25.25-.425.525-.525.825-.05.15-.05.3 0 .45l-.075.15h.075c0 .1.025.15.075.15h.075c.1.05.15.112.15.187s-.075.1-.225.075a.606.606 0 01-.337-.15c-.075-.075-.138-.112-.188-.112l-.225.225c-.1.15-.2.212-.3.187-.1-.025-.125-.062-.075-.112l.075-.075c.05-.1.05-.15 0-.15l-.6.15c-.05.05-.112.05-.187 0s-.063-.1.037-.15l.375-.15c0-.05-.025-.075-.075-.075-.2.1-.4.125-.6.075l-.375-.075-.075-.075c0-.05.025-.075.075-.075.2.05.45.025.75-.075l.525-.225.6-.675.075-.15c.2-.4.413-.763.638-1.088a3.68 3.68 0 01.712-.787l.075-.3c.1-.2.2-.375.3-.525.1-.15.225-.35.375-.6l.225-.3c.2-.3.425-.45.675-.45l.225-.225c.05-.05.075-.125.075-.225l.15-.15-.075-.075c-.3-.25-.45-.475-.45-.675-.05-.35.063-.65.338-.9s.55-.363.825-.338c.275.025.487.113.637.263l.15.15c.05 0 .075.025.075.075l.3.15v.225c.1.1.15.175.15.225.1-.15.25-.325.45-.525l.375-1.2c0-.2.05-.4.15-.6l.15-.225v-.15l.225-.9h.15l.225-.9a.933.933 0 000-.525l-.3-.75-.15-.6z", "newbalance": "M12.169 10.306l1.111-1.937 3.774-.242.132-.236-3.488-.242.82-1.414h6.47c1.99 0 3.46.715 2.887 2.8-.17.638-.979 2.233-3.356 2.899.507.06 1.76.616 1.54 2.057-.384 2.558-3.69 3.774-5.533 3.774l-7.641.006-.38-1.48 4.005-.28.137-.237-4.346-.264-.467-1.755 6.178-.363.137-.231-11.096-.693.534-.925 11.948-.775.138-.231-3.504-.231m5 .385l1.1-.006c.738-.005 1.502-.34 1.783-1.018.259-.632-.088-1.171-.55-1.166h-1.067l-1.266 2.19zm-1.27 2.195l-1.326 2.305h1.265c.589 0 1.64-.292 1.964-1.128.302-.781-.253-1.177-.638-1.177h-1.266zM6.26 16.445l-.77 1.315L0 17.77l.534-.923 5.726-.402zm.385-10.216l4.417.006.336 1.248-5.276-.33.523-.924zm5 2.245l.484 1.832-7.542-.495.528-.92 6.53-.417zm-3.84 5.281l-.957 1.661-5.32-.302.534-.924 5.743-.435z", "puma": "M23.845 3.008c-.417-.533-1.146-.106-1.467.08-2.284 1.346-2.621 3.716-3.417 5.077-.626 1.09-1.652 1.89-2.58 1.952-.686.049-1.43-.084-2.168-.405-1.807-.781-2.78-1.792-3.017-1.97-.487-.37-4.23-4.015-7.28-4.164 0 0-.372-.75-.465-.763-.222-.025-.45.451-.616.501-.15.053-.413-.512-.565-.487-.153.02-.302.586-.6.877-.22.213-.486.2-.637.463-.052.096-.034.265-.093.42-.127.32-.551.354-.555.697 0 .381.357.454.669.72.248.212.265.362.554.461.258.088.632-.187.964-.088.277.081.543.14.602.423.054.256 0 .658-.34.613-.112-.015-.598-.174-1.198-.11-.725.077-1.553.309-1.634 1.11-.041.447.514.97 1.055.866.371-.071.196-.506.399-.716.267-.27 1.772.944 3.172.944.593 0 1.031-.15 1.467-.605.04-.029.093-.102.155-.11a.632.632 0 01.195.088c1.131.897 1.984 2.7 6.13 2.721.582.007 1.25.279 1.796.777.48.433.764 1.125 1.037 1.825.418 1.053 1.161 2.069 2.292 3.203.06.068.99.78 1.06.833.012.01.084.167.053.255-.02.69-.123 2.67 1.365 2.753.366.02.275-.231.275-.41-.005-.341-.065-.685.113-1.04.253-.478-.526-.709-.509-1.756.019-.784-.645-.651-.984-1.25-.19-.343-.368-.532-.35-.946.073-2.38-.517-3.948-.805-4.327-.227-.294-.423-.403-.207-.54 1.24-.815 1.525-1.574 1.525-1.574.66-1.541 1.256-2.945 2.075-3.57.166-.12.589-.44.852-.56.763-.362 1.173-.578 1.388-.788.356-.337.635-1.053.294-1.48z", "reebok": "M14.991 11.48C17.744 10.38 19.458 9.748 24 8.64c-2.467.163-7.922.537-11.682 1.271l2.673 1.57m-8.56 3.651h3.6c.713-1.08 1.422-1.606 2.248-2.191a71.382 71.382 0 00-1.892-.701c-2.297 1.014-3.575 2.375-3.953 2.892m.709-3.928c-3.21 1.147-4.994 2.393-6.199 3.928h3.975c.387-.539 1.862-2.093 4.633-3.174a57.092 57.092 0 00-2.41-.754M8.79 8.788H0c8.862 1.6 13.133 3.66 20 6.572-.587-.439-10.051-6.013-11.209-6.572"};
const LOGO_W={louisvuitton:'<span class="wm lv">LOUIS VUITTON</span>',hugoboss:'<span class="wm boss">BOSS</span>',boss:'<span class="wm boss">BOSS</span>',numeris:'<span class="wm nm">NUMERIS</span>'};
function logoHTML(n){const k=String(n).toLowerCase().normalize('NFD').replace(/[^a-z]/g,'');return LOGO_P[k]?`<svg class="lg lg-${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${LOGO_P[k]}"/></svg>`:LOGO_W[k]||`<span class="wm">${esc(n)}</span>`}
function renderMarcas(){const bs=brands().filter(([n])=>!/^camis/i.test(n)),sec=$('#marcas');if(bs.length<2){sec.hidden=true;return}
  $('#mRow').innerHTML=bs.map(([n,c])=>`<button type="button" class="mk${F.b===n?' on':''}" data-go="b:${esc(n)}" aria-label="${esc(n)} · ${c} ${c===1?'modelo':'modelos'}" title="${esc(n)}">${logoHTML(n)}</button>`).join('');sec.hidden=false}

/* ---------- ir a una categoría (encabezado, menú, tarjetas, marcas y pie) ---------- */
function goSec(id){const el=document.getElementById(id);if(!el||el.hidden)return;const y=el.getBoundingClientRect().top+scrollY-$('#nav').offsetHeight-6;scrollTo({top:Math.max(0,y),behavior:RM?'auto':'smooth'})}
function goCat(v){const i=v.indexOf(':'),k=i<0?v:v.slice(0,i),val=i<0?'':v.slice(i+1);
  if(k==='sec')return goSec(val);
  Object.assign(F,{g:'all',b:'all',pr:'all',q:'',o:false,t:''});['#qM','#qD','#qN'].forEach(s=>$(s).value='');
  if(k==='g')F.g=val;else if(k==='b')F.b=val;else if(k==='o')F.o=true;else if(k==='t')F.t=val;
  renderChips();renderGrid(true);setTimeout(scrollToGrid,60)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-go],[data-tallas]');if(!a||e.metaKey||e.ctrlKey)return;e.preventDefault();
  const act=a.dataset.go!=null?()=>goCat(a.dataset.go):()=>openTF(null);
  if(UI.mn){afterClose=act;closeLayer('mn')}else act()});

/* ---------- menú del celular ---------- */
function showMenu(){UI.mn=true;$('#mnBr').innerHTML=brands().map(([n,c])=>`<button type="button" data-go="b:${esc(n)}">${esc(n)}<sup>${c}</sup></button>`).join('');$('#menu').classList.add('on')}
function hideMenu(){UI.mn=false;$('#menu').classList.remove('on')}
$('#menuBtn').onclick=()=>openLayer({mn:true});
$('#mnX').onclick=()=>closeLayer('mn');
$('#mnHome').onclick=e=>{e.preventDefault();afterClose=()=>scrollTo({top:0,behavior:RM?'auto':'smooth'});closeLayer('mn')};

/* ---------- encuentra tu talla ---------- */
const TF={p:null,g:'',sz:''};
function openTF(p){TF.p=p||null;TF.sz='';TF.g='';
  if(p&&p.nums.length){const lo=p.nums.some(n=>n<=39),hi=p.nums.some(n=>n>=40);TF.g=lo&&!hi?'Mujer':hi&&!lo?'Hombre':''}
  renderTF();openLayer({tf:true})}
function showTF(){UI.tf=true;$('#tf').classList.add('on')}
function hideTF(){UI.tf=false;$('#tf').classList.remove('on')}
$('#tfX').onclick=()=>closeLayer('tf');
function renderTF(){const B=$('#tfB'),p=TF.p;B.scrollTop=0;
  if(!TF.g){B.innerHTML=`<p class="tfq">¿Para quién son?</p><div class="tfo">${[['Mujer','Tallas 36 a 39'],['Hombre','Tallas 40 a 44']].map(([g,l])=>`<button type="button" data-tfg="${g}"><span><b>${g}</b><small>${l}</small></span>${ICON.r}</button>`).join('')}</div>`;return}
  if(!TF.sz){const lst=TF.g==='Mujer'?TALLAS.m:TALLAS.h;
    B.innerHTML=`<p class="tfq">¿Cuánto mide tu pie?</p><p class="tfs">Párate sobre una hoja, marca el talón y la punta del dedo más largo y mide en centímetros. Si quedas entre dos tallas, elige la mayor.</p><div class="tfo">${lst.map(([s,cm])=>`<button type="button" data-tfs="${s}"><span><b>${cm} cm</b></span><em>Talla ${s}</em></button>`).join('')}</div><button type="button" class="tflink" data-tfback="g">Son para ${TF.g==='Mujer'?'hombre':'mujer'}</button>`;return}
  const s=TF.sz,hi=`Hola Korven \u{1F44B} Quiero confirmar mi talla (${s})${p?' para '+full(p):''}.`;
  let h=`<div class="tfr"><small>Tu talla es</small><div class="big">${s}</div>`;
  if(p){const it=p.sizeItems.find(z=>String(z.nombre)===s);
    if(it&&!it.agotado)h+=`<p>Está disponible en ${esc(full(p))}.</p><button type="button" class="btn btn-g" data-tfpick="${esc(it.id)}">Elegir talla ${s}</button>`;
    else h+=`<p>${it?'Esta talla está agotada':'Este modelo no viene en talla '+s} en ${esc(full(p))}.</p>${PRODUCTS.some(x=>x.id!==p.id&&hasSize(x,s))?`<button type="button" class="btn btn-g" data-tfsee="${s}">Ver modelos en talla ${s}</button>`:''}`}
  else h+=PRODUCTS.some(x=>hasSize(x,s))?`<button type="button" class="btn btn-g" data-tfsee="${s}">Ver modelos en talla ${s}</button>`:`<p>Por ahora no tenemos modelos disponibles en talla ${s}. Escríbenos y te avisamos cuando lleguen.</p>`;
  B.innerHTML=h+`<a class="ask" target="_blank" rel="noopener" href="${waLink(hi)}">${ICON.wa}<span>¿Dudas? <u>Te asesoramos por WhatsApp</u></span></a><button type="button" class="tflink" data-tfback="s">Volver a medir</button></div>`}
$('#tfB').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.tfg){TF.g=d.tfg;renderTF()}
  else if(d.tfs){TF.sz=d.tfs;renderTF()}
  else if(d.tfback==='g'){TF.g=TF.g==='Mujer'?'Hombre':'Mujer';renderTF()}
  else if(d.tfback==='s'){TF.sz='';renderTF()}
  else if(d.tfpick){const x=$(`#pSz .sbtn[data-g="size"][data-id="${CSS.escape(d.tfpick)}"]`);if(x&&!x.disabled)x.click();closeLayer('tf');setTimeout(()=>{const w=$('#pSzW');if(w)w.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'})},380)}
  else if(d.tfsee){afterClose=()=>goCat('t:'+d.tfsee);goHome()}};

/* ---------- video de «Nuestra historia» (solo descarga si lo tocan) ---------- */
(function(){const fig=$('#hVid'),v=$('#hVideo');if(!fig||!v)return;
  $('.play',fig).onclick=()=>{fig.classList.add('on');v.controls=true;v.muted=false;const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{v.muted=true;v.play().catch(()=>{fig.classList.remove('on');v.controls=false})})};
  v.addEventListener('ended',()=>{fig.classList.remove('on');v.controls=false;try{v.currentTime=0}catch(e){}});
  if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{if(!e.isIntersecting&&!v.paused)v.pause()},{threshold:.15}).observe(fig)})();

/* ---------- apariciones ---------- */
const revIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');revIO.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
function splitWords(el){const walk=(node,acc)=>{[...node.childNodes].forEach(n=>{if(n.nodeType===3){const parts=n.textContent.split(/(\s+)/);const frag=document.createDocumentFragment();parts.forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){frag.append(t);return}const w=document.createElement('span');w.className='w';const s=document.createElement('span');s.textContent=t;s.style.setProperty('--i',acc.i++);w.append(s);frag.append(w)});n.replaceWith(frag)}else walk(n,acc)})};walk(el,{i:0})}
$$('.split').forEach(el=>{splitWords(el);revIO.observe(el)});
$$('.rv').forEach(el=>revIO.observe(el));

/* ---------- desplazamiento ---------- */
let lastY=0;const NAV=$('#nav');
function onScroll(){const y=scrollY,lock=document.body.classList.contains('lock');
  if(!lock){const cat=$('#catalogo').getBoundingClientRect();const inCat=MOB()&&cat.top<80&&cat.bottom>innerHeight*.5;
    if(inCat&&y>lastY+4&&!$('#srchM').classList.contains('on'))document.body.classList.add('navhide');else if(y<lastY-4||!inCat)document.body.classList.remove('navhide');if(Math.abs(y-lastY)>4||!inCat)lastY=y}
  const n=bagCount(),bar=n>0&&!lock;document.body.classList.toggle('hasbar',bar);
  $('#waFloat').classList.toggle('on',!lock&&y>innerHeight*.7)}
addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});
$('#lb').onclick=()=>$('#lb').classList.remove('on');

/* ---------- arranque ---------- */
function refreshAll(){renderAnn();renderHero();renderCats();renderMarcas();renderChips();renderGrid(false);renderBag();
  if(pendingPV&&byId[pendingPV]){const id=pendingPV;pendingPV=null;if(UI.pv!==id)openLayer({pv:id})}}
renderAnn();renderFAQ();renderLinks();
// enlace directo a un producto (?p=ID): primero el inicio en el historial, así «atrás» vuelve al catálogo
const P0=new URLSearchParams(location.search).get('p');
history.replaceState({},'',urlFor({}));
if(P0)pendingPV=P0;
const cached=store.get(CAT_KEY,null);
if(cached&&cached.ok&&Array.isArray(cached.productos)&&cached.productos.length){applyCatalog(cached);refreshAll()}else{renderGrid(false);renderBag()}
fetchCatalog().then(j=>{if(j){const sg=x=>x.productos.map(p=>p.id+':'+p.precio+':'+(p.antes||0)).join();const changed=!cached||j.actualizado!==cached.actualizado||!CAT_OK||sg(j)!==sg(cached);applyCatalog(j);if(changed)refreshAll()}
  else if(!CAT_OK){CAT_OK=true;PRODUCTS=[];pendingPV=null;renderGrid(false);renderBag()}});

/* ---------- catálogo en vivo (dic-2026): lo que se guarda en Billon aparece solo, sin recargar la página ----------
   Revisa al volver a la pestaña o a la app, y cada 30 s mientras la página está a la vista. */
let vivoBusy=false,vivoUlt=Date.now();
function sinParpadeo(){document.body.classList.add('vivo');$$('#grid .pc').forEach(c=>c.classList.add('in'));
  $$('#grid .media img').forEach(i=>{if(i.complete&&i.naturalWidth)i.classList.add('ok')});   // fotos ya descargadas: visibles sin desvanecer
  setTimeout(()=>document.body.classList.remove('vivo'),1200)}
// la ficha abierta se vuelve a dibujar con los datos nuevos sin perder talla, opción, cantidad ni la foto que se estaba viendo
function refrescarFicha(id){const pv=$('#pv'),y=pv.scrollTop,sl=$('#pgSl'),x=sl?sl.scrollLeft:0,prev={...sel};
  pv.classList.add('nt');showProduct(id);pv.scrollTop=y;
  ['size','opt','vr'].forEach(g=>{const it=prev[g];if(!it||!it.id)return;const b=$(`#pSz .sbtn[data-g="${g}"][data-id="${CSS.escape(it.id)}"]`);if(b&&!b.disabled)b.click()});
  if(prev.q>1&&$('#pQty')){sel.q=prev.q;$('#pQty span').textContent=prev.q}
  const s2=$('#pgSl');if(s2&&x){s2.style.scrollBehavior='auto';s2.scrollLeft=x;s2.style.scrollBehavior=''}
  setTimeout(()=>pv.classList.remove('nt'),60)}
function aplicarVivo(j){const id=UI.pv,antes=id&&byId[id]?JSON.stringify(byId[id]):'',n=SHOWN,y=scrollY,libre=!document.body.classList.contains('lock');
  applyCatalog(j);refreshAll();
  while(SHOWN<n&&SHOWN<LIST.length)appendPage();   // mismos modelos cargados que antes: la página no se encoge ni salta
  sinParpadeo();
  if(libre&&Math.abs(scrollY-y)>1){const h=document.documentElement;h.style.scrollBehavior='auto';scrollTo(0,y);h.style.scrollBehavior=''}
  if(id&&UI.pv===id){if(!byId[id]){closeLayer('pv');toast('Este modelo ya no está disponible')}else if(JSON.stringify(byId[id])!==antes)refrescarFicha(id)}}
async function vivo(){if(vivoBusy||document.hidden||!CAT_OK)return;vivoBusy=true;vivoUlt=Date.now();
  try{const j=await fetchCatalog(true);if(!j||j.partial||(Date.parse(j.actualizado)||0)<=CAT_TS)return;
    if(UI.bag||UI.fs||UI.tf){catPend=j;return}
    catPend=null;aplicarVivo(j)}catch(e){}finally{vivoBusy=false}}
let vivoTs=[];
const alVolver=()=>{if(document.hidden)return;if(Date.now()-vivoUlt>=1000)vivo();   // «focus» y «visibilitychange» llegan juntos: una sola consulta
  vivoTs.forEach(clearTimeout);vivoTs=[5000,11000].map(ms=>setTimeout(vivo,ms))};   // 2.ª y 3.ª mirada: por si Billon aún se estaba poniendo al día
document.addEventListener('visibilitychange',alVolver);addEventListener('focus',alVolver);addEventListener('pageshow',e=>{if(e.persisted)alVolver()});
setInterval(()=>{if(Date.now()-vivoUlt>=25000)vivo()},30000);
setTimeout(vivo,6000);
onScroll();
