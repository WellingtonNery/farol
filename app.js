'use strict';
/* Trilha de leitura. Código do app; os dados pessoais ficam no servidor, não aqui. */
{
const RAW=`evelyn|Os Sete Maridos de Evelyn Hugo|Taylor Jenkins Reid|1|Amor e identidade|0||l0
semideuses|O Desafio dos Semideuses|Aiden Thomas|1|Fantasia|0||l0
enquanto|Enquanto Eu Não Te Encontro|Pedro Rhuas|1|Amor e identidade|0||l0
mentindo|Um de Nós Está Mentindo|Karen M. McManus|1|O lado escuro|0||l0
orlando|Orlando|Virginia Woolf|2|Amor e identidade|0||l0
it|It: A Coisa|Stephen King|3|O lado escuro|0||l0
crematorio|Confissões do Crematório|Caitlin Doughty|1|Tempo sobre o eu|0||l0
princesa|A Princesa Salva a Si Mesma Neste Livro|Amanda Lovelace|1|Amor e identidade|0||l0
meianoite|A Biblioteca da Meia-Noite|Matt Haig|1|Tempo sobre o eu|0||l0
morisaki|Dias na Livraria Morisaki|Satoshi Yagisawa|1|Tempo sobre o eu|0||l0
sombra|Sombra e Ossos|Leigh Bardugo|1|Fantasia|0||l0
quinze|Quinze Dias|Vitor Martins|1|Amor e identidade|0||l0
daisy|Daisy Jones and the Six|Taylor Jenkins Reid|1|Amor e identidade|0||l0
malibu|Malibu Renasce|Taylor Jenkins Reid|1|Tempo sobre o eu|0||l0
doismorrem|Os Dois Morrem no Final|Adam Silvera|1|Tragédia com ternura|0||l0
lugares|Por Lugares Incríveis|Jennifer Niven|1|Tragédia com ternura|0||l0
vermelho|Vermelho, Branco e Sangue Azul|Casey McQuiston|1|Amor e identidade|0||l0
noitesbrancas|Noites Brancas|Fiódor Dostoiévski|1|Tragédia com ternura|0||l0
giz|O Homem de Giz|C. J. Tudor|1|O lado escuro|0||l0
vilarejo|O Vilarejo|Raphael Montes|1|O lado escuro|0||l0
bruxa|A Bruxa Não Vai para a Fogueira Neste Livro|Amanda Lovelace|1|Amor e identidade|0||l0
amorobvio|O Amor Não É Óbvio|Elayne Baeta|1|Amor e identidade|0||l0
ladykillers|Lady Killers|Tori Telfer|1|O lado escuro|0||l0
ondas|As Ondas|Virginia Woolf|3|Tempo sobre o eu|0|Sua favorita. O começo de tudo.|
farol|Ao Farol|Virginia Woolf|3|Tempo sobre o eu|0|A Woolf mais próxima de As Ondas.|
quarto|Quarto de Despejo|Carolina Maria de Jesus|1|O olhar social|1|Diário real, direto e curto. Perfeito pro Kindle no ônibus.|
estrangeiro|O Estrangeiro|Albert Camus|2|Tempo sobre o eu|1|Curto, frases simples e ideia grande.|
castelo|Sempre Vivemos no Castelo|Shirley Jackson|1|O lado escuro|1|Curto, gótico e inquietante, com humor macabro.|
ivan|A Morte de Ivan Ilitch|Liev Tolstói|2|Tempo sobre o eu|1|Um homem diante da morte revendo como viveu.|
lanterna|A Lanterna das Memórias Perdidas|Sanaka Hiiragi|1|Tempo sobre o eu|1|Acolhedor, no mesmo tema de Ivan Ilitch.|
subsolo|Memórias do Subsolo|Fiódor Dostoiévski|3|Tragédia com ternura|1|Curto e ácido; você já gostou de Noites Brancas.|
colina|A Assombração da Casa da Colina|Shirley Jackson|1|O lado escuro|1|O livro que inspirou A Maldição da Residência Hill.|
metamorfose|A Metamorfose|Franz Kafka|2|O lado escuro|1|O absurdo concreto, parente dos seus poemas.|
veronika|Veronika Decide Morrer|Paulo Coelho|1|Tragédia com ternura|1|Você deu 5 e parou pela faculdade. Terminar dá embalo.|p
tabacaria|Tabacaria|Fernando Pessoa|3|Tempo sobre o eu|1|O tom do seu poema "Fluído". Cabe numa tarde.|
dorian|O Retrato de Dorian Gray|Oscar Wilde|2|Tempo sobre o eu|1|Vaidade e envelhecer: sua pergunta sobre a beleza, em romance.|
tristeza|Bom Dia, Tristeza|Françoise Sagan|1|Amor e identidade|1|Verão na Riviera aos 17 anos, curtíssimo.|
cmbyn|Me Chame pelo Seu Nome|André Aciman|2|Amor e identidade|1|Seu filme favorito em livro.|
gatsby|O Grande Gatsby|F. Scott Fitzgerald|2|Tempo sobre o eu|1|Verão dourado, desejo e nostalgia. Fecha as férias.|
ove|Um Homem Chamado Ove|Fredrik Backman|1|Tempo sobre o eu|2|Fácil de pegar em pedacinhos com a faculdade.|
cafe|Antes que o Café Esfrie|Toshikazu Kawaguchi|1|Tempo sobre o eu|2|Acolhedor, com premissa de "e se".|
bras|Memórias Póstumas de Brás Cubas|Machado de Assis|2|Tempo sobre o eu|2|Capítulos curtíssimos, ótimos pro semestre.|p
capitaes|Capitães da Areia|Jorge Amado|1|O olhar social|2|Fio social com ternura e ritmo.|
apanhador|O Apanhador no Campo de Centeio|J. D. Salinger|1|Tragédia com ternura|2|Narrador adolescente irônico e quebrado, humor torto.|
less|As Desventuras de Arthur Less|Andrew Sean Greer|1|Amor e identidade|2|Escritor gay fracassado chegando aos 50: engraçado e melancólico.|
quartovista|Um Quarto com Vista|E. M. Forster|2|Amor e identidade|2|Florença, despertar e ironia leve.|
dalloway|Mrs. Dalloway|Virginia Woolf|3|Tempo sobre o eu|2|Mais Woolf, com Ao Farol na bagagem.|
mulher|Uma Mulher|Annie Ernaux|1|Tempo sobre o eu|2|Curtíssimo, memória e luto.|
frank|Frankenstein|Mary Shelley|2|Tragédia com ternura|2|O coração puro rejeitado que te fascina.|
charing|84 Charing Cross Road|Helene Hanff|1|Repertório|2|Cartas curtas, perfeito pra semana de provas.|
veneza|Morte em Veneza|Thomas Mann|2|Tempo sobre o eu|2|Beleza, desejo, envelhecer e morte, curto.|
medicina|Medicina Macabra|Thomas Morris|1|O lado escuro|2|Você começou e parou pela correria. Capítulos curtos, bons pro semestre.|p
cartas|Todas as Cartas|Clarice Lispector|2|Tempo sobre o eu|2|Você começou. Cartas curtas pra ler aos pedaços, ponte de volta pra Clarice.|p
anna|Anna Kariênina|Liev Tolstói|3|Tragédia com ternura|3|O grande das férias de julho. Lembre: você só tem o volume 1.|
encontre|Encontre-me|André Aciman|1|Amor e identidade|3|Elio, Oliver e o pai de Elio anos depois.|
respiracao|Quando a Respiração Vira Ar|Paul Kalanithi|1|Tempo sobre o eu|3|Você marcou "quero muito". Respiro depois de Anna.|
arantes|A Morte É um Dia que Vale a Pena Viver|Ana Claudia Quintana Arantes|1|Tempo sobre o eu|3|Você quis dar outra chance a ele.|p
descanso|Meu Ano de Descanso e Relaxamento|Ottessa Moshfegh|2|Tragédia com ternura|3|O mais perto de BoJack em livro.|
estrela|A Hora da Estrela|Clarice Lispector|2|O olhar social|3|Teste de volta à Clarice.|
estrada|A Estrada|Cormac McCarthy|2|Tragédia com ternura|3|Pai e filho num mundo acabado.|
someone|Someone Who Will Love You in All Your Damaged Glory|Raphael Bob-Waksberg|2|Tragédia com ternura|3|Contos do criador de BoJack, em inglês. Um por dia.|
sunburn|Sunburn|Chloe Michelle Howarth|2|Amor e identidade|3|Verão e primeiro amor sáfico na Irlanda dos anos 90. Em inglês.|
ripley|O Talentoso Ripley|Patricia Highsmith|1|O lado escuro|3|Costa italiana, vida dourada e obsessão.|
parafuso|A Volta do Parafuso|Henry James|3|O lado escuro|3|A novela que inspirou A Maldição da Mansão Bly.|
arquitetura|Fundamentos da Arquitetura de Software|Mark Richards e Neal Ford|3|Carreira|3|Você começou e a faculdade não deixou terminar. Férias são o momento, e ajuda no caminho pra arquitetura de software.|p
malnosso|O Mal Nosso de Cada Dia|Donald Ray Pollock|2|O lado escuro|3|Você começou e gostou. Sombrio como o filme que você ama.|p
teto|Um Teto Todo Seu|Virginia Woolf|2|Repertório|4|Ensaio curto da sua autora favorita.|
sangue|A Sangue Frio|Truman Capote|2|O lado escuro|4|True crime com linguagem de romance.|
vidas|Vidas Secas|Graciliano Ramos|2|O olhar social|4|Curto, seco e cheio de subtexto.|
cortico|O Cortiço|Aluísio Azevedo|2|O olhar social|4|Pobreza, desejo e violência no Rio.|
engenho|Menino de Engenho|José Lins do Rego|1|O olhar social|4|Infância num engenho na Paraíba. Curto.|
processo|O Processo|Franz Kafka|3|O lado escuro|4|O absurdo concreto que você usa nos seus poemas.|
maurice|Maurice|E. M. Forster|2|Amor e identidade|4|Clássico gay com final feliz.|
intermitencias|As Intermitências da Morte|José Saramago|3|Tempo sobre o eu|4|Você marcou "quero muito".|
vestigios|Os Vestígios do Dia|Kazuo Ishiguro|2|Tempo sobre o eu|4|Memória e arrependimento.|
redoma|A Redoma de Vidro|Sylvia Plath|2|Tragédia com ternura|4|Saúde mental contada de dentro.|
ariel|Ariel|Sylvia Plath|3|Tempo sobre o eu|4|Poemas sobre corpo, exposição e morte.|
moscas|O Senhor das Moscas|William Golding|2|O lado escuro|4|O lado sombrio quando as regras somem.|
addie|A Vida Invisível de Addie LaRue|V. E. Schwab|2|Fantasia|4|Você começou e pausou. Fantasia sobre memória e sobre ser esquecida.|p
cemanos|Cem Anos de Solidão|Gabriel García Márquez|3|Tempo sobre o eu|5|Você marcou "quero muito".|
orgulho|Orgulho e Preconceito|Jane Austen|2|Repertório|5|Ironia fina, clássico de repertório.|
giovanni|O Quarto de Giovanni|James Baldwin|2|Amor e identidade|5|Amor queer trágico em Paris.|
espiritos|A Casa dos Espíritos|Isabel Allende|2|Tempo sobre o eu|5|Você marcou "quero muito".|
irmaos|Dois Irmãos|Milton Hatoum|2|Tempo sobre o eu|5|Família e memória em Manaus.|
amiga|A Amiga Genial|Elena Ferrante|2|O olhar social|5|Amizade e origem social em Nápoles.|
anne|O Diário de Anne Frank|Anne Frank|1|Repertório|5|Diário real, como Quarto de Despejo.|
anos|Os Anos|Virginia Woolf|3|Tempo sobre o eu|5|Uma família ao longo de 50 anos.|
arturo|A Ilha de Arturo|Elsa Morante|2|Tempo sobre o eu|5|Um garoto crescendo numa ilha italiana: sol, mar e o fim da infância.|
morro|O Morro dos Ventos Uivantes|Emily Brontë|3|Tragédia com ternura|5|Você começou. Vale outra chance, de preferência numa edição melhor, com férias pela frente.|p
saboroso|Saboroso Cadáver|Agustina Bazterrica|1|O lado escuro|6|Adiado por um bom tempo, como você pediu.|p
leveza|A Insustentável Leveza do Ser|Milan Kundera|3|Tempo sobre o eu|6|Você marcou "quero muito".|
estepe|O Lobo da Estepe|Hermann Hesse|3|Tragédia com ternura|6|Solidão e inquietude.|
falencia|A Falência|Júlia Lopes de Almeida|2|O olhar social|6|Estava na sua wishlist.|
aia|O Conto da Aia|Margaret Atwood|2|O olhar social|6|Você marcou "quero".|
albergue|O Albergue|Autor a confirmar|2|A confirmar|6|Me diga o autor pra eu encaixar melhor.|
pachinko|Pachinko|Min Jin Lee|2|O olhar social|6|Longo, bom pra férias.|
rosa|O Nome da Rosa|Umberto Eco|3|O lado escuro|6|Denso, bom pra férias.|
noite|Nossa Parte de Noite|Mariana Enríquez|3|O lado escuro|6|Terror latino com família e personagens queer.|
aguaviva|Água Viva|Clarice Lispector|3|Tempo sobre o eu|6|O reencontro com a Clarice.|p
karamazov|Os Irmãos Karamázov|Fiódor Dostoiévski|3|Repertório|6|Pra férias inteiras.|
sertao|Grande Sertão: Veredas|Guimarães Rosa|3|Amor e identidade|6|Sertão, rios e o amor por Diadorim. Muito fôlego.|
adriano|Memórias de Adriano|Marguerite Yourcenar|3|Tempo sobre o eu|6|Velhice e morte em linguagem lindíssima.|
ulysses|Ulysses|James Joyce|3|Repertório|6|Depois de toda a Woolf.|
ruina|Ruína e Ascensão|Leigh Bardugo|1|Fantasia|6|Você começou. Fecha a trilogia de Sombra e Ossos.|p
grimorio|Grimório das Bruxas|Ronald Hutton|3|Repertório|6|Você começou quando ainda não estava acostumado com leitura densa. Agora tem mais fôlego.|p
`;

const BASE={},ORDER0=[];
RAW.trim().split('\n').forEach((l,i)=>{const f=l.trim().split('|'),fl=f[7]||'',pre=fl[0]==='l';BASE[f[0]]={id:f[0],t:f[1],a:f[2],w:+f[3],fio:f[4],b:+f[5],why:f[6],p:fl==='p',pre,pr:pre?(+fl.slice(1)||0):0,i,c:false};ORDER0.push(f[0])});
const NOCOVER=new Set(['engenho','albergue','enquanto','malibu','crematorio','amorobvio','grimorio','cartas']);
const BR=new Set(['quarto','estrangeiro','castelo','colina','lanterna','ivan','veronika','cmbyn','subsolo','tristeza']);
const B={};
const W={1:'leve',2:'médio',3:'denso'};
const BL=['Antes da trilha','Férias, dez/26 a fev/27','Semestre 1, mar a jun/27','Férias, jul/27','Semestre 2, ago a nov/27','Férias, dez/27 a fev/28','2028'];
const FIOS=['Tempo sobre o eu','O lado escuro','O olhar social','Tragédia com ternura','Amor e identidade','Repertório','Fantasia','Carreira'];
const KEY='trilha-ondas-v1',LKEY='trilha-capas-v2',UKEY='trilha-ui-v1',DEC=.5;
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>ymd(new Date());
const fmt=at=>at?at.split('-').reverse().join('/'):'';
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const obj=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
const str=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const int=(v,lo,hi,d)=>{v=Math.round(+v);return Number.isFinite(v)&&v>=lo&&v<=hi?v:d};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const DRE=/^\d{4}-\d{2}-\d{2}$/;
const dayN=s=>{const[y,m,d]=s.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
const plural=(n,a,b)=>n+' '+(n===1?a:b);

/* ---------- Estado ----------
   Catálogo + livros que você adiciona (custom) + edições (ed). order[0] é o livro atual.
   pg: páginas por livro {c: onde está, t: total}. log: páginas lidas por dia. st: dia em que começou. notes: anotações. */
function cleanBook(x,base){
  x=obj(x);const t=str(x.t,160)||(base?base.t:'');if(!t)return null;
  return {t,a:typeof x.a==='string'?x.a.trim().slice(0,120):(base?base.a:''),w:int(x.w,1,3,base?base.w:2),fio:str(x.fio,40)||(base?base.fio:FIOS[0]),b:int(x.b,0,BL.length-1,base?base.b:1),why:typeof x.why==='string'?x.why.trim().slice(0,240):(base?base.why:'')};
}
function build(custom,ed){
  for(const k of Object.keys(B))delete B[k];
  ORDER0.forEach(id=>{B[id]={...BASE[id]}});
  Object.keys(ed).forEach(id=>{const e=ed[id];Object.assign(B[id],{t:e.t,a:e.a,w:e.w,fio:e.fio,why:e.why})});
  Object.keys(custom).forEach((id,n)=>{B[id]={id,...custom[id],p:false,i:1000+n,c:true}});
}
function fix(d){
  d=obj(d);
  const custom={},ed={};
  for(const [id,x] of Object.entries(obj(d.custom)))if(/^c[a-z0-9]{4,24}$/.test(id)&&!own(BASE,id)){const c=cleanBook(x,null);if(c)custom[id]=c}
  for(const [id,x] of Object.entries(obj(d.ed)))if(own(BASE,id)){const c=cleanBook(x,BASE[id]);if(c)ed[id]=c}
  build(custom,ed);
  const seen=new Set(),ok=id=>typeof id==='string'&&own(B,id)&&!seen.has(id);
  const done=(Array.isArray(d.done)?d.done:[]).filter(x=>x&&ok(x.id)&&seen.add(x.id)).map(x=>({id:x.id,r:int(x.r,0,5,0),at:str(x.at,10)}));
  const gone=(Array.isArray(d.gone)?d.gone:[]).filter(id=>ok(id)&&seen.add(id));
  const order=(Array.isArray(d.order)?d.order:[]).filter(id=>ok(id)&&seen.add(id));
  const blk={},paused={},cov={},pg={},log={},st={},notes={};
  for(const [k,v] of Object.entries(obj(d.blk)))if(own(B,k))blk[k]=int(v,0,BL.length-1,B[k].b);
  /* livros novos do catálogo entram no fim do bloco deles; os lidos antes vão direto pra estante */
  const bo=id=>own(blk,id)?blk[id]:B[id].b,preAdd=[];
  Object.keys(B).forEach(id=>{
    if(seen.has(id))return;
    if(B[id].pre){preAdd.push({id,r:B[id].pr,at:''});return}
    const min=Math.min(2,order.length);let at=-1;
    for(let i=order.length-1;i>=min;i--)if(bo(order[i])<=B[id].b){at=i+1;break}
    order.splice(at<0?(order.length?min:0):at,0,id);
  });
  done.unshift(...preAdd);
  if(!d.m1){const o=done.find(x=>x.id==='ondas');if(o&&!o.r)o.r=5}
  for(const [k,v] of Object.entries(obj(d.paused)))if(own(B,k))paused[k]=!!v;
  for(const [k,v] of Object.entries(obj(d.cov)))if(own(B,k)&&typeof v==='string'&&/^\d{6,16}$/.test(v))cov[k]=v;
  for(const [k,v] of Object.entries(obj(d.pg)))if(own(B,k)){const o=obj(v);pg[k]={c:int(o.c,0,20000,0),t:int(o.t,0,20000,0)}}
  Object.entries(obj(d.log)).filter(([k])=>DRE.test(k)).sort().slice(-1500).forEach(([k,v])=>{log[k]=int(v,0,5000,0)});
  for(const [k,v] of Object.entries(obj(d.st)))if(own(B,k)&&DRE.test(v))st[k]=v;
  for(const [k,v] of Object.entries(obj(d.notes)))if(own(B,k)&&typeof v==='string'&&v.trim())notes[k]=v.slice(0,8000);
  return {v:3,m1:true,ts:+d.ts||0,touched:!!d.touched,done,order,gone,blk,paused,cov,custom,ed,pg,log,st,notes};
}
const START=()=>({done:[{id:'ondas',r:5,at:''},{id:'farol',r:0,at:''}],order:ORDER0.filter(id=>!BASE[id].pre&&id!=='ondas'&&id!=='farol')});
let S;
try{const j=localStorage.getItem(KEY);S=fix(j?JSON.parse(j):START())}catch(e){S=fix(START())}
let LC={};
const IMGRE=/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
try{for(const [k,v] of Object.entries(obj(JSON.parse(localStorage.getItem(LKEY)||'{}')))){const x=obj(v);if(/^\d{6,16}$/.test(x.v)&&typeof x.d==='string'&&x.d.length<=400000&&IMGRE.test(x.d))LC[k]={v:x.v,d:x.d}}}catch(e){LC={}}
function storeLC(){try{localStorage.setItem(LKEY,JSON.stringify(LC));return true}catch(e){return false}}
let UI={tab:'agora',view:'capas',sort:'rec'};
try{Object.assign(UI,obj(JSON.parse(localStorage.getItem(UKEY)||'{}')))}catch(e){}
const storeUI=()=>{try{localStorage.setItem(UKEY,JSON.stringify(UI))}catch(e){}};

const blockOf=id=>(own(S.blk,id)?S.blk[id]:B[id].b);
const isPaused=id=>(own(S.paused,id)?S.paused[id]:B[id].p);
const doneIds=()=>S.done.map(x=>x.id);
function setBlock(id,bl){if(bl===B[id].b)delete S.blk[id];else S.blk[id]=bl}

/* ---------- O algoritmo ----------
   Cansaço: cada livro soma seu peso (leve 1, médio 2, denso 3) e o cansaço anterior cai pela metade.
   Com cansaço alto, o próximo ideal é mais leve. Nunca dois densos seguidos. */
function fat(seq){let f=0;for(const id of seq)f=f*DEC+B[id].w;return f}
function cap(f){return f>=4.2?1:f>=2.9?2:3}
function pen(b,f,prev){
  let p=Math.max(0,b.w-cap(f))*4;
  if(prev){if(prev.w===3&&b.w===3)p+=6;if(prev.a&&prev.a===b.a)p+=3;if(prev.fio===b.fio)p+=.8}
  return p;
}
function rebalance(from){
  const head=S.order.slice(0,from),rest=S.order.slice(from);
  let f=fat(doneIds().concat(head)),prev=head.length?B[head[head.length-1]]:null;
  const groups=[];
  for(const id of rest){const bl=blockOf(id),g=groups[groups.length-1];if(g&&g.b===bl)g.ids.push(id);else groups.push({b:bl,ids:[id]})}
  const out=[];
  for(const g of groups){
    const L=g.ids.slice();
    while(L.length){
      let best=0,bs=Infinity;
      for(let i=0;i<Math.min(5,L.length);i++){const s=pen(B[L[i]],f,prev)+i*.7;if(s<bs){bs=s;best=i}}
      const id=L.splice(best,1)[0];out.push(id);prev=B[id];f=f*DEC+prev.w;
    }
  }
  S.order=head.concat(out);
  return out.filter((id,i)=>id!==rest[i]).length;
}
function placeIn(id,bl){
  const o=S.order,min=Math.min(2,o.length);let at=-1;
  for(let i=o.length-1;i>=min;i--)if(blockOf(o[i])<=bl){at=i+1;break}
  o.splice(at<0?min:at,0,id);
}
function reasons(b,f,c){
  const r=[];
  r.push(b.w<=cap(f)?W[b.w]+', combina com o ritmo agora':W[b.w]+', pesado pro ritmo agora');
  if(c&&b.fio!==c.fio)r.push('muda de tema');
  if(c&&blockOf(b.id)===blockOf(c.id))r.push('já é deste bloco');
  if(isPaused(b.id))r.push('você já começou');
  return r;
}
function recs(){
  const cur=S.order[0];if(!cur)return[];
  const c=B[cur],f=fat(doneIds().concat([cur])),cb=blockOf(cur);
  return S.order.slice(1).map((id,i)=>{const b=B[id];const s=pen(b,f,c)+Math.min(i*.12,3)+Math.max(0,blockOf(id)-cb)*1.2-(isPaused(id)?.6:0);return {id,s,why:reasons(b,f,c)}}).sort((x,y)=>x.s-y.s).slice(0,5);
}

/* ---------- Guardar ---------- */
let UNDO=null;
const keep=()=>{UNDO=JSON.stringify(S)};
function store(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function setSync(t){$('#sync').textContent=t;const c=$('#cst');if(c)c.textContent=t}
function quiet(){S.ts=Date.now();S.touched=true;store();schedule()}
function save(){quiet();render();refresh()}

/* ---------- Ações ---------- */
function finish(id,r,note){
  keep();const i=S.order.indexOf(id);if(i<0)return;
  S.order.splice(i,1);S.done.push({id,r,at:today()});delete S.paused[id];
  if(S.pg[id]&&S.pg[id].t)S.pg[id].c=S.pg[id].t;
  if(!own(S.log,today()))S.log[today()]=0;
  if(note&&note.trim())S.notes[id]=((S.notes[id]||'')+(S.notes[id]?'\n\n':'')+'Ao terminar ('+fmt(today())+'): '+note.trim()).slice(0,8000);
  save();toast(B[id].t+' concluído.'+(r?' '+'★'.repeat(r):''),true);
}
function pause(id){if(S.order.length<2)return;keep();S.order.splice(0,1);S.order.splice(1,0,id);S.paused[id]=true;save();toast(B[id].t+' pausado. Agora você está lendo '+B[S.order[0]].t+'.',true)}
function choose(id){
  if(id===S.order[1]){toast('Esse já é o próximo.');return}
  keep();S.order.splice(S.order.indexOf(id),1);S.order.splice(1,0,id);
  if(blockOf(id)!==blockOf(S.order[0]))setBlock(id,blockOf(S.order[0]));
  const n=rebalance(2);save();
  toast(B[id].t+' é o próximo.'+(n?' Reorganizei '+n+' livros pra aliviar o peso.':''),true);
}
function readNow(id){
  if(S.order[0]===id)return;keep();const cur=S.order[0];
  S.order.splice(S.order.indexOf(id),1);S.order.unshift(id);if(cur)S.paused[cur]=true;
  if(blockOf(id)!==blockOf(S.order[1]||id)&&S.order[1])setBlock(id,blockOf(S.order[1]));
  save();toast('Agora você está lendo '+B[id].t+'.'+(cur?' '+B[cur].t+' ficou pausado.':''),true);
}
function rate(id,r){const d=S.done.find(x=>x.id===id);if(!d)return;keep();d.r=d.r===r?0:r;save()}
function unread(id){keep();S.done=S.done.filter(x=>x.id!==id);S.order.splice(Math.min(1,S.order.length),0,id);save();toast(B[id].t+' voltou pra trilha como próximo.',true)}
function drop(id){keep();S.order=S.order.filter(x=>x!==id);S.done=S.done.filter(x=>x.id!==id);if(!S.gone.includes(id))S.gone.push(id);save();toast(B[id].t+' saiu da trilha.',true)}
function back(id){keep();S.gone=S.gone.filter(x=>x!==id);placeIn(id,blockOf(id));const n=rebalance(2);save();toast(B[id].t+' voltou pra trilha.'+(n?' Reorganizei '+n+' livros.':''),true)}
function purge(id){
  if(!B[id]||!B[id].c)return;keep();const t=B[id].t;
  S.gone=S.gone.filter(x=>x!==id);S.order=S.order.filter(x=>x!==id);S.done=S.done.filter(x=>x.id!==id);
  ['custom','cov','blk','paused','pg','st','notes'].forEach(k=>delete S[k][id]);build(S.custom,S.ed);save();toast(t+' foi apagado.',true);
}
function addBook(c,pos,bl,file){
  keep();
  const id='c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  if(pos==='end')bl=S.order.length?blockOf(S.order[S.order.length-1]):bl;
  c.b=bl;S.custom[id]=c;build(S.custom,S.ed);
  if(pos==='next'){S.order.splice(Math.min(1,S.order.length),0,id);if(S.order[0]!==id)setBlock(id,blockOf(S.order[0]));rebalance(2)}
  else if(pos==='end')S.order.push(id);
  else{placeIn(id,bl);rebalance(2)}
  save();
  const i=S.order.indexOf(id);
  toast(c.t+(i===0?' é o livro atual.':i===1?' é o próximo.':' entrou na trilha, na posição '+(i+1)+'.'),true);
  if(file)setCover(id,file);
}
function editBook(id,c,bl){
  keep();const old=B[id],oldBl=blockOf(id),oldW=old.w;
  if(old.c){c.b=S.custom[id].b;S.custom[id]=c}
  else{const b=BASE[id];if(b.t===c.t&&b.a===c.a&&b.w===c.w&&b.fio===c.fio&&b.why===c.why)delete S.ed[id];else S.ed[id]={t:c.t,a:c.a,w:c.w,fio:c.fio,why:c.why}}
  build(S.custom,S.ed);
  let moved=false;
  if(bl!==oldBl){setBlock(id,bl);const i=S.order.indexOf(id);if(i>=2){S.order.splice(i,1);placeIn(id,bl)}moved=true}
  const n=(moved||c.w!==oldW)&&S.order.includes(id)?rebalance(2):0;
  save();toast('Livro atualizado.'+(n?' Reorganizei '+n+' livros.':''),true);
}
/* páginas: o que avança entra no diário do dia */
function setPage(id,c,t){
  keep();const p=S.pg[id]||{c:0,t:0};
  if(t!==undefined)p.t=t;
  if(c!==undefined){c=Math.max(0,p.t?Math.min(c,p.t):c);const d=c-p.c;if(d>0)S.log[today()]=(S.log[today()]||0)+d;p.c=c;if(c>0&&!S.st[id])S.st[id]=today()}
  S.pg[id]=p;save();
  if(p.t&&p.c>=p.t&&S.order[0]===id)toast('Chegou na última página!',false,{label:'Concluir',act:'finish',id});
}
function readToday(){if(own(S.log,today())){toast('Hoje já está marcado.');return}keep();S.log[today()]=0;save();toast('Dia marcado no diário.',true)}
function undo(){if(!UNDO)return;S=fix(JSON.parse(UNDO));UNDO=null;save();toast('Desfeito.')}

/* ---------- Capas ---------- */
const HAS=id=>own(BASE,id)&&!NOCOVER.has(id);
function csrc(id){if(own(S.cov,id)&&LC[id]&&LC[id].v===S.cov[id])return LC[id].d;return HAS(id)?'covers/'+id+(BR.has(id)?'-br':'')+'.jpg':''}
const fb=b=>`<span class="fb w${b.w}"><b>${esc(b.t)}</b><small>${esc(b.a||' ')}</small></span>`;
function cover(id,cls){const s=csrc(id);return `<span class="cv ${cls}" data-cid="${esc(id)}">${s?`<img src="${esc(s)}" alt="" loading="lazy" decoding="async">`:fb(B[id])}</span>`}
document.addEventListener('error',e=>{const im=e.target;if(im&&im.tagName==='IMG'){const c=im.closest('.cv');if(c&&own(B,c.dataset.cid))c.innerHTML=fb(B[c.dataset.cid])}},true);
function shrink(file,max){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(new Error('img')),'image/jpeg',.86)};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('img'))};im.src=u})}
const toData=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(b)});
async function setCover(id,file){
  if(!own(B,id))return;
  if(file.type&&!file.type.startsWith('image/')){toast('Escolha uma imagem.');return}
  toast('Preparando a capa...');
  let d='';
  for(const max of [480,360,260]){try{d=await toData(await shrink(file,max))}catch(e){toast('Não consegui abrir essa imagem.');return}if(d.length<=380000)break}
  if(!IMGRE.test(d)||d.length>380000){toast('Essa imagem ficou grande demais.');return}
  const v=String(Date.now()),old=LC[id];
  LC[id]={v,d};
  if(!storeLC()){if(old)LC[id]=old;else delete LC[id];toast('Não coube no armazenamento do aparelho.');return}
  S.cov[id]=v;delete COL[id];fila({op:'put',id});
  save();toast('Capa trocada.');
}
function resetCover(id){
  delete COL[id];
  if(own(LC,id)){delete LC[id];storeLC()}
  if(own(S.cov,id)){delete S.cov[id];fila({op:'del',id});save()}else{render();refresh()}
  toast(HAS(id)?'Voltou a capa original.':'Capa removida.');
}
/* cor média da capa, pra pintar a lombada */
const COL={};
function spineColor(id,el){
  if(COL[id]){paint(el,COL[id]);return}
  const s=csrc(id);if(!s)return;
  const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=6;c.height=10;const x=c.getContext('2d');x.drawImage(im,0,0,6,10);const d=x.getImageData(0,0,6,10).data;let r=0,g=0,b=0,n=0;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2];n++}COL[id]=[r/n|0,g/n|0,b/n|0];const e=document.querySelector(`.spine[data-id="${id}"]`);if(e)paint(e,COL[id])}catch(e){}};im.src=s;
}
function paint(el,[r,g,b]){el.style.background=`linear-gradient(90deg,rgb(${r*.82|0},${g*.82|0},${b*.82|0}),rgb(${r},${g},${b}) 30%,rgb(${r*.9|0},${g*.9|0},${b*.9|0}))`;el.style.color=(r*.299+g*.587+b*.114)>150?'#15232a':'#f4f8f7'}

