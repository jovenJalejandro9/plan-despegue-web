/* Plano vivo de Tres Cantos · hero de /negocio-local/ (aprobado por Alex como E1, 18-dic-2026).
   Motor de origen: _lab/conoce/ronda3/e/plano.js. Cambios al traerlo a la web:
   1) un solo fichero de datos ligero (plano-tc.json, lo genera herramientas/plano-tc.mjs);
   2) sin tocar ni elegir calle: el recorrido es solo automático;
   3) el encuadre del pueblo sale de los datos (entra Nuevo Tres Cantos, al norte);
   4) no arranca solo: lo mandan corre(v) (pausa, pestaña, fuera de pantalla) y opt.espera (la entrada del logo).
   Plano(opt) -> promesa de {corre(v), estado()}. opt:
     datos               dirección del JSON
     lienzo, estrellas   dos <canvas> con la misma caja (el segundo va por encima del texto: solo estrellas)
     zona()              {x,y,w,h} en px del lienzo: el hueco libre donde ocurre la acción (calle a calle)
     zonaTodo()          opcional: el hueco donde cabe el pueblo entero (vista general). Por defecto, zona()
     destino()           {x,y} en px del lienzo: a dónde vuelan las estrellas
     maxCarteles()       cuántos carteles a la vez
     alEstado(e)         {modo:'ciudad'|'calle', nombre, n, res, media, hechas, total}
     alEstrella()        una estrella ha llegado
     quieto              true = una sola imagen, sin movimiento
     espera              promesa: el recorrido no empieza hasta que se cumple
     evitar()            cajas [x,y,w,h] (px del lienzo) que los carteles no deben pisar
     trafico             false = sin coches ni peatones
   Vida de fondo (Alex, 18-dic): coches por calles, avenidas y M-607 y gente andando por paseos y aceras. Grises, pequeños,
   siempre por debajo de los puntos de negocio, los carteles y las estrellas; con «quieto» no existen. */
(function(){
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
const outBack=t=>{t=clamp(t,0,1);const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const KX=.845,KY=1.1132; // metros por cada 1e-5 grados (lon, lat) a la latitud de Tres Cantos
const GRUPOS=['comer','comercio','cuidado','servicios'],COL={comer:'#FF2E88',comercio:'#FFB300',cuidado:'#14BFA8',servicios:'#3A5BFF'};
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const fnota=n=>n==null||isNaN(n)?'–':n.toFixed(1).replace('.',',');
const FS='"Google Sans Flex",system-ui,sans-serif';
const DEG=[[0,'#31D2BE'],[.38,'#3A5BFF'],[.72,'#FF2E88'],[1,'#FFC21A']];
const VIDA=3.1; // segundos que vive un cartel

window.Plano=async function(opt){
const cv=opt.lienzo,ctx=cv.getContext('2d',{alpha:false});
const cvE=opt.estrellas,ctxE=cvE.getContext('2d');
const quieto=!!opt.quieto;

const datos=await fetch(opt.datos).then(r=>{if(!r.ok)throw new Error('plano-tc: '+r.status);return r.json()});
try{await Promise.race([Promise.all([document.fonts.load('600 13px "Google Sans Flex"'),document.fonts.load('500 11px "Google Sans Flex"')]),new Promise(r=>setTimeout(r,500))])}catch(e){}

/* ---------- callejero ---------- */
const capa={verde:new Path2D(),parque:new Path2D(),edificio:new Path2D(),paseo:new Path2D(),calle:new Path2D(),avenida:new Path2D(),autovia:new Path2D()};
const conVida=!quieto&&opt.trafico!==false; // coches y peatones
const calles=new Map(),listaCalles=[],segs=[],hitos=[],vias=[],cabos=new Map();
const TIPO={calle:0,avenida:1,autovia:2,paseo:3};
let parqueCentro=[0,0];
for(const k0 in datos.capas)for(const l of datos.capas[k0]){
  const f={n:l[0]<0?null:datos.nombres[l[0]]},pts=[];
  for(let i=1,x=0,y=0;i<l.length;i+=2){x+=l[i];y+=l[i+1];pts.push([x*KX,-y*KY])}
  let k=k0;
  if(k==='verde'&&f.n==='Parque Central Norte'){k='parque';let sx=0,sy=0;for(const p of pts){sx+=p[0];sy+=p[1]}parqueCentro=[sx/pts.length,sy/pts.length]}
  const path=capa[k];
  path.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length;i++)path.lineTo(pts[i][0],pts[i][1]);
  if(k==='verde'||k==='parque'||k==='edificio')path.closePath();
  if(conVida&&TIPO[k]!==undefined&&pts.length>1){ // vía para el tráfico: sus puntos, la distancia acumulada y con qué otras empalma por cada cabo
    const n=pts.length,p=new Float32Array(n*2),acc=new Float32Array(n);
    for(let i=0;i<n;i++){p[i*2]=pts[i][0];p[i*2+1]=pts[i][1];if(i)acc[i]=acc[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])}
    if(acc[n-1]>8){const id=vias.length,kb=Math.round(pts[n-1][0]*10)+';'+Math.round(pts[n-1][1]*10),kA=Math.round(pts[0][0]*10)+';'+Math.round(pts[0][1]*10);
      vias.push({p,acc,n,L:acc[n-1],k:TIPO[k],mx:pts[n>>1][0],my:pts[n>>1][1],a:null,b:null});
      for(const [key,cabo] of [[kA,0],[kb,1]]){let c=cabos.get(key);if(!c)cabos.set(key,c=[]);c.push(id*2+cabo)}}
  }
  if(k==='edificio'&&f.n){let sx=0,sy=0;for(const p of pts){sx+=p[0];sy+=p[1]}hitos.push({n:f.n,x:sx/pts.length,y:sy/pts.length})}
  if(f.n&&(k==='calle'||k==='avenida'||k==='paseo'||k==='autovia')){
    let c=calles.get(f.n);
    if(!c){c={n:f.n,k,polis:[],len:0,neg:[],idx:listaCalles.length};calles.set(f.n,c);listaCalles.push(c)}
    if(k==='avenida'||k==='autovia')c.k=k;
    let len=0;
    for(let i=1;i<pts.length;i++){len+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
      if(k!=='autovia')segs.push(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],c.idx)}
    c.polis.push({pts,len});c.len+=len;
  }
}
for(const c of listaCalles){ // rótulo: punto medio del tramo más largo
  let best=c.polis[0];for(const p of c.polis)if(p.len>best.len)best=p;
  let acc=0,half=best.len/2,pts=best.pts,ax=pts[0][0],ay=pts[0][1],ang=0;
  for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
    if(acc+d>=half){const t=d?(half-acc)/d:0;ax=pts[i-1][0]+(pts[i][0]-pts[i-1][0])*t;ay=pts[i-1][1]+(pts[i][1]-pts[i-1][1])*t;
      const a=pts[Math.max(0,i-2)],b=pts[Math.min(pts.length-1,i+1)];ang=Math.atan2(b[1]-a[1],b[0]-a[0]);break}acc+=d}
  if(ang>Math.PI/2)ang-=Math.PI;if(ang<-Math.PI/2)ang+=Math.PI;
  c.rx=ax;c.ry=ay;c.ang=ang;c.tramo=best.len;
  let sx=0,sy=0,n=0;for(const p of c.polis)for(const q of p.pts){sx+=q[0];sy+=q[1];n++}
  c.cx=sx/n;c.cy=sy/n;c.sector=/^Sector /.test(c.n);
}

