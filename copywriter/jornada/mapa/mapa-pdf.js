/* Mapa da Jornada em PDF: oito páginas do tamanho do celular. Usa jspdf.umd.min.js e fontes.js */
window.MapaPDF=function(M){
const LG=[["m",80.5,16.5],["c",85.9,31.8,87.4,57.4,83.6,70.9],["c",82.7,74.4,81.5,80.7,81.0,84.9],["c",80.5,89.1,79.1,94.7,77.9,97.5],["l",75.7,102.5],["l",75.0,97.4],["c",74.1,91.2,72.1,85.0,71.0,85.0],["c",70.6,85.0,69.9,86.8,69.5,88.9],["c",68.1,97.1,56.2,113.8,39.8,130.5],["c",29.4,141.1,26.6,146.3,24.9,158.2],["c",23.1,171.0,23.2,171.1,34.7,163.8],["c",70.1,141.2,84.5,128.6,92.2,113.5],["c",93.4,111.3,94.5,110.0,94.7,110.7],["c",95.3,112.4,90.3,121.7,85.1,128.5],["c",77.6,138.4,67.5,147.5,47.5,162.5],["c",27.6,177.4,19.9,184.6,17.3,190.8],["c",14.9,196.4,15.2,205.5,18.0,211.5],["l",20.4,216.5],["l",21.0,208.5],["c",22.3,193.2,28.3,187.7,49.1,182.5],["c",64.1,178.8,77.5,172.1,89.8,162.2],["c",94.2,158.6,94.9,156.6,90.8,159.2],["c",88.0,161.0,78.1,164.4,77.4,163.8],["c",77.2,163.5,79.3,161.7,82.2,159.8],["c",99.8,148.1,114.8,129.1,121.5,109.9],["c",123.2,105.2,123.0,105.3,118.6,111.3],["c",115.8,115.2,106.1,123.4,105.3,122.6],["c",105.1,122.4,106.0,120.0,107.3,117.3],["c",122.5,87.5,114.3,50.5,86.2,21.2],["c",82.7,17.5,80.2,15.4,80.5,16.5],["h"],["m",35.0,266.0],["l",35.0,330.0],["l",46.5,330.0],["l",58.0,330.0],["l",58.0,266.0],["l",58.0,202.0],["l",46.5,202.0],["l",35.0,202.0],["l",35.0,266.0],["h"],["m",154.5,202.7],["c",132.1,205.3,117.6,209.2,103.9,216.1],["c",70.7,232.8,57.8,259.3,70.3,285.4],["c",90.0,326.6,173.1,343.4,226.0,317.0],["c",251.0,304.5,263.0,285.7,263.0,258.9],["l",263.0,254.0],["l",220.5,254.0],["l",178.0,254.0],["l",178.0,265.5],["l",178.0,277.0],["l",207.0,277.0],["c",223.0,277.0,236.0,277.3,236.0,277.7],["c",236.0,283.0,220.1,295.4,207.0,300.3],["c",161.7,317.2,92.0,298.0,89.3,268.0],["c",85.9,230.4,178.7,211.1,227.7,239.1],["c",234.0,242.7,233.2,243.1,240.6,232.5],["l",246.5,223.8],["l",244.0,221.8],["c",228.9,209.3,182.3,199.3,154.5,202.7],["h"]],W=480,H=800,X=36,L=W-72,T=[14,14,16],P=[245,244,240],G=[75,73,69],B=[217,214,206],LI=[186,185,181];
const d=new window.jspdf.jsPDF({unit:'pt',format:[W,H],compress:true});
for(const f in window.JF){d.addFileToVFS(f+'.ttf',window.JF[f]);d.addFont(f+'.ttf',f,'normal')}
const c=M.c,N='InterR',F='InterB',A='Pinyon',im=M.im||{};let y=0,dry=false,pag=0,preta=false;
/* linha de base dentro da entrelinha, como no navegador */
const AS={InterR:[.96875,.2412],InterB:[.96875,.2412],Pinyon:[.95,.3],ArchivoB:[.878,.21]};
const lb=(n,s,e)=>s*(e/2+(AS[n][0]-AS[n][1])/2);
const limpa=t=>String(t==null?'':t).replace(/\u2026/g,'...').replace(/[\u2013\u2014]/g,'-').replace(/[^\u0020-\u007e\u00a0-\u00ff\u2018\u2019\u201c\u201d]/g,'').trim();
const f=(n,s,k)=>{d.setFont(n,'normal');d.setFontSize(s);d.setTextColor(...k)};
const quebra=(t,w,n,s)=>{d.setFont(n,'normal');d.setFontSize(s);return d.splitTextToSize(limpa(t),w)};
const bal=(t,w,n,s)=>{const q=quebra(t,w,n,s).length;if(q<2)return quebra(t,w,n,s);let a=w;while(a>w*.45&&quebra(t,a-5,n,s).length===q)a-=5;return quebra(t,a,n,s)};
const cor=()=>preta?P:T;
function txt(t,o={}){const{x=X,w=L,s=18,n=N,k=cor(),e=1.45,b=n===A,risco}=o,q=(b?bal:quebra)(t,w,n,s);for(const l of q){if(!dry){f(n,s,k);const yy=y+lb(n,s,e);d.text(l,x,yy);if(risco){d.setDrawColor(...T);d.setLineWidth(1.2);d.line(x,yy-s*.3,x+d.getTextWidth(l),yy-s*.3)}}y+=s*e}}
/* texto com pedaços fortes; os de colchetes levam o tracejado */
function rico(ps,o={}){const{x=X,w=L,s=18,k=cor(),e=1.45}=o,toks=[];for(const p of ps)for(const m of limpaR(p.t).match(/\s+|[^\s]+/g)||[])toks.push({t:m,b:p.b,u:p.u});let l=[],lw=0;const lin=[],med=t=>{d.setFont(t.b?F:N,'normal');d.setFontSize(s);return d.getTextWidth(t.t)};
/* junta palavra com a pontuação colada */
const gr=[];for(const t of toks){if(/^\s+$/.test(t.t)){gr.push([{...t,t:' '}])}else if(gr.length&&!/^\s$/.test(gr[gr.length-1][0].t))gr[gr.length-1].push(t);else gr.push([t])}
for(const g of gr){const gw=g.reduce((a,t)=>a+med(t),0),esp=g[0].t===' ';if(!esp&&lw+gw>w&&l.length){while(l.length&&l[l.length-1].t===' ')l.pop();lin.push(l);l=[];lw=0}if(esp&&!l.length)continue;l.push(...g);lw+=gw}if(l.length)lin.push(l);
for(const r of lin){if(!dry){let xx=x;const yy=y+lb(N,s,e);let ini=null;const fecha=()=>{if(ini!=null){d.setDrawColor(...k);d.setLineWidth(1.1);d.setLineDashPattern([2.6,2],0);d.line(ini,yy+s*.2,xx,yy+s*.2);d.setLineDashPattern([],0);ini=null}};for(const t of r){f(t.b?F:N,s,k);const m=d.getTextWidth(t.t);if(t.u&&ini==null)ini=xx;if(!t.u)fecha();d.text(t.t,xx,yy);xx+=m}fecha()}y+=s*e}}
const limpaR=t=>{const a=/^\s/.test(t)?' ':'',b=/\s$/.test(t)?' ':'';return a+limpa(t)+b};
const TG={v:'Está no seu site',c:'Você me contou',f:'Falta confirmar'};
function tag(t,x=X,z=1){const s=12.5*z,h=25.5*z;y+=9*z;if(!dry){d.setFont(F,'normal');d.setFontSize(s);const w=d.getTextWidth(TG[t])+20*z;d.setLineWidth(1.4);d.setDrawColor(...T);if(t==='v'){d.setFillColor(...T);d.roundedRect(x,y,w,h,6,6,'F')}else{if(t==='f')d.setLineDashPattern([3.4,2.6],0);d.roundedRect(x+.7,y+.7,w-1.4,h-1.4,5.4,5.4,'S');d.setLineDashPattern([],0)}f(F,s,t==='v'?P:T);d.text(TG[t],x+10*z,y+h/2+s*.35)}y+=h}
const regua=(yy,k=LI,g=1)=>{if(!dry){d.setDrawColor(...k);d.setLineWidth(g);d.line(X,yy,X+L,yy)}};
const foto=(i,x,yy,w)=>{if(i&&!dry)d.addImage(i.d,i.f||'PNG',x,yy,w,w*i.r,undefined,'FAST')};
/* marca de cima, assinatura de baixo */
function marca(yb,k){f(A,25,k);d.text('J',X,yb);const w=d.getTextWidth('J');d.text('ornada',X+w,yb)}
function logo(x,yb,h,k){const z=h/345;d.setFillColor(...k);d.path(LG.map(([o,...a])=>o==='h'?{op:'h',c:[]}:{op:o,c:a.map((v,i)=>i%2?yb-h+v*z:x+v*z)})).fillEvenOdd()}
function assina(x,yb,s,k){const h=2.6*.526*s,w=h*278/345,o=25/345*h;logo(x-o,yb+15/345*h,h,k);f('ArchivoB',s,k);d.text('assessoria',x-o+w+d.getTextWidth(' '),yb)}
function curto(t,w,n,s){d.setFont(n,'normal');d.setFontSize(s);t=limpa(t);if(d.getTextWidth(t)<=w)return t;while(t.length>3&&d.getTextWidth(t+'...')>w)t=t.slice(0,-1);return t.trim()+'...'}
function pagina(pt){if(pag)d.addPage([W,H]);pag++;preta=!!pt;if(pt){d.setFillColor(14,14,14);d.rect(0,0,W,H,'F');if(im.preto)d.addImage(im.preto.d,'JPEG',0,0,W,H,undefined,'FAST')}else{d.setFillColor(...P);d.rect(0,0,W,H,'F');d.setDrawColor(234,233,229);d.setLineWidth(1);for(let i=.5;i<W;i+=30)d.line(i,0,i,H);for(let i=.5;i<H;i+=30)d.line(0,i,W,i)}
const k=cor();marca(48.5,k);f(N,13.5,k);d.text(pag===1?limpa(M.data):curto(M.empresa,250,N,13.5),W-X,48.5,{align:'right'});if(pag>1){d.setDrawColor(...(pt?[93,91,87]:LI));d.setLineWidth(1);d.line(X,60.5,W-X,60.5)}
const g=pt?B:G;assina(X,774,12.5,pt?B:T);f(N,12.5,g);if(M.pe)d.text(limpa(M.pe),W/2,774,{align:'center'});d.text(pag+' de 8',W-X,774,{align:'right'});y=82}
/* desenha no maior tamanho que cabe até lim */
function cabe(fn,lim){const y0=y;let z=1;dry=true;for(;z>.62;z-=.02){y=y0;fn(z);if(y<=lim)break}dry=false;y=y0;fn(z);return z}
const asp=t=>'“'+limpa(t).replace(/^[“"]|[”"]$/g,'')+'”',Pr=c.pron==='ela'?'Ela':'Ele',pr=Pr.toLowerCase();

/* 1 */
pagina();y=92;f(A,67,T);['O mapa da','sua jornada'].forEach(l=>{f(A,67,T);d.text(l,X,y+lb(A,67,1.06));y+=67*1.06});y+=18;
cabe(z=>{txt(M.empresa,{s:21*z,n:F,k:T,e:1.4});txt('Onde o seu cliente desiste, e por onde começar a arrumar.',{s:21*z,e:1.42,w:350})},352);
{const w=292,r=im.ouve?im.ouve.r:1.3,yi=H-58-w*r;foto(im.ouve,W-w,yi,w);const fa=asp(c.fala);let s=31;f(A,s,T);while(d.getTextWidth(fa)>196&&s>18){s-=1;d.setFontSize(s)}const tw=d.getTextWidth(fa);d.text(fa,232-tw+4,yi+104+tw*.035,{angle:4})}
if(M.nota){dry=false;const q=quebra(M.nota,150,N,12.5);y=742-q.length*17;for(const l of q){f(N,12.5,G);d.text(l,X,y);y+=17}}
/* 2 */
pagina(1);{const PA=[['marca','Marca'],['site','Site'],['oferta','Oferta'],['comercial','Comercial']],gi=PA.findIndex(p=>p[0]===c.onde);let ys=[],yy=gi===0?46:40;PA.forEach((_,i)=>{if(i)yy+=(i===gi||i-1===gi)?113:102;ys.push(yy)});const HM=yy+(gi===3?64:44),y0=H-72-HM;
cabe(z=>{txt(c.titulo,{n:A,s:41*z,e:1.14});y+=14*z;txt(c.resumo,{s:20*z,e:1.42})},y0-16);
/* a linha do cliente: anda reto, enrola em cada parada e embola onde a venda para */
const no=(cx,cy,R,a,v,n=170)=>{const p=[];for(let i=0;i<=n;i++){const t=i/n,e=t>0&&t<1?Math.min(1,Math.sin(Math.PI*t)*1.6)**1.2:0,q=2*Math.PI*(v*t+.2*Math.sin(8*t));p.push([cx+e*(R*(.72+.28*Math.sin(9*t+1)))*Math.sin(q),cy-a/2+a*t+e*R*.62*Math.cos(q*.94+.4)])}return p};
const pq=[[19,42,1.8],[24,50,2.4],[17,40,1.6],[21,44,2]],pts=[[52,0]];ys.forEach((v,i)=>pts.push(...no(52,v,...(i===gi?[42,84,7]:pq[i]))));if(gi!==3)pts.push([52,HM-4]);
const ox=X-14,oy=y0,mv=[{op:'m',c:[pts[0][0]+ox,pts[0][1]+oy]}];let a=pts[0];for(let i=1;i<pts.length-1;i++){const q=pts[i],b=[(q[0]+pts[i+1][0])/2,(q[1]+pts[i+1][1])/2];mv.push({op:'c',c:[a[0]+(q[0]-a[0])*2/3+ox,a[1]+(q[1]-a[1])*2/3+oy,b[0]+(q[0]-b[0])*2/3+ox,b[1]+(q[1]-b[1])*2/3+oy,b[0]+ox,b[1]+oy]});a=b}if(gi!==3)mv.push({op:'l',c:[pts[pts.length-1][0]+ox,pts[pts.length-1][1]+oy]});
d.setDrawColor(...P);d.setLineWidth(1.7);d.setLineCap('round');d.setLineJoin('round');d.path(mv).stroke();d.setLineCap('butt');d.setLineJoin('miter');
PA.forEach(([k,n],i)=>{const g=i===gi;y=oy+ys[i]-(g?36:30);txt(n,{x:X+98,w:L-98,n:A,s:g?36:29,e:1.14});const t=g?'A venda para aqui.':c['c_'+k];let s=g?18:17;while(quebra(t,L-98,g?F:N,s).length>2&&s>13)s-=.5;txt(t,{x:X+98,w:L-98,s,n:g?F:N,e:1.32,k:g?P:B})})}
/* 3 */
pagina();cabe(z=>{txt('Quem compra de você',{n:A,s:41*z,e:1.14});y+=22*z;txt(c.quem,{s:20*z,e:1.42});tag(c.quem_t,X,z);
y+=22*z;txt('O que '+pr+' quer',{s:15*z,n:F});y+=4*z;txt(c.quer,{s:18*z});tag(c.quer_t,X,z);
y+=22*z;txt('O que faz '+pr+' hesitar',{s:15*z,n:F});y+=4*z;txt(asp(c.trava),{n:A,s:31*z,e:1.14});y+=6*z;txt(c.trava_x,{s:18*z});tag(c.trava_t,X,z)},640);
y=652;regua(y);y+=10;[['Está no seu site',' foi lido na página que você informou.'],['Você me contou',' veio das suas respostas.'],['Falta confirmar',' é uma leitura ainda sem prova.']].forEach(([a,b])=>rico([{t:a,b:1},{t:b}],{s:14,e:1.5,k:G}));
/* 4 e 5 */
const parada=(n,k,z)=>{txt(n,{n:A,s:36*z,e:1.14});y+=10*z;const li=(r,t,o={},tg)=>{y+=10*z;const y0=y,mao=o.n===A,s=(mao?28:17.5)*z,e=mao?1.16:1.42;if(!dry){f(F,14*z,T);d.text(r,X,y0+lb(o.n||N,s,e))}txt(t,{x:X+104,w:L-104,s,e,...o});if(tg)tag(tg,X+104,z);y+=10*z};li(Pr+' vê',c[k+'_ve']);li(Pr+' pensa',c[k+'_pensa'],{n:A});li('Onde trava',c[k+'_trava'],{},c[k+'_t'])};
[[['A sua marca','marca'],['O seu site','site']],[['A sua oferta','oferta'],['O seu comercial','comercial']]].forEach(p=>{pagina();y=92;cabe(z=>{parada(...p[0],z);y+=24*z;regua(y,T,1.5);y+=32*z;parada(...p[1],z)},738)});
/* 6 */
pagina();cabe(z=>{const tem=!!c.antes;txt(tem?'Um corte, para usar hoje':'Uma mensagem, para usar hoje',{n:A,s:(tem?41:38)*z,e:1.14});y+=10*z;const w=206*z,r=im.maquina?im.maquina.r:.9;foto(im.maquina,X+(L-w)/2,y,w);y+=w*r+22*z;
if(tem){txt('Estava assim',{s:15*z,n:F});y+=4*z;txt(c.antes,{s:18*z,k:G,risco:1});y+=6*z;txt(c.antes_x,{s:16.5*z});y+=18*z}
const y0=y,p=18*z,ps=limpa(c.depois).split(/(\[[^\]]+\])/).filter(Boolean).map(t=>t[0]==='['?{t:t.slice(1,-1),b:1,u:1}:{t}),corpo=()=>{y=y0+15*z;txt(tem?'Ficou assim':'Diga assim',{x:X+p,s:15*z,n:F});y+=4*z;rico(ps,{x:X+p,w:L-2*p,s:18*z,e:1.5});y+=17*z};const era=dry;dry=true;corpo();const y1=y;dry=era;if(!dry){d.setFillColor(255,254,251);d.setDrawColor(...T);d.setLineWidth(1.4);d.roundedRect(X+.7,y0+.7,L-1.4,y1-y0-1.4,10,10,'FD');corpo()}y=y1+14*z;txt(c.usar,{s:16.5*z})},738);
/* 7 */
pagina();cabe(z=>{const NM={marca:'A marca',site:'O site',oferta:'A oferta',comercial:'O comercial'},Q={hoje:'Você faz hoje, com a mensagem da página 6.',cliente:'Você faz, com quem já cuida disso.',igor:'Precisa ser escrito. Eu faço.'};txt('Por onde começar',{n:A,s:41*z,e:1.14});y+=14*z;txt(c.motivo,{s:20*z,e:1.42});y+=20*z;
c.ordem.forEach((k,i)=>{regua(y);const y0=y+15*z;if(!dry){f(A,42*z,T);d.text(String(i+1),X,y0+lb(A,42*z,.9))}y=y0;const x=X+50*z,w=L-50*z;txt(NM[k],{x,w,s:18*z,n:F});y+=1;txt(c['faz_'+k],{x,w,s:16.5*z,e:1.4});y+=3*z;txt(k==='marca'&&c.q_marca==='igor'?'Precisa da sua história. Eu faço.':Q[c['q_'+k]],{x,w,s:15*z,n:F});y+=16*z})},742);
/* 8 */
pagina();{const li=[c.nao_sei1,c.nao_sei2].filter(Boolean),dm=z=>{txt('O que falta saber',{n:A,s:41*z,e:1.14});y+=16*z;li.forEach(t=>{regua(y);y+=12*z;txt(t,{s:18*z});y+=12*z});if(c.descobrir){regua(y);y+=12*z;rico([{t:'Para descobrir, ',b:1},{t:c.descobrir}],{s:18*z})}};cabe(dm,420);
const w=190,r=im.acordo?im.acordo.r:.55,y0=Math.max(y+20,430);foto(im.acordo,X+(L-w)/2,y0,w);y=y0+w*r+14;
cabe(z=>{txt('O próximo passo',{n:A,s:37*z,e:1.14});y+=6*z;txt('Marque a sua chamada de 30 minutos comigo. Eu confiro cada parada com você e corrijo o que não for o seu caso. Se quiser que eu arrume, os R$ 290 descontam.',{s:17*z});y+=10*z;const ya=y;txt('Marcar pelo WhatsApp: (83) 9872-8515',{s:16*z,n:F});if(!dry){d.setDrawColor(...T);d.setLineWidth(1);d.setFont(F,'normal');d.setFontSize(16*z);d.line(X,y-3*z,X+d.getTextWidth('Marcar pelo WhatsApp: (83) 9872-8515'),y-3*z);d.link(X,ya-6,L,y-ya+12,{url:M.zap||'https://wa.me/558398728515'})}y+=10*z;txt('Escrito com inteligência artificial a partir das suas respostas, no método de Igor Rufino. O mapa mostra onde arrumar e não promete quanto você vai vender.',{s:13*z,k:G})},750)}
d.setProperties({title:'Mapa da Jornada, '+limpa(M.empresa),author:'Igor Rufino'});return d};

/* gravuras: o navegador lê o webp e entrega em PNG (o fundo preto vai em JPEG, sem transparência) */
MapaPDF.imagens=(a,aqui)=>{const L=[['ouve',a+'ouve_g-b6e34b43.webp',760,1],['maquina',a+'maquina_g-4d275112.webp',560],['acordo',a+'acordo_j-ae67ccbf.webp',520],['preto',aqui+'fundo-preto.jpg',960,0,1]];
return Promise.all(L.map(([k,u,w,vira,jpg])=>new Promise(ok=>{const i=new Image;i.onload=()=>{try{const c=document.createElement('canvas'),r=i.naturalHeight/i.naturalWidth;c.width=w;c.height=Math.round(w*r);const x=c.getContext('2d');if(vira){x.translate(w,0);x.scale(-1,1)}x.drawImage(i,0,0,c.width,c.height);ok([k,{d:c.toDataURL(jpg?'image/jpeg':'image/png',.82),r}])}catch(_){ok([k,null])}};i.onerror=()=>ok([k,null]);i.src=u}))).then(Object.fromEntries)};