/* ---------- Diário: contas ---------- */
function streaks(){
  const days=Object.keys(S.log).sort(),set=new Set(days);let best=0,run=0,prev=null;
  for(const d of days){const n=dayN(d);run=prev!==null&&n===prev+1?run+1:1;best=Math.max(best,run);prev=n}
  let cur=0,t=dayN(today());if(!set.has(today()))t--;
  const has=n=>{const dt=new Date(n*864e5);return set.has(dt.getUTCFullYear()+'-'+String(dt.getUTCMonth()+1).padStart(2,'0')+'-'+String(dt.getUTCDate()).padStart(2,'0'))};
  while(has(t)){cur++;t--}
  return {cur,best};
}
function rate4(id){/* páginas por dia neste livro */
  const p=S.pg[id];if(!p||!p.c||!S.st[id])return 0;const days=dayN(today())-dayN(S.st[id])+1;return p.c/Math.max(1,days);
}

/* ---------- Desenho ---------- */
const chips=b=>`<span class="chip w${b.w}">${W[b.w]}</span><span class="chip">${esc(b.fio)}</span><span class="chip">${esc(BL[blockOf(b.id)])}</span>`;
function render(){renderSky();renderNow();renderToday();renderNext();renderList();renderGone();renderDone();renderDiary();draw()}
const STOPS=[[0,'#14213d','#3b3a6b','#f4a582'],[.35,'#155a6b','#2b7f8a','#ffe3a3'],[.6,'#0f4c5c','#1d6b78','#fff1c9'],[.85,'#3b2350','#7a3f5e','#f6a26b'],[1,'#120d2b','#2e2450','#d9c7ff']];
const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
function renderSky(){
  const lid=S.done.filter(x=>!B[x.id].pre).length,total=lid+S.order.length,pr=total?lid/total:0;
  let i=0;while(i<STOPS.length-2&&pr>STOPS[i+1][0])i++;
  const a=STOPS[i],z=STOPS[i+1],t=(pr-a[0])/(z[0]-a[0]||1),sk=$('#sky');
  sk.style.setProperty('--s1',mix(a[1],z[1],t));sk.style.setProperty('--s2',mix(a[2],z[2],t));sk.style.setProperty('--glow',mix(a[3],z[3],t));
  sk.style.setProperty('--sx',(6+88*pr)+'%');sk.style.setProperty('--sy',(86-34*Math.sin(Math.PI*pr))+'%');
  const rated=S.done.filter(x=>x.r),avg=rated.length?(rated.reduce((s,x)=>s+x.r,0)/rated.length).toFixed(1).replace('.',','):'-';
  $('#pbar').style.width=(pr*100)+'%';
  $('#sub').textContent=S.order[0]?'Lendo agora: '+B[S.order[0]].t+'.':'Trilha concluída.';
  $('#stats').innerHTML=`<span><b>${lid}</b>lidos da trilha</span><span><b>${S.order.length}</b>faltam</span><span><b>${avg}</b>média de estrelas</span>`;
}
function pagesBox(id){
  const p=S.pg[id];
  if(!p||!p.t)return `<div class="pg"><b style="font-size:15px">Quantas páginas tem sua edição?</b><p class="hint" style="margin:2px 0 0">Com isso eu mostro quanto falta e quando você termina no seu ritmo.</p><form class="inl" id="pgtot" data-id="${id}"><input class="num" name="t" type="number" inputmode="numeric" min="1" max="20000" placeholder="ex.: 184" aria-label="Total de páginas"><button class="sec sm" style="background:var(--card)">Salvar</button></form></div>`;
  const pct=Math.round(p.c/p.t*100),r=rate4(id),left=p.t-p.c;
  const eta=p.c>=p.t?'Última página!':r>0?'No seu ritmo, termina em '+plural(Math.max(1,Math.ceil(left/r)),'dia','dias'):'Faltam '+plural(left,'página','páginas');
  return `<div class="pg"><div class="pgbar"><i style="width:${pct}%"></i></div><div class="pgrow"><span><b>pág. ${p.c}</b> de ${p.t} · ${pct}%</span><span class="eta">${esc(eta)}</span></div><div class="pgacts"><button class="sec sm" data-act="pg-step" data-id="${id}" data-d="10">+10</button><button class="sec sm" data-act="pg-step" data-id="${id}" data-d="25">+25</button><button class="sec sm" data-act="pg-set" data-id="${id}">Estou na página…</button></div></div>`;
}
function renderNow(){
  const cur=S.order[0];
  if(!cur){$('#now').innerHTML='<p class="eyebrow">Fim da trilha</p><h2 class="big">Você leu tudo.</h2><p class="why">Adicione mais livros, ou me conta o que achou, que a gente monta a próxima.</p><div class="acts"><button class="pri" data-act="add">Adicionar livro</button></div>';return}
  const b=B[cur],started=S.st[cur]?'Lendo desde '+fmt(S.st[cur]):'Lendo agora';
  $('#now').innerHTML=`<div class="nowg"><button class="cvb" data-act="book" data-id="${cur}" aria-label="Detalhes de ${esc(b.t)}">${cover(cur,'cv-l')}</button><div><p class="eyebrow">${esc(started)}</p><h2 class="big">${esc(b.t)}</h2><p class="by">${esc(b.a)}</p></div></div><div class="chips">${chips(b)}</div>${pagesBox(cur)}<div class="acts"><button class="pri" data-act="finish" data-id="${cur}">Concluí este livro</button>${S.order.length>1?`<button class="sec" data-act="pause" data-id="${cur}">Pausar</button>`:''}</div>`;
}
function renderToday(){
  const s=streaks(),t=S.log[today()],has=own(S.log,today());
  const line=has?(t?`Hoje: ${plural(t,'página','páginas')}`:'Hoje: dia de leitura marcado'):'Ainda não leu hoje';
  $('#today').innerHTML=`<div class="t"><span class="flame" aria-hidden="true">${s.cur}</span><div><b>${esc(line)}</b><small>${s.cur?plural(s.cur,'dia seguido','dias seguidos')+' lendo':'Leia um pouco pra começar uma sequência'}${s.best>s.cur?' · recorde: '+s.best:''}</small></div></div>${has?'<button class="ghost" data-act="tab" data-t="diario">Ver diário</button>':'<button class="sec sm" data-act="li-hoje">Li hoje</button>'}`;
}
function renderNext(){
  const n=S.order[1],el=$('#next');
  if(!n){el.hidden=true;return}
  el.hidden=false;
  const b=B[n],c=B[S.order[0]],f=fat(doneIds().concat([c.id]));
  const fit=b.w<=cap(f)?`Depois de um livro ${W[c.w]}, um ${W[b.w]} mantém o ritmo.`:`Esse é pesado pro ritmo atual. Se quiser, troque por algo mais leve.`;
  el.innerHTML=`<div class="nxg"><button class="cvb" data-act="book" data-id="${n}" aria-label="Detalhes de ${esc(b.t)}">${cover(n,'cv-m')}</button><div><p class="eyebrow">Próximo</p><h3>${esc(b.t)}</h3><p class="by">${esc(b.a)}</p></div></div><div class="chips">${chips(b)}</div><p class="why">${esc(fit)}</p><div class="acts"><button class="sec" data-act="swap">Trocar o próximo</button></div>`;
}
const wsmall=(id,extra)=>`<small><i class="dot w${B[id].w}"></i>${W[B[id].w]}${B[id].a?' · '+esc(B[id].a):''}${extra||''}</small>`;
function rowHtml(id,i){
  const tag=i===0?'<span class="tag">lendo</span>':i===1?'<span class="tag nx">próximo</span>':isPaused(id)?'<span class="tag ps">já começou</span>':'';
  return `<li class="it${i===0?' cur':''}"><button class="row" data-act="book" data-id="${id}"><span class="n">${i+1}</span>${cover(id,'cv-s')}<span class="tt"><b>${esc(B[id].t)}</b>${wsmall(id)}</span>${tag}</button></li>`;
}
const OPENB=new Set();let OPENINIT=false;
function renderList(){
  const q=norm($('#q').value);$('#tcnt').textContent=plural(S.order.length,'livro','livros')+' pela frente'+(S.gone.length?' · '+S.gone.length+' fora':'');
  if(q){
    const hits=S.order.map((id,i)=>[id,i]).filter(([id])=>norm(B[id].t+' '+B[id].a).includes(q));
    $('#list').innerHTML=hits.length?`<ol class="list flat">${hits.map(([id,i])=>rowHtml(id,i)).join('')}</ol>`:'<p class="mute">Nada encontrado na trilha.</p>';return;
  }
  const groups=[];S.order.forEach((id,i)=>{const bl=blockOf(id),g=groups[groups.length-1];if(g&&g.b===bl)g.items.push([id,i]);else groups.push({b:bl,items:[[id,i]]})});
  if(!OPENINIT&&groups.length){OPENB.add(groups[0].b+':0');OPENINIT=true}
  $('#list').innerHTML=groups.map((g,k)=>{const key=g.b+':'+k,cur=g.items.some(([,i])=>i===0),dn=S.done.filter(x=>blockOf(x.id)===g.b&&!B[x.id].pre).length;
    return `<details class="blk${cur?' cur':''}" data-k="${key}"${OPENB.has(key)?' open':''}><summary><span class="stack">${g.items.slice(0,3).map(([id])=>cover(id,'cv-xs')).join('')}</span><span class="bt"><b>${esc(BL[g.b])}</b><small>${plural(g.items.length,'livro','livros')}${dn?' · '+dn+' lidos':''}${cur?' · você está aqui':''}</small></span><span class="chev" aria-hidden="true"></span></summary><ol class="list">${g.items.map(([id,i])=>rowHtml(id,i)).join('')}</ol></details>`}).join('')||'<p class="mute">A trilha está vazia.</p>';
}
function renderGone(){
  const g=S.gone;$('#gonebox').hidden=!g.length;$('#gonen').textContent=g.length;
  $('#gl').innerHTML=g.map(id=>`<li class="it"><button class="row" data-act="book" data-id="${id}">${cover(id,'cv-s')}<span class="tt"><b>${esc(B[id].t)}</b>${wsmall(id)}</span></button></li>`).join('');
}
function shelfList(){
  const L=S.done.slice().reverse();
  if(UI.sort==='nota')L.sort((a,b)=>b.r-a.r);
  else if(UI.sort==='tit')L.sort((a,b)=>B[a.id].t.localeCompare(B[b.id].t,'pt'));
  return L;
}
const hsh=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
function renderDone(){
  $('#donen').textContent=plural(S.done.length,'livro lido','livros lidos')+(S.done.filter(x=>x.r).length?' · '+S.done.filter(x=>x.r).length+' com nota':'');
  $$('.segc button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===UI.view)));
  $('#sort').value=UI.sort;
  const L=shelfList(),el=$('#done');
  if(!L.length){el.innerHTML='<p class="mute">Nenhum ainda.</p>';return}
  if(UI.view==='capas'){
    el.innerHTML=`<ol class="grid">${L.map(d=>`<li><button class="bk" data-act="book" data-id="${d.id}">${cover(d.id,'cv-f')}<b>${esc(B[d.id].t)}</b><span class="mini" aria-label="${d.r?d.r+' de 5 estrelas':'sem nota'}">${d.r?'★'.repeat(d.r)+'<i>'+'★'.repeat(5-d.r)+'</i>':'<em>sem nota</em>'}</span></button></li>`).join('')}</ol>`;return;
  }
  const width=Math.max(260,(el.clientWidth||$('main').clientWidth||340)-20),rows=[[]];let x=0;
  const sp=L.map(d=>{const b=B[d.id],w=[0,24,31,40][b.w]+(hsh(d.id)%5),h=128+(hsh(d.id+'h')%46)+b.w*6;return {d,w,h}});
  for(const s of sp){if(x+s.w>width&&rows[rows.length-1].length){rows.push([]);x=0}rows[rows.length-1].push(s);x+=s.w+3}
  el.innerHTML=`<div class="shelves">${rows.map(r=>`<div class="shelf">${r.map(({d,w,h})=>{const b=B[d.id];return `<button class="spine" data-act="book" data-id="${d.id}" style="width:${w}px;height:${h}px;background:var(--w${b.w});color:${b.w===1?'#0b2a26':'#fff'}" aria-label="${esc(b.t)}${d.r?', '+d.r+' estrelas':''}"><span>${esc(b.t)}</span><i>${d.r?'★'+d.r:''}</i></button>`}).join('')}</div>`).join('')}</div>`;
  $$('.spine').forEach(e=>spineColor(e.dataset.id,e));
}
function renderDiary(){
  const s=streaks(),now=new Date(),ym=today().slice(0,7),yr=today().slice(0,4);
  const month=Object.entries(S.log).filter(([k])=>k.startsWith(ym)).reduce((a,[,v])=>a+v,0);
  const yearBooks=S.done.filter(x=>x.at.startsWith(yr)).length,days=Object.keys(S.log).length;
  $('#kpis').innerHTML=[[s.cur,'dias seguidos'],[s.best,'maior sequência'],[month,'páginas este mês'],[yearBooks,'livros em '+yr]].map(([v,l])=>`<div class="kpi"><b>${v}</b><span>${l}</span></div>`).join('');
  /* mapa de calor: 22 semanas até hoje */
  const end=dayN(today()),dow=now.getDay(),start=end-dow-7*21;let cells='',mons='',lastM=-1;
  for(let wk=0;wk<22;wk++){
    const d0=new Date((start+wk*7)*864e5);const m=d0.getUTCMonth();
    mons+=`<span>${m!==lastM?['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'][m]:''}</span>`;lastM=m;
    for(let k=0;k<7;k++){const n=start+wk*7+k,dt=new Date(n*864e5),key=dt.getUTCFullYear()+'-'+String(dt.getUTCMonth()+1).padStart(2,'0')+'-'+String(dt.getUTCDate()).padStart(2,'0');
      if(n>end){cells+='<i class="fu"></i>';continue}
      const v=S.log[key],lv=v===undefined?0:v>=60?4:v>=30?3:v>=10?2:1;
      cells+=`<i class="l${lv}${n===end?' td':''}" title="${fmt(key)}${v===undefined?'':': '+(v?plural(v,'página','páginas'):'leu')}"></i>`}
  }
  $('#heat').innerHTML=`<div class="mon">${mons}</div><div class="hm" role="img" aria-label="Dias de leitura nas últimas 22 semanas">${cells}</div>`;
  const h=$('#heat');h.scrollLeft=h.scrollWidth;
  $('#hmcap').textContent=days?plural(days,'dia lido','dias lidos')+' no total':'Marque um dia ou atualize as páginas';
  /* retrato do leitor */
  const D=S.done.map(x=>B[x.id]),cnt=(f)=>{const m={};D.forEach(b=>{const k=f(b);m[k]=(m[k]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1])};
  const fios=cnt(b=>b.fio).slice(0,6),max=fios.length?fios[0][1]:1,authors=cnt(b=>b.a).filter(([a,n])=>a&&n>1).slice(0,4);
  const five=S.done.filter(x=>x.r===5).map(x=>x.id),pages=Object.values(S.log).reduce((a,v)=>a+v,0);
  $('#retro').innerHTML=`<h2 style="font-size:22px">Seu jeito de ler</h2><p class="mute">${plural(S.done.length,'livro','livros')} na estante${pages?' · '+plural(pages,'página registrada','páginas registradas'):''}.</p><div class="bars">${fios.map(([f,n])=>`<div class="bar"><span>${esc(f)}</span><u style="width:${Math.max(6,n/max*100)}%"></u><em>${n}</em></div>`).join('')}</div>${authors.length?`<p class="meta" style="margin-top:14px">Autores que você mais leu: ${authors.map(([a,n])=>`<b>${esc(a)}</b> (${n})`).join(', ')}</p>`:''}${five.length?`<p class="eyebrow" style="margin-top:16px">Suas cinco estrelas</p><div class="strip">${five.map(id=>`<button class="bk" data-act="book" data-id="${id}">${cover(id,'cv-f')}<b>${esc(B[id].t)}</b></button>`).join('')}</div>`:''}`;
  const N=Object.keys(S.notes).filter(id=>own(B,id));
  $('#notes').innerHTML=N.length?N.map(id=>`<li><button class="row" data-act="book" data-id="${id}">${cover(id,'cv-s')}<span class="tt"><b>${esc(B[id].t)}</b><small>${esc(S.notes[id])}</small></span></button></li>`).join(''):'<li class="mute">Nada ainda. Abra qualquer livro e escreva trechos, ideias ou o que ficou.</li>';
}
const fig=$('#fig'),sv=$('#tsvg');
function draw(){
  const Wd=fig.clientWidth,H=fig.clientHeight;if(!Wd||!H)return;
  const past=doneIds().slice(-2),up=S.order.slice(0,Wd<520?8:12),seq=past.concat(up);
  if(!seq.length){sv.innerHTML='';$('#tcap').textContent='';return}
  const px=24,top=34,bot=34,x=i=>seq.length<2?Wd/2:px+i*(Wd-2*px)/(seq.length-1),y=w=>H-bot-(w/3)*(H-top-bot)*.94;
  const pts=seq.map((id,i)=>[x(i),y(B[id].w)]);
  let d=`M${pts[0][0]},${pts[0][1]}`;
  for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],m=(a[0]+b[0])/2;d+=` C${m},${a[1]} ${m},${b[1]} ${b[0]},${b[1]}`}
  const area=`${d} L${pts[pts.length-1][0]},${H-bot+4} L${pts[0][0]},${H-bot+4} Z`;
  const ci=past.length;
  let s=`<defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sea2);stop-opacity:.4"/><stop offset="1" style="stop-color:var(--sea2);stop-opacity:0"/></linearGradient></defs><path class="ar" d="${area}"/><path class="ln" d="${d}"/>`;
  if(up.length){const [cx,cy]=pts[ci];s+=`<line class="bm" x1="${cx}" y1="${cy-12}" x2="${cx}" y2="${top-8}"/><text class="tl" x="${cx}" y="${top-14}" text-anchor="middle">agora</text><circle class="halo" cx="${cx}" cy="${cy}" r="9"/>`}
  pts.forEach(([X,Y],i)=>{const id=seq[i],w=B[id].w,cls=i===ci?'pc':i<ci?'pp':'pw'+w;s+=`<circle class="${cls}" cx="${X}" cy="${Y}" r="${i===ci?9:6}"><title>${esc(B[id].t)}, ${W[w]}</title></circle><text class="tn" x="${X}" y="${H-10}" text-anchor="middle">${i<ci?'✓':i-ci+1}</text>`});
  sv.setAttribute('viewBox',`0 0 ${Wd} ${H}`);sv.innerHTML=s;
  const c={1:0,2:0,3:0};up.slice(1).forEach(id=>c[B[id].w]++);
  let twin=false;for(let i=1;i<up.length;i++)if(B[up[i]].w===3&&B[up[i-1]].w===3)twin=true;
  $('#tcap').textContent=`Ondas altas são livros densos. Nos próximos ${Math.max(0,up.length-1)}: ${c[1]} leves, ${c[2]} médios e ${c[3]} densos.${twin?' Tem dois densos seguidos: vale trocar um deles.':' Nenhum denso seguido de outro denso.'}`;
}
let MW=0;const ro=new ResizeObserver(()=>{draw();const w=$('main').clientWidth;if(w!==MW){MW=w;if(UI.view==='lombadas'&&UI.tab==='estante')renderDone()}});ro.observe(fig);ro.observe($('main'));