/* ---------- negocios ---------- */
const neg=[]; // [x, y, grupo, nota|-1, reseñas, oficio, nombre, tema?, veces?]: ya vienen solo los negocios del municipio
for(const t of datos.neg)neg.push({x:t[0]*KX,y:-t[1]*KY,n:t[6],of:datos.oficios[t[5]],g:GRUPOS[t[2]],nota:t[3]<0?null:t[3],res:t[4],det:t[7]?{tema:t[7],veces:t[8]}:null,calle:null,act:-1,born:0});
{ // calle más cercana a cada negocio, con rejilla de 150 m
  const C=150,rej=new Map(),S=segs.length/5;
  for(let i=0;i<S;i++){const o=i*5,x0=Math.floor(Math.min(segs[o],segs[o+2])/C),x1=Math.floor(Math.max(segs[o],segs[o+2])/C),y0=Math.floor(Math.min(segs[o+1],segs[o+3])/C),y1=Math.floor(Math.max(segs[o+1],segs[o+3])/C);
    for(let gx=x0;gx<=x1;gx++)for(let gy=y0;gy<=y1;gy++){const k=gx*4096+gy;let a=rej.get(k);if(!a)rej.set(k,a=[]);a.push(o)}}
  for(const b of neg){
    let bd=1e9,bi=-1,qx=0,qy=0;const gx=Math.floor(b.x/C),gy=Math.floor(b.y/C);
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=rej.get((gx+i)*4096+gy+j);if(!a)continue;
      for(const o of a){const ax=segs[o],ay=segs[o+1],dx=segs[o+2]-ax,dy=segs[o+3]-ay,L=dx*dx+dy*dy;
        let t=L?((b.x-ax)*dx+(b.y-ay)*dy)/L:0;t=t<0?0:t>1?1:t;const ex=b.x-ax-t*dx,ey=b.y-ay-t*dy,d=ex*ex+ey*ey;
        if(d<bd){bd=d;bi=segs[o+4];qx=ax+t*dx;qy=ay+t*dy}}}
    if(bd<150*150){b.calle=listaCalles[bi];b.calle.neg.push(b);b.qx=qx;b.qy=qy}
  }
}
for(const c of listaCalles){ // eje de la calle y orden de sus negocios
  if(!c.neg.length)continue;
  let sxx=0,syy=0,sxy=0;
  for(const p of c.polis)for(const q of p.pts){const dx=q[0]-c.cx,dy=q[1]-c.cy;sxx+=dx*dx;syy+=dy*dy;sxy+=dx*dy}
  const th=.5*Math.atan2(2*sxy,sxx-syy);let ux=Math.cos(th),uy=Math.sin(th);
  if(uy<0||(uy===0&&ux<0)){ux=-ux;uy=-uy}
  c.ux=ux;c.uy=uy;
  for(const b of c.neg)b.t=(b.x-c.cx)*ux+(b.y-c.cy)*uy;
  c.neg.sort((a,b)=>a.t-b.t);
  c.t0=c.neg[0].t;c.t1=c.neg[c.neg.length-1].t;
  const N=c.neg.length,span=(c.t1-c.t0)||1;
  c.neg.forEach((b,i)=>{b.p=N>1?.5*(b.t-c.t0)/span+.5*i/(N-1):0}); // ritmo: mitad posición, mitad turno
  let a0=1e9,a1=-1e9;for(const p of c.polis)for(const q of p.pts){const t=(q[0]-c.cx)*ux+(q[1]-c.cy)*uy;if(t<a0)a0=t;if(t>a1)a1=t}
  c.a0=a0;c.a1=a1;
  const path=new Path2D();for(const p of c.polis){path.moveTo(p.pts[0][0],p.pts[0][1]);for(let i=1;i<p.pts.length;i++)path.lineTo(p.pts[i][0],p.pts[i][1])}
  c.path=path;c.frente=a0;
  c.resTot=c.neg.reduce((s,b)=>s+b.res,0);{const cn=c.neg.filter(b=>b.nota!=null);c.media=cn.length?cn.reduce((s,b)=>s+b.nota,0)/cn.length:null}
  const orden=c.neg.slice().sort((a,b)=>(b.det?1e7:0)+b.res-((a.det?1e7:0)+a.res));
  orden.forEach((b,i)=>b.rango=i);
}
// encuadre del pueblo: la caja de los negocios que están en una calle, con algo de aire
const MARCO={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9};
for(const b of neg){if(!b.calle)continue;if(b.x<MARCO.x0)MARCO.x0=b.x;if(b.x>MARCO.x1)MARCO.x1=b.x;if(b.y<MARCO.y0)MARCO.y0=b.y;if(b.y>MARCO.y1)MARCO.y1=b.y}
MARCO.x0-=160;MARCO.x1+=160;MARCO.y0-=160;MARCO.y1+=160;
const MX=(MARCO.x0+MARCO.x1)/2,MY=(MARCO.y0+MARCO.y1)/2;
// ruta: empieza en la Avenida de Viñuelas y salta siempre a una calle cercana con muchos negocios
const ruta=[];
{ const cand=listaCalles.filter(c=>c.neg.length>=6);
  let cur=calles.get('Avenida de Viñuelas');if(!cur||!cur.neg.length)cur=cand[0];
  const rest=new Set(cand);rest.delete(cur);ruta.push(cur);
  while(rest.size){let best=null,bs=1e9;for(const c of rest){const s=Math.hypot(c.cx-cur.cx,c.cy-cur.cy)-Math.min(c.neg.length,60)*9;if(s<bs){bs=s;best=c}}
    rest.delete(best);ruta.push(best);cur=best}
}

