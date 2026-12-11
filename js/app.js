/* SportShop – interfaz gráfica (HTML + CSS + JS, sin dependencias).
   Los correos se SIMULAN en pantalla; en producción los enviaría el servidor. */
(()=>{
const $=(s,r=document)=>r.querySelector(s);
const money=n=>'$'+Math.round(n).toLocaleString('es-CO');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ld=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch{return d}};
const K=['user','pend','cart','orders','sess'];
const S={};K.forEach(k=>S[k]=ld('ss_'+k,k==='cart'||k==='orders'?[]:k==='sess'?false:null));
const save=()=>{try{K.forEach(k=>localStorage.setItem('ss_'+k,JSON.stringify(S[k])))}catch{}};
const P=[
{id:1,n:'Tenis Runner Pro',p:229900,e:'👟',c:'Running',d:'Tenis livianos con amortiguación para correr largas distancias.'},
{id:2,n:'Balón de fútbol N.º 5',p:89900,e:'⚽',c:'Fútbol',d:'Balón profesional de costuras reforzadas para cancha y entrenamiento.'},
{id:3,n:'Mancuernas 10 kg',p:119900,e:'🏋️',c:'Gimnasio',d:'Par de mancuernas con agarre antideslizante.'},
{id:4,n:'Casco de ciclismo',p:149900,e:'🚴',c:'Ciclismo',d:'Casco ventilado y ajustable, certificado de seguridad.'},
{id:5,n:'Camiseta deportiva',p:59900,e:'👕',c:'Running',d:'Tela transpirable de secado rápido.'},
{id:6,n:'Guantes de gimnasio',p:39900,e:'🧤',c:'Gimnasio',d:'Protegen las manos y mejoran el agarre.'}];
const CATS=['Running','Gimnasio','Fútbol','Ciclismo'];
let filtro={q:'',c:''};
const logged=()=>!!(S.sess&&S.user&&S.user.ok);
const cartN=()=>S.cart.reduce((a,c)=>a+c.q,0);
const sub=()=>S.cart.reduce((a,c)=>a+c.q*P.find(p=>p.id===c.id).p,0);
const ENVIO=12000;
const go=h=>{location.hash=h};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)};
const fld=(id,l,t='text',x='')=>`<label for="${id}">${l}</label><input id="${id}" name="${id}" type="${t}" ${x}>`;
const mail=(a,para,b)=>`<div class="mail"><b>Correo enviado a:</b> ${esc(para)}<br><b>Asunto:</b> ${a}<hr>${b}</div>`;
const steps=n=>`<div class="steps" aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div><p class="hint">Registro · paso ${n} de 3</p>`;
const grid=()=>{const l=P.filter(p=>(!filtro.c||p.c===filtro.c)&&p.n.toLowerCase().includes(filtro.q.toLowerCase()));
 return l.length?l.map(p=>`<article class="prod"><a href="#/producto/${p.id}"><div class="im" aria-hidden="true">${p.e}</div><h3>${p.n}</h3></a><p class="pr">${money(p.p)}</p><button class="btn sm" data-act="add" data-id="${p.id}">Agregar al carrito</button></article>`).join(''):'<p>No encontramos productos con ese filtro.</p>'};
const line=(i,ctl)=>`<div class="line"><div class="im" aria-hidden="true">${i.e}</div><div><b>${i.n}</b><br><span class="hint">${money(i.p)}${i.q?' · x'+i.q:''}</span></div>${ctl||''}</div>`;