/* ---------- Abas ---------- */
const TABS=['agora','trilha','estante','diario'];
function setTab(t,scroll){
  if(!TABS.includes(t))t='agora';UI.tab=t;storeUI();
  TABS.forEach(k=>{$('#t-'+k).hidden=k!==t});
  $$('.tabs button').forEach(b=>{if(b.dataset.t===t)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  $('#sky').classList.toggle('compact',t!=='agora');
  $('#h1').textContent=t==='agora'?'De As Ondas em diante':{trilha:'A trilha',estante:'Já lidos',diario:'Diário de bordo'}[t];
  try{history.replaceState(null,'','#'+t)}catch(e){}
  if(scroll!==false)window.scrollTo({top:0});
  if(t==='agora')draw();if(t==='estante')renderDone();
}

/* ---------- Janelas ---------- */
let M=null,tt=null,CVT=null,NT=null;
function modal(h,ctx){M=ctx||null;$('#mbody').innerHTML=h;$('#m').hidden=false;const f=$('#mbody').querySelector('input:not([type=radio]):not([type=file]),button');if(f)f.focus({preventScroll:true})}
function closeM(){const wasNote=M&&M.type==='book';$('#m').hidden=true;M=null;if(wasNote)render()}
function refresh(){if(M&&M.type==='book'){if(own(B,M.id))openBook(M.id);else closeM()}}
function toast(msg,canUndo,act){const t=$('#toast');t.innerHTML=`<span>${esc(msg)}</span>${act?`<button data-act="${esc(act.act)}" data-id="${esc(act.id)}">${esc(act.label)}</button>`:''}${canUndo?'<button data-act="undo">Desfazer</button>':''}`;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>{t.hidden=true},6500)}
function openRate(id){
  modal(`<h3>Concluiu ${esc(B[id].t)}?</h3><p class="mute">Dê uma nota, se quiser. Dá pra mudar depois na estante.</p><div class="stars bigs" id="rs">${[1,2,3,4,5].map(k=>`<button data-act="pick-star" data-r="${k}" aria-label="${k} estrela${k>1?'s':''}">★</button>`).join('')}</div><label class="fl" style="margin-top:12px"><span>O que ficou? <span class="opt">(opcional, vai pras anotações)</span></span><textarea id="rv" rows="3" maxlength="2000" placeholder="Uma frase, um trecho, uma sensação"></textarea></label><div class="acts"><button class="pri" data-act="ok">Concluir</button><button class="ghost" data-act="close">Cancelar</button></div>`,{type:'rate',id,r:0});
}
function openPage(id){
  const p=S.pg[id]||{c:0,t:0};
  modal(`<h3>Em que página você está?</h3><p class="mute">${esc(B[id].t)}</p><form id="pgform" class="form" data-id="${id}"><div style="display:flex;gap:10px"><label class="fl" style="flex:1"><span>Página atual</span><input name="c" type="number" inputmode="numeric" min="0" max="20000" value="${p.c||''}"></label><label class="fl" style="flex:1"><span>Total da edição</span><input name="t" type="number" inputmode="numeric" min="1" max="20000" value="${p.t||''}"></label></div><p class="hint" style="margin:-8px 0 14px">O que você avançar entra no diário de hoje.</p><div class="acts"><button class="pri" type="submit">Salvar</button><button type="button" class="ghost" data-act="close">Cancelar</button></div></form>`,{type:'page',id});
}
function openBook(id){
  if(!own(B,id))return;
  const b=B[id],i=S.order.indexOf(id),d=S.done.find(x=>x.id===id),gone=S.gone.includes(id),p=S.pg[id];
  const st=i===0?'Lendo agora':i===1?'Próximo':i>1?`Número ${i+1} na trilha${isPaused(id)?' · já começou':''}`:d?(b.pre?'Lido antes da trilha':'Lido'+(d.at?' em '+fmt(d.at):'')):'Fora da trilha';
  const meta=[];if(S.st[id])meta.push('Começou em '+fmt(S.st[id]));if(d&&d.at&&S.st[id])meta.push('leu em '+plural(dayN(d.at)-dayN(S.st[id])+1,'dia','dias'));if(p&&p.t)meta.push(d?p.t+' páginas':'pág. '+p.c+' de '+p.t);
  let acts='';
  if(i===0)acts=`<button class="pri" data-act="finish" data-id="${id}">Concluí este livro</button><button class="sec" data-act="pg-set" data-id="${id}">Atualizar página</button>`;
  else if(i>0)acts=`<button class="pri" data-act="read-now" data-id="${id}">Ler agora</button>${i>1?`<button class="sec" data-act="choose" data-id="${id}">Ler a seguir</button>`:''}<button class="sec" data-act="mark" data-id="${id}">Já li</button>`;
  else if(d)acts=`<button class="sec" data-act="unread" data-id="${id}">${b.pre?'Reler (pôr na trilha)':'Voltar pra trilha'}</button>`;
  else if(gone)acts=`<button class="pri" data-act="back" data-id="${id}">Devolver pra trilha</button>`;
  const mine=own(S.cov,id);
  const links=`<button class="lnk" data-act="pickcover" data-id="${id}">${csrc(id)?'Trocar capa':'Pôr uma capa'}</button>${mine?`<button class="lnk" data-act="uncover" data-id="${id}">${HAS(id)?'Voltar à capa original':'Tirar a capa'}</button>`:''}<button class="lnk" data-act="edit" data-id="${id}">Editar</button>${i>=0||d?`<button class="lnk" data-act="drop" data-id="${id}">${i>=0?'Tirar da trilha':'Tirar da estante'}</button>`:''}${gone&&b.c?`<button class="lnk" data-act="purge" data-id="${id}">Apagar de vez</button>`:''}<button class="lnk" data-act="close">Fechar</button>`;
  modal(`<div class="bsh">${cover(id,'cv-l')}<div><p class="eyebrow">${esc(st)}</p><h3>${esc(b.t)}</h3><p class="by">${esc(b.a)}</p></div></div><div class="chips">${chips(b)}</div>${meta.length?`<p class="meta">${esc(meta.join(' · '))}</p>`:''}${b.why?(b.pre?`<p class="eyebrow" style="margin-top:16px">O que você escreveu na planilha</p><p class="why" style="margin-top:0">${esc(b.why)}</p>`:`<p class="why">${esc(b.why)}</p>`):''}${d?`<p class="eyebrow" style="margin-top:16px">Sua nota</p>${starRow(id,d.r,'bigs')}`:''}${acts?`<div class="acts">${acts}</div>`:''}<label class="fl" style="margin-top:18px"><span>Suas anotações <span class="saved" id="nst"></span></span><textarea id="note" data-id="${id}" rows="4" maxlength="8000" placeholder="Trechos, ideias, o que ficou...">${esc(S.notes[id]||'')}</textarea></label><div class="links">${links}</div>`,{type:'book',id});
}
function starRow(id,r,cls){return `<span class="stars ${cls||''}">${[1,2,3,4,5].map(k=>`<button data-act="rate" data-id="${id}" data-r="${k}" class="${k<=r?'on':''}" aria-label="${k} estrela${k>1?'s':''}" aria-pressed="${k<=r}">★</button>`).join('')}</span>`}
const blOpts=sel=>BL.map((n,k)=>k||sel===0?`<option value="${k}"${k===sel?' selected':''}>${esc(n)}</option>`:'').join('');
function openForm(id,pre){
  const b=id?B[id]:null,cb=S.order.length?blockOf(S.order[0]):1,bl=id?blockOf(id):Math.max(1,cb),w=b?b.w:2;
  const fios=FIOS.slice();if(b&&!fios.includes(b.fio))fios.push(b.fio);
  const cur=S.order[0]?B[S.order[0]].t:'';
  modal(`<h3>${b?'Editar livro':'Adicionar um livro'}</h3>
<form id="bf" class="form" novalidate autocomplete="off">
<label class="fl"><span>Título</span><input name="t" maxlength="160" value="${b?esc(b.t):''}"></label>
<label class="fl"><span>Autor</span><input name="a" maxlength="120" value="${b?esc(b.a):''}"></label>
<fieldset class="fl"><legend>Peso</legend><div class="seg">${[1,2,3].map(k=>`<label><input type="radio" name="w" value="${k}"${k===w?' checked':''}><span>${W[k]}</span></label>`).join('')}</div><p class="hint">Leve: curto ou fácil. Médio: pede atenção. Denso: longo ou de prosa difícil. É o peso que decide onde ele entra na maré.</p></fieldset>
<label class="fl"><span>Tema</span><select name="fio">${fios.map(f=>`<option${b&&b.fio===f?' selected':''}>${esc(f)}</option>`).join('')}</select></label>
<label class="fl"><span>Por que ler <span class="opt">(opcional)</span></span><textarea name="why" rows="2" maxlength="240">${b?esc(b.why):''}</textarea></label>
${b?`<label class="fl"><span>Bloco</span><select name="bl">${blOpts(bl)}</select></label>`:`<fieldset class="fl"><legend>Onde ele entra</legend>
<label class="rad"><input type="radio" name="pos" value="fit"${pre!=='next'?' checked':''}><span>Encaixar pelo peso, no bloco:<select name="bl" aria-label="Bloco">${blOpts(bl)}</select></span></label>
<label class="rad"><input type="radio" name="pos" value="next"${pre==='next'?' checked':''}><span>${cur?'Ler a seguir, logo depois de '+esc(cur):'Ler agora'}</span></label>
<label class="rad"><input type="radio" name="pos" value="end"><span>No fim da trilha</span></label></fieldset>
<label class="fl"><span>Capa <span class="opt">(opcional)</span></span><input type="file" name="cv" accept="image/*"></label>
<p class="hint" style="margin:-10px 0 16px">Salve a imagem da capa no celular (do Google Imagens, da Amazon, do Skoob ou uma foto do seu exemplar) e escolha aqui. Dá pra pôr depois também.</p>`}
<p class="err" id="ferr" role="alert"></p>
<div class="acts"><button class="pri" type="submit">${b?'Salvar':'Adicionar'}</button><button type="button" class="ghost" data-act="close">Cancelar</button></div>
</form>`,{type:'form',id:id||null});
}
function allList(q){
  q=norm(q||'');
  return S.order.slice(1).filter(id=>!q||norm(B[id].t+' '+B[id].a).includes(q)).slice(0,40).map(id=>`<li><button class="rec" data-act="pick" data-id="${id}">${cover(id,'cv-s')}<span class="tt"><b>${esc(B[id].t)}</b>${wsmall(id)}</span></button></li>`).join('')||'<li class="mute">Nada encontrado.</li>';
}
function openSwap(){
  const R=recs(),cur=B[S.order[0]];
  modal(`<h3>Trocar o próximo</h3><p class="mute">As melhores opções depois de ${esc(cur.t)}, pelo peso, pelo tema e pela ordem da trilha. Se escolher um livro pesado, eu reorganizo o resto pra aliviar.</p><ol class="recs">${R.map((r,k)=>`<li><button class="rec" data-act="pick" data-id="${r.id}">${cover(r.id,'cv-s')}<span class="tt"><b>${esc(B[r.id].t)}</b>${wsmall(r.id)}<span class="why2">${r.why.map(esc).join(' · ')}</span></span>${r.id===S.order[1]?'<span class="tag nx">atual</span>':k===0?'<span class="tag">melhor</span>':''}</button></li>`).join('')}</ol><details><summary>Escolher outro livro da trilha</summary><input class="search" id="mq" type="search" placeholder="Buscar título ou autor" aria-label="Buscar livro"><ol class="recs" id="all">${allList('')}</ol></details><div class="links"><button class="lnk" data-act="add-next">Adicionar um livro novo como próximo</button><button class="lnk" data-act="close">Fechar</button></div>`,{type:'swap'});
}

/* ---------- Eventos ---------- */
document.addEventListener('click',e=>{
  if(e.target.id==='m'){closeM();return}
  const el=e.target.closest('[data-act]');if(!el)return;
  const a=el.dataset.act,id=el.dataset.id;
  if(id!==undefined&&!own(B,id))return;
  switch(a){
    case 'tab':closeM();setTab(el.dataset.t);break;
    case 'book':openBook(id);break;
    case 'finish':case 'mark':$('#toast').hidden=true;openRate(id);break;
    case 'pause':closeM();pause(id);break;
    case 'swap':openSwap();break;
    case 'choose':case 'pick':closeM();choose(id);break;
    case 'read-now':closeM();readNow(id);setTab('agora');break;
    case 'rate':rate(id,+el.dataset.r);break;
    case 'unread':closeM();unread(id);break;
    case 'back':closeM();back(id);break;
    case 'drop':closeM();drop(id);break;
    case 'purge':closeM();purge(id);break;
    case 'edit':openForm(id);break;
    case 'add':openForm(null);break;
    case 'add-next':openForm(null,'next');break;
    case 'pickcover':{CVT=id;const inp=$('#cvin');inp.value='';inp.click();break}
    case 'uncover':resetCover(id);break;
    case 'pg-step':{const p=S.pg[id]||{c:0,t:0};setPage(id,p.c+(+el.dataset.d));break}
    case 'pg-set':openPage(id);break;
    case 'li-hoje':readToday();break;
    case 'install':installApp();break;
    case 'view':UI.view=el.dataset.v;storeUI();renderDone();break;
    case 'undo':$('#toast').hidden=true;undo();break;
    case 'conta':closeM();openConta();break;
    case 'sync-agora':syncNow(true);break;
    case 'exportar':exportar();break;
    case 'importar':{const inp=$('#bkin');inp.value='';inp.click();break}
    case 'sair':closeM();sair(false);break;
    case 'sair-apagar':modal(`<h3>Sair e apagar os dados daqui?</h3><p class="mute">Desconecta e apaga deste aparelho a trilha, as notas e as capas guardadas. Na sua conta, tudo continua salvo.</p><div class="acts"><button class="pri" data-act="ok">Sair e apagar</button><button class="ghost" data-act="close">Cancelar</button></div>`,{type:'sair-apagar'});break;
    case 'mfa-on':mfaOn();break;
    case 'mfa-off':modal(`<h3>Desativar a verificação em duas etapas?</h3><p class="mute">Depois disso, a senha sozinha volta a bastar pra entrar.</p><div class="acts"><button class="pri" data-act="ok">Desativar</button><button class="ghost" data-act="close">Cancelar</button></div>`,{type:'mfa-off',f:el.dataset.f});break;
    case 'ver-senha':{const i=$('#lg input[name=senha]'),on=i.type==='password';i.type=on?'text':'password';el.textContent=on?'Esconder':'Mostrar';el.setAttribute('aria-pressed',String(on));break}
    case 'mf-voltar':Nuvem.cancelLogin();gateStep('login');break;
    case 'esqueci':gateStep('esqueci');break;
    case 'fg-voltar':gateStep('login');break;
    case 'padrao':closeM();S.touched=true;quiet();toast('Trilha padrão salva na sua conta.');break;
    case 'close':closeM();break;
    case 'pick-star':if(M){M.r=+el.dataset.r;$$('#rs button').forEach((b,k)=>b.classList.toggle('on',k<M.r))}break;
    case 'ok':if(M){const c=M,rv=$('#rv')?$('#rv').value:'';closeM();if(c.type==='rate')finish(c.id,c.r,rv);else if(c.type==='reset'){keep();S=fix({...START(),custom:S.custom,ed:S.ed,cov:S.cov,log:S.log,notes:S.notes});save();toast('Trilha recomeçada.',true)}else okExtra(c)}break;
    case 'reset':modal(`<h3>Recomeçar a trilha?</h3><p class="mute">Isso volta a trilha pra ordem original e apaga as notas e as páginas. Os livros que você adicionou, as capas, o diário e as anotações ficam. Dá pra desfazer logo depois.</p><div class="acts"><button class="pri" data-act="ok">Recomeçar</button><button class="ghost" data-act="close">Cancelar</button></div>`,{type:'reset'});break;
  }
});
document.addEventListener('submit',e=>{
  const f=e.target;
  if(['lg','mf','fg','np','mfaconf'].includes(f.id)){e.preventDefault();authSubmit(f);return}
  if(f.id==='pgtot'){e.preventDefault();const t=int(f.elements.namedItem('t').value,1,20000,0);if(t)setPage(f.dataset.id,undefined,t);return}
  if(f.id==='pgform'){e.preventDefault();const id=f.dataset.id,c=int(f.elements.namedItem('c').value,0,20000,0),t=int(f.elements.namedItem('t').value,1,20000,0);closeM();setPage(id,c,t||undefined);return}
  if(f.id!=='bf')return;e.preventDefault();
  const g=n=>f.elements.namedItem(n),t=g('t').value.trim().slice(0,160),err=$('#ferr');
  if(!t){err.textContent='Escreva o título.';g('t').focus();return}
  const id=M&&M.id;
  if(!id){const dup=Object.keys(B).find(k=>norm(B[k].t)===norm(t));if(dup){err.textContent=`${B[dup].t} já está ${S.gone.includes(dup)?'na lista de fora da trilha':S.done.some(x=>x.id===dup)?'na sua estante':'na trilha'}.`;return}}
  const wv=f.querySelector('[name=w]:checked');
  const c={t,a:g('a').value.trim().slice(0,120),w:int(wv&&wv.value,1,3,2),fio:g('fio').value.slice(0,40),why:g('why').value.trim().slice(0,240)};
  const bl=int(g('bl').value,0,BL.length-1,1);
  if(id){closeM();editBook(id,c,bl)}
  else{const pv=f.querySelector('[name=pos]:checked'),fl=g('cv'),file=fl&&fl.files&&fl.files[0];closeM();addBook(c,pv?pv.value:'fit',bl,file)}
});
document.addEventListener('change',e=>{
  if(e.target.id==='cvin'){const file=e.target.files&&e.target.files[0];if(file&&CVT&&own(B,CVT))setCover(CVT,file)}
  else if(e.target.id==='sort'){UI.sort=e.target.value;storeUI();renderDone()}
  else if(e.target.id==='bkin'){const file=e.target.files&&e.target.files[0];if(file)importar(file)}
});
document.addEventListener('input',e=>{
  if(e.target.id==='q')renderList();
  else if(e.target.id==='mq')$('#all').innerHTML=allList(e.target.value);
  else if(e.target.id==='note'){const id=e.target.dataset.id,v=e.target.value;clearTimeout(NT);$('#nst').textContent='';NT=setTimeout(()=>{if(!own(B,id))return;if(v.trim())S.notes[id]=v.slice(0,8000);else delete S.notes[id];quiet();const n=$('#nst');if(n)n.textContent='salvo'},500)}
});
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches&&d.matches('details.blk')){if(d.open)OPENB.add(d.dataset.k);else OPENB.delete(d.dataset.k)}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#m').hidden)closeM()});