/* ---------- vida de fondo: coches y peatones ---------- */
const NC=150,NP=250,NA=NC+NP,NV=10; // en móvil se mueve y se pinta la mitad
const aVia=new Int32Array(NA),aSeg=new Int32Array(NA),aDir=new Int8Array(NA),aFin=new Uint8Array(NA),aS=new Float32Array(NA),aVel=new Float32Array(NA),aF=new Float32Array(NA),aOff=new Float32Array(NA),aX=new Float32Array(NA),aY=new Float32Array(NA),aUx=new Float32Array(NA),aUy=new Float32Array(NA);
const vT=new Float32Array(NV).fill(-1),vD=new Float32Array(NV),vX0=new Float32Array(NV),vY0=new Float32Array(NV),vX1=new Float32Array(NV),vY1=new Float32Array(NV);let vSig=0,vAlt=0;
let pesoC=null,pesoP=null,hayTrafico=false;
if(conVida&&vias.length){
  for(const v of vias){v.a=[];v.b=[]}
  for(const c of cabos.values())if(c.length>1)for(const yo of c){const v=vias[yo>>1],l=yo&1?v.b:v.a;for(const otro of c)if(otro>>1!==yo>>1)l.push(otro)}
  cabos.clear();
  const C=200,cuenta=new Map();for(const b of neg){const k=Math.floor(b.x/C)*4096+Math.floor(b.y/C);cuenta.set(k,(cuenta.get(k)||0)+1)}
  pesoC=new Float64Array(vias.length);pesoP=new Float64Array(vias.length);let sc=0,sp=0;
  vias.forEach((v,i)=>{let nb=0;const gx=Math.floor(v.mx/C),gy=Math.floor(v.my/C);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)nb+=cuenta.get((gx+a)*4096+gy+b)||0;
    sc+=v.k===3?0:v.L*(v.k===2?5:v.k===1?3:1);pesoC[i]=sc;            // más tráfico en avenidas y autovía
    sp+=v.k===3?v.L*(1+nb*.15):v.k===0?v.L*nb*.03:v.k===1?v.L*nb*.015:0;pesoP[i]=sp}); // más gente donde hay más negocios
  hayTrafico=sc>0&&sp>0;
  if(hayTrafico)for(let i=0;i<NA;i++){nace(i);aF[i]=1}
}
function nace(i){
  const coche=i<NC,pes=coche?pesoC:pesoP,r=Math.random()*pes[pes.length-1];let lo=0,hi=pes.length-1;while(lo<hi){const m=(lo+hi)>>1;if(pes[m]<r)lo=m+1;else hi=m}
  const v=vias[lo];aVia[i]=lo;aS[i]=Math.random()*v.L;aDir[i]=Math.random()<.5?1:-1;aFin[i]=0;aF[i]=0;
  let sg=0;while(sg<v.n-2&&v.acc[sg+1]<aS[i])sg++;aSeg[i]=sg;
  calza(i,v,coche);
}
function calza(i,v,coche){
  if(coche){aVel[i]=(v.k===2?30:v.k===1?13:9)*(.8+Math.random()*.4);aOff[i]=v.k===2?6:v.k===1?3.4:1.7}   // por la derecha; en la M-607, más rápidos
  else{aVel[i]=1.3+Math.random()*.9;aOff[i]=v.k===3?(Math.random()-.5)*2.4:v.k===1?9:5.5}               // por la acera
}
function trafico(dt){
  const nc=movil?NC>>1:NC,np=movil?NP>>1:NP;
  for(let i=0;i<NA;i++){
    const coche=i<NC;if(coche?i>=nc:i-NC>=np)continue;
    let v=vias[aVia[i]];
    if(aFin[i]){aF[i]-=dt*1.8;if(aF[i]<=0){nace(i);v=vias[aVia[i]]}}else if(aF[i]<1)aF[i]=Math.min(1,aF[i]+dt*1.8);
    let s=aS[i]+aDir[i]*aVel[i]*dt;
    if(s>v.L||s<0){ // fin de la vía: sigue por una que empalme (un coche nunca entra en un paseo, ni un peatón en la autovía); si no hay, se apaga y nace en otro sitio
      const ls=s<0?v.a:v.b;let sig=-1;
      for(let k=0;k<3&&ls.length;k++){const c=ls[(Math.random()*ls.length)|0],kk=vias[c>>1].k;if(coche?kk!==3:kk!==2){sig=c;break}}
      if(sig<0){s=s<0?0:v.L;aFin[i]=1}
      else{v=vias[sig>>1];aVia[i]=sig>>1;if(sig&1){aDir[i]=-1;s=v.L;aSeg[i]=v.n-2}else{aDir[i]=1;s=0;aSeg[i]=0}calza(i,v,coche)}
    }
    aS[i]=s;let sg=aSeg[i];const acc=v.acc;
    while(sg<v.n-2&&s>acc[sg+1])sg++;while(sg>0&&s<acc[sg])sg--;aSeg[i]=sg;
    const p=v.p,o=sg*2,d=acc[sg+1]-acc[sg]||1,t=(s-acc[sg])/d,ux=(p[o+2]-p[o])/d*aDir[i],uy=(p[o+3]-p[o+1])/d*aDir[i];
    aUx[i]=ux;aUy[i]=uy;aX[i]=p[o]+(p[o+2]-p[o])*t-uy*aOff[i];aY[i]=p[o+1]+(p[o+3]-p[o+1])*t+ux*aOff[i];
  }
}
function visita(b){ // alguien entra o sale del negocio que se acaba de encender (solo si la puerta queda cerca de la calle)
  if(!hayTrafico||b.qx===undefined)return;const d=Math.hypot(b.x-b.qx,b.y-b.qy);if(d<7||d>55)return;
  const j=vSig;vSig=(vSig+1)%NV;vAlt^=1;vT[j]=ahora;vD[j]=d/2.4;
  if(vAlt){vX0[j]=b.qx;vY0[j]=b.qy;vX1[j]=b.x;vY1[j]=b.y}else{vX0[j]=b.x;vY0[j]=b.y;vX1[j]=b.qx;vY1[j]=b.qy}
}
function pintaTrafico(z,ox,oy){
  const nc=movil?NC>>1:NC,np=movil?NP>>1:NP;
  const hl=clamp(2.6*z,2,4.4),r=clamp(.95*z,.8,1.7);
  ctx.lineCap='round';ctx.lineWidth=clamp(2.2*z,1.6,3.4);ctx.strokeStyle='#8492A8';ctx.globalAlpha=.9;ctx.beginPath();
  for(let i=0;i<nc;i++){const X=aX[i]*z+ox,Y=aY[i]*z+oy;if(X<-8||X>W+8||Y<-8||Y>H+8)continue;const h=hl*aF[i];if(h<.3)continue;
    ctx.moveTo(X-aUx[i]*h,Y-aUy[i]*h);ctx.lineTo(X+aUx[i]*h,Y+aUy[i]*h)}
  ctx.stroke();
  ctx.fillStyle='#10223A';ctx.globalAlpha=.42;ctx.beginPath();
  for(let i=NC;i<NC+np;i++){const X=aX[i]*z+ox,Y=aY[i]*z+oy;if(X<-4||X>W+4||Y<-4||Y>H+4)continue;const q=r*aF[i];if(q<.25)continue;ctx.moveTo(X+q,Y);ctx.arc(X,Y,q,0,6.3)}
  for(let j=0;j<NV;j++){if(vT[j]<0)continue;const e=(ahora-vT[j])/vD[j];if(e>=1){vT[j]=-1;continue}
    const q=r*1.15*Math.min(1,e*5,(1-e)*5);if(q<.2)continue;const X=(vX0[j]+(vX1[j]-vX0[j])*e)*z+ox,Y=(vY0[j]+(vY1[j]-vY0[j])*e)*z+oy;ctx.moveTo(X+q,Y);ctx.arc(X,Y,q,0,6.3)}
  ctx.fill();ctx.globalAlpha=1;
}