const V={};
V['/']=()=>`<h1>Catálogo deportivo</h1><div class="bar"><input id="q" type="search" placeholder="Buscar productos" aria-label="Buscar productos" value="${esc(filtro.q)}">
<button class="chip ${filtro.c?'':'on'}" data-act="cat" data-v="">Todos</button>${CATS.map(c=>`<button class="chip ${filtro.c===c?'on':''}" data-act="cat" data-v="${c}">${c}</button>`).join('')}</div><div class="grid" id="grid">${grid()}</div>`;
V.prod=id=>{const p=P.find(x=>x.id===id);if(!p)return V.nf();return `<a href="#/">‹ Volver al catálogo</a><div class="card wide two"><div class="im big" aria-hidden="true">${p.e}</div><div><h1>${p.n}</h1><p class="pr" style="font-size:1.5rem">${money(p.p)}</p><p>${p.d}</p><label for="talla">Talla / presentación</label><select id="talla"><option>Única</option><option>S</option><option>M</option><option>L</option></select><button class="btn" data-act="add" data-id="${p.id}">Agregar al carrito</button><a class="btn g" href="#/carrito">Ver carrito</a></div></div>`};
V['/login']=()=>`<form class="card" id="flogin" novalidate><h1>Ingresar</h1>${fld('correo','Correo electrónico','email','autocomplete="email"')}${fld('pass','Contraseña','password','autocomplete="current-password"')}<div class="err" role="alert"></div><button class="btn">Ingresar</button><a class="btn g" href="#/registro">Crear cuenta</a></form>`;
V['/registro']=()=>`<form class="card" id="freg" novalidate><h1>Crear cuenta</h1>${steps(1)}${fld('nombre','Nombre completo','text','autocomplete="name"')}${fld('doc','Documento de identidad','text','inputmode="numeric"')}${fld('correo','Correo electrónico','email','autocomplete="email"')}${fld('tel','Teléfono celular','tel','inputmode="numeric" placeholder="10 dígitos"')}${fld('pass','Contraseña (mínimo 8 caracteres)','password','autocomplete="new-password"')}<div class="err" role="alert"></div><button class="btn">Continuar</button></form>`;
V['/tarjeta']=()=>{if(!S.pend){go('/registro');return ''}return `<form class="card" id="fcard" novalidate><h1>Vincula tu tarjeta</h1>${steps(2)}<p class="hint">Se requiere una tarjeta de crédito activa para completar el registro.</p><div class="cc" aria-hidden="true">💳 •••• •••• •••• ••••<br><small>${esc(S.pend.nombre.toUpperCase())}</small></div>${fld('cn','Número de tarjeta','text','inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242"')}${fld('ct','Titular','text','autocomplete="cc-name"')}<div class="row"><div>${fld('cv','Vence (MM/AA)','text','placeholder="08/29" autocomplete="cc-exp"')}</div><div>${fld('cc','CVV','password','inputmode="numeric" maxlength="4" autocomplete="cc-csc"')}</div></div><div class="err" role="alert"></div><button class="btn">Registrar y vincular</button></form>`};
V['/verificar']=()=>{if(!S.user){go('/registro');return ''}return `<div class="card"><h1>Valida tu correo</h1>${steps(3)}<div class="ok" aria-hidden="true">✉️</div>${mail('Confirma tu registro en SportShop',S.user.correo,`Hola ${esc(S.user.nombre)}, gracias por unirte a SportShop. Valida tu cuenta para empezar a comprar.<br><br><button class="btn sm" data-act="valid">Validar correo</button>`)}<p class="hint">En la versión final este correo lo envía el servidor.</p></div>`};
V['/carrito']=()=>{if(!S.cart.length)return `<div class="card ctr"><div class="ok" aria-hidden="true">🛒</div><h1>Tu carrito está vacío</h1><a class="btn" href="#/">Ver catálogo</a></div>`;
 const l=S.cart.map(c=>{const p=P.find(x=>x.id===c.id);return line({...p,q:0,p:p.p},`<div class="qty"><button data-act="dec" data-id="${c.id}" aria-label="Quitar uno">−</button><b>${c.q}</b><button data-act="inc" data-id="${c.id}" aria-label="Agregar uno">+</button></div>`)}).join('');
 return `<h1>Mi carrito</h1><div class="card wide">${l}<div class="tot"><span>Subtotal</span><span>${money(sub())}</span></div><div class="tot"><span>Envío</span><span>${money(ENVIO)}</span></div><div class="tot b"><span>Total</span><span>${money(sub()+ENVIO)}</span></div><a class="btn" href="#/pago">Ir a pagar</a></div>`};