render();
setTab((location.hash||'').slice(1)||UI.tab,false);

/* ---------- Instalar como app (PWA) ---------- */
let BIP=null;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const IOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function instBtn(){const b=$('#inst');b.textContent='Instalar app';b.hidden=standalone()||!(BIP||IOS)}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP=e;instBtn()});
window.addEventListener('appinstalled',()=>{BIP=null;instBtn();toast('Instalado. Agora a Trilha abre como app.')});
async function installApp(){
  if(BIP){const p=BIP;BIP=null;try{await p.prompt();await p.userChoice}catch(e){}instBtn();return}
  modal(`<h3>Instalar como app</h3><p class="mute">${IOS?'No iPhone ou iPad, abra este site no Safari, toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>.':'No Chrome ou no Edge, abra o menu do navegador e escolha <b>Instalar app</b> (no Android pode aparecer como "Adicionar à tela inicial").'}</p><div class="acts"><button class="pri" data-act="close">Entendi</button></div>`,{type:'help'});
}
instBtn();
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});

/* ---------- Nuvem: login, sincronização e backup ----------
   Funciona offline: tudo é salvo neste aparelho primeiro e sobe pro servidor quando der.
   Regra de conflito: quem mudou por último vence; se os dois aparelhos mudaram desde a última
   sincronização, a ordem da trilha vem do mais recente e diário, páginas, anotações e notas se somam. */