/* ---------- lienzo y cámara ---------- */
let W=0,H=0,dpr=1,movil=true,Z={x:0,y:0,w:1,h:1},T=Z,zc=null,zTodo=.1,zCalle=1,general=true;
function medir(){
  W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;
  let d=Math.min(window.devicePixelRatio||1,2);const tope=opt.maxPx||3.6e6;if(W*H*d*d>tope)d=Math.max(1,Math.sqrt(tope/(W*H)));
  dpr=d;cv.width=Math.round(W*d);cv.height=Math.round(H*d);cvE.width=cv.width;cvE.height=cv.height;movil=W<900;
  zonaYa();
}
function zonaYa(){
  Z=opt.zona();T=opt.zonaTodo?opt.zonaTodo():Z;if(!zc)zc={x:T.x+T.w/2,y:T.y+T.h/2};
  zTodo=Math.min(T.w/(MARCO.x1-MARCO.x0),T.h/(MARCO.y1-MARCO.y0));
  zCalle=clamp(Math.min(Z.w,Z.h)/400,.92,1.5);
}
medir();
const cam={x:MX,y:MY,z:zTodo},obj={x:MX,y:MY,z:zTodo};
let hop=null;
function saltar(x1,y1,z1,dur){
  const d=Math.hypot(x1-cam.x,y1-cam.y),zr=Math.max(z1,cam.z)/Math.min(z1,cam.z);
  hop={x0:cam.x,y0:cam.y,z0:cam.z,x1,y1,z1,t:0,dur,dip:zr>1.5?0:clamp((d-250)/1500,0,.55),sube:z1<cam.z/1.5,baja:z1>cam.z*1.5};
}

