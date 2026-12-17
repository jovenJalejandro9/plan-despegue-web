/* Pinta la P y la D del nombre con el mismo reparto que el icono.
   El icono (viewBox 100): palo de 14 de grosor, borde interior x=37, de y=13 a y=87.
   Cortes del icono ajustado: el turquesa sube por el palo, dobla la esquina y entra 4 unidades
   en el brazo de arriba (0,29 del grosor); el rosa sigue por el brazo y el arco hasta 81°;
   el amarillo hasta 163°; el azul cierra el arco, el brazo de abajo, la esquina y sube por el
   palo hasta el 67,6 % de la altura. Aquí se mide la letra real y se aplican esas proporciones. */
window.LETRAS=(()=>{
const GC={};
function geom(ch,font,w){const k=ch+'|'+font+'|'+w;if(GC[k])return GC[k];
 const S=240,cv=document.createElement('canvas');cv.width=S*1.6;cv.height=S*1.6;const x=cv.getContext('2d',{willReadFrequently:true});
 x.font=`${w} ${S}px '${font}'`;const m=x.measureText(ch),base=Math.round(S*1.2),ox=Math.round(S*.2);x.fillText(ch,ox,base);
 const d=x.getImageData(0,0,cv.width,cv.height).data,on=(i,j)=>d[(j*cv.width+i)*4+3]>110;
 const capH=m.actualBoundingBoxAscent,top=base-capH;
 const ry=Math.round(top+capH*.35);let i=0;while(i<cv.width&&!on(i,ry))i++;const sl=i;while(i<cv.width&&on(i,ry))i++;const xs=i;
 const xr=ox+m.actualBoundingBoxRight,col=Math.round(xs+(xr-xs)*.4);let runs=[],inn=false,st=0;
 for(let j=Math.round(top-2);j<=base+2;j++){const o=on(col,j);if(o&&!inn){inn=true;st=j}if(!o&&inn){inn=false;runs.push([st,j])}}if(inn)runs.push([st,base]);
 const yb=runs.length?runs[runs.length-1][1]:base,boxTop=base-m.fontBoundingBoxAscent,E=v=>v/S;
 const R=(yb-top)/2,cx=Math.max(xs,xr-R);
 return GC[k]={sl:E(sl-ox),xs:E(xs-ox),xr:E(xr-ox),top:E(top-boxTop),yb:E(yb-boxTop),base:E(base-boxTop),cy:E((top+yb)/2-boxTop),cx:E(cx-ox)}}
const rect=(c,x0,y0,x1,y1)=>`linear-gradient(${c},${c}) ${x0}em ${y0}em/${Math.max(0,x1-x0)}em ${Math.max(0,y1-y0)}em no-repeat`;
/* o: stem, top, curve, bottom, tail (colores); tailFrom: 'icono' | 'union' | 'centro'; wrap: cortes desplazados */
function layers(g,o){const sw=g.xs-g.sl,wrap=o.wrap!==false,xcut=wrap?Math.min(g.cx,g.xs+(o.wrapK??.286)*sw):g.xs;
 const tf=o.tailY!=null?g.yb+o.tailY*sw:o.tailFrom==='union'?g.yb:o.tailFrom==='centro'?g.cy:g.top+.676*(g.base-g.top);
 const bw=o.bwrap?[rect(o.tail,g.xs-.01,g.cy,Math.min(g.cx+.03,g.xs+o.bwrap*sw),g.yb+.02)]:[];
 const a1=o.a1??81,a2=o.a2??163;
 return [...bw,rect(o.tail,-.4,tf,g.xs,9),rect(o.stem,-.4,-9,g.xs,tf),rect(o.stem,g.xs,-9,xcut,g.cy),rect(o.armT??o.top,xcut,-9,g.cx+.03,g.cy),rect(o.armB??o.bottom,g.xs,g.cy,g.cx+.03,g.yb+.02),
  `conic-gradient(at ${g.cx}em ${g.cy}em,${o.top} 0 ${a1}deg,${o.curve} ${a1}deg ${a2}deg,${o.bottom} ${a2}deg 270deg,${o.armT??o.top} 270deg)`].join(',')}
const paint=(ch,font,w,o)=>`<span style="color:transparent;background:${layers(geom(ch,font,w),o)};-webkit-background-clip:text;background-clip:text">${ch}</span>`;
/* la D, siempre como el icono */
/* papel de cada color según la paleta: tr = turquesa y rosa; an = palo azul noche (palo y brazos en tinta, el arco en tres) */
const roles=(pk,c,o={})=>pk==='an'?Object.assign({stem:c[0],tail:c[0],top:c[1],curve:c[2],bottom:c[3],a1:60,a2:120,wrapK:.64,bwrap:.64,tailFrom:'union'},o.an||{}):Object.assign({stem:c[0],top:c[1],curve:c[2],bottom:c[3],tail:c[3]},o.tr||{});
const D=(font,w,pk,c)=>paint('D',font,w,roles(pk,c));
const DP='M30 50V20H46A30 30 0 0 1 46 80H30V50';
const icon=(c,cut)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(-3 0)">${cut.map(([f,t],i)=>`<path d="${DP}" pathLength="100" fill="none" stroke="${c[i]}" stroke-width="14" stroke-dasharray="${t-f} ${100-(t-f)}" stroke-dashoffset="${-f}"/>`).join('')}</g></svg>`;
return {geom,paint,D,icon,roles};
})();
/* La D con la P dentro, sobre la letra real.
   Fijo: el palo baja hasta abajo del todo (con la esquina) y el palito ocupa el brazo recto de abajo.
   o: {c:[palo, P, abajo, palito], top:'no'|'justo'|'esquina'|'brazo'|'curva', ang: grados del corte entre P y abajo} */