V['/pago']=()=>{if(!S.cart.length){go('/carrito');return ''}return `<form class="card" id="fpay" novalidate><h1>Pagar</h1>${fld('dir','Dirección de envío','text','autocomplete="street-address"')}<label for="mp">Método de pago</label><select id="mp"><option>Tarjeta •••• ${S.user.card}</option></select><div class="tot b"><span>Total a pagar</span><span>${money(sub()+ENVIO)}</span></div><div class="err" role="alert"></div><button class="btn">Confirmar compra</button><a class="btn g" href="#/carrito">Volver al carrito</a></form>`};
V['/confirmacion']=()=>{const o=S.orders[0];if(!o)return V['/']();return `<div class="card"><div class="ok" aria-hidden="true">✅</div><h1 class="ctr">¡Gracias por tu compra!</h1>${mail('Confirmación de compra #'+o.id,S.user.correo,`Pedido <b>#${o.id}</b><br>Total pagado: <b>${money(o.total)}</b><br>Llegada estimada: 3 a 5 días hábiles.`)}<a class="btn" href="#/pedidos">Ver mis pedidos</a><a class="btn g" href="#/">Seguir comprando</a></div>`};
V['/pedidos']=()=>`<h1>Mis pedidos</h1>${S.orders.length?S.orders.map(o=>`<div class="card wide"><b>Pedido #${o.id}</b> <span class="badge">${o.dev?'Devolución '+o.dev.code:o.estado}</span><br><span class="hint">${o.fecha} · ${money(o.total)}</span>${o.items.map(i=>line(i)).join('')}${o.estado==='Entregado'&&!o.dev?`<a class="btn g sm" href="#/devolucion/${o.id}">Solicitar devolución</a>`:''}</div>`).join(''):'<p>Aún no tienes pedidos.</p>'}`;
V.ret=id=>{const o=S.orders.find(x=>x.id===id);if(!o||o.estado!=='Entregado'||o.dev)return `<div class="card"><h1>Devolución no disponible</h1><p>Solo los pedidos entregados pueden devolverse una vez.</p><a class="btn" href="#/pedidos">Mis pedidos</a></div>`;
 return `<form class="card" id="fret" data-oid="${o.id}" novalidate><h1>Solicitar devolución</h1><p class="hint">Pedido #${o.id}</p><label for="item">Producto</label><select id="item" name="item">${o.items.map(i=>`<option>${esc(i.n)}</option>`).join('')}</select><label for="motivo">Motivo</label><select id="motivo" name="motivo"><option>Talla incorrecta</option><option>Producto defectuoso</option><option>No cumple expectativas</option></select><label for="entrega">Entrega a SportShop</label><select id="entrega" name="entrega"><option>Llevar a tienda SportShop</option><option>Recolección a domicilio</option></select><label for="com">Comentarios (opcional)</label><textarea id="com" name="com" rows="3"></textarea><div class="err" role="alert"></div><button class="btn">Enviar solicitud</button><a class="btn g" href="#/pedidos">Cancelar</a></form>`};
V['/devolucion-ok']=()=>{const o=S.orders.find(x=>x.dev);if(!o)return V['/pedidos']();return `<div class="card"><div class="ok" aria-hidden="true">📦</div><h1 class="ctr">Solicitud enviada</h1>${mail('Devolución registrada '+o.dev.code,S.user.correo,`Código: <b>${o.dev.code}</b><br>Presenta este código en SportShop junto al producto (${esc(o.dev.item)}). El reembolso se aplicará a la tarjeta •••• ${S.user.card}.`)}<a class="btn" href="#/pedidos">Volver a mis pedidos</a></div>`};
V.nf=()=>`<div class="card ctr"><h1>Página no encontrada</h1><a class="btn" href="#/">Ir al inicio</a></div>`;

function nav(){const h=location.hash.slice(1)||'/';const n=cartN();
 const L=[['/','🏠','Inicio'],['/carrito','🛒','Carrito'+(n?` (${n})`:'')],['/pedidos','📦','Pedidos'],[logged()?'/salir':'/login','👤',logged()?'Salir':'Ingresar']];
 $('#nav').innerHTML=L.map(([r,i,t])=>`<a href="#${r}" class="${h===r?'on':''}"><span aria-hidden="true">${i}</span> ${t}</a>`).join('')}
function route(){const r=location.hash.slice(1)||'/';
 if(r==='/salir'){S.sess=false;save();return go('/login')}
 const prot=['/pago','/pedidos','/confirmacion','/devolucion-ok'].includes(r)||r.startsWith('/devolucion/');
 if(prot&&!logged())return go('/login');
 let m,v;
 if(m=r.match(/^\/producto\/(\d+)$/))v=V.prod(+m[1]);
 else if(m=r.match(/^\/devolucion\/([\w-]+)$/))v=V.ret(m[1]);
 else v=(V[r]||V.nf)();
 if(v===''&&r!==(location.hash.slice(1)||'/'))return;
 $('#view').innerHTML=v;nav();window.scrollTo(0,0)}

const er=(f,m)=>{$('.err',f).textContent=m;return false};
const luhn=s=>{let t=0,d=false;for(let i=s.length-1;i>=0;i--){let n=+s[i];if(d){n*=2;if(n>9)n-=9}t+=n;d=!d}return t%10===0};
const F={
flogin(f,d){const u=S.user,c=d.correo.trim().toLowerCase();
 if(!u||u.correo!==c||u.pass!==d.pass)return er(f,'Correo o contraseña incorrectos. Si no tienes cuenta, regístrate.');
 if(!u.ok)return go('/verificar');S.sess=true;save();go('/')},
freg(f,d){d.correo=d.correo.trim().toLowerCase();
 if(d.nombre.trim().length<3)return er(f,'Escribe tu nombre completo.');
 if(!/^\d{6,12}$/.test(d.doc.replace(/\./g,'')))return er(f,'El documento debe tener entre 6 y 12 dígitos.');
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.correo))return er(f,'Escribe un correo válido.');
 if(!/^\d{10}$/.test(d.tel.replace(/\s/g,'')))return er(f,'El celular debe tener 10 dígitos.');
 if(d.pass.length<8)return er(f,'La contraseña debe tener mínimo 8 caracteres.');
 S.pend=d;save();go('/tarjeta')},