const OKEY='trilha-dono-v1',TKEY='trilha-ult-sinc-v1',QKEY='trilha-fila-capas-v1',WKEY='trilha-espera-v1';
let LAST=0,FILA=[],IMP=null;
try{LAST=int(localStorage.getItem(TKEY),0,1e16,0)}catch(e){}
try{FILA=(JSON.parse(localStorage.getItem(QKEY)||'[]')||[]).filter(x=>x&&(x.op==='put'||x.op==='del')&&/^[a-z0-9]{1,40}$/.test(x.id))}catch(e){FILA=[]}
const storeFila=()=>{try{localStorage.setItem(QKEY,JSON.stringify(FILA))}catch(e){}};
function fila(q){if(!Nuvem.configured)return;FILA=FILA.filter(x=>x.id!==q.id);FILA.push(q);storeFila()}
function markSynced(){LAST=S.ts||0;try{localStorage.setItem(TKEY,String(LAST))}catch(e){}}
const hhmm=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const snap=()=>JSON.parse(JSON.stringify(S));
const SY={busy:false,again:false,t:0,mfa:false,welcome:false};
function schedule(ms){if(!Nuvem.configured||!Nuvem.logged())return;clearTimeout(SY.t);SY.t=setTimeout(syncNow,ms==null?1200:ms)}
const editing=()=>!!(M&&M.type==='book'&&document.activeElement&&document.activeElement.id==='note');
function adopt(estado,ts){
  S=fix(estado);S.ts=ts;UNDO=null;store();markSynced();
  if(!editing()){render();refresh()}
}
function merge(loc,rem){
  const locNewer=LAST>0&&loc.ts>rem.ts,nw=JSON.parse(JSON.stringify(locNewer?loc:rem)),od=locNewer?rem:loc;
  for(const k of ['log','pg','st','notes','custom','ed','cov'])nw[k]=obj(nw[k]);
  for(const [k,v] of Object.entries(obj(od.log)))nw.log[k]=Math.max(+v||0,+nw.log[k]||0);
  for(const [k,v] of Object.entries(obj(od.pg))){const p=obj(v),q=obj(nw.pg[k]);nw.pg[k]={c:Math.max(+p.c||0,+q.c||0),t:+q.t||+p.t||0}}
  for(const [k,v] of Object.entries(obj(od.st)))if(!nw.st[k]||String(v)<String(nw.st[k]))nw.st[k]=v;
  for(const [k,v] of Object.entries(obj(od.notes))){if(typeof v!=='string'||!v.trim())continue;const n=nw.notes[k];if(!n)nw.notes[k]=v;else if(n!==v&&!n.includes(v))nw.notes[k]=(n+'\n\n'+v).slice(0,8000)}
  for(const [k,v] of Object.entries(obj(od.custom)))if(!own(nw.custom,k))nw.custom[k]=v;
  for(const [k,v] of Object.entries(obj(od.cov)))if(!own(nw.cov,k))nw.cov[k]=v;
  const dn=Array.isArray(nw.done)?nw.done:[];
  for(const x of Array.isArray(od.done)?od.done:[]){const y=x&&dn.find(z=>z&&z.id===x.id);if(y&&!y.r&&x.r)y.r=x.r}
  return nw;
}
async function flushFila(){
  while(FILA.length){
    const q=FILA[0];
    if(q.op==='put'){const c=LC[q.id];if(c&&S.cov[q.id]===c.v)await Nuvem.putCapa(q.id,c.d,+c.v)}
    else if(!own(S.cov,q.id))await Nuvem.delCapa(q.id);
    FILA.shift();storeFila();
  }
}
async function syncCapas(){
  const need=Object.keys(S.cov).filter(id=>!(LC[id]&&LC[id].v===S.cov[id]));let ch=false;
  for(let i=0;i<need.length;i+=6){
    for(const r of await Nuvem.capas(need.slice(i,i+6))){
      const id=String(r&&r.livro_id||''),v=String(r&&r.versao||''),d=r&&r.imagem;
      if(own(S.cov,id)&&S.cov[id]===v&&typeof d==='string'&&d.length<=400000&&IMGRE.test(d)){LC[id]={v,d};delete COL[id];ch=true}
    }
  }
  for(const id of Object.keys(LC))if(!own(S.cov,id)){delete LC[id];ch=true}
  if(ch){if(!storeLC())toast('As capas não couberam no armazenamento deste aparelho.');if(!editing()){render();refresh()}}
}
async function syncNow(manual){
  if(!Nuvem.configured||!Nuvem.logged())return;
  if(SY.busy){SY.again=true;return}
  SY.busy=true;clearTimeout(SY.t);
  try{
    if(navigator.onLine===false){setSync('Sem internet. Salvo neste aparelho');return}
    setSync('Sincronizando...');
    if(!SY.mfa){if(await Nuvem.needsMfa()){showGate('mfa','Sua conta tem verificação em duas etapas. Digite o código pra continuar.');setSync('Esperando o código de verificação');return}SY.mfa=true}
    await flushFila();
    const rem=await Nuvem.pull(),locChanged=!!S.touched&&S.ts>LAST;
    if(!rem){
      if(S.touched){const r=await Nuvem.push(snap(),S.ts);if(r.newer)adopt(r.newer.estado,r.newer.ts);else markSynced()}
      else if(!SY.welcome){SY.welcome=true;welcome()}
    }else if(rem.ts===S.ts)markSynced();
    else if(!locChanged)adopt(rem.estado,rem.ts);
    else if(rem.ts<=LAST){const r=await Nuvem.push(snap(),S.ts);if(r.newer)adopt(r.newer.estado,r.newer.ts);else markSynced()}
    else{
      const m=fix(merge(S,{...rem.estado,ts:rem.ts}));m.ts=Math.max(Date.now(),rem.ts+1);m.touched=true;S=m;UNDO=null;store();
      if(!editing()){render();refresh()}
      const r=await Nuvem.push(snap(),S.ts);
      if(r.newer)adopt(r.newer.estado,r.newer.ts);else{markSynced();toast('Juntei o que você fez aqui com o que fez no outro aparelho.')}
    }
    await syncCapas();
    setSync('Sincronizado às '+hhmm());
    if(manual)toast('Sincronizado.');
  }catch(e){
    if(e&&e.code==='no_session'){/* a tela de login aparece pelo evento 'saiu' */}
    else if(e&&(e.status===401||e.status===403)){SY.mfa=false;setSync('O servidor recusou o acesso. Saia e entre de novo.')}
    else if(e&&e.status===0)setSync('Sem conexão com o servidor. Salvo neste aparelho');
    else setSync('Não consegui sincronizar agora. Salvo neste aparelho');
    if(manual)toast('Não consegui sincronizar agora.');
  }finally{
    SY.busy=false;if(SY.again){SY.again=false;schedule(400)}
  }
}