LETRAS.Dp=(font,w,o)=>{const g=LETRAS.geom('D',font,w),[c0,c1,c2,c3]=o.c,sw=g.xs-g.sl;
 const R=(c,x0,y0,x1,y1)=>`linear-gradient(${c},${c}) ${x0}em ${y0}em/${Math.max(0,x1-x0)}em ${Math.max(0,y1-y0)}em no-repeat`;
 const L=[];
 // palo
 if(o.top==='no'){L.push(R(c1,-.4,-9,g.xs,g.top+2.2*sw))}
 else if(o.top==='justo'){L.push(R(c1,-.4,-9,g.xs,g.top+sw))}
 L.push(R(c0,-.4,-9,g.xs,9));
 // brazo de arriba
 const xa=o.top==='esquina'?g.xs+.29*sw:(o.top==='brazo'||o.top==='curva')?g.cx+.03:g.xs;
 if(xa>g.xs)L.push(R(c0,g.xs,-9,xa,g.cy));
 L.push(R(c1,g.xs,-9,g.cx+.03,g.cy));
 // palito: el brazo recto de abajo
 const xc=o.chip==='palo'?Math.min(g.cx,g.xs+sw):g.cx+.012;
 L.push(R(c3,g.xs,g.cy,xc,9));if(o.chip==='palo')L.push(R(c2,xc,g.cy,g.cx+.012,9));
 // arco: (curva: el palo entra 30°) P hasta ang, abajo hasta 180
 const a0=o.top==='curva'?30:0;
 L.push(`conic-gradient(at ${g.cx}em ${g.cy}em,${c0} 0 ${a0}deg,${c1} ${a0}deg ${o.ang}deg,${c2} ${o.ang}deg 180deg,${o.chip==='palo'?c2:c3} 180deg 270deg,${c1} 270deg)`);
 return `<span style="color:transparent;background:${L.join(',')};-webkit-background-clip:text;background-clip:text">D</span>`};

/* WhatsApp en toda la web pública: letras.js está en todas las páginas, así que carga desde aquí wa.css y wa.js (ver wa.js).
   Fuera: la propuesta (tiene sus propios botones), la web de muestra y los laboratorios. */
(function () {
  var s = document.currentScript; if (!s || /\/(propuesta|web-muestra|mapa-pruebas|identidad|portada-viva|b)\//.test(location.pathname)) return;
  var v = (s.src.split('?')[1] || ''), q = v ? '?' + v : '', base = s.src.split('?')[0].replace(/letras\.js$/, '');
  var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = base + 'wa.css' + q; document.head.appendChild(l);
  var j = document.createElement('script'); j.src = base + 'wa.js' + q; j.defer = true; document.head.appendChild(j);
})();
