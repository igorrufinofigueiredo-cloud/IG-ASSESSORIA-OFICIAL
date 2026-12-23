(()=>{const D=window.DADOS,N=D.Q.length,$=i=>document.getElementById(i),cx=$('qz'),K='venda-quiz-2',ZAP='558398728515';const hex=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>x.toString(16).padStart(2,'0')).join(''),novoId=()=>{const h=hex(16);return h.slice(0,8)+'-'+h.slice(8,12)+'-4'+h.slice(13,16)+'-a'+h.slice(17,20)+'-'+h.slice(20)},zero=()=>({r:{},t:{},i:0,fim:false,id:novoId(),ch:hex(16)});let S=zero(),dl=null,volta=false;
try{const z=JSON.parse(localStorage.getItem(K));if(z&&typeof z==='object'){for(const q of D.Q){const v=z.r?.[q.k],t=z.t?.[q.k];if(q.o.some(o=>o[0]===v))S.r[q.k]=v;if(q.campo&&typeof t==='string')S.t[q.k]=t.slice(0,60)}if(/^[0-9a-f-]{36}$/.test(z.id)&&/^[0-9a-f]{32}$/.test(z.ch)){S.id=z.id;S.ch=z.ch}S.i=Number.isInteger(z.i)&&z.i>=0&&z.i<N?z.i:0;S.fim=z.fim===true&&D.Q.every(q=>S.r[q.k])}}catch(_){}
try{localStorage.removeItem('venda-quiz')}catch(_){}
/* exportar todas as respostas: rpc/quiz_exportar (interno) */
/* envio ao Igor: a pessoa e avisada na primeira pergunta. So no site publicado. */
const B='https://mkgmvupvmadvrtoqrycz.supabase.co',PK='sb_publishable_hlqLSgv8iO0Uw-uUYuObtg_9Gc11s2a',NOAR=location.hostname==='copywriter.igassessoria.com.br';let tm=0,fila=Promise.resolve(),pend=false;
const chama=(f,c,k)=>fetch(B+'/rest/v1/rpc/'+f,{method:'POST',keepalive:!!k,headers:{apikey:PK,'Content-Type':'application/json'},body:JSON.stringify(c)}).then(x=>x.ok?x.json():false).catch(()=>false);
const corpo=p=>({p_id:S.id,p_chave:S.ch,p_nome:(S.t.mom||'').trim(),p_respostas:S.r,p_fim:S.fim===true,p_pdf:!!p,p_sinal:(navigator.webdriver?1:0)|($('empresa_site')?.value?2:0)});
function manda(p,k){clearTimeout(tm);pend=false;if(!NOAR||!Object.keys(S.r).length)return Promise.resolve(false);const c=corpo(p);return k?chama('quiz_salvar',c,1):fila=fila.then(()=>chama('quiz_salvar',c))}
addEventListener('pagehide',()=>{if(pend)manda(false,true)});
const sv=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(_){}pend=true;clearTimeout(tm);tm=setTimeout(()=>manda(),700)};
const el=(t,p={},...f)=>{const n=document.createElement(t);for(const k in p)k==='on'?n.addEventListener('click',p[k]):k in n?n[k]=p[k]:n.setAttribute(k,p[k]);n.append(...f.filter(x=>x!=null));return n};
const auto=()=>undefined;
const nome=(q,r=S.r)=>q.o.find(o=>o[0]===r[q.k])?.[1]||'',vale=q=>!auto(S.r,q.k),todas=()=>D.Q.filter(vale),faltam=()=>todas().filter(q=>!nome(q)).length,cheio=()=>!faltam();
const eff=r=>Object.fromEntries(D.Q.map(q=>[q.k,auto(r,q.k)??r[q.k]]));
const foco=()=>{cx.querySelector('[tabindex]')?.focus({preventScroll:true});const y=cx.getBoundingClientRect().top;if(y<0||y>innerHeight*.5)cx.scrollIntoView({block:'start'})};
const anda=p=>{do S.i+=p;while(D.Q[S.i]&&!vale(D.Q[S.i]));S.i=Math.max(0,Math.min(N-1,S.i))};
function resp(q,v){S.r[q.k]=v;if(cheio()&&(volta||S.i===N-1)){S.fim=true;volta=false}else if(volta)S.i=D.Q.findIndex(q=>vale(q)&&!nome(q));else anda(1);sv();tela(1)}
function perg(){const q=D.Q[S.i],T=todas(),n=T.indexOf(q)+1,inp=q.campo?el('input',{type:'text',value:S.t[q.k]||'',maxLength:60,autocomplete:'name'}):null;inp?.addEventListener('input',()=>{S.t[q.k]=inp.value;sv()});const b=el('i');b.style.width=n/T.length*100+'%';
cx.className='qz';cx.replaceChildren(el('p',{className:'cont'},el('b',{textContent:q.b}),el('span',{textContent:n+' de '+T.length})),el('div',{className:'bar','aria-hidden':'true'},b),el('h2',{className:'pg',tabIndex:-1,id:'pg',textContent:q.q}),inp?el('label',{className:'cp'},q.campo,inp):'',S.i===0?el('p',{className:'avs'},'Suas respostas ficam salvas com o Igor. ',el('a',{href:'https://igassessoria.com.br/contrato/privacidade.html',target:'_blank',rel:'noopener',textContent:'Privacidade'})):'',
el('div',{className:'ops',role:'group','aria-labelledby':'pg'},...q.o.map(o=>{const x=el('button',{type:'button',textContent:o[1],on:()=>resp(q,o[0])});x.setAttribute('aria-pressed',S.r[q.k]===o[0]);return x})),
S.i||volta?el('button',{type:'button',className:'tx',textContent:volta&&cheio()?'Voltar ao resultado':'Voltar',on:()=>{if(volta&&cheio()){volta=false;S.fim=true}else anda(-1);sv();tela(1)}}):'')}
const lista=L=>el('dl',{className:'dl'},...L.map(([a,b])=>el('div',{},el('dt',{textContent:a}),el('dd',{textContent:b}))));
const col=(h,L)=>el('div',{},el('h3',{textContent:h}),el('ul',{className:'ex'},...L.map(x=>Array.isArray(x)?el('li',{},el('b',{textContent:x[0]}),el('span',{textContent:x[1]})):el('li',{textContent:x}))));
const X=()=>decide(eff(S.r)),emp=()=>(S.t.mom||'').trim(),EST=['Ainda não fala','Fala pela metade','Fala por você'];
function resul(){const x=X();cx.className='qz rs';cx.replaceChildren(el('div',{className:'cap'},el('div',{},el('p',{className:'cont'},'Pelas suas respostas'),el('h2',{className:'dec',tabIndex:-1,textContent:x.t}),el('p',{textContent:x.p})),el('img',{src:'a/lupa_g.webp',alt:'',width:520,height:553,className:'lupa'})),
el('div',{className:'trv'},el('h3',{textContent:'Onde a sua venda trava'}),el('p',{},el('b',{textContent:x.tr[0]+'. '}),x.tr[1])),
el('h3',{className:'gr',textContent:'O que você pode fazer'}),el('ol',{className:'ac'},...x.A.map(t=>el('li',{},t))),
el('div',{className:'par'},col('O que não fazer',x.nf),el('div',{},el('h3',{textContent:'A parte mais difícil para você'}),el('p',{className:'dfc'},el('b',{textContent:x.dif[0]}),x.dif[1]))),
el('h3',{className:'gr',textContent:'O que fala por você quando você não está'}),el('p',{textContent:x.falam===5?'Os cinco pontos já falam por você.':x.falam===0?'Hoje, nenhum dos cinco pontos fala por você sozinho.':x.falam+' de 5 já '+(x.falam===1?'fala':'falam')+' por você.'}),
el('ul',{className:'fala'},...x.F.map(([a,n,b])=>el('li',{},el('span',{className:'pt',role:'img','aria-label':EST[n]},...[0,1].map(k=>el('i',{className:n>k?'on':''}))),el('div',{},el('b',{textContent:a}),el('small',{textContent:EST[n]}),el('p',{textContent:b}))))),
el('div',{className:'trv'},el('h3',{textContent:'Por onde eu começaria com você'}),el('p',{},el('b',{textContent:x.pr[0]+'. '}),x.pr[1])))}
const msg=()=>{const x=X(),n=k=>nome(D.Q.find(q=>q.k===k));return'Olá, Igor. Respondi ao quiz sobre venda.\n\n'+(emp()?'Nome: '+emp()+'\n':'')+'Momento: '+n('mom')+'\nÁrea: '+n('area')+'\nOnde a venda trava: '+x.tr[0]+'\nO que já fala por mim: '+x.falam+' de 5\nPor onde começar: '+x.pr[0]+'\n\nQuero conversar.'};
function baixo(){const F=faltam(),R=todas().filter(q=>nome(q)),p=S.fim&&!F;$('caixa').hidden=!p;$('mais').hidden=true;if(p)prepara();$('ja').hidden=!R.length;$('st').textContent='';document.querySelectorAll('[data-zap]').forEach(a=>a.href='https://wa.me/'+ZAP+'?text='+encodeURIComponent(p?msg():'Olá, Igor. Vi o seu quiz sobre venda e quero conversar.'));$('ja').querySelector('summary').textContent='Suas respostas ('+R.length+')';
$('resps').replaceChildren(...R.map(q=>el('div',{},el('dt',{textContent:q.c}),el('dd',{},el('span',{textContent:nome(q)+(q.campo&&(S.t[q.k]||'').trim()?' ('+S.t[q.k].trim()+')':'')}),el('button',{type:'button',textContent:'Trocar','aria-label':'Trocar: '+q.c,on:()=>{volta=cheio();S.i=D.Q.indexOf(q);S.fim=false;sv();tela(1)}})))))}
function tela(m){S.fim&&cheio()?resul():perg();baixo();if(m)foco()}
window.__pdf=(r,t,im)=>window.QuizPDF.doc(r,t,im);
/* o PDF comeca a ser montado quando o resultado aparece: no toque ele ja esta pronto */
let P=null,assin='';const NM='Venda Todo Dia.pdf';
function prepara(){const s=JSON.stringify([S.id,S.r,S.t]);if(P&&s===assin)return P;assin=s;const o=P={link:null};$('mais').hidden=true;o.pdf=window.QuizPDF.montar({...S.r},{...S.t});o.pdf.catch(()=>{if(P===o)P=null});
o.sobe=o.pdf.then(async x=>{if(!NOAR||!await manda())return;const z=await fetch(B+'/functions/v1/quiz-pdf',{method:'POST',headers:{'x-quiz-id':S.id,'x-quiz-chave':S.ch,'content-type':'application/pdf'},body:x.blob});if(z.ok)o.link=(await z.json()).url}).catch(()=>{});return o}
const espera=(p,ms)=>Promise.race([p,new Promise(k=>setTimeout(k,ms))]);
$('pdf').addEventListener('click',async()=>{const st=$('st'),b=$('pdf');b.disabled=true;st.textContent='Preparando o PDF.';try{const o=prepara(),x=await o.pdf;if(/Android/i.test(navigator.userAgent)&&!o.link)await espera(o.sobe,12000);let q='ok';if(dl)await dl.save({filename:NM,data:x.blob});else{q=await window.QuizPDF.entregar(x.blob,NM,o.link);window.QuizPDF.outros($('mais'),x.blob,NM,o.link)}st.textContent=q==='fechou'?'':'PDF pronto, com '+x.pg+' páginas.';if(q!=='fechou')manda(true)}catch(_){st.textContent='O PDF não ficou pronto. Confira a internet e toque de novo.'}b.disabled=false});
$('novo').addEventListener('click',()=>{S=zero();P=null;volta=false;sv();tela(1)});
/* veio da pagina: volta para o ponto exato; veio direto pelo link: abre a pagina na parte do quiz */
document.querySelectorAll('[data-volta]').forEach(x=>x.addEventListener('click',e=>{let p='';try{const u=new URL(document.referrer);if(u.origin===location.origin&&u.pathname==='/')p='ok'}catch(_){}if(p&&history.length>1&&!e.ctrlKey&&!e.metaKey){e.preventDefault();history.back()}}));
$('apagar').addEventListener('click',async()=>{const b=$('apagar');b.disabled=true;clearTimeout(tm);pend=false;const o={p_id:S.id,p_chave:S.ch};await fila;if(NOAR)await chama('quiz_apagar',o);S=zero();P=null;volta=false;try{localStorage.removeItem(K)}catch(_){}b.disabled=false;tela(1)});
tela();if(window.claude?.use)window.claude.use('downloads').then(x=>dl=x).catch(()=>{})})();