/* ---------- guion ---------- */
const R={municipio:datos.municipio,negocios_analizados:datos.negocios,resenas_leidas:datos.resenas,nota_media:datos.nota};
let fase='intro',tFase=0,iRuta=-1,actual=null,ahora=0,hechas=[],idxAct=0,sumN=0,sumR=0,resVis=0,nVis=0,desdeVista=0;
let maxD=1;for(const b of neg){b.d=Math.hypot(b.x-MX,b.y-MY);if(b.d>maxD)maxD=b.d}
for(const b of neg)b.born=quieto?-9:.15+Math.min(1,b.d/maxD)*1.7+Math.random()*.2;
const INTRO=3.0;
const chispas=[];let carteles=[];let estadoPrev='';
function estado(modo,nombre,n,res,media){const k=modo+nombre+n+'|'+res+'|'+hechas.length;if(k===estadoPrev)return;estadoPrev=k;opt.alEstado&&opt.alEstado({modo,nombre,n,res,media,hechas:Math.min(hechas.length,ruta.length),total:ruta.length})}
function marcar(c){const i=hechas.indexOf(c);if(i>=0)hechas.splice(i,1);c.tHecha=ahora;hechas.push(c)}

function grupoIni(c,i0){let a=Math.max(0,i0-3),b=Math.min(c.neg.length,i0+6),mx=0,my=0;for(let i=a;i<b;i++){mx+=c.neg[i].x;my+=c.neg[i].y}return[mx/(b-a),my/(b-a)]}
function entrarCalle(c){
  actual=c;fase='viaje';tFase=0;idxAct=0;sumN=0;sumR=0;nVis=0;c.frente=c.a0;
  {const i=hechas.indexOf(c);if(i>=0)hechas.splice(i,1)}
  c.base=c.resTot>0?Math.max(1,Math.round(c.resTot*.08)):0;resVis=c.base; // las reseñas nunca arrancan en cero
  for(const b of c.neg)b.act=-1;
  c.dur=clamp(2.2+c.neg.length*.06,3.6,7.5);
  c.cupo=Math.ceil(c.dur/VIDA*opt.maxCarteles()*1.6)+1;
  const g=grupoIni(c,0);c.fx=g[0];c.fy=g[1];
  saltar(g[0],g[1],zCalle,cam.z<zCalle/1.5?2.1:1.5);
  estado('calle',c.n,c.neg.length,resVis,c.media);
}
function siguiente(){
  if(actual){marcar(actual);desdeVista++}
  if(desdeVista>=3){desdeVista=0;fase='vista';tFase=0;actual=null;carteles=[];saltar(MX,MY,zTodo,1.9);return}
  iRuta=(iRuta+1)%ruta.length;if(iRuta===0&&hechas.length>=ruta.length)hechas=[]; // vuelta completa: se empieza de nuevo
  entrarCalle(ruta[iRuta]);
}
function activar(b){
  b.act=ahora;sumN++;sumR+=b.res;if(Math.random()<.6)visita(b);
  const k=b.res>0?Math.min(3,1+Math.floor(Math.log10(b.res+1))):0;
  for(let i=0;i<k;i++)chispas.push({b,t0:ahora+i*.08+Math.random()*.1,dur:.95+Math.random()*.45,sw:(Math.random()-.5)*150});
  if(b.rango<actual.cupo)ponerCartel(b);
}
function medirCartel(b){
  if(b.cw)return;
  const nom=b.n.length>26?b.n.slice(0,25).trim()+'…':b.n;
  const l2=(b.of.length>20?b.of.slice(0,19)+'…':b.of)+(b.nota!=null?' · '+fnota(b.nota)+' ★ · '+fmt(b.res)+(b.res===1?' reseña':' reseñas'):' · sin reseñas');
  const t=b.det;
  const l3=t?'«'+t.tema+'» · '+t.veces+' menciones':null;
  ctx.font='600 13px '+FS;let w=ctx.measureText(nom).width;
  ctx.font='500 11px '+FS;w=Math.max(w,ctx.measureText(l2).width,l3?ctx.measureText(l3).width:0)+22;
  b.cnom=nom;b.cl2=l2;b.cl3=l3;b.cw=Math.ceil(w);b.ch=l3?60:44;
}
function cajaCartel(c,ox,oy,z){const X=c.b.x*z+ox,Y=c.b.y*z+oy;return[X+c.dx,c.lado>0?Y-c.b.ch-14:Y+14,c.b.cw,c.b.ch]}
function ponerCartel(b){
  carteles=carteles.filter(c=>ahora-c.t0<VIDA);
  if(carteles.length>=opt.maxCarteles())return;
  medirCartel(b);
  const z=cam.z,ox=zc.x-cam.x*z,oy=zc.y-cam.y*z,X=b.x*z+ox,Y=b.y*z+oy;
  if(X<Z.x+10||X>Z.x+Z.w-10||Y<Z.y||Y>Z.y+Z.h)return;
  const x=clamp(X-b.cw/2,Z.x+8,Math.max(Z.x+8,Z.x+Z.w-b.cw-8)),otras=carteles.map(c=>cajaCartel(c,ox,oy,z)).concat(opt.evitar?opt.evitar():[]);
  for(const lado of (Y-Z.y>Z.h*.42?[1,-1]:[-1,1])){
    const y=lado>0?Y-b.ch-14:Y+14;
    if(y<Z.y+6||y+b.ch>Z.y+Z.h-6)continue;
    let choca=false;for(const q of otras)if(x<q[0]+q[2]+8&&x+b.cw>q[0]-8&&y<q[1]+q[3]+8&&y+b.ch>q[1]-8){choca=true;break}
    if(!choca){carteles.push({b,t0:ahora,lado,dx:x-X});return}
  }
}