fcard(f,d){const n=d.cn.replace(/\s/g,''),m=d.cv.match(/^(\d{2})\/(\d{2})$/);
 if(!/^\d{13,19}$/.test(n)||!luhn(n))return er(f,'El número de tarjeta no es válido.');
 if(d.ct.trim().length<3)return er(f,'Escribe el nombre del titular.');
 const now=new Date(),y=m?2000+ +m[2]:0;
 if(!m||+m[1]<1||+m[1]>12||y<now.getFullYear()||(y===now.getFullYear()&&+m[1]<now.getMonth()+1))return er(f,'La tarjeta está vencida o la fecha es inválida (MM/AA).');
 if(!/^\d{3,4}$/.test(d.cc))return er(f,'El CVV debe tener 3 o 4 dígitos.');
 S.user={...S.pend,card:n.slice(-4),ok:false};S.pend=null;save();go('/verificar')},
fpay(f,d){if(d.dir.trim().length<6)return er(f,'Escribe una dirección de envío completa.');
 const items=S.cart.map(c=>{const p=P.find(x=>x.id===c.id);return{n:p.n,e:p.e,p:p.p,q:c.q}});
 S.orders.unshift({id:'SS-'+(1000+Math.floor(Math.random()*9000)),fecha:new Date().toISOString().slice(0,10),estado:'En camino',items,total:sub()+ENVIO});
 S.cart=[];save();go('/confirmacion')},
fret(f,d){const o=S.orders.find(x=>x.id===f.dataset.oid);
 o.dev={code:'DEV-'+(1000+Math.floor(Math.random()*9000)),item:d.item,motivo:d.motivo,entrega:d.entrega};save();go('/devolucion-ok')}};
const A={
add(t){const id=+t.dataset.id,c=S.cart.find(x=>x.id===id);c?c.q++:S.cart.push({id,q:1});save();nav();toast('Producto agregado al carrito')},
inc(t){S.cart.find(x=>x.id===+t.dataset.id).q++;save();route()},
dec(t){const c=S.cart.find(x=>x.id===+t.dataset.id);if(--c.q<1)S.cart=S.cart.filter(x=>x!==c);save();route()},
cat(t){filtro.c=t.dataset.v;route()},
valid(){S.user.ok=true;S.sess=true;
 if(!S.orders.length)S.orders.push({id:'SS-1043',fecha:'2026-11-28',estado:'Entregado',total:331800,items:[{n:'Tenis Runner Pro',e:'👟',p:229900,q:1},{n:'Balón de fútbol N.º 5',e:'⚽',p:89900,q:1}]});
 save();toast('¡Correo validado! Ya puedes comprar');go('/')},
reset(){try{localStorage.clear()}catch{}K.forEach(k=>S[k]=k==='cart'||k==='orders'?[]:k==='sess'?false:null)}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(t&&A[t.dataset.act])A[t.dataset.act](t)});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(F[f.id])F[f.id](f,Object.fromEntries(new FormData(f)))});
document.addEventListener('input',e=>{const t=e.target;
 if(t.id==='q'){filtro.q=t.value;$('#grid').innerHTML=grid()}
 if(t.id==='cn')t.value=t.value.replace(/\D/g,'').slice(0,19).replace(/(.{4})/g,'$1 ').trim();
 if(t.id==='cv'){let v=t.value.replace(/\D/g,'').slice(0,4);t.value=v.length>2?v.slice(0,2)+'/'+v.slice(2):v}});
window.addEventListener('hashchange',route);
route();
})();