/* ---------- Tela de entrada ---------- */
const GSTEP={login:['#lg','Entrar',''],mfa:['#mf','Verificação em duas etapas','Digite o código de 6 dígitos do seu app autenticador.'],esqueci:['#fg','Esqueci a senha','Mandamos um link pro seu e-mail. Ele abre este app numa tela pra criar a senha nova.'],nova:['#np','Criar senha nova','Use uma frase longa, que você não usa em nenhum outro lugar.']};
function gateStep(step,info){
  const [sel,title,def]=GSTEP[step]||GSTEP.login;
  for(const k of Object.keys(GSTEP))$(GSTEP[k][0]).hidden=GSTEP[k][0]!==sel;
  $('#gt').textContent=title;$('#ginfo').textContent=info||def;
  $$('#gate .err').forEach(x=>{x.textContent=''});
  if(step==='mfa')$('#mf').reset();
  if(step==='esqueci'){const e=$('#lg input[name=email]').value;$('#fg').reset();$('#fg input[name=email]').value=e}
  if(step==='nova'){$('#np').reset();$('#np .codebox').hidden=true;Nuvem.recoveryNeedsCode().then(n=>{$('#np .codebox').hidden=!n}).catch(e=>{$('#nperr').textContent=e.status===0?'Sem conexão.':'Esse link expirou ou já foi usado. Peça outro em "Esqueci a senha".'})}
  setTimeout(()=>{const el=step==='login'?($('#lg input[name=email]').value?$('#lg input[name=senha]'):$('#lg input[name=email]')):$(sel+' input');if(el)el.focus()},40);
}
function showGate(step,info){
  if(!$('#m').hidden)closeM();
  $('#gate').hidden=false;
  for(const el of document.body.children)if(el.id!=='gate'&&el.id!=='toast'&&el.tagName!=='SCRIPT'&&el.tagName!=='STYLE')el.inert=true;
  gateStep(step||'login',info);
}
function hideGate(){$('#gate').hidden=true;for(const el of document.body.children)el.inert=false}
function espera(){try{const w=obj(JSON.parse(localStorage.getItem(WKEY)||'{}'));return {n:int(w.n,0,1e4,0),ate:int(w.ate,0,1e16,0)}}catch(e){return {n:0,ate:0}}}
function falhou(){const w=espera();w.n++;if(w.n>=5)w.ate=Date.now()+Math.min(15*60e3,30e3*2**(w.n-5));try{localStorage.setItem(WKEY,JSON.stringify(w))}catch(e){}}
const zera=()=>{try{localStorage.removeItem(WKEY)}catch(e){}};
function busyBtn(f,on){const b=f.querySelector('button[type=submit]');if(b)b.disabled=on}
const digits=v=>String(v||'').replace(/\D/g,'');
async function authSubmit(f){
  const g=n=>f.elements.namedItem(n);
  if(f.id==='lg'){
    const er=$('#lerr'),w=espera();
    if(w.ate>Date.now()){er.textContent='Muitas tentativas erradas. Espere '+Math.ceil((w.ate-Date.now())/1000)+' segundos.';return}
    const email=g('email').value.trim(),senha=g('senha').value;
    if(!email||!senha){er.textContent='Preencha e-mail e senha.';return}
    busyBtn(f,true);er.textContent='';
    try{const r=await Nuvem.login(email,senha,g('lembrar').checked);zera();g('senha').value='';if(r.mfa)gateStep('mfa')}
    catch(e){
      if(e.status===0)er.textContent='Sem conexão. Confira a internet e tente de novo.';
      else if(e.status===429)er.textContent='Muitas tentativas. Espere alguns minutos.';
      else if(e.code==='email_not_confirmed')er.textContent='Esse e-mail ainda não foi confirmado. No painel do Supabase, confirme o usuário (veja o PASSO_A_PASSO).';
      else if(e.status>=400&&e.status<500){falhou();er.textContent='E-mail ou senha incorretos.'}
      else er.textContent='O servidor não respondeu direito. Se durar, o projeto do Supabase pode estar pausado.';
    }finally{busyBtn(f,false)}
    return;
  }
  if(f.id==='mf'){
    const er=$('#merr'),code=digits(g('code').value);
    if(code.length!==6){er.textContent='O código tem 6 dígitos.';return}
    busyBtn(f,true);er.textContent='';
    try{await Nuvem.verifyLogin(code);zera()}
    catch(e){if(e.status===0)er.textContent='Sem conexão.';else if(e.code==='no_pending')er.textContent='O login expirou. Volte e entre de novo.';else{falhou();er.textContent='Código incorreto ou vencido. Tente o próximo que aparecer.'}}
    finally{busyBtn(f,false)}
    return;
  }
  if(f.id==='fg'){
    const er=$('#fgerr'),email=g('email').value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){er.textContent='Digite o e-mail da sua conta.';return}
    busyBtn(f,true);er.textContent='';
    try{await Nuvem.forgot(email);$('#ginfo').textContent='Se esse e-mail tiver conta, o link chega em alguns minutos. Confira o spam também.'}
    catch(e){er.textContent=e.status===0?'Sem conexão.':e.status===429?'Muitos pedidos seguidos. Espere um pouco antes de pedir outro link.':'Não consegui pedir o link agora.'}
    finally{busyBtn(f,false)}
    return;
  }
  if(f.id==='np'){
    const er=$('#nperr'),p1=g('senha').value,p2=g('senha2').value,code=digits(g('code').value),needCode=!$('#np .codebox').hidden;
    if([...p1].length<15){er.textContent='Use pelo menos 15 caracteres. Uma frase funciona bem.';return}
    if(new TextEncoder().encode(p1).length>72){er.textContent='Essa senha passou do limite de 72 bytes do servidor. Encurte um pouco.';return}
    if(p1!==p2){er.textContent='As duas senhas estão diferentes.';return}
    if(needCode&&code.length!==6){er.textContent='Digite o código de 6 dígitos do autenticador.';return}
    busyBtn(f,true);er.textContent='';
    try{await Nuvem.setNewPassword(p1,code);zera();toast('Senha nova salva.')}
    catch(e){
      if(e.status===0)er.textContent='Sem conexão.';
      else if(e.code==='weak_password')er.textContent='O servidor achou a senha fraca. Use uma frase mais longa.';
      else if(e.code==='same_password')er.textContent='É igual à senha antiga. Escolha outra.';
      else if(e.code==='mfa_verification_failed'||e.status===422)er.textContent='Código do autenticador incorreto ou vencido.';
      else er.textContent='Esse link expirou ou já foi usado. Peça outro em "Esqueci a senha".';
    }finally{busyBtn(f,false)}
    return;
  }
  if(f.id==='mfaconf'){
    const er=$('#mcerr'),code=digits(g('code').value);
    if(!M||M.type!=='mfa'||!M.fid)return;
    if(code.length!==6){er.textContent='O código tem 6 dígitos.';return}
    busyBtn(f,true);er.textContent='';
    try{await Nuvem.confirmEnroll(M.fid,code);closeM();SY.mfa=true;toast('Verificação em duas etapas ativada.')}
    catch(e){er.textContent=e.status===0?'Sem conexão.':'Código incorreto. Confira se a hora do celular está certa e tente o próximo código.'}
    finally{if(f.isConnected)busyBtn(f,false)}
  }
}
function checkOwner(){
  const uid=Nuvem.uid();let o='';try{o=localStorage.getItem(OKEY)||''}catch(e){}
  if(o&&o!==uid)wipeLocal();
  try{localStorage.setItem(OKEY,uid)}catch(e){}
}
function wipeLocal(){
  for(const k of [KEY,LKEY,TKEY,QKEY,OKEY])try{localStorage.removeItem(k)}catch(e){}
  S=fix(START());LC={};LAST=0;FILA=[];UNDO=null;SY.welcome=false;render();
}
async function sair(apagar){await Nuvem.logout();if(apagar)wipeLocal()}
function welcome(){
  if(!$('#gate').hidden)return;
  modal(`<h3>Sua conta está vazia</h3><p class="mute">É a primeira vez que você entra. Se tiver um backup (como o <b>trilha-backup-inicial.json</b>, na pasta dados-pessoais do projeto), importe agora: ele traz suas notas e o que você escreveu na planilha.</p><div class="acts"><button class="pri" data-act="importar">Importar backup</button><button class="sec" data-act="padrao">Começar com a trilha padrão</button></div>`,{type:'welcome'});
}