/* ---------- dibujo ---------- */
const anchos={};
function tw(txt,font){const k=font+txt;let w=anchos[k];if(w===undefined){ctx.font=font;w=anchos[k]=ctx.measureText(txt).width}return w}
const hitosVer=[['Estación de Cercanías Tres Cantos','Estación de Cercanías'],['Ayuntamiento de Tres Cantos','Ayuntamiento'],['Centro Comercial Ciudad Tres Cantos','C. C. Ciudad Tres Cantos'],['Polideportivo La Luz','Polideportivo La Luz'],['Casa de la Juventud','Casa de la Juventud'],['Iglesia de Santa Teresa','Iglesia de Santa Teresa'],['El Zoco','El Zoco'],['Centro Cultural Adolfo Suárez','C. Cultural Adolfo Suárez']]
  .map(([a,b])=>{const h=hitos.find(h=>h.n===a);return h?{t:b,x:h.x,y:h.y}:null}).filter(Boolean);
const callesRot=listaCalles.filter(c=>c.k!=='paseo').sort((a,b)=>(b.k==='autovia')-(a.k==='autovia')||b.neg.length*40+b.len-(a.neg.length*40+a.len));
function degradado(x0,y0,x1,y1){const g=ctx.createLinearGradient(x0,y0,x1,y1);for(const s of DEG)g.addColorStop(s[0],s[1]);return g}
function pinta(c,alfa,w,hasta){
  ctx.save();
  if(hasta<c.a1){const nx=-c.uy*4000,ny=c.ux*4000,ax=c.cx+c.ux*(c.a0-60),ay=c.cy+c.uy*(c.a0-60),bx=c.cx+c.ux*hasta,by=c.cy+c.uy*hasta;
    ctx.beginPath();ctx.moveTo(ax+nx,ay+ny);ctx.lineTo(bx+nx,by+ny);ctx.lineTo(bx-nx,by-ny);ctx.lineTo(ax-nx,ay-ny);ctx.closePath();ctx.clip()}
  ctx.globalAlpha=alfa;ctx.strokeStyle=degradado(c.cx+c.ux*c.a0,c.cy+c.uy*c.a0,c.cx+c.ux*c.a1+.01,c.cy+c.uy*c.a1+.01);ctx.lineWidth=w;ctx.stroke(c.path);
  ctx.restore();
}
function estrella(g,x,y,r){g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill()}

