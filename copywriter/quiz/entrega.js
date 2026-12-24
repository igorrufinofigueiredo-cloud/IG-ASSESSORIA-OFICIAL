/* Monta e entrega o PDF. Usado pelo quiz e pelo painel. */
(()=>{const D=window.DADOS;
const png=(u,w)=>new Promise(ok=>{const i=new Image;i.onload=()=>{try{const c=document.createElement('canvas');c.width=w;c.height=Math.round(w*i.naturalHeight/i.naturalWidth);c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok({d:c.toDataURL('image/png'),r:c.height/w})}catch(_){ok(null)}};i.onerror=()=>ok(null);i.src=u});
const L=[['estrada','estrada_g',950],['maquina','maquina_g',620],['lupa','lupa_g',400],['conversa','conversa_g',520],['berg','berg_g',430],['acordo','acordo_g',520],['igor','igor_g',500]];let ims=null;
const nome=(q,r)=>q.o.find(o=>o[0]===r[q.k])?.[1]||'';
const doc=(r,t,im)=>window.PlanoPDF({...D,neg:(t.mom||'').trim(),im,res:window.decide(Object.fromEntries(D.Q.map(q=>[q.k,r[q.k]])),(t.area||'').trim(),window.frase(t)),resp:D.Q.map(q=>[q.c,nome(q,r)])});
async function montar(r,t,base='a/'){ims=ims||Object.fromEntries(await Promise.all(L.map(async([k,f,w])=>[k,await png(base+f+'.webp',w)])));const d=doc(r,t,ims);return{blob:d.output('blob'),pg:d.getNumberOfPages()}}
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),mob=ios||/Android/i.test(ua);
const arq=(b,n)=>new File([b],n,{type:'application/pdf'});
const podeShare=(b,n)=>{try{return !!navigator.canShare?.({files:[arq(b,n)]})}catch(_){return false}};
function direto(b,n){const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e5)}
async function dividir(b,n){try{await navigator.share({files:[arq(b,n)]});return'ok'}catch(e){return e?.name==='AbortError'?'fechou':'erro'}}
/* celular: link de verdade (funciona dentro do Instagram e de outros aplicativos); iPhone: folha de salvar; computador: arquivo direto */
async function entregar(b,n,link){if(ios&&podeShare(b,n)){const x=await dividir(b,n);if(x!=='erro')return x}if(mob&&link){location.href=link;return'link'}direto(b,n);return'direto'}
function outros(cx,b,n,link){const bt=(t,f)=>{const x=document.createElement('button');x.type='button';x.className='tx';x.textContent=t;x.addEventListener('click',f);return x},p=document.createElement('span');p.textContent='O PDF não apareceu? Tente por aqui: ';const F=[];
if(link){const a=document.createElement('a');a.className='tx';a.href=link;a.rel='noopener';a.textContent='Baixar pelo link';F.push(a)}if(podeShare(b,n))F.push(bt('Compartilhar ou salvar',()=>dividir(b,n)));if(mob)F.push(bt('Salvar direto',()=>direto(b,n)));if(!F.length)F.push(bt('Baixar de novo',()=>direto(b,n)));cx.replaceChildren(p,...F);cx.hidden=false}
window.QuizPDF={montar,entregar,outros,doc}})();
