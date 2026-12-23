/* regras fixas: respostas -> onde trava, o que fazer e o que fala por você */
window.decide=function(R){const A_=[],add=(k,t)=>A_.push([k,t]),con=R.area==='sau'||R.area==='adv',novo=R.mom==='form'||R.mom==='ini';
const tr=R.icp==='todo'?'quem':(R.freq==='nun'||R.freq==='falta')?'proc':R.conv!=='perg'?'conv':R.ret!=='volto'?'ret':R.freq==='alg'?'mant':R.icp==='mais'?'quem':'ok';
const T={quem:['Na escolha de quem procurar',R.icp==='todo'?'Você atende quem aparecer. Sem saber quem é o cliente certo, a mensagem serve para todo mundo e ninguém sente que é com ele.':'Você sabe mais ou menos quem é o cliente certo. Falta conseguir dizer em uma frase.'],
proc:['Na procura',R.freq==='nun'?'Você nunca foi atrás. Hoje, ser contratado depende de alguém lembrar de você.':'Você só procura quando falta cliente. A venda leva tempo, e a pressa aparece na conversa.'],
conv:['Na conversa',{apr:'Você explica antes de perguntar. A pessoa ouve o que você faz, mas não descobre se serve para o problema dela.',pre:'Você passa o preço antes de entender o problema. Sem o motivo, só sobra o valor para comparar.',ns:'Você chega até a conversa e não sabe o que dizer. Falta ter as perguntas prontas.'}[R.conv]||''],
ret:['Na retomada',R.ret==='uma'?'Você tenta mais uma vez e para. A pessoa pode ter só adiado, e você não fica sabendo.':'Você espera a pessoa voltar. Quem some nem sempre disse não.'],
mant:['Na constância','Você sabe o que fazer, mas faz em um ou dois dias. No resto da semana, a venda fica parada.'],
ok:['Em nenhuma das partes que perguntei','Você escolhe quem procurar, vai atrás quase todo dia, pergunta antes de explicar e marca a data de voltar.']}[tr];
const vag=R.vende==='eu'&&R.freq==='nun';const t=vag?'Você quer vender, mas ainda não procura.':{cur:'Você espera o seu trabalho se vender.',ind:'Quem vende por você é a indicação.',outra:'Outra pessoa vende por você.',eu:tr==='ok'?'Você vende, e faz isso com método.':'Você vende. Uma parte está solta.'}[R.vende];
const p=vag?'Você respondeu que vai atrás dos clientes, mas também que nunca procurou. Comece separando um horário para isso.':{cur:'O seu trabalho pode ser muito bom. O currículo conta o que você estudou, mas não diz à pessoa o que muda para ela.',ind:'A indicação é boa, mas você não controla quando ela chega.',outra:'Isso ajuda, mas essa pessoa só consegue repetir o que você deixou claro.',eu:tr==='ok'?'Agora o melhor é olhar para o que fala por você quando você não está por perto.':'Ir atrás já é a parte mais difícil. Falta acertar um ponto do caminho.'}[R.vende];
if(con)add('con','Ver o que o seu conselho permite oferecer e mostrar.');
if(R.icp!=='sim')add('quem','Escrever em uma frase quem é o seu cliente certo.');
if(R.freq!=='todo')add(tr==='mant'?'mant':'proc','Separar um horário fixo por dia só para a venda.');
if(R.anota!=='lista')add('an',R.anota==='zap'?'Tirar os interessados do WhatsApp e pôr em uma lista.':'Abrir uma lista com quem já demonstrou interesse.');
if(R.conv!=='perg')add('conv','Perguntar antes de explicar ou passar o preço.');
if(R.ret!=='volto')add('ret','Terminar cada conversa com a data da próxima.');
if(R.prop!=='doc')add('prop','Montar um modelo de proposta de uma página.');
if(R.prova!=='sim'&&!con)add('prova',novo?'Separar um trabalho que possa ser mostrado.':'Pedir a um cliente autorização para mostrar o trabalho.');
if(R.frase!=='sim')add('frase','Pedir a alguém que leia o seu perfil e diga o que você faz.');
if(!A_.length)add('ok','Continuar marcando a folha da semana.');
const peso=k=>k==='con'?0:k===tr?1:2,A=A_.map((x,i)=>[peso(x[0]),i,x[1]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,5).map(x=>x[2]);
const nf=[];if(R.vende==='cur')nf.push(['Esperar que o currículo faça a venda.','Ele prova que você estudou. A conversa mostra para que serve.']);
nf.push(['Mandar a mesma mensagem para todo mundo.','Quem recebe percebe que não é com ele.']);
if(R.conv==='pre')nf.push(['Passar o preço na primeira mensagem.','A pessoa compara o valor sem saber o que está comparando.']);
if(R.freq==='falta'||R.freq==='alg')nf.push(['Parar de procurar quando a agenda enche.','Quando ela esvazia, você começa do zero.']);
if(R.site!=='sim'&&(R.frase!=='sim'||R.dife!=='sim'))nf.push(['Fazer um site antes de saber o que dizer.','Ele só espalha a confusão mais depressa.']);
nf.push(['Tratar cada não como prova de que você é ruim.','Anote o motivo. Ele mostra o que corrigir.']);
const dif={com:['Começar a conversa','Você não precisa vender na primeira mensagem. Ela só precisa ter um motivo verdadeiro e uma pergunta.'],pre:['Falar de preço','Fica menos pesado quando vem depois do problema. Diga o que está incluso, diga o valor e espere a resposta.'],nao:['Ouvir não','O não faz parte de todo dia de venda. Anote o motivo e siga para o próximo nome da lista.'],todo:['Fazer todo dia','Não dependa de vontade. Deixe o nome de amanhã escolhido hoje, e o horário já marcado.'],soz:['Fazer tudo sozinho','Ninguém vê o dia em que você chamou e não teve resposta. Marque na folha o que você fez, porque isso depende de você.']}[R.dif];
const pos=R.frase==='sim'&&R.dife==='sim'?2:R.frase==='nao'&&R.dife==='nao'?0:1,n=(v,a,b)=>v===a?2:v===b?1:0;
const h=(n,l)=>l[n],m=n(R.marca,'sim','logo'),st=n(R.site,'sim','tem'),pv=n(R.prova,'sim','cur'),pp=n(R.prop,'doc','val');
const F=[['Posicionamento',pos,h(pos,['Quem chega não entende o que você faz.','A pessoa só entende se você explicar.','Está claro para quem chega.'])],['Marca e identidade visual',m,h(m,['Nada faz a pessoa reconhecer você.','Cada lugar está de um jeito.','Está igual em todo lugar.'])],['Site',st,h(st,['Quem procura você não encontra.','Está no ar, mas não ajuda.','Já traz gente até você.'])],['Prova',pv,h(pv,['A pessoa só tem a sua palavra.','A pessoa só vê o seu diploma.','O seu trabalho já aparece.'])],['Proposta',pp,h(pp,['Você ainda vai montar na hora.','Vai só o valor, por mensagem.','Vai por escrito e completa.'])]];
const chega=['Uma frase diz o que você faz e por que escolher você.','Mesmo símbolo, cores e letras em tudo.','Um lugar que explica e responde sem você.',con?'O que o conselho permite, reunido em um lugar.':'Trabalhos reais, fáceis de abrir no celular.','Uma página com o problema, o que inclui, o prazo e o valor.'];F.forEach((x,i)=>x.push(x[1]===2?'Já está bom. Mantenha assim.':chega[i]));
const falam=F.filter(x=>x[1]===2).length;
const pr=pos<2?['Posicionamento e oferta','Vem antes do site e da marca, porque os dois precisam saber o que dizer.']:F[1][1]<2?['Marca e identidade visual','O que você diz já está claro. Falta a pessoa reconhecer você em todo lugar.']:F[2][1]<2?['Site','O que você diz e a sua marca estão claros. Falta um lugar que explique tudo isso sem você.']:(R.prop!=='doc'||tr!=='ok')?['Jornada de compra','A sua apresentação está boa. O que falta está entre o primeiro contato e a decisão.']:['Nada por enquanto','Pelas suas respostas, você não precisa dos meus serviços agora. Continue fazendo o que já faz.'];
return{t,p,tr:T,ok:tr==='ok',A,nf:nf.slice(0,3),dif,F,falam,pr,con}};