let habiaEstrellas=false;
function paso(dt){
  ahora+=dt;tFase+=dt;if(hayTrafico)trafico(dt);
  zonaYa();
  general=fase==='intro'||fase==='vista';const O=general?T:Z,kz=1-Math.exp(-dt*(hop?2.6:5));zc.x+=(O.x+O.w/2-zc.x)*kz;zc.y+=(O.y+O.h/2-zc.y)*kz;
  if(fase==='intro'){
    estado('ciudad',R.municipio,R.negocios_analizados,R.resenas_leidas,R.nota_media);
    cam.x=MX;cam.y=MY;cam.z=zTodo;
    if(tFase>INTRO)siguiente();
  }else if(fase==='vista'){
    estado('ciudad',R.municipio,R.negocios_analizados,R.resenas_leidas,R.nota_media);
    if(!hop){cam.z*=Math.pow(zTodo/cam.z,1-Math.exp(-dt*4));if(tFase>1.9+2.3)siguiente()}
  }else if(fase==='viaje'){
    if(hop){hop.z1=zCalle}else{fase='calle';tFase=0}
  }else if(fase==='calle'){
    const c=actual,p=clamp(tFase/c.dur,0,1);
    while(idxAct<c.neg.length&&c.neg[idxAct].p<=p+.0001){activar(c.neg[idxAct]);idxAct++}
    const g=grupoIni(c,idxAct);obj.x=g[0];obj.y=g[1];obj.z=zCalle;
    const fr=idxAct>=c.neg.length?c.a1:idxAct?c.neg[idxAct-1].t+25:c.a0;c.frente+=(fr-c.frente)*(1-Math.exp(-dt*3.2));
    const meta=c.resTot?c.base+(c.resTot-c.base)*sumR/c.resTot:0;resVis+=(meta-resVis)*(1-Math.exp(-dt*5));if(Math.abs(meta-resVis)<1)resVis=meta;
    estado('calle',c.n,c.neg.length,Math.round(resVis),c.media);
    if(tFase>c.dur+1.2){c.frente=c.a1;siguiente()}
  }
  if(hop){
    hop.t+=dt;const u=clamp(hop.t/hop.dur,0,1),e=ease(u),ep=hop.baja?ease(Math.min(1,u*1.7)):hop.sube?ease(Math.max(0,(u-.4)/.6)):e;
    cam.x=hop.x0+(hop.x1-hop.x0)*ep;cam.y=hop.y0+(hop.y1-hop.y0)*ep;
    cam.z=Math.exp(Math.log(hop.z0)+(Math.log(hop.z1)-Math.log(hop.z0))*e)*(1-hop.dip*Math.sin(Math.PI*u));
    if(u>=1)hop=null;
  }else if(fase==='calle'){
    const k=1-Math.exp(-dt*3);cam.x+=(obj.x-cam.x)*k;cam.y+=(obj.y-cam.y)*k;cam.z*=Math.pow(obj.z/cam.z,1-Math.exp(-dt*2.4));
    actual.fx=cam.x+(obj.x-cam.x)*.6;actual.fy=cam.y+(obj.y-cam.y)*.6;
  }
}
function dibuja(){
  const z=cam.z,cerca=clamp((z-zTodo*1.6)/(zCalle*.7-zTodo*1.6),0,1);
  const ox=zc.x-cam.x*z,oy=zc.y-cam.y*z;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#EEF2F6';ctx.fillRect(0,0,W,H);
  ctx.setTransform(dpr*z,0,0,dpr*z,dpr*ox,dpr*oy);
  ctx.lineJoin='round';ctx.lineCap='round';
  ctx.fillStyle='#D3EDD9';ctx.fill(capa.verde);
  ctx.fillStyle='#BDE6C8';ctx.fill(capa.parque);
  ctx.fillStyle='#DCE2EA';ctx.fill(capa.edificio);
  if(z>.3){ctx.strokeStyle='#C9D1DC';ctx.lineWidth=.6/z;ctx.stroke(capa.edificio)}
  if(z>.16){ctx.strokeStyle='#ffffffcc';ctx.lineWidth=Math.max(2.5,.7/z);ctx.setLineDash([6,5]);ctx.stroke(capa.paseo);ctx.setLineDash([])}
  const wc=Math.max(8,1.3/z),wa=Math.max(15,2.6/z),wv=Math.max(24,4.2/z);
  ctx.strokeStyle='#CDD5DF';ctx.lineWidth=wc+2/z;ctx.stroke(capa.calle);ctx.lineWidth=wa+2.4/z;ctx.stroke(capa.avenida);
  ctx.strokeStyle='#E9A800';ctx.lineWidth=wv+2.4/z;ctx.stroke(capa.autovia);
  ctx.strokeStyle='#fff';ctx.lineWidth=wc;ctx.stroke(capa.calle);ctx.lineWidth=wa;ctx.stroke(capa.avenida);
  ctx.strokeStyle='#FFD45C';ctx.lineWidth=wv;ctx.stroke(capa.autovia);
  {const wh=Math.max(6,3/z);for(const c of hechas)if(c!==actual){const e=quieto?9:ahora-c.tHecha;pinta(c,.64+.21*(1-clamp(e/1.6,0,1)),wh+(Math.max(7,3.4/z)-wh)*(1-clamp(e/1.6,0,1)),c.a1)}}
  if(actual&&(fase==='calle'||fase==='viaje')){
    if(fase==='calle'){pinta(actual,.85,Math.max(7,3.4/z),actual.frente);
      const r=92+Math.sin(ahora*4)*6,g=ctx.createRadialGradient(actual.fx,actual.fy,0,actual.fx,actual.fy,r);
      g.addColorStop(0,'#3A5BFF2e');g.addColorStop(.7,'#31D2BE20');g.addColorStop(1,'#31D2BE00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(actual.fx,actual.fy,r,0,7);ctx.fill()}
  }
  // --- en píxeles de pantalla
  ctx.setTransform(dpr,0,0,dpr,0,0);
  if(hayTrafico)pintaTrafico(z,ox,oy); // debajo de los negocios, los rótulos, los carteles y las estrellas
  const rb=clamp(1.15+z*3.6,movil?1.5:2.1,5.4);
  for(const g in COL){ctx.fillStyle=COL[g];ctx.beginPath();
    for(const b of neg){if(b.g!==g)continue;const e=ahora-b.born;if(e<0)continue;
      const X=b.x*z+ox,Y=b.y*z+oy;if(X<-10||X>W+10||Y<-10||Y>H+10)continue;
      let r=rb*(e<.45?outBack(e/.45):1);
      if(b.act>0&&b.calle===actual){const q=ahora-b.act;r=rb*(1.25+(q<.5?1.1*(1-q/.5):0))}
      ctx.moveTo(X+r,Y);ctx.arc(X,Y,r,0,6.3)}
    ctx.fill()}
  if(!quieto&&ahora<3){const rr=maxD*clamp((ahora-.15)/1.75,0,1)*z,cxw=MX*z+ox,cyw=MY*z+oy;
    ctx.strokeStyle='#3A5BFF';ctx.globalAlpha=.5*(1-clamp((ahora-1.9)/.8,0,1));ctx.lineWidth=2;ctx.beginPath();ctx.arc(cxw,cyw,rr,0,7);ctx.stroke();
    ctx.globalAlpha*=.4;ctx.lineWidth=10;ctx.stroke();ctx.globalAlpha=1}
  // rótulos del callejero
  const ocup=[];
  const libreDe=(x,y,r)=>{for(const o of ocup){if(Math.abs(o[0]-x)<o[2]+r&&Math.abs(o[1]-y)<(o[3]+11))return false}return true};
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
  const texto=(t,x,y,font,color,ang,halo)=>{ctx.save();ctx.translate(x,y);if(ang)ctx.rotate(ang);ctx.font=font;ctx.lineWidth=halo||3.5;ctx.strokeStyle='#ffffffe6';ctx.strokeText(t,0,0);ctx.fillStyle=color;ctx.fillText(t,0,0);ctx.restore()};
  {const f=(movil?'600 12px ':'600 15px ')+FS,X=parqueCentro[0]*z+ox,Y=parqueCentro[1]*z+oy;if(z*900>tw('Parque Central',f)){texto('Parque Central',X,Y,f,'#1E7F4C',0,4);ocup.push([X,Y,tw('Parque Central',f)/2+6,8])}}
  for(const h of hitosVer){const f=(movil?'600 10.5px ':'600 12px ')+FS,X=h.x*z+ox,Y=h.y*z+oy-9,w=tw(h.t,f)/2+5;
    if(z<zTodo*1.5&&(movil||Z.h<420)&&h.t!=='Estación de Cercanías'&&h.t!=='Ayuntamiento')continue;
    if(X<-50||X>W+50||Y<0||Y>H||!libreDe(X,Y,w))continue;ocup.push([X,Y,w,8]);texto(h.t,X,Y,f,'#10223A',0,3.5);
    ctx.fillStyle='#10223A';ctx.beginPath();ctx.arc(X,Y+9,2,0,7);ctx.fill()}
  for(const c of callesRot){
    if(c.sector){const f=(movil?'600 10.5px ':'600 12.5px ')+FS,X=c.cx*z+ox,Y=c.cy*z+oy,w=tw(c.n,f)/2+5;
      if(z<zTodo*1.5&&(movil||Z.h<420))continue;
      if(X<-40||X>W+40||Y<0||Y>H||!libreDe(X,Y,w))continue;ocup.push([X,Y,w,8]);texto(c.n,X,Y,f,'#2A3F8F',0,3.5);continue}
    const gr=c.k!=='calle',f=(gr?(movil?'600 11px ':'600 12.5px '):(movil?'500 10px ':'500 11.5px '))+FS,w=tw(c.n,f);
    if(c.tramo*z<w*.8&&!(c.k==='autovia'))continue;
    if(c.k==='autovia'&&c.tramo*z<w*.5)continue;
    if(!gr&&cerca<.3)continue;
    const X=c.rx*z+ox,Y=c.ry*z+oy;if(X<-60||X>W+60||Y<0||Y>H)continue;
    const r=w/2*Math.max(Math.abs(Math.cos(c.ang)),.35)+4;if(!libreDe(X,Y,r))continue;ocup.push([X,Y,r,w/2*Math.abs(Math.sin(c.ang))+6]);
    texto(c.n,X,Y,f,c.k==='autovia'?'#8A5F00':gr?'#3B4A5E':'#6B7888',c.ang,3.5)}
  // carteles
  ctx.textAlign='left';
  for(const l of carteles){const b=l.b,e=ahora-l.t0;if(e>VIDA)continue;const a=clamp(e/.22,0,1)*(1-clamp((e-(VIDA-.5))/.5,0,1));if(a<=0)continue;
    const X=b.x*z+ox,Y=b.y*z+oy,s=.86+.14*outBack(e/.32),q=cajaCartel(l,ox,oy,z),x=clamp(q[0],Z.x+6,Math.max(Z.x+6,Z.x+Z.w-b.cw-6)),y=q[1];
    if(X<Z.x+4||X>Z.x+Z.w-4||y<Z.y-2||y+b.ch>Z.y+Z.h+2){l.t0=Math.min(l.t0,ahora-(VIDA-.5));}
    ctx.save();ctx.globalAlpha=a;ctx.translate(X,Y);ctx.scale(s,s);ctx.translate(-X,-Y);
    ctx.strokeStyle='#10223A';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X,l.lado>0?y+b.ch:y);ctx.stroke();
    ctx.shadowColor='#10223a33';ctx.shadowBlur=14;ctx.shadowOffsetY=4;ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(x,y,b.cw,b.ch,11);ctx.fill();ctx.shadowColor='transparent';
    ctx.fillStyle=COL[b.g];ctx.beginPath();ctx.arc(X,Y,rb*1.5,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke();
    ctx.font='600 13px '+FS;ctx.fillStyle='#10223A';ctx.fillText(b.cnom,x+11,y+15);
    ctx.font='500 11px '+FS;ctx.fillStyle='#556579';ctx.fillText(b.cl2,x+11,y+31);
    if(b.cl3){ctx.fillStyle='#2440C9';ctx.fillText(b.cl3,x+11,y+47)}
    ctx.restore()}
  // estrellas: van en su propio lienzo, por encima del texto
  if(chispas.length||habiaEstrellas){ctxE.setTransform(dpr,0,0,dpr,0,0);ctxE.clearRect(0,0,W,H)}
  habiaEstrellas=chispas.length>0;
  if(chispas.length){const d=opt.destino();ctxE.fillStyle='#FFB800';
    for(let i=chispas.length-1;i>=0;i--){const c=chispas[i],e=(ahora-c.t0)/c.dur;if(e<0)continue;
      if(e>=1){chispas.splice(i,1);opt.alEstrella&&opt.alEstrella();continue}
      const x0=c.b.x*z+ox,y0=c.b.y*z+oy,mx=(x0+d.x)/2+c.sw,my=y0+(d.y-y0)*.35; // bajan directas a la tarjeta, sin subir por encima de los carteles
      for(let j=0;j<3;j++){const ee=e-j*.035;if(ee<=0)break;const q=ee*ee*(3-2*ee);
        const X=(1-q)*(1-q)*x0+2*(1-q)*q*mx+q*q*d.x,Y=(1-q)*(1-q)*y0+2*(1-q)*q*my+q*q*d.y;
        ctxE.globalAlpha=Math.min(1,e*5,(1-e)*3.2)*(j?.38/j:1);estrella(ctxE,X,Y,(5.4-1.6*e)*(j?1-.22*j:1))}}
    ctxE.globalAlpha=1}
}

/* ---------- bucle: corre cuando lo mandan (corre(v)) y la entrada ha terminado ---------- */
let viva=false,quiere=false,lista=false,tPrev=0,raf=0;
function cuadro(tn){raf=0;if(!viva)return;const dt=Math.min(.05,Math.max(0,(tn-tPrev)/1000));tPrev=tn;paso(dt);dibuja();raf=requestAnimationFrame(cuadro)}
function arranca(){const debe=quiere&&lista&&!quieto;if(debe&&!viva){viva=true;tPrev=performance.now();if(!raf)raf=requestAnimationFrame(cuadro)}else if(!debe)viva=false}
function fija(){if(!hechas.length)hechas=ruta.slice(0,12);zc=null;medir();cam.x=MX;cam.y=MY;cam.z=zTodo;ahora=99;estado('ciudad',R.municipio,R.negocios_analizados,R.resenas_leidas,R.nota_media);dibuja()}
let rz=0;
addEventListener('resize',()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(()=>{if(quieto)fija();else{medir();if(fase==='intro'||(fase==='vista'&&!hop))cam.z=zTodo;if(!viva){zc=null;zonaYa();dibuja()}}})});
if(quieto)fija();else{paso(0);dibuja()}
cv.classList.add('listo');
Promise.resolve(opt.espera).then(()=>{lista=true;arranca()});
return {calles:ruta.length,negocios:neg.length,sinCalle:neg.filter(b=>!b.calle).map(b=>b.n),
  corre:v=>{quiere=!!v;arranca()},
  estado:()=>({fase,ahora,calle:actual&&actual.n,hechas:hechas.length,carteles:carteles.length,estrellas:chispas.length})};
};
})();