/* ---------- Conta e backup ---------- */
function openConta(){
  const c=Nuvem.configured,lg=c&&Nuvem.logged();
  const top=lg?`<p class="mute">Conectado como <b>${esc(Nuvem.email())}</b>.</p><p class="meta" id="cst">${esc($('#sync').textContent)}</p><div class="acts"><button class="sec" data-act="sync-agora">Sincronizar agora</button></div><h4 class="sh">Verificação em duas etapas</h4><div id="mfabox"><p class="mute">Consultando...</p></div>`
    :`<p class="mute">${esc(Nuvem.problem||'A sincronização está desligada: tudo fica salvo só neste aparelho. O PASSO_A_PASSO explica como ligar o login.')}</p>`;
  modal(`<h3>Conta e backup</h3>${top}<h4 class="sh">Backup</h4><p class="mute">Um arquivo com tudo: trilha, notas, páginas, diário, anotações e capas trocadas. Guarde um de vez em quando.</p><div class="acts"><button class="sec" data-act="exportar">Baixar backup</button><button class="sec" data-act="importar">Importar backup</button></div><div class="links">${lg?'<button class="lnk" data-act="sair">Sair deste aparelho</button><button class="lnk" data-act="sair-apagar">Sair e apagar os dados daqui</button>':''}<button class="lnk" data-act="reset">Recomeçar a trilha</button><button class="lnk" data-act="close">Fechar</button></div>`,{type:'conta'});
  if(lg)loadMfa();
}
async function loadMfa(){
  const box=$('#mfabox');if(!box)return;
  try{
    const v=(await Nuvem.factors()).find(f=>f.status==='verified');
    if(!box.isConnected)return;
    box.innerHTML=v?`<p class="mute">Ativada. Num aparelho novo, além da senha, o app pede o código do seu autenticador.</p><div class="acts"><button class="ghost" data-act="mfa-off" data-f="${esc(v.id)}">Desativar</button></div>`
      :`<p class="mute">Desativada. Ativando, mesmo quem descobrir sua senha não entra sem o código do seu celular.</p><div class="acts"><button class="sec" data-act="mfa-on">Ativar</button></div>`;
  }catch(e){if(box.isConnected)box.innerHTML='<p class="mute">Não consegui consultar agora (sem conexão?).</p>'}
}
async function mfaOn(){
  modal('<h3>Ativar verificação em duas etapas</h3><p class="mute" id="mfast">Preparando...</p>',{type:'mfa'});
  let r;
  try{r=await Nuvem.enroll()}catch(e){const s=$('#mfast');if(s)s.textContent=e.status===0?'Sem conexão. Tente de novo.':'Não consegui começar agora: '+e.message;return}
  if(!M||M.type!=='mfa'||!r.id)return;
  M.fid=r.id;
  $('#mbody').innerHTML=`<h3>Ativar verificação em duas etapas</h3><ol class="steps"><li>Instale um app autenticador no celular (Google Authenticator, Microsoft Authenticator, 2FAS ou Aegis).</li><li>Escaneie o código abaixo, ou digite a chave.</li><li>Digite aqui o código de 6 dígitos que aparecer.</li></ol><img class="qr" alt="Código QR para o app autenticador"><p class="key">Chave: <code>${esc(r.secret)}</code></p><form id="mfaconf" class="form" novalidate><label class="fl"><span>Código</span><input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6"></label><p class="err" id="mcerr" role="alert"></p><div class="acts"><button class="pri" type="submit">Ativar</button><button type="button" class="ghost" data-act="close">Cancelar</button></div></form><p class="hint">Se perder o celular, dá pra desativar pelo painel do Supabase (Authentication, Users). Por isso a sua conta do Supabase também precisa de senha forte e de verificação em duas etapas.</p>`;
  const im=$('#mbody .qr');if(im){if(/^data:image\/svg\+xml[;,]/.test(r.qr))im.src=r.qr;else im.remove()}
  const ci=$('#mfaconf input');if(ci)ci.focus();
}
async function mfaOff(fid){
  try{await Nuvem.unenroll(fid);toast('Verificação em duas etapas desativada.')}
  catch(e){toast(e.status===0?'Sem conexão.':'Não consegui desativar: '+e.message)}
}
function exportar(){
  const capas={};for(const id of Object.keys(S.cov))if(LC[id]&&LC[id].v===S.cov[id])capas[id]=LC[id];
  const blob=new Blob([JSON.stringify({formato:'trilha-de-leitura',versao:1,exportado:new Date().toISOString(),estado:S,capas})],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='trilha-backup-'+today()+'.json';
  document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);
  toast('Backup baixado.');
}
async function importar(file){
  if(file.size>10e6){toast('Arquivo grande demais pra ser um backup.');return}
  let d;try{d=obj(JSON.parse(await file.text()))}catch(e){toast('Esse arquivo não é um backup válido.');return}
  const est=d.formato==='trilha-de-leitura'?obj(d.estado):d;
  if(!Array.isArray(est.order)||!Array.isArray(est.done)){toast('Esse arquivo não é um backup da trilha.');return}
  IMP={est,capas:obj(d.capas)};
  const nc=Object.keys(IMP.capas).length;
  modal(`<h3>Importar este backup?</h3><p class="mute">Ele substitui o que está ${Nuvem.logged()?'neste aparelho e na sua conta':'neste aparelho'}: ${plural(est.done.length,'livro lido','livros lidos')} e ${plural(est.order.length,'livro','livros')} na trilha${nc?', com '+plural(nc,'capa trocada','capas trocadas'):''}. Dá pra desfazer logo depois.</p><div class="acts"><button class="pri" data-act="ok">Importar</button><button class="ghost" data-act="close">Cancelar</button></div>`,{type:'import'});
}
function applyImport(){
  if(!IMP)return;const {est,capas}=IMP;IMP=null;keep();
  S=fix(est);
  for(const [id,c] of Object.entries(capas)){const x=obj(c),v=String(x.v||'');if(own(B,id)&&/^\d{6,16}$/.test(v)&&typeof x.d==='string'&&x.d.length<=400000&&IMGRE.test(x.d)){LC[id]={v,d:x.d};S.cov[id]=v;fila({op:'put',id})}}
  for(const id of Object.keys(S.cov))if(!(LC[id]&&LC[id].v===S.cov[id]))delete S.cov[id];
  storeLC();save();toast('Backup importado.',true);
}
function okExtra(c){
  if(c.type==='import')applyImport();
  else if(c.type==='sair-apagar')sair(true);
  else if(c.type==='mfa-off')mfaOff(c.f);
}

/* ---------- Começo ---------- */
Nuvem.on('entrou',()=>{checkOwner();hideGate();SY.mfa=false;SY.welcome=false;setSync('Conectado');syncNow()});
Nuvem.on('saiu',why=>{SY.mfa=false;setSync('Desconectado');showGate('login',why==='expirou'?'Sua sessão terminou. Entre de novo.':'')});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')schedule(300);else if(S.touched&&S.ts>LAST)syncNow()});
window.addEventListener('online',()=>schedule(300));
setInterval(()=>{if(document.visibilityState==='visible')syncNow()},120000);
if(Nuvem.problem)setSync(Nuvem.problem);
else if(!Nuvem.configured)setSync('Salvo só neste aparelho (sincronização desligada)');
else if(Nuvem.recoveryPending())showGate('nova');
else if(Nuvem.linkError())showGate('login','Esse link expirou ou já foi usado. Peça outro em "Esqueci a senha".');
else if(Nuvem.logged()){checkOwner();setSync('Salvo neste aparelho');syncNow()}
else showGate('login');
}
