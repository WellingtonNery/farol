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
ondas|As Ondas|Virginia Woolf|3|Tempo sobre o eu|0|O começo de tudo: seis vozes da infância à velhice, em prosa que parece poema.|
farol|Ao Farol|Virginia Woolf|3|Tempo sobre o eu|0|A Woolf mais próxima de As Ondas.|
quarto|Quarto de Despejo|Carolina Maria de Jesus|1|O olhar social|1|Diário real, direto e curto. Perfeito pro Kindle no ônibus.|
estrangeiro|O Estrangeiro|Albert Camus|2|Tempo sobre o eu|1|Curto, frases simples e ideia grande.|
castelo|Sempre Vivemos no Castelo|Shirley Jackson|1|O lado escuro|1|Curto, gótico e inquietante, com humor macabro.|
ivan|A Morte de Ivan Ilitch|Liev Tolstói|2|Tempo sobre o eu|1|Um homem diante da morte revendo como viveu.|
lanterna|A Lanterna das Memórias Perdidas|Sanaka Hiiragi|1|Tempo sobre o eu|1|Acolhedor, no mesmo tema de Ivan Ilitch.|
subsolo|Memórias do Subsolo|Fiódor Dostoiévski|3|Tragédia com ternura|1|Curto e ácido: um homem amargo falando sozinho sobre consciência e liberdade.|
colina|A Assombração da Casa da Colina|Shirley Jackson|1|O lado escuro|1|O livro que inspirou A Maldição da Residência Hill.|
metamorfose|A Metamorfose|Franz Kafka|2|O lado escuro|1|O absurdo concreto, parente dos seus poemas.|
veronika|Veronika Decide Morrer|Paulo Coelho|1|Tragédia com ternura|1|Uma jovem internada num hospital psiquiátrico redescobre a vontade de viver.|p
tabacaria|Tabacaria|Fernando Pessoa|3|Tempo sobre o eu|1|O grande poema de Álvaro de Campos sobre fracasso e sonho. Cabe numa tarde.|
dorian|O Retrato de Dorian Gray|Oscar Wilde|2|Tempo sobre o eu|1|Vaidade, beleza e o preço de não envelhecer.|
tristeza|Bom Dia, Tristeza|Françoise Sagan|1|Amor e identidade|1|Verão na Riviera aos 17 anos, curtíssimo.|
cmbyn|Me Chame pelo Seu Nome|André Aciman|2|Amor e identidade|1|Um verão na Itália e o primeiro amor de Elio por Oliver.|
gatsby|O Grande Gatsby|F. Scott Fitzgerald|2|Tempo sobre o eu|1|Verão dourado, desejo e nostalgia. Fecha as férias.|
ove|Um Homem Chamado Ove|Fredrik Backman|1|Tempo sobre o eu|2|Fácil de pegar em pedacinhos com a faculdade.|
cafe|Antes que o Café Esfrie|Toshikazu Kawaguchi|1|Tempo sobre o eu|2|Acolhedor, com premissa de "e se".|
bras|Memórias Póstumas de Brás Cubas|Machado de Assis|2|Tempo sobre o eu|2|Narrado por um defunto, irônico e engraçado. Capítulos curtíssimos.|p
capitaes|Capitães da Areia|Jorge Amado|1|O olhar social|2|Fio social com ternura e ritmo.|
apanhador|O Apanhador no Campo de Centeio|J. D. Salinger|1|Tragédia com ternura|2|Narrador adolescente irônico e quebrado, humor torto.|
less|As Desventuras de Arthur Less|Andrew Sean Greer|1|Amor e identidade|2|Escritor gay fracassado chegando aos 50: engraçado e melancólico.|
quartovista|Um Quarto com Vista|E. M. Forster|2|Amor e identidade|2|Florença, despertar e ironia leve.|
dalloway|Mrs. Dalloway|Virginia Woolf|3|Tempo sobre o eu|2|Mais Woolf, com Ao Farol na bagagem.|
mulher|Uma Mulher|Annie Ernaux|1|Tempo sobre o eu|2|Curtíssimo, memória e luto.|
frank|Frankenstein|Mary Shelley|2|Tragédia com ternura|2|O coração puro rejeitado que te fascina.|
charing|84 Charing Cross Road|Helene Hanff|1|Repertório|2|Cartas curtas, perfeito pra semana de provas.|
veneza|Morte em Veneza|Thomas Mann|2|Tempo sobre o eu|2|Beleza, desejo, envelhecer e morte, curto.|
medicina|Medicina Macabra|Thomas Morris|1|O lado escuro|2|Histórias reais e bizarras da medicina antiga. Capítulos curtos.|p
cartas|Todas as Cartas|Clarice Lispector|2|Tempo sobre o eu|2|As cartas da Clarice, pra ler aos pedaços.|p
anna|Anna Kariênina|Liev Tolstói|3|Tragédia com ternura|3|Amor, família e sociedade na Rússia. Longo: confira se a sua edição tem um ou dois volumes.|
encontre|Encontre-me|André Aciman|1|Amor e identidade|3|Elio, Oliver e o pai de Elio anos depois.|
respiracao|Quando a Respiração Vira Ar|Paul Kalanithi|1|Tempo sobre o eu|3|Um neurocirurgião escrevendo enquanto enfrenta um câncer. Curto e luminoso.|
arantes|A Morte É um Dia que Vale a Pena Viver|Ana Claudia Quintana Arantes|1|Tempo sobre o eu|3|Uma médica de cuidados paliativos sobre o que a morte ensina sobre viver.|p
descanso|Meu Ano de Descanso e Relaxamento|Ottessa Moshfegh|2|Tragédia com ternura|3|O mais perto de BoJack em livro.|
estrela|A Hora da Estrela|Clarice Lispector|2|O olhar social|3|Teste de volta à Clarice.|
estrada|A Estrada|Cormac McCarthy|2|Tragédia com ternura|3|Pai e filho num mundo acabado.|
someone|Someone Who Will Love You in All Your Damaged Glory|Raphael Bob-Waksberg|2|Tragédia com ternura|3|Contos do criador de BoJack, em inglês. Um por dia.|
sunburn|Sunburn|Chloe Michelle Howarth|2|Amor e identidade|3|Verão e primeiro amor sáfico na Irlanda dos anos 90. Em inglês.|
ripley|O Talentoso Ripley|Patricia Highsmith|1|O lado escuro|3|Costa italiana, vida dourada e obsessão.|
parafuso|A Volta do Parafuso|Henry James|3|O lado escuro|3|A novela que inspirou A Maldição da Mansão Bly.|
arquitetura|Fundamentos da Arquitetura de Software|Mark Richards e Neal Ford|3|Carreira|3|Os fundamentos de arquitetura de software, de estilos a decisões. Técnico.|p
malnosso|O Mal Nosso de Cada Dia|Donald Ray Pollock|2|O lado escuro|3|Violência e fé num canto esquecido dos Estados Unidos. Sombrio.|p
teto|Um Teto Todo Seu|Virginia Woolf|2|Repertório|4|Ensaio curto da Woolf sobre mulheres, dinheiro e escrita.|
sangue|A Sangue Frio|Truman Capote|2|O lado escuro|4|True crime com linguagem de romance.|
vidas|Vidas Secas|Graciliano Ramos|2|O olhar social|4|Curto, seco e cheio de subtexto.|
cortico|O Cortiço|Aluísio Azevedo|2|O olhar social|4|Pobreza, desejo e violência no Rio.|
engenho|Menino de Engenho|José Lins do Rego|1|O olhar social|4|Infância num engenho na Paraíba. Curto.|
processo|O Processo|Franz Kafka|3|O lado escuro|4|Um homem é processado sem saber por quê. O absurdo de Kafka no auge.|
maurice|Maurice|E. M. Forster|2|Amor e identidade|4|Clássico gay com final feliz.|
intermitencias|As Intermitências da Morte|José Saramago|3|Tempo sobre o eu|4|A morte para de funcionar num país, e tudo vira caos.|
vestigios|Os Vestígios do Dia|Kazuo Ishiguro|2|Tempo sobre o eu|4|Memória e arrependimento.|
redoma|A Redoma de Vidro|Sylvia Plath|2|Tragédia com ternura|4|Saúde mental contada de dentro.|
ariel|Ariel|Sylvia Plath|3|Tempo sobre o eu|4|Poemas sobre corpo, exposição e morte.|
moscas|O Senhor das Moscas|William Golding|2|O lado escuro|4|O lado sombrio quando as regras somem.|
addie|A Vida Invisível de Addie LaRue|V. E. Schwab|2|Fantasia|4|Fantasia sobre memória: uma mulher de quem ninguém consegue se lembrar.|p
cemanos|Cem Anos de Solidão|Gabriel García Márquez|3|Tempo sobre o eu|5|Gerações de uma família, tempo circular e solidão.|
orgulho|Orgulho e Preconceito|Jane Austen|2|Repertório|5|Ironia fina, clássico de repertório.|
giovanni|O Quarto de Giovanni|James Baldwin|2|Amor e identidade|5|Amor queer trágico em Paris.|
espiritos|A Casa dos Espíritos|Isabel Allende|2|Tempo sobre o eu|5|Uma família chilena ao longo de gerações, com um toque de realismo mágico.|
irmaos|Dois Irmãos|Milton Hatoum|2|Tempo sobre o eu|5|Família e memória em Manaus.|
amiga|A Amiga Genial|Elena Ferrante|2|O olhar social|5|Amizade e origem social em Nápoles.|
anne|O Diário de Anne Frank|Anne Frank|1|Repertório|5|Diário real, como Quarto de Despejo.|
anos|Os Anos|Virginia Woolf|3|Tempo sobre o eu|5|Uma família ao longo de 50 anos.|
arturo|A Ilha de Arturo|Elsa Morante|2|Tempo sobre o eu|5|Um garoto crescendo numa ilha italiana: sol, mar e o fim da infância.|
morro|O Morro dos Ventos Uivantes|Emily Brontë|3|Tragédia com ternura|5|Paixão e vingança nos pântanos ingleses. Vale uma edição com boa tradução.|p
saboroso|Saboroso Cadáver|Agustina Bazterrica|1|O lado escuro|6|Distopia em que a carne humana virou comida. Perturbador.|p
leveza|A Insustentável Leveza do Ser|Milan Kundera|3|Tempo sobre o eu|6|Amor, liberdade e o peso das escolhas.|
estepe|O Lobo da Estepe|Hermann Hesse|3|Tragédia com ternura|6|Solidão e inquietude.|
falencia|A Falência|Júlia Lopes de Almeida|2|O olhar social|6|A queda de uma família no Rio do fim do século XIX.|
aia|O Conto da Aia|Margaret Atwood|2|O olhar social|6|Uma república religiosa em que as mulheres viram propriedade do Estado.|
albergue|O Albergue|Autor a confirmar|2|A confirmar|6|Me diga o autor pra eu encaixar melhor.|
pachinko|Pachinko|Min Jin Lee|2|O olhar social|6|Longo, bom pra férias.|
rosa|O Nome da Rosa|Umberto Eco|3|O lado escuro|6|Denso, bom pra férias.|
noite|Nossa Parte de Noite|Mariana Enríquez|3|O lado escuro|6|Terror latino com família e personagens queer.|
aguaviva|Água Viva|Clarice Lispector|3|Tempo sobre o eu|6|Prosa livre da Clarice sobre o instante. Abstrata e intensa.|p
karamazov|Os Irmãos Karamázov|Fiódor Dostoiévski|3|Repertório|6|Pra férias inteiras.|
sertao|Grande Sertão: Veredas|Guimarães Rosa|3|Amor e identidade|6|Sertão, rios e o amor por Diadorim. Muito fôlego.|
adriano|Memórias de Adriano|Marguerite Yourcenar|3|Tempo sobre o eu|6|Velhice e morte em linguagem lindíssima.|
ulysses|Ulysses|James Joyce|3|Repertório|6|Depois de toda a Woolf.|
ruina|Ruína e Ascensão|Leigh Bardugo|1|Fantasia|6|O fim da trilogia Sombra e Ossos.|p
grimorio|Grimório das Bruxas|Ronald Hutton|3|Repertório|6|A história real da bruxaria e da magia na Europa. Denso.|p
cegueira|Ensaio sobre a Cegueira|José Saramago|3|O olhar social|6|Uma epidemia de cegueira e o que sobra das pessoas quando a sociedade desmorona.|b
admiravel|Admirável Mundo Novo|Aldous Huxley|2|O olhar social|6|Vale a pena ser feliz sem ser livre?|b
laranja|Laranja Mecânica|Anthony Burgess|2|O lado escuro|6|Alguém forçado a ser bom é bom de verdade?|b
casmurro|Dom Casmurro|Machado de Assis|2|Amor e identidade|6|Capitu, ciúme e um narrador em quem não dá pra confiar.|b
klara|Klara e o Sol|Kazuo Ishiguro|2|Tempo sobre o eu|6|Uma amiga artificial observa uma família. Dá pra substituir uma pessoa?|b
algernon|Flores para Algernon|Daniel Keyes|2|Tragédia com ternura|6|Um homem fica genial depois de uma cirurgia. Inteligência traz felicidade?|b
chiang|História da Sua Vida e Outros Contos|Ted Chiang|3|Tempo sobre o eu|6|Contos sobre tempo, linguagem e livre-arbítrio.|b
sidarta|Sidarta|Hermann Hesse|1|Tempo sobre o eu|6|Curto e calmo: a busca de sentido de um jovem na Índia antiga.|b
sofia|O Mundo de Sofia|Jostein Gaarder|2|Repertório|6|Um romance que passa pela história da filosofia.|b
btk|BTK Profile: Máscara da Maldade|Roy Wenzl, Tim Potter, Hurst Laviana e Laura L. Kelly|2|O lado escuro|6|True crime sobre o assassino conhecido como BTK.|b
sexta13|Sexta-Feira 13: Arquivos de Crystal Lake|David Grove|1|O lado escuro|6|Os bastidores da franquia de terror.|b
maldicaomar|A Maldição do Mar|Shea Ernshaw|1|Fantasia|6|Uma cidade costeira, bruxas e afogamentos.|b
soltormenta|Sol e Tormenta|Leigh Bardugo|1|Fantasia|6|O segundo livro da trilogia Sombra e Ossos.|b
corcaiu|A Cor que Caiu do Céu e Outros Contos|H. P. Lovecraft|2|O lado escuro|6|Contos de horror cósmico.|b
sussurros|Sussurros da Escuridão e Outros Contos|H. P. Lovecraft|2|O lado escuro|6|Contos de horror cósmico.|b
dunwich|O Horror de Dunwich e Outros Contos|H. P. Lovecraft|2|O lado escuro|6|Contos de horror cósmico.|b
cthulhu|O Chamado de Cthulhu|H. P. Lovecraft|2|O lado escuro|6|O conto que fundou os Mitos de Cthulhu.|b
antigos|Os Grandes Antigos (O Panteão dos Mitos)|H. P. Lovecraft|2|O lado escuro|6|Os seres dos Mitos de Cthulhu.|b
exteriores|Deuses Exteriores e Deuses Anciãos (O Panteão dos Mitos)|H. P. Lovecraft|2|O lado escuro|6|Os deuses dos Mitos de Cthulhu.|b
servicais|Serviçais e Raças Independentes (O Panteão dos Mitos)|H. P. Lovecraft|2|O lado escuro|6|As criaturas dos Mitos de Cthulhu.|b
favlove|Histórias Favoritas (Terríveis Mestres)|H. P. Lovecraft|2|O lado escuro|6|Uma seleção dos contos de Lovecraft.|b
doyle|Histórias de Horror (Terríveis Mestres)|Arthur Conan Doyle|2|O lado escuro|6|O lado sombrio do criador de Sherlock Holmes.|b
poe|Histórias Primordiais (Terríveis Mestres)|Edgar Allan Poe|2|O lado escuro|6|Os contos de Poe, pai do conto de horror moderno.|b
cabomedo|Cabo do Medo|John D. MacDonald|1|O lado escuro|6|Um ex-presidiário persegue a família do homem que o mandou pra prisão.|b
parada|A Gente Se Vê na Parada|Vários autores (Abdi Nazemian, Arquelana, Ryane e outros)|1|Amor e identidade|6|Antologia de contos queer.|b
ficaentre|Fica Entre Nós|Sophie Gonzales e Cale Dietrich|1|Amor e identidade|6|Romance queer escrito a quatro mãos.|b
anticristo|O Anticristo|Friedrich Nietzsche|3|Repertório|6|Nietzsche contra o cristianismo, curto e explosivo.|b
contosclarice|Todos os Contos|Clarice Lispector|2|Tempo sobre o eu|6|Os contos reunidos da Clarice, pra ler aos pedaços.|b
cronicas|Todas as Crônicas|Clarice Lispector|1|Tempo sobre o eu|6|Crônicas curtas, uma por dia.|b
`;

const BASE={},ORDER0=[];
RAW.trim().split('\n').forEach((l,i)=>{const f=l.trim().split('|'),fl=f[7]||'',pre=fl[0]==='l';BASE[f[0]]={id:f[0],t:f[1],a:f[2],w:+f[3],fio:f[4],b:+f[5],why:f[6],p:fl==='p',pre,lib:fl==='b',pr:pre?(+fl.slice(1)||0):0,i,c:false};ORDER0.push(f[0])});
const NOCOVER=new Set(['engenho','albergue','enquanto','malibu','crematorio','amorobvio','grimorio','cartas']);
const BR=new Set(['quarto','estrangeiro','castelo','colina','lanterna','ivan','veronika','cmbyn','subsolo','tristeza']);
const B={};
const W={1:'leve',2:'médio',3:'denso'};
const BL=['Antes da trilha','Férias, dez/26 a fev/27','Semestre 1, mar a jun/27','Férias, jul/27','Semestre 2, ago a nov/27','Férias, dez/27 a fev/28','2028'];
const CURE=/^https:\/\/covers\.openlibrary\.org\/b\/id\/\d{1,12}-[SML]\.jpg$/;
const BLN=()=>S&&S.bl&&S.bl.length?S.bl:BL;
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
const DMIN='1900-01-01',ATRE=/^\d{4}-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/,okAt=v=>typeof v==='string'&&ATRE.test(v)&&v.slice(0,7)>='1900-01'&&v<=today();
const dayN=s=>{const[y,m,d]=s.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
const plural=(n,a,b)=>n+' '+(n===1?a:b);

/* ---------- Estado ----------
   Catálogo + livros que você adiciona (custom) + edições (ed). order[0] é o livro atual.
   pg: páginas por livro {c: onde está, t: total}. log: páginas lidas por dia. st: dia em que começou. notes: anotações. */
function cleanBook(x,base){
  x=obj(x);const t=str(x.t,160)||(base?base.t:'');if(!t)return null;
  return {t,a:typeof x.a==='string'?x.a.trim().slice(0,120):(base?base.a:''),w:int(x.w,1,3,base?base.w:2),fio:typeof x.fio==='string'?x.fio.trim().slice(0,40):(base?base.fio:''),b:int(x.b,0,119,base?base.b:1),why:typeof x.why==='string'?x.why.trim().slice(0,240):(base?base.why:''),cu:typeof x.cu==='string'&&CURE.test(x.cu)?x.cu:''};
}
function build(custom,ed){
  for(const k of Object.keys(B))delete B[k];
  ORDER0.forEach(id=>{B[id]={...BASE[id]}});
  Object.keys(ed).forEach(id=>{const e=ed[id];Object.assign(B[id],{t:e.t,a:e.a,w:e.w,fio:e.fio,why:e.why,cu:e.cu||''})});
  Object.keys(custom).forEach((id,n)=>{B[id]={id,...custom[id],p:false,i:1000+n,c:true}});
}
function fix(d){
  d=obj(d);
  /* v<4: estado criado pelas versões antigas (a sua conta). Nele os livros da trilha original que faltarem
     entram na trilha, como antes. A partir da v4, livro que não está em lugar nenhum fica na biblioteca. */
  const lg=own(d,'lg')?!!d.lg:(+d.v||0)<4;
  const bl=(Array.isArray(d.bl)?d.bl:[]).map(x=>str(x,40)).filter(Boolean).slice(0,120),nb=bl.length||BL.length;
  const custom={},ed={};
  for(const [id,x] of Object.entries(obj(d.custom)))if(/^c[a-z0-9]{4,24}$/.test(id)&&!own(BASE,id)){const c=cleanBook(x,null);if(c)custom[id]=c}
  for(const [id,x] of Object.entries(obj(d.ed)))if(own(BASE,id)){const c=cleanBook(x,BASE[id]);if(c)ed[id]=c}
  build(custom,ed);
  const seen=new Set(),ok=id=>typeof id==='string'&&own(B,id)&&!seen.has(id);
  const done=(Array.isArray(d.done)?d.done:[]).filter(x=>x&&ok(x.id)&&seen.add(x.id)).map(x=>({id:x.id,r:int(x.r,0,5,0),at:ATRE.test(str(x.at,10))?str(x.at,10):''}));
  const order=(Array.isArray(d.order)?d.order:[]).filter(id=>ok(id)&&seen.add(id));
  const nao=(Array.isArray(d.nao)?d.nao:[]).filter(id=>ok(id)&&seen.add(id));
  const gone=(Array.isArray(d.gone)?d.gone:[]).filter(id=>ok(id)&&seen.add(id));
  const blk={},paused={},cov={},pg={},log={},st={},notes={},re={};
  for(const [k,v] of Object.entries(obj(d.blk)))if(own(B,k))blk[k]=int(v,0,nb-1,Math.min(B[k].b,nb-1));
  if(lg){
    const bo=id=>own(blk,id)?blk[id]:B[id].b,preAdd=[];
    Object.keys(B).forEach(id=>{
      if(seen.has(id)||B[id].lib||B[id].c)return;
      if(B[id].pre){preAdd.push({id,r:B[id].pr,at:''});return}
      const min=Math.min(2,order.length);let at=-1;
      for(let i=order.length-1;i>=min;i--)if(bo(order[i])<=B[id].b){at=i+1;break}
      order.splice(at<0?(order.length?min:0):at,0,id);
    });
    done.unshift(...preAdd);
    if(!d.m1){const o=done.find(x=>x.id==='ondas');if(o&&!o.r)o.r=5}
  }
  for(const [k,v] of Object.entries(obj(d.paused)))if(own(B,k))paused[k]=!!v;
  for(const [k,v] of Object.entries(obj(d.re)))if(order.includes(k)){const o=obj(v);re[k]={r:int(o.r,0,5,0),at:str(o.at,10)}}
  for(const [k,v] of Object.entries(obj(d.cov)))if(own(B,k)&&typeof v==='string'&&/^\d{6,16}$/.test(v))cov[k]=v;
  for(const [k,v] of Object.entries(obj(d.pg)))if(own(B,k)){const o=obj(v);pg[k]={c:int(o.c,0,20000,0),t:int(o.t,0,20000,0)}}
  Object.entries(obj(d.log)).filter(([k])=>DRE.test(k)).sort().slice(-1500).forEach(([k,v])=>{log[k]=int(v,0,5000,0)});
  for(const [k,v] of Object.entries(obj(d.st)))if(own(B,k)&&DRE.test(v))st[k]=v;
  for(const [k,v] of Object.entries(obj(d.notes)))if(own(B,k)&&typeof v==='string'&&v.trim())notes[k]=v.slice(0,8000);
  const q=(Array.isArray(d.q)?d.q:[]).filter(x=>x&&own(B,x.id)&&typeof x.tx==='string'&&x.tx.trim()).slice(-1000).map(x=>({id:x.id,tx:x.tx.trim().slice(0,1200),pg:int(x.pg,0,20000,0),at:typeof x.at==='string'&&DRE.test(x.at)?x.at:''}));
  const ses=(Array.isArray(d.ses)?d.ses:[]).filter(x=>x&&own(B,x.id)&&DRE.test(String(x.d))).slice(-3000).map(x=>({id:x.id,d:x.d,s:int(x.s,1,86400,1),p:int(x.p,0,5000,0)}));
  const goal={};for(const [k,v] of Object.entries(obj(d.goal)))if(/^\d{4}$/.test(k)){const n=int(v,1,500,0);if(n)goal[k]=n}
  return {v:4,m1:true,q,ses,goal,lg,setup:lg||!!d.setup,pace:int(d.pace,0,12,0),ts:+d.ts||0,touched:!!d.touched,done,order,nao,gone,blk,bl,paused,re,cov,custom,ed,pg,log,st,notes};
}
const START=()=>({v:4,setup:false,done:[],order:[]});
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
const isPaused=id=>(own(S.paused,id)?S.paused[id]:!!(S.lg&&B[id].p));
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

/* ---------- Status de cada livro (v8) ----------
   lendo / relendo: o livro atual (order[0]). trilha: na fila. pausado: na fila e já começou.
   lido: na estante. nao: "não vou ler". lib: guardado na biblioteca, fora da trilha ("quero ler"). */
function status(id){
  const i=S.order.indexOf(id);
  if(i===0)return own(S.re,id)?'relendo':'lendo';
  if(i>0)return own(S.re,id)?'relendo':isPaused(id)?'pausado':'trilha';
  if(S.done.some(x=>x.id===id))return 'lido';
  if(S.nao.includes(id))return 'nao';
  return 'lib';
}
const STL={lendo:'Lendo',relendo:'Relendo',pausado:'Já começou',trilha:'Na trilha',lido:'Lido',nao:'Não vou ler',lib:'Fora da trilha'};
const inTrailDone=x=>S.lg?!B[x.id].pre:!!x.at;
function lastBlock(){return S.order.length?blockOf(S.order[S.order.length-1]):(S.bl.length?S.bl.length-1:1)}
/* tira o livro de onde estiver (sem salvar) */
function detach(id){
  S.order=S.order.filter(x=>x!==id);S.nao=S.nao.filter(x=>x!==id);S.gone=S.gone.filter(x=>x!==id);
  const d=S.done.find(x=>x.id===id);S.done=S.done.filter(x=>x.id!==id);return d;
}
/* pôr na trilha: 'now' (ler agora), 'next' (a seguir) ou 'fit' (no fim, encaixado pelo peso) */
function toTrail(id,where){
  keep();const d=detach(id);delete S.re[id];
  if(d)S.re[id]={r:d.r,at:d.at};
  const cur=S.order[0];
  if(where==='now'){S.order.unshift(id);if(cur&&!own(S.re,cur))S.paused[cur]=true;if(S.order[1])setBlock(id,blockOf(S.order[1]))}
  else if(where==='next'&&S.order.length){S.order.splice(1,0,id);setBlock(id,blockOf(S.order[0]));rebalance(2)}
  else{const lb=lastBlock();setBlock(id,lb);S.order.push(id);rebalance(Math.min(2,S.order.length))}
  save();
  const i=S.order.indexOf(id),t=B[id].t;
  toast(d?(i===0?'Relendo '+t+'.':t+' vai ser relido, na posição '+(i+1)+'.'):(i===0?'Agora você está lendo '+t+'.'+(cur?' '+B[cur].t+' ficou pausado.':''):i===1?t+' é o próximo.':t+' entrou na trilha, na posição '+(i+1)+'.'),true);
}
function toLib(id){keep();detach(id);delete S.re[id];if(S.lg&&!B[id].lib&&!S.gone.includes(id))S.gone.push(id);save();toast(B[id].t+' voltou pra biblioteca.',true)}
function notRead(id){keep();detach(id);delete S.re[id];S.nao.push(id);save();toast(B[id].t+' foi pra "não vou ler".',true)}
function markRead(id,r,at){
  keep();const inOrder=S.order.includes(id),old=S.re[id];detach(id);delete S.re[id];delete S.paused[id];
  if(!r&&old&&old.r)r=old.r;
  const when=at===undefined?(inOrder?today():''):(okAt(at)?at:'');
  S.done.push({id,r:r||0,at:when});
  if(inOrder){if(S.pg[id]&&S.pg[id].t)S.pg[id].c=S.pg[id].t;if(when===today()&&!own(S.log,today()))S.log[today()]=0}
  save();toast(B[id].t+(inOrder?' concluído.':' foi pra estante.')+(r?' '+'★'.repeat(r):''),true);
}

/* ---------- Montar a trilha ----------
   Ordena os livros escolhidos com a mesma regra da maré (cansaço, nunca dois densos seguidos,
   variar autor e tema) e divide em meses pelo ritmo: leve conta 0,7 livro, médio 1, denso 1,5. */
const MES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
function montar(ids,pace){
  const read=new Set(doneIds()),cur=S.order[0]&&ids.includes(S.order[0])?S.order[0]:null;
  const pool=[...new Set(ids)].filter(id=>own(B,id)&&id!==cur&&!read.has(id));
  const out=cur?[cur]:[];let f=fat(doneIds().concat(out)),prev=cur?B[cur]:null;
  while(pool.length){
    let best=0,bs=Infinity;
    pool.forEach((id,i)=>{const s=pen(B[id],f,prev)-(isPaused(id)?.5:0)+i*.01;if(s<bs){bs=s;best=i}});
    const id=pool.splice(best,1)[0];out.push(id);prev=B[id];f=f*DEC+prev.w;
  }
  const d=new Date();let m=d.getMonth(),y=d.getFullYear(),load=0;const names=[MES[m]+' de '+y],blk={};
  out.forEach(id=>{const c=[0,.7,1,1.5][B[id].w];if(load>0&&load+c>pace+.2&&names.length<119){m++;if(m>11){m=0;y++}names.push(MES[m]+' de '+y);load=0}load+=c;blk[id]=names.length-1});
  for(const id of out){S.nao=S.nao.filter(x=>x!==id);S.gone=S.gone.filter(x=>x!==id)}
  for(const id of S.order)if(!out.includes(id)&&!B[id].lib&&S.lg&&!S.gone.includes(id))S.gone.push(id);
  S.order=out;S.bl=names;S.blk=blk;S.pace=pace;
}
function usarPronta(){
  const read=new Set(doneIds());
  S.order=ORDER0.filter(id=>!BASE[id].pre&&!BASE[id].lib&&!read.has(id)&&!S.nao.includes(id));
  S.bl=[];S.blk={};S.pace=0;S.gone=[];
}

/* ---------- Primeira entrada e "o que já li" ----------
   Passos: inicio (montar ou pronta) > lidos > quero (só ao montar) > ritmo (só ao montar). */
let ONB=null;
function catalogIds(){
  const rank=id=>B[id].lib?2:B[id].pre?1:0;
  return Object.keys(B).sort((a,b)=>rank(a)-rank(b)||(B[a].c?1:0)-(B[b].c?1:0)||B[a].i-B[b].i);
}
function openOnb(step,opts){
  ONB=Object.assign({step:step||'inicio',mode:'',lidos:new Set(doneIds()),dates:new Map(S.done.map(x=>[x.id,x.at||''])),quero:new Set(S.order),pace:S.pace||2,q:''},opts||{});
  if(ONB.step==='lidos'&&ONB.only)ONB.mode='review';
  if(ONB.step==='inicio'&&!ONB.fresh){const d=onbDraftGet();if(d)Object.assign(ONB,d,{resumed:true})}
  onbRender();
}
function onbPick(set,ids,title,sub,next,back,dates){
  const q=norm(ONB.q),L=ids.filter(id=>!q||norm(B[id].t+' '+B[id].a).includes(q));
  return `<p class="eyebrow">${esc(sub)}</p><h3>${esc(title)}</h3>
<input class="search" id="oq" type="search" placeholder="Buscar título ou autor" aria-label="Buscar" value="${esc(ONB.q)}" style="margin-top:12px">
<ol class="pickg" id="og">${L.map(id=>`<li><button class="pick" data-act="onb-t" data-id="${id}" aria-pressed="${set.has(id)}">${cover(id,'cv-f')}<b>${esc(B[id].t)}</b><small>${esc(B[id].a)}</small></button>${dates&&set.has(id)?onbChip(id):''}</li>`).join('')||'<li class="mute">Nada encontrado.</li>'}</ol>
<div class="sticky"><span class="mute" id="ocnt" style="margin:0">${set.size} marcados</span><span style="display:flex;gap:8px">${back?`<button class="ghost" data-act="onb-go" data-s="${back}">Voltar</button>`:''}<button class="pri" data-act="onb-go" data-s="${next}">${next==='fim'?(ONB&&ONB.mode==='review'?'Pronto':'Salvar'):'Continuar'}</button></span></div>`;
}
function onbRender(){
  const o=ONB,cloud=Nuvem.configured&&Nuvem.logged();let h='';
  if(o.step==='inicio'){
    const n=ORDER0.filter(id=>!BASE[id].pre&&!BASE[id].lib).length;
    h=`<p class="eyebrow">${o.reset?'Recomeçar':'Bem-vindo'}</p><h3>Como você quer montar sua trilha?</h3>
<button class="optc" data-act="onb-mode" data-v="montar"><b>Montar a minha</b><span>Você escolhe os livros e diz quantos lê por mês. Eu organizo a ordem, alternando leves e densos, e divido em meses.</span></button>
<button class="optc" data-act="onb-mode" data-v="pronta"><b>Usar a trilha pronta</b><span>${n} livros a partir de As Ondas, já em ordem e divididos em blocos de férias e semestres.</span></button>
<p class="hint" style="margin-top:14px">Antes, vou te perguntar quais livros você já leu. Dá pra mudar tudo depois.</p>
<div class="links">${!o.reset&&cloud?'<button class="lnk" data-act="importar">Tenho um backup</button>':''}${o.reset?'<button class="lnk" data-act="close">Cancelar</button>':''}</div>`;
  }else if(o.step==='lidos'){
    h=onbPick(o.lidos,onbLidosIds(o),'Quais desses você já leu?','Toque nas capas',o.mode==='montar'?'quero':'fim',o.mode==='review'?'':'inicio',o.dates).replace('<ol class="pickg"',onbFilters(o)+'<p class="hint" style="margin:6px 0 0">'+(o.mode==='review'?'Toque na capa de um livro que você leu: ele vai pra estante e já pergunta o mês. Tudo fica salvo na hora.':'Toque na capa de um livro que você leu e diga o mês em que terminou. Não lembra? É só pular.')+'</p><ol class="pickg"');
  }else if(o.step==='quero'){
    const ids=catalogIds().filter(id=>!o.lidos.has(id));
    h=onbPick(o.quero,ids,'O que você quer ler?','Escolha à vontade','ritmo','lidos').replace('<ol class="pickg"',`<p class="hint" style="margin:6px 0 0">Não achou? Escreva aqui:</p><form class="onbadd" id="onbadd"><input class="num" name="t" maxlength="160" placeholder="Título" aria-label="Título do livro" enterkeyhint="next"><input class="num" name="a" maxlength="120" placeholder="Autor" aria-label="Autor" enterkeyhint="done"><button class="sec sm" style="background:var(--card)">Pôr</button></form><ol class="pickg"`);
  }else if(o.step==='ritmo'){
    h=`<p class="eyebrow">Último passo</p><h3>Quantos livros você lê por mês?</h3><p class="mute">Conta o ritmo de verdade, não o ideal. Livro denso conta como um e meio; leve, como menos de um.</p>
<div class="seg" style="margin-top:18px">${[1,2,3,4,5,6].map(k=>`<label><input type="radio" name="pace" value="${k}"${k===o.pace?' checked':''}><span>${k===6?'6+':k}</span></label>`).join('')}</div>
<p class="meta" id="oprev">${esc(onbPrev())}</p>
<div class="sticky"><span></span><span style="display:flex;gap:8px"><button class="ghost" data-act="onb-go" data-s="quero">Voltar</button><button class="pri" data-act="onb-go" data-s="fim">Montar trilha</button></span></div>`;
  }
  const keepQ=document.activeElement&&document.activeElement.id==='oq';
  if(o.resumed&&o.step!=='inicio')h='<p class="resume">Continuando de onde você parou. <button class="lnk" data-act="onb-fresh">Começar do zero</button></p>'+h;
  modal(h,{type:'onb',tall:o.step!=='inicio'});
  if(keepQ){const i=$('#oq');i.focus();i.setSelectionRange(i.value.length,i.value.length)}
}
function onbPrev(){
  const n=[...ONB.quero].filter(id=>!ONB.lidos.has(id)).length;
  if(!n)return 'Nenhum livro escolhido ainda.';
  const w=[...ONB.quero].filter(id=>!ONB.lidos.has(id)).reduce((a,id)=>a+[0,.7,1,1.5][B[id].w],0),meses=Math.max(1,Math.ceil(w/ONB.pace));
  return plural(n,'livro','livros')+', mais ou menos '+plural(meses,'mês','meses')+' de leitura.';
}
function onbFinish(){
  const o=ONB;keep();
  const old=new Map(S.done.map(x=>[x.id,x]));
  const lidos=[...o.lidos].filter(id=>own(B,id));
  /* desmarcados voltam pra biblioteca; marcados saem da trilha e vão pra estante */
  S.done=S.done.filter(x=>o.lidos.has(x.id)).concat(lidos.filter(id=>!old.has(id)).map(id=>({id,r:0,at:''})));
  for(const x of S.done)if(o.dates.has(x.id)){const v=o.dates.get(x.id);x.at=okAt(v)?v:''}
  for(const id of lidos){S.order=S.order.filter(x=>x!==id);S.nao=S.nao.filter(x=>x!==id);delete S.re[id]}
  if(o.mode==='pronta')usarPronta();
  else if(o.mode==='montar')montar([...o.quero].filter(id=>!o.lidos.has(id)),o.pace);
  S.setup=true;ONB=null;onbDraftDrop();closeM();save();setTab(o.mode==='review'?'estante':'agora');
  toast(o.mode==='review'?'Estante atualizada.':S.order.length?'Trilha pronta: '+plural(S.order.length,'livro','livros')+'.':'Estante salva. Adicione livros pra montar a trilha.',true);
}
function onbAct(a,el){
  const o=ONB;if(!o)return;
  if(a==='onb-mode'){o.mode=el.dataset.v;o.step='lidos';o.q='';onbDraft();onbRender();return}
  if(a==='onb-fresh'){onbDraftDrop();openOnb('inicio',{reset:o.reset,fresh:true});return}
  if(a==='onb-t'){
    const id=el.dataset.id;
    if(o.step==='lidos'){if(!o.lidos.has(id))onbMark(id,true,el);const ch=el.parentNode.querySelector('.dchip');if(ch)mpOpen(ch,{grid:true});return}
    const set=o.quero;if(set.has(id))set.delete(id);else set.add(id);
    el.setAttribute('aria-pressed',String(set.has(id)));onbDraft();const c=$('#ocnt');if(c)c.textContent=set.size+' marcados';return;
  }
  if(a==='onb-f'){o.f=el.dataset.v;onbRender();$('#mbody').scrollTop=0;return}
  if(a==='onb-go'){const s=el.dataset.s;if(s==='fim'){onbFinish();return}o.step=s;o.q='';onbDraft();onbRender();$('#mbody').scrollTop=0}
}

/* ---------- Sprint 1: busca na Open Library ----------
   Só o texto da busca sai do aparelho (sem conta, sem cookies, sem referer). Capas ficam como link
   pro covers.openlibrary.org; a capa enviada por você continua tendo prioridade. */
const olCover=(c,s)=>'https://covers.openlibrary.org/b/id/'+c+'-'+s+'.jpg';
let OLC=null,OLT=null;
async function olSearch(q){
  if(OLC)OLC.abort();OLC=new AbortController();
  const u='https://openlibrary.org/search.json?q='+encodeURIComponent(q.slice(0,120))+'&fields=title,author_name,cover_i,number_of_pages_median,first_publish_year&limit=8';
  const r=await fetch(u,{signal:OLC.signal,credentials:'omit',referrerPolicy:'no-referrer',mode:'cors'});
  if(!r.ok)throw new Error('ol '+r.status);
  const j=await r.json();
  return (Array.isArray(j&&j.docs)?j.docs:[]).map(d=>({t:str(d.title,160),a:Array.isArray(d.author_name)?str(d.author_name.slice(0,3).join(', '),120):'',c:Number.isInteger(d.cover_i)&&d.cover_i>0&&d.cover_i<1e12?d.cover_i:0,p:int(d.number_of_pages_median,1,20000,0),y:int(d.first_publish_year,1,3000,0)})).filter(x=>x.t);
}
const olRow=(x,k,act)=>`<li><button type="button" class="olb" data-act="${act}" data-k="${k}">${x.c?`<span class="cv cv-s"><img src="${olCover(x.c,'S')}" alt="" loading="lazy" referrerpolicy="no-referrer"></span>`:`<span class="cv cv-s">${fb({t:x.t,a:x.a,w:2})}</span>`}<span class="tt"><b>${esc(x.t)}</b><small>${esc([x.a,x.y||'',x.p?x.p+' páginas':''].filter(Boolean).join(' · '))}</small></span></button></li>`;
function olForm(){
  const f=$('#bf');if(!f||!M||M.id||M.olLock)return;
  const t=f.elements.namedItem('t').value.trim(),box=$('#olr');
  clearTimeout(OLT);
  if(t.length<3){box.hidden=true;return}
  OLT=setTimeout(async()=>{
    box.hidden=false;box.innerHTML='<li class="hint">Procurando na Open Library...</li>';
    try{
      const R=await olSearch(t+' '+f.elements.namedItem('a').value.trim());
      if(!M||M.type!=='form'||!$('#olr'))return;
      M.ol=R;
      box.innerHTML=R.length?R.map((x,k)=>olRow(x,k,'ol-pick')).join('')+'<li class="hint olsrc">Sugestões da Open Library. Se nenhuma servir, é só continuar digitando.</li>':'<li class="hint">Nada encontrado. Pode preencher à mão.</li>';
    }catch(e){if(e.name!=='AbortError'&&$('#olr'))box.innerHTML='<li class="hint">Sem conexão com a Open Library. Pode preencher à mão.</li>'}
  },450);
}
function olPick(k){
  const x=M&&M.ol&&M.ol[k],f=$('#bf');if(!x||!f)return;
  M.olLock=true;f.elements.namedItem('t').value=x.t;if(x.a)f.elements.namedItem('a').value=x.a;
  M.cu=x.c?olCover(x.c,'L'):'';M.pages=x.p||0;$('#olr').hidden=true;
  const fl=f.elements.namedItem('cv');if(fl)fl.value='';
  formPreview();
  $('#fcvn').textContent=x.c?'Capa da Open Library'+(x.p?' · '+x.p+' páginas':''):'Sem capa na Open Library: o app desenha uma.';
  setTimeout(()=>{if(M)M.olLock=false},600);
}
async function olCoverSearch(id){
  const b=B[id];
  modal(`<h3>Buscar capa</h3><p class="mute">${esc(b.t)}${b.a?', '+esc(b.a):''}</p><ol class="olg" id="olg"><li class="hint">Procurando na Open Library...</li></ol><div class="links"><button class="lnk" data-act="book" data-id="${id}">Voltar</button></div>`,{type:'olc',id});
  try{
    const R=(await olSearch(b.t+' '+(b.a||''))).filter(x=>x.c);
    if(!M||M.type!=='olc'||M.id!==id)return;
    M.ol=R;
    $('#olg').innerHTML=R.length?R.map((x,k)=>`<li><button class="pick" data-act="olc-pick" data-k="${k}"><span class="cv cv-f"><img src="${olCover(x.c,'M')}" alt="" loading="lazy" referrerpolicy="no-referrer"></span><small>${esc([x.y||'',x.p?x.p+' p.':''].filter(Boolean).join(' · '))}</small></button></li>`).join(''):'<li class="hint">Nenhuma capa encontrada. Dá pra enviar uma foto pelo "Trocar capa".</li>';
  }catch(e){const g=$('#olg');if(g)g.innerHTML='<li class="hint">Sem conexão com a Open Library agora.</li>'}
}
function setCu(id,url){
  if(!own(B,id)||(url&&!CURE.test(url)))return;keep();
  if(B[id].c){if(url)S.custom[id].cu=url;else delete S.custom[id].cu}
  else{const e=S.ed[id]||{t:BASE[id].t,a:BASE[id].a,w:BASE[id].w,fio:BASE[id].fio,why:BASE[id].why};if(url)e.cu=url;else delete e.cu;const b=BASE[id];if(!e.cu&&b.t===e.t&&b.a===e.a&&b.w===e.w&&b.fio===e.fio&&b.why===e.why)delete S.ed[id];else S.ed[id]=e}
  if(url&&own(S.cov,id)){delete S.cov[id];if(own(LC,id)){delete LC[id];storeLC()}fila({op:'del',id})}
  delete COL[id];build(S.custom,S.ed);save();
}

/* atalhos do ícone do app (manifest shortcuts): ?acao=pagina ou ?acao=adicionar */
let ACAO=new URLSearchParams(location.search).get('acao');
if(ACAO){try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}}
function runAcao(){
  if(!ACAO||!$('#gate').hidden||!$('#m').hidden)return;
  const a=ACAO;ACAO=null;
  if(a==='pagina'&&S.order[0]){setTab('agora');openPage(S.order[0])}
  else if(a==='adicionar')openForm(null);
}

/* ---------- Sprint 2: trechos ---------- */
function quotesOf(id){return S.q.map((x,i)=>[x,i]).filter(([x])=>x.id===id).reverse()}
function quoteHtml(x,i,withBook){
  return `<li class="qt"><blockquote>${esc(x.tx)}</blockquote><div class="qm">${withBook?`<button class="lnk" data-act="book" data-id="${x.id}">${esc(B[x.id].t)}</button>`:''}<small>${[x.pg?'p. '+x.pg:'',x.at?fmt(x.at):''].filter(Boolean).join(' · ')}</small>${withBook?'':`<button class="lnk" data-act="q-del" data-i="${i}" aria-label="Apagar trecho">Apagar</button>`}</div></li>`;
}
function openQuote(id){
  const p=S.pg[id],pg=S.order[0]===id&&p&&p.c?p.c:'';
  modal(`<h3>Guardar um trecho</h3><p class="mute">${esc(B[id].t)}</p><form id="qf" class="form" data-id="${id}" novalidate><label class="fl"><span>Trecho</span><textarea name="tx" rows="5" maxlength="1200" placeholder="Copie aqui a frase que ficou"></textarea></label><label class="fl" style="max-width:160px"><span>Página <span class="opt">(opcional)</span></span><input name="pg" type="number" inputmode="numeric" min="1" max="20000" value="${pg}"></label><p class="err" id="qerr" role="alert"></p><div class="acts"><button class="pri" type="submit">Guardar</button><button type="button" class="ghost" data-act="book" data-id="${id}">Cancelar</button></div></form>`,{type:'quote',id});
}
function addQuote(id,tx,pg){keep();S.q.push({id,tx,pg,at:today()});if(S.q.length>1000)S.q=S.q.slice(-1000);save();openBook(id);toast('Trecho guardado.',true)}
function delQuote(i){const x=S.q[i];if(!x)return;keep();S.q.splice(i,1);save();toast('Trecho apagado.',true)}
function renderQday(){
  const el=$('#qday'),Q=S.q.filter(x=>own(B,x.id));
  if(!Q.length){el.hidden=true;return}
  const x=Q[hsh(today())%Q.length];el.hidden=false;
  el.innerHTML=`<p class="eyebrow">Um trecho seu</p><blockquote class="big-q">${esc(x.tx)}</blockquote><p class="meta"><button class="lnk" data-act="book" data-id="${x.id}">${esc(B[x.id].t)}</button>${x.pg?' · p. '+x.pg:''}</p>`;
}
function renderQuotes(){
  const Q=S.q.map((x,i)=>[x,i]).filter(([x])=>own(B,x.id)).reverse().slice(0,30);
  $('#qts').innerHTML=`<h2 style="font-size:22px">Trechos guardados</h2>${Q.length?`<ul class="qts">${Q.map(([x,i])=>quoteHtml(x,i,true)).join('')}</ul>`:'<p class="mute">Nenhum ainda. Na ficha de qualquer livro, toque em "Guardar um trecho".</p>'}`;
}

/* ---------- Sprint 3: cronômetro ---------- */
let TMI=null;
const mmss=s=>{s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
const hm=s=>{const m=Math.round(s/60);return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+(m%60)+' min':'')};
function running(){const r=obj(UI.run);return own(B,r.id||'')&&+r.t0>0?r:null}
function tmrTick(){const r=running(),v=$('#tmrv');if(r&&v)v.textContent=mmss((Date.now()-r.t0)/1000)}
function tmrStart(id){UI.run={id,t0:Date.now()};storeUI();renderNow();clearInterval(TMI);TMI=setInterval(tmrTick,1000)}
function tmrStop(){
  const r=running();if(!r)return;const s=Math.round((Date.now()-r.t0)/1000),p=S.pg[r.id]||{c:0,t:0};
  modal(`<h3>Parou de ler?</h3><p class="mute">${esc(B[r.id].t)} · ${hm(s)} de leitura</p><form id="tmrf" class="form" data-id="${r.id}" data-s="${s}" novalidate><label class="fl" style="max-width:200px"><span>Em que página você parou?</span><input name="c" type="number" inputmode="numeric" min="0" max="20000" value="${p.c||''}"></label><div class="acts"><button class="pri" type="submit">Salvar</button><button type="button" class="ghost" data-act="tmr-drop">Descartar o tempo</button><button type="button" class="ghost" data-act="close">Continuar lendo</button></div></form>`,{type:'tmr'});
}
function tmrSave(id,s,c){
  UI.run=null;storeUI();clearInterval(TMI);
  const p=S.pg[id]||{c:0,t:0},d=Math.max(0,c-p.c);
  if(s>=30)S.ses.push({id,d:today(),s:Math.min(s,86400),p:d});
  if(S.ses.length>3000)S.ses=S.ses.slice(-3000);
  if(!own(S.log,today()))S.log[today()]=S.log[today()]||0;
  setPage(id,c);
  toast(hm(s)+' de leitura'+(d?', '+plural(d,'página','páginas'):'')+'.');
}
function pace(id){/* páginas por hora neste livro, pelos registros do cronômetro */
  const L=S.ses.filter(x=>x.id===id&&x.p>0),s=L.reduce((a,x)=>a+x.s,0),p=L.reduce((a,x)=>a+x.p,0);
  return s>=600&&p?p/(s/3600):0;
}
const timeOn=id=>S.ses.filter(x=>x.id===id).reduce((a,x)=>a+x.s,0);

/* ---------- Sprint 4: meta do ano e retrospectiva ---------- */
const YR=()=>today().slice(0,4);
function yearStats(y){
  const books=S.done.filter(x=>x.at&&x.at.startsWith(y)),days=Object.keys(S.log).filter(k=>k.startsWith(y)).sort();
  const pages=days.reduce((a,k)=>a+(S.log[k]||0),0),secs=S.ses.filter(x=>x.d.startsWith(y)).reduce((a,x)=>a+x.s,0);
  let best=0,run=0,prev=null;for(const d of days){const n=dayN(d);run=prev!==null&&n===prev+1?run+1:1;best=Math.max(best,run);prev=n}
  const five=books.filter(x=>x.r===5).map(x=>x.id),top=books.slice().sort((a,b)=>b.r-a.r)[0];
  const au={};books.forEach(x=>{const a=B[x.id].a;if(a)au[a]=(au[a]||0)+1});const ta=Object.entries(au).sort((a,b)=>b[1]-a[1])[0];
  const longest=books.map(x=>[x.id,(S.pg[x.id]||{}).t||0]).sort((a,b)=>b[1]-a[1])[0];
  return {y,books,n:books.length,pages,days:days.length,best,secs,five,top:top&&top.r?top.id:'',author:ta&&ta[1]>1?ta[0]:'',longest:longest&&longest[1]?longest:null,quotes:S.q.filter(x=>x.at.startsWith(y)).length};
}
function renderMeta(){
  const y=YR(),g=S.goal[y]||0,st=yearStats(y),el=$('#meta');
  const doy=dayN(today())-dayN(y+'-01-01')+1,exp=g?g*doy/365:0;
  const line=!g?'Defina quantos livros quer terminar este ano.':st.n>=g?'Meta batida! '+(st.n>g?plural(st.n-g,'livro','livros')+' além.':''):st.n>=Math.floor(exp)?'No ritmo, ou à frente dele.':'Um pouco atrás do ritmo: faltam '+plural(g-st.n,'livro','livros')+'.';
  el.innerHTML=`<div class="h2row"><h2 style="font-size:22px">Meta de ${y}</h2><button class="lnk" data-act="goal">${g?'Mudar':'Definir meta'}</button></div>${g?`<div class="gbar" role="img" aria-label="${st.n} de ${g} livros"><i style="width:${Math.min(100,st.n/g*100)}%"></i>${exp<g?`<u style="left:${Math.min(100,exp/g*100)}%"></u>`:''}</div><p class="meta"><b style="color:var(--ink)">${st.n} de ${g} livros</b> · ${esc(line)}</p>`:`<p class="mute">${esc(line)}</p>`}${(()=>{const ys=retroYears();return ys.length?`<div class="acts"><button class="sec sm" data-act="retro">${ys.includes(y)?'Ver a retrospectiva de '+y:'Ver a retrospectiva de '+ys[0]}</button><button class="sec sm" data-act="retro-mes">Do mês</button></div>`:''})()}`;
}
function openGoal(){
  const y=YR(),g=S.goal[y]||'';
  modal(`<h3>Meta de ${y}</h3><p class="mute">Quantos livros você quer terminar este ano? Contam os livros com data de término neste ano. Dá pra pôr a data na ficha de cada livro lido.</p><form id="gf" class="form" novalidate><label class="fl" style="max-width:200px"><span>Livros</span><input name="g" type="number" inputmode="numeric" min="1" max="500" value="${g}"></label><div class="acts"><button class="pri" type="submit">Salvar</button>${g?'<button type="button" class="ghost" data-act="goal-off">Tirar a meta</button>':''}<button type="button" class="ghost" data-act="close">Cancelar</button></div></form>`,{type:'goal'});
}


/* ---------- v11: mês e ano de término ----------
   Quem marca um livro antigo raramente lembra o dia: o seletor pede só mês e ano ("2025-03").
   Livros concluídos no app continuam com o dia ("2026-12-11"). Os dois formatos valem em todo lugar. */
const MESC=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const fmtAt=v=>!v?'':v.length===7?MESC[+v.slice(5,7)-1]+'/'+v.slice(0,4):fmt(v);
const fmtAtL=v=>!v?'':v.length===7?MES[+v.slice(5,7)-1].toLowerCase()+' de '+v.slice(0,4):fmt(v);
function dchip(v,k,ph,id,lbl){
  return `<button type="button" class="dchip${v?' on':''}" data-act="mp-open" data-k="${k}" data-b="${esc(id||'')}" data-v="${esc(v||'')}" data-ph="${esc(ph)}" data-t="${esc(lbl||'')}" aria-label="Quando terminou${lbl?' '+esc(lbl):''}: ${v?esc(fmtAtL(v)):'sem data'}">${v?esc(fmtAt(v)):esc(ph)}</button>`;
}
const onbChip=id=>dchip(ONB&&ONB.dates.get(id)||'','onb','+ mês e ano',id,B[id].t);
function setDoneAt(id,v,quiet){
  const d=S.done.find(x=>x.id===id);if(!d||(d.at||'')===v)return;
  d.at=v;save();
  const e=$('#bst');if(e&&M&&M.type==='book'&&M.id===id)e.textContent=v?'Lido em '+fmtAtL(v):'Lido';
  if(!quiet)toast(v?'Salvo: '+fmtAtL(v)+'.':'Data tirada.');
}
/* seletor de mês e ano (painel por cima de tudo, inclusive da janela aberta) */
let MP=null;
function mpOpen(chip,opt){
  opt=opt||{};const v=chip.dataset.v||'',ty=+today().slice(0,4);
  MP={chip,v,grid:!!opt.grid,y:v?+v.slice(0,4):(LASTY||ty)};
  let p=$('#mp');
  if(!p){p=document.createElement('div');p.id='mp';p.className='mp';document.body.appendChild(p)}
  const ys=[];for(let y=ty;y>=1900;y--)ys.push(`<option value="${y}">${y}</option>`);
  p.innerHTML=`<div class="mpbg" data-act="mp-x"></div><div class="mpc" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="mph"><p class="eyebrow">Quando você terminou?</p><h3 id="mph">${esc(chip.dataset.t||'Este livro')}</h3><div class="mpy"><button type="button" class="mpa" data-act="mp-y" data-d="-1" aria-label="Ano anterior">‹</button><select id="mpys" aria-label="Ano">${ys.join('')}</select><button type="button" class="mpa" data-act="mp-y" data-d="1" aria-label="Próximo ano">›</button></div><div class="mpg">${MESC.map((m,k)=>`<button type="button" data-act="mp-m" data-m="${k+1}">${m}</button>`).join('')}</div><div class="acts">${MP.grid?`<button type="button" class="ghost" data-act="mp-x">${v?'Manter':'Não lembro'}</button>${v?'<button type="button" class="ghost" data-act="mp-clear">Tirar a data</button>':''}<button type="button" class="lnk mpun" data-act="mp-unmark">Não li, desmarcar</button>`:`<button type="button" class="ghost" data-act="mp-clear"${v?'':' hidden'}>Tirar a data</button><button type="button" class="ghost" data-act="mp-x">Cancelar</button>`}</div></div>`;
  p.hidden=false;mpSync();
  const f=p.querySelector('.mpg [aria-pressed=true]')||p.querySelector('.mpc');f.focus({preventScroll:true});
}
function mpSync(){
  if(!MP)return;
  const ty=+today().slice(0,4),tm=+today().slice(5,7),cur=MP.v.slice(0,7);
  MP.y=Math.min(ty,Math.max(1900,MP.y));$('#mpys').value=String(MP.y);
  $$('#mp .mpa').forEach(b=>{b.disabled=+b.dataset.d<0?MP.y<=1900:MP.y>=ty});
  $$('#mp .mpg button').forEach(b=>{const m=+b.dataset.m,ym=MP.y+'-'+String(m).padStart(2,'0');b.dataset.v=ym;b.disabled=MP.y===ty&&m>tm;b.setAttribute('aria-pressed',String(ym===cur));b.setAttribute('aria-label',MES[m-1]+' de '+MP.y)});
}
function mpClose(){
  const p=$('#mp');if(p)p.hidden=true;
  const c=MP&&MP.chip;MP=null;
  if(c&&document.contains(c))c.focus({preventScroll:true});
}
function mpSet(v){
  if(!MP)return;
  const c=MP.chip,old=MP.v;
  if(v&&old&&old.slice(0,7)===v)v=old; /* mesmo mês: mantém o dia, se tinha */
  if(v&&!okAt(v))return;
  if(v)LASTY=+v.slice(0,4);
  c.dataset.v=v;c.classList.toggle('on',!!v);c.textContent=v?fmtAt(v):c.dataset.ph;
  c.setAttribute('aria-label','Quando terminou'+(c.dataset.t?' '+c.dataset.t:'')+': '+(v?fmtAtL(v):'sem data'));
  const k=c.dataset.k,id=c.dataset.b;
  mpClose();
  if(k==='onb'&&ONB&&own(B,id))onbDate(id,v);
  else if(k==='book'&&own(B,id))setDoneAt(id,v);
}
document.addEventListener('change',e=>{if(e.target.id==='mpys'&&MP){MP.y=+e.target.value;mpSync()}});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&MP){e.stopImmediatePropagation();e.preventDefault();mpClose()}},true);
function mpAct(a,el){
  if(a==='mp-open')mpOpen(el);
  else if(a==='mp-x')mpClose();
  else if(a==='mp-y'&&MP){MP.y+=+el.dataset.d;mpSync()}
  else if(a==='mp-m'&&!el.disabled)mpSet(el.dataset.v);
  else if(a==='mp-clear')mpSet('');
  else if(a==='mp-unmark'&&MP&&ONB){const id=MP.chip.dataset.b,btn=$(`#og [data-act=onb-t][data-id="${id}"]`);MP.chip=null;mpClose();if(own(B,id))onbMark(id,false,btn);if(btn)btn.focus({preventScroll:true})}
}

/* ---------- v11: nada do "o que já li" se perde ----------
   Em "Marcar o que já li" (estante), cada toque e cada data já vão pro estado e sincronizam.
   Na primeira montagem da trilha, o andamento fica num rascunho neste aparelho até concluir. */
const DKEY='trilha-rascunho-v1';
function onbDate(id,v){
  ONB.dates.set(id,v);
  if(ONB.mode==='review'&&S.done.some(x=>x.id===id))setDoneAt(id,v,true);
  onbDraft();
}
function reviewApply(id,on){
  const i=S.done.findIndex(x=>x.id===id);
  if(on&&i<0){
    const old=ONB.removed&&ONB.removed[id],v=ONB.dates.get(id)||'';
    S.done.push(old?Object.assign({},old,{at:okAt(v)?v:old.at||''}):{id,r:0,at:okAt(v)?v:''});
    S.order=S.order.filter(x=>x!==id);S.nao=S.nao.filter(x=>x!==id);delete S.re[id];delete S.paused[id];
  }else if(!on&&i>=0){(ONB.removed=ONB.removed||{})[id]=S.done[i];S.done.splice(i,1)}
  else return;
  save();
}
function onbDraft(){
  if(!ONB||ONB.mode==='review'||!ONB.mode)return;
  try{localStorage.setItem(DKEY,JSON.stringify({mode:ONB.mode,step:ONB.step,lidos:[...ONB.lidos],dates:[...ONB.dates].filter(([,v])=>v),quero:[...ONB.quero],pace:ONB.pace,t:Date.now()}))}catch(e){}
}
function onbDraftGet(){
  let d=null;try{d=JSON.parse(localStorage.getItem(DKEY)||'null')}catch(e){}
  if(!d||typeof d!=='object'||!['montar','pronta'].includes(d.mode)||!(Date.now()-(+d.t||0)<30*864e5))return null;
  const ids=a=>(Array.isArray(a)?a:[]).filter(id=>typeof id==='string'&&own(B,id));
  return {mode:d.mode,step:['lidos','quero','ritmo'].includes(d.step)?d.step:'lidos',lidos:new Set(ids(d.lidos)),
    dates:new Map((Array.isArray(d.dates)?d.dates:[]).filter(x=>Array.isArray(x)&&own(B,x[0])&&okAt(x[1]))),quero:new Set(ids(d.quero)),pace:int(d.pace,1,6,2)};
}
const onbDraftDrop=()=>{try{localStorage.removeItem(DKEY)}catch(e){}};
/* janela da montagem não fecha por toque fora nem Esc: só pelos botões */
const onbLocked=()=>!!(M&&M.type==='onb'&&ONB&&ONB.mode!=='review'&&!(ONB.step==='inicio'&&ONB.reset));

/* ---------- v12: marcar um livro lido já pergunta o mês ----------
   Na grade do "já leu", tocar numa capa marca o livro e abre o seletor na hora. Tocar num livro já marcado
   abre o seletor de novo (pra mudar o mês); desmarcar fica dentro do seletor, pra não tirar da estante por engano. */
let LASTY=0;
function onbMark(id,on,btn){
  const o=ONB;if(!o)return;
  btn=btn||$(`#og [data-act=onb-t][data-id="${id}"]`);
  if(on)o.lidos.add(id);else o.lidos.delete(id);
  if(btn){btn.setAttribute('aria-pressed',String(on));const li=btn.parentNode,ch=li.querySelector('.dchip');if(ch)ch.remove();if(on)li.insertAdjacentHTML('beforeend',onbChip(id))}
  if(o.mode==='review')reviewApply(id,on);else onbDraft();
  const c=$('#ocnt');if(c)c.textContent=o.lidos.size+' marcados';
}
function onbLidosIds(o){
  let ids=catalogIds();
  if(o.lidos.size)ids=ids.filter(id=>o.lidos.has(id)).concat(ids.filter(id=>!o.lidos.has(id)));
  if(!o.q&&o.mode==='review'&&o.f==='marcados')ids=ids.filter(id=>o.lidos.has(id));
  else if(!o.q&&o.mode==='review'&&o.f==='semdata')ids=ids.filter(id=>o.lidos.has(id)&&!o.dates.get(id));
  return ids;
}
function onbFilters(o){
  if(o.mode!=='review'||o.q||!o.lidos.size)return '';
  const nd=[...o.lidos].filter(id=>!o.dates.get(id)).length,f=o.f||'todos';
  return `<div class="fchips ofc" role="group" aria-label="Mostrar">${[['todos','Todos',''],['marcados','Já li',o.lidos.size],['semdata','Sem data',nd]].map(([k,l,n])=>`<button class="fchip" data-act="onb-f" data-v="${k}" aria-pressed="${k===f}">${l}${n!==''?` <span>${n}</span>`:''}</button>`).join('')}</div>`;
}

/* ---------- v13: janelas com formulário não fecham sem querer ----------
   Toque fora só fecha se o toque começou fora (não num campo que "andou" com a lista de sugestões)
   e se nada foi digitado. Com algo digitado, só os botões fecham. */
let DOWNBG=false;
document.addEventListener('pointerdown',e=>{DOWNBG=!!(e.target&&e.target.id==='m')},true);
document.addEventListener('input',e=>{const t=e.target;if(M&&t&&t.closest&&t.closest('#mbody form'))M.dirty=true},true);
const formDirty=()=>!!(M&&(M.dirty||($('#rv')&&$('#rv').value.trim())));

/* ---------- v13: capas desenhadas variadas ----------
   Cada livro sem capa ganha uma capa própria, sempre a mesma pra ele (vem do título e do autor):
   16 paletas x 10 composições x 3 estilos de letra. */
const GPAL=[['#0f4c5c','#f3efe3','#e9a23b'],['#cf4a2a','#fff4e6','#1d3557'],['#e9c46a','#2b2118','#c8553d'],['#2a1e3f','#f1e4d0','#e07a5f'],
  ['#2d4a3e','#efe9dc','#d4a373'],['#1d3557','#f1faee','#e63946'],['#9c3d2e','#f6e7cb','#2f4858'],['#f2e8cf','#1f2a30','#bc4749'],
  ['#8fd3c1','#0b2a26','#f4845f'],['#5b3758','#f9e0d9','#f3b61f'],['#3d5a80','#e0fbfc','#ee6c4d'],['#6b705c','#f5f1e6','#cb997e'],
  ['#264653','#f4f1de','#2a9d8f'],['#b5838d','#2b1d22','#ffeedd'],['#14213d','#fca311','#e5e5e5'],['#ddbea9','#3f2e26','#6b9080']];
const GLAY=[['sol','pb'],['ondas','pb'],['listras','pt'],['pontos','pb'],['inicial','pt'],['moldura','pc'],['horizonte','pt'],['aneis','pb'],['bloco','pt'],['tipo','pc']];
function gen(b){
  const h=hsh(norm(b.t||'')+'|'+norm(b.a||'')),h2=hsh(String(h)+'·');
  return {p:GPAL[h%GPAL.length],l:GLAY[h2%GLAY.length],ty:(h>>>7)%3};
}
const hexRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));

/* ---------- v13: retrospectiva do mês e botão de baixar ---------- */
const pLabel=p=>p.length===7?MES[+p.slice(5,7)-1].toLowerCase()+' de '+p.slice(0,4):p;
const pShort=p=>p.length===7?MESC[+p.slice(5,7)-1]+'/'+p.slice(0,4):p;
const prevM=p=>{let y=+p.slice(0,4),m=+p.slice(5,7)-1;if(!m){m=12;y--}return y+'-'+String(m).padStart(2,'0')};
function retroMonths(){
  const s=new Set();
  S.done.forEach(x=>{if(x.at)s.add(x.at.slice(0,7))});
  Object.keys(S.log).forEach(k=>{if(S.log[k])s.add(k.slice(0,7))});
  S.ses.forEach(x=>s.add(x.d.slice(0,7)));
  return [...s].filter(m=>/^\d{4}-\d{2}$/.test(m)).sort().reverse();
}
/* números do período (ano "2026" ou mês "2026-12"), no estilo do resumo mensal dos apps de música */
function pStats(p){
  const st=yearStats(p);let bd=null;
  /* livros terminados no período que não foram acompanhados no app (marcados como lidos): as páginas deles
     não estão no diário, então entram pelo total da edição */
  const nt=st.books.filter(x=>!S.st[x.id]);st.logPages=st.pages;
  st.pages+=nt.reduce((a,x)=>a+((S.pg[x.id]||{}).t||0),0);
  st.noPages=nt.filter(x=>!(S.pg[x.id]&&S.pg[x.id].t)).map(x=>x.id);
  for(const [k,v] of Object.entries(S.log))if(k.startsWith(p)&&v>0&&(!bd||v>bd[1]))bd=[k,v];
  const fc={},tb={};
  st.books.forEach(x=>{const f=B[x.id].fio;if(f)fc[f]=(fc[f]||0)+2});
  S.ses.filter(x=>x.d.startsWith(p)&&own(B,x.id)).forEach(x=>{tb[x.id]=(tb[x.id]||0)+x.s;const f=B[x.id].fio;if(f)fc[f]=(fc[f]||0)+1});
  const tf=Object.entries(fc).sort((a,b)=>b[1]-a[1])[0],mt=Object.entries(tb).sort((a,b)=>b[1]-a[1])[0];
  st.bestDay=bd;st.fio=tf?tf[0]:'';
  st.feat=st.top||(mt?mt[0]:'')||(st.books.length?st.books[st.books.length-1].id:'');
  if(p.length===7){const pv=yearStats(prevM(p));st.prevPages=pv.pages+pv.books.filter(x=>!S.st[x.id]).reduce((a,x)=>a+((S.pg[x.id]||{}).t||0),0);st.prevLabel=MES[+prevM(p).slice(5,7)-1].toLowerCase()}
  return st;
}
const canShareFiles=()=>{try{return !!(navigator.canShare&&navigator.canShare({files:[new File([new Blob(['x'])],'t.png',{type:'image/png'})]}))}catch(e){return false}};
function openRetro(p){
  const ys=retroYears(),ms=retroMonths(),mes=p==='mes'||(typeof p==='string'&&p.length===7),tm=today().slice(0,7);
  if(mes)p=ms.includes(p)?p:ms.includes(tm)?tm:ms[0]||tm;else p=ys.includes(p)?p:ys.includes(YR())?YR():ys[0]||YR();
  const st=pStats(p),L=mes?ms:ys,c=(v,l)=>`<div class="rc"><b>${v}</b><span>${l}</span></div>`;
  const cmp=mes&&st.prevPages&&st.pages?Math.round((st.pages-st.prevPages)/st.prevPages*100):null;
  const fd=st.feat?S.done.find(x=>x.id===st.feat):null;
  modal(`<p class="eyebrow">Retrospectiva</p><div class="rmode" role="group" aria-label="Período">${[['ano','Ano'],['mes','Mês']].map(([k,l])=>`<button class="fchip" data-act="retro-m" data-v="${k}" aria-pressed="${(k==='mes')===mes}">${l}</button>`).join('')}</div>
<h3>${mes?'Seu mês de leitura':'Seu ano de leitura'}, ${esc(pLabel(p))}</h3>${L.length>1?`<div class="rys fchips" role="group" aria-label="${mes?'Mês':'Ano'}">${L.map(v=>`<button class="fchip" data-act="retro-y" data-y="${v}" aria-pressed="${v===p}">${pShort(v)}</button>`).join('')}</div>`:''}
<div class="rgrid">${c(st.n,st.n===1?'livro terminado':'livros terminados')}${st.pages?c(st.pages,'páginas lidas'):''}${st.days?c(st.days,st.days===1?'dia de leitura':'dias de leitura'):''}${st.best>1?c(st.best,'dias seguidos, no máximo'):''}${st.secs?c(hm(st.secs),'cronometrados'):''}${st.quotes?c(st.quotes,st.quotes===1?'trecho guardado':'trechos guardados'):''}${st.five.length?c(st.five.length,'com cinco estrelas'):''}</div>
${cmp!==null?`<p class="meta rcmp">${cmp>=0?'+':''}${cmp}% de páginas em relação a ${esc(st.prevLabel)}</p>`:''}${st.bestDay?`<p class="meta">Seu melhor dia: <b>${fmt(st.bestDay[0])}</b>, ${plural(st.bestDay[1],'página','páginas')}</p>`:''}${st.fio?`<p class="meta">Tema ${mes?'do mês':'do ano'}: <b>${esc(st.fio)}</b></p>`:''}
${st.feat?`<p class="eyebrow" style="margin-top:18px">${mes?'O livro do mês':'O melhor do ano'}</p><div class="rtop">${cover(st.feat,'cv-m')}<div><b>${esc(B[st.feat].t)}</b><p class="by">${esc(B[st.feat].a)}</p><p class="mini">${fd&&fd.r?'★'.repeat(fd.r):''}</p></div></div>`:''}${st.author?`<p class="meta">Autor ${mes?'do mês':'do ano'}: <b>${esc(st.author)}</b></p>`:''}${!mes&&st.longest?`<p class="meta">Mais longo: <b>${esc(B[st.longest[0]].t)}</b>, ${st.longest[1]} páginas</p>`:''}
<div class="acts"><button class="pri" data-act="retro-dl">Baixar imagem</button>${canShareFiles()?'<button class="sec" data-act="retro-share">Compartilhar</button>':''}<button class="ghost" data-act="close">Fechar</button></div>${st.noPages.length?`<p class="hint" style="margin-top:12px">${plural(st.noPages.length,'livro','livros')} ${mes?'do mês':'do ano'} sem número de páginas, então as páginas deles não entram na conta. <button class="lnk" data-act="retro-pages">Buscar na Open Library</button> ou ponha na ficha de cada um.</p>`:''}${S.done.some(x=>!x.at)?'<p class="hint" style="margin-top:12px">Livros lidos sem data não entram aqui. Dá pra pôr a data na ficha de cada um ou em Estante, “Marcar o que já li”.</p>':''}`,{type:'retro',y:p});
}
function retroCanvas(){
  const p=RY(),mes=p.length===7,st=pStats(p),W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  const g=x.createLinearGradient(0,0,0,H);
  if(mes){g.addColorStop(0,'#2a1e3f');g.addColorStop(.55,'#7a3b4f');g.addColorStop(1,'#cf6a4c')}else{g.addColorStop(0,'#14213d');g.addColorStop(.55,'#155a6b');g.addColorStop(1,'#2b7f8a')}
  x.fillStyle=g;x.fillRect(0,0,W,H);
  const sg=x.createRadialGradient(820,260,10,820,260,260);sg.addColorStop(0,'rgba(255,227,163,.65)');sg.addColorStop(1,'rgba(255,227,163,0)');x.fillStyle=sg;x.fillRect(0,0,W,H);
  x.fillStyle='#ffe3a3';x.beginPath();x.arc(820,260,64,0,Math.PI*2);x.fill();
  const wave=(y0,col,a)=>{x.fillStyle=col;x.beginPath();x.moveTo(0,y0);for(let i=0;i<=W;i+=20)x.lineTo(i,y0+Math.sin(i/170+a)*22);x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.fill()};
  wave(1120,'rgba(255,255,255,.12)',0);wave(1180,'#f3f7f6',1.3);
  const serif='"Newsreader", Georgia, serif',sans='"Figtree", system-ui, sans-serif',fit=(t,n)=>t.length>n?t.slice(0,n-1)+'…':t;
  x.fillStyle='rgba(242,248,247,.85)';x.font='600 34px '+sans;x.fillText('TRILHA DE LEITURA',80,140);
  x.fillStyle='#f2f8f7';x.font='600 92px '+serif;
  if(mes){x.fillText('Meu mês',80,300);x.font='600 76px '+serif;x.fillText(pLabel(p),80,392)}else{x.fillText('Meu ano',80,300);x.fillText('de leitura, '+st.y,80,400)}
  const hrs=st.secs>=3600?[Math.round(st.secs/3600),Math.round(st.secs/3600)===1?'hora lendo':'horas lendo']:[Math.round(st.secs/60),'min lendo'];
  const big=[[st.n,st.n===1?'livro':'livros'],[st.pages,'páginas'],[st.days,st.days===1?'dia lendo':'dias lendo'],mes?hrs:[st.best,st.best===1?'dia seguido':'dias seguidos'],[st.five.length,'com 5 estrelas'],[st.quotes,st.quotes===1?'trecho':'trechos']].filter(([v],k)=>!k||v>0).slice(0,4);
  big.forEach(([v,l],k)=>{const cx=80+(k%2)*470,cy=620+Math.floor(k/2)*240;x.fillStyle='#ffd2c2';x.font='600 120px '+serif;x.fillText(String(v),cx,cy);x.fillStyle='rgba(242,248,247,.9)';x.font='500 38px '+sans;x.fillText(l,cx,cy+56)});
  let yy=620+Math.ceil(big.length/2)*240-40;
  const cmp=mes&&st.prevPages&&st.pages?Math.round((st.pages-st.prevPages)/st.prevPages*100):null;
  const lines=[];if(st.fio)lines.push(['TEMA '+(mes?'DO MÊS':'DO ANO'),st.fio]);if(cmp!==null)lines.push(['EM RELAÇÃO A '+st.prevLabel.toUpperCase(),(cmp>=0?'+':'')+cmp+'% de páginas']);if(st.bestDay)lines.push(['MELHOR DIA',fmt(st.bestDay[0])+', '+st.bestDay[1]+' páginas']);
  if(big.length<=2&&st.books.length&&yy<840){x.fillStyle='rgba(242,248,247,.75)';x.font='600 30px '+sans;x.fillText(mes?'OS LIVROS DO MÊS':'OS LIVROS DO ANO',80,yy);x.fillStyle='#f2f8f7';x.font='500 44px '+serif;st.books.slice(0,3).forEach((b,k)=>x.fillText(fit(B[b.id].t,40),80,yy+70+k*62));yy+=70+Math.min(3,st.books.length)*62+10}
  for(const [lab,val] of lines){if(yy>1040)break;x.fillStyle='rgba(242,248,247,.7)';x.font='600 26px '+sans;x.fillText(lab,80,yy);x.fillStyle='#f2f8f7';x.font='500 42px '+serif;x.fillText(fit(val,42),80,yy+50);yy+=96}
  x.fillStyle='#13252a';x.font='600 34px '+sans;
  if(st.feat){x.fillText(mes?'O livro do mês':'O melhor do ano',80,1250);x.font='600 46px '+serif;x.fillText(fit(B[st.feat].t,38),80,1306)}
  else{x.font='600 40px '+serif;x.fillText('Um livro de cada vez.',80,1280)}
  return cv;
}
async function retroBlob(){
  try{await document.fonts.ready}catch(e){}
  const blob=await new Promise(r=>retroCanvas().toBlob(r,'image/png'));
  if(!blob)toast('Não consegui gerar a imagem.');
  return blob;
}
async function retroDl(){
  const blob=await retroBlob();if(!blob)return;
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='retrospectiva-'+RY()+'.png';document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);toast('Imagem baixada.');
}
async function retroShare(){
  const blob=await retroBlob();if(!blob)return;
  const p=RY(),file=new File([blob],'retrospectiva-'+p+'.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:p.length===7?'Meu mês de leitura':'Meu ano de leitura'});return}catch(e){if(e&&e.name==='AbortError')return}}
  retroDl();
}

/* busca o número de páginas dos livros do período que não têm (só título e autor saem do aparelho) */
async function retroPages(){
  const p=M&&M.type==='retro'&&M.y;if(!p)return;
  const ids=pStats(p).noPages;let n=0;keep();toast('Procurando as páginas na Open Library...');
  for(const id of ids){
    try{const R=await olSearch(B[id].t+' '+(B[id].a||''));const x=R.find(r=>r.p>0);if(x&&own(B,id)){S.pg[id]={c:x.p,t:x.p};n++}}
    catch(e){if(e&&e.name==='AbortError')continue;break}
  }
  if(n)save();
  toast(n?'Achei as páginas de '+plural(n,'livro','livros')+'.':'Não achei as páginas desses livros na Open Library.',!!n);
  if(M&&M.type==='retro'&&M.y===p)openRetro(p);
}
/* páginas na ficha de um livro lido */
document.addEventListener('change',e=>{
  const t=e.target;if(!t||!t.classList||!t.classList.contains('pgd'))return;
  const id=t.dataset.id;if(!own(B,id))return;
  const n=int(t.value,1,20000,0);keep();
  if(n)S.pg[id]={c:n,t:n};else delete S.pg[id];
  save();toast(n?'Páginas salvas.':'Páginas tiradas.',true);
});

/* ---------- v14: a trilha nunca se perde ----------
   1) Antes de trocar o que está neste aparelho pelo que veio da nuvem (ou juntar os dois), guarda uma cópia aqui.
   2) Na primeira sincronização de um aparelho que já tem trilha, se a nuvem também tiver, pergunta qual manter.
   3) Uma capa recusada pelo servidor não trava mais a sincronização da trilha. */
const CKEY='trilha-copias-v1';
const hasContent=st=>!!(st&&((Array.isArray(st.done)&&st.done.length)||(st.setup&&Array.isArray(st.order)&&st.order.length)||(st.log&&Object.keys(st.log).length)));
const resumoEst=st=>{const f=fix(st);return plural(f.done.length,'lido','lidos')+', '+plural(f.order.length,'na trilha','na trilha')+(Object.keys(f.log).length?', '+plural(Object.keys(f.log).length,'dia no diário','dias no diário'):'')};
function copias(){let a=[];try{a=JSON.parse(localStorage.getItem(CKEY)||'[]')}catch(e){}return Array.isArray(a)?a.filter(x=>x&&typeof x.t==='number'&&x.s&&typeof x.s==='object'):[]}
function guardaCopia(motivo){
  if(!hasContent(S))return;
  const a=copias(),s=snap();
  if(a[0]&&JSON.stringify(a[0].s)===JSON.stringify(s))return;
  a.unshift({t:Date.now(),m:String(motivo||'').slice(0,80),s});
  for(let n=5;n>0;n--){try{localStorage.setItem(CKEY,JSON.stringify(a.slice(0,n)));return}catch(e){}}
}
function restauraCopia(i){
  const c=copias()[i];if(!c)return;
  keep();guardaCopia('antes de restaurar uma cópia');
  S=fix(c.s);S.setup=true;quiet();UNDO=null;render();closeM();toast('Cópia restaurada. Ela vai pra nuvem na próxima sincronização.');
}
function askKeep(rem){
  const quando=rem.ts?new Date(rem.ts).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}):'';
  modal(`<p class="eyebrow">Sincronização</p><h3>Qual trilha você quer manter?</h3><p class="mute">Sua conta já tem uma trilha salva na nuvem, e este aparelho também tem uma. Escolha qual vale; a outra fica guardada como cópia neste aparelho (em Conta e backup).</p>
<div class="keepc"><div><b>Na nuvem</b><span>${esc(resumoEst(rem.estado))}</span>${quando?`<small>salva em ${esc(quando)}</small>`:''}</div><button class="pri" data-act="keep-nuvem">Usar a da nuvem</button></div>
<div class="keepc"><div><b>Neste aparelho</b><span>${esc(resumoEst(S))}</span></div><button class="sec" data-act="keep-aqui">Manter a deste aparelho</button></div>`,{type:'keep',rem});
}
async function keepChoice(a){
  const rem=M&&M.type==='keep'&&M.rem;if(!rem)return;closeM();
  if(a==='keep-nuvem'){guardaCopia('trilha deste aparelho, trocada pela da nuvem');adopt(rem.estado,rem.ts);LAST=rem.ts;toast('Pronto: você está com a trilha da nuvem.')}
  else{S.ts=Math.max(Date.now(),rem.ts+1);S.touched=true;store();
    try{const r=await Nuvem.push(snap(),S.ts);if(r.newer){toast('A nuvem mudou enquanto você escolhia. Tente de novo.');return}markSynced();toast('Pronto: a trilha deste aparelho foi pra nuvem.')}
    catch(e){syncErr(e,true)}}
}
/* mensagem de erro com o motivo que o servidor deu (ajuda a achar a causa) */
function syncErr(e,manual){
  const det=e&&e.status?` (${e.status}${e.code&&e.code!=='undefined'?' · '+e.code:''}${e.message?': '+String(e.message).slice(0,90):''})`:'';
  if(e&&(e.status===401||e.status===403)){SY.mfa=false;setSync('O servidor recusou o acesso'+det+'. Salvo neste aparelho')}
  else if(e&&e.status===0)setSync('Sem conexão com o servidor. Salvo neste aparelho');
  else setSync('Não consegui sincronizar agora'+det+'. Salvo neste aparelho');
  if(manual)toast('Não consegui sincronizar agora.');
}

/* anos com algo pra mostrar na retrospectiva */
function retroYears(){
  const s=new Set();
  S.done.forEach(x=>{if(x.at)s.add(x.at.slice(0,4))});
  Object.keys(S.log).forEach(k=>{if(S.log[k])s.add(k.slice(0,4))});
  S.ses.forEach(x=>s.add(x.d.slice(0,4)));
  return [...s].filter(y=>/^\d{4}$/.test(y)).sort().reverse();
}
const RY=()=>M&&M.type==='retro'&&M.y||YR();

/* ---------- Guardar ---------- */
let UNDO=null;
const keep=()=>{UNDO=JSON.stringify(S)};
function store(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function setSync(t){$('#sync').textContent=t;const c=$('#cst');if(c)c.textContent=t}
function quiet(){S.ts=Date.now();S.touched=true;store();schedule()}
function save(){quiet();render();refresh()}

/* ---------- Ações ---------- */
function finish(id,r,note,at){
  if(note&&note.trim())S.notes[id]=((S.notes[id]||'')+(S.notes[id]?'\n\n':'')+'Ao terminar ('+fmtAt(okAt(at)?at:today())+'): '+note.trim()).slice(0,8000);
  markRead(id,r,at);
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
function purge(id){
  if(!B[id]||!B[id].c)return;keep();const t=B[id].t;
  S.gone=S.gone.filter(x=>x!==id);S.order=S.order.filter(x=>x!==id);S.done=S.done.filter(x=>x.id!==id);S.nao=S.nao.filter(x=>x!==id);
  ['custom','cov','blk','paused','re','pg','st','notes'].forEach(k=>delete S[k][id]);S.q=S.q.filter(x=>x.id!==id);S.ses=S.ses.filter(x=>x.id!==id);build(S.custom,S.ed);save();toast(t+' foi apagado.',true);
}
function editBook(id,c,bl){
  keep();const old=B[id],oldBl=blockOf(id),oldW=old.w;
  if(old.c){c.b=S.custom[id].b;S.custom[id]=c}
  else{const b=BASE[id];if(b.t===c.t&&b.a===c.a&&b.w===c.w&&b.fio===c.fio&&b.why===c.why&&!c.cu)delete S.ed[id];else{S.ed[id]={t:c.t,a:c.a,w:c.w,fio:c.fio,why:c.why};if(c.cu)S.ed[id].cu=c.cu}}
  build(S.custom,S.ed);
  let moved=false;
  if(S.order.includes(id)&&bl!==oldBl){setBlock(id,bl);const i=S.order.indexOf(id);if(i>=2){S.order.splice(i,1);placeIn(id,bl)}moved=true}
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
const HAS=id=>own(BASE,id)&&!NOCOVER.has(id)&&!BASE[id].lib;
function csrc(id){if(own(S.cov,id)&&LC[id]&&LC[id].v===S.cov[id])return LC[id].d;if(B[id]&&B[id].cu)return B[id].cu;return HAS(id)?'covers/'+id+(BR.has(id)?'-br':'')+'.jpg':''}
const fb=b=>{const g=gen(b),ini=(String(b.t||'').trim()[0]||'?').toUpperCase();return `<span class="fb g-${g.l[0]} ${g.l[1]} ty${g.ty}" style="--a:${g.p[0]};--b:${g.p[1]};--c:${g.p[2]}"><i class="fx" aria-hidden="true">${g.l[0]==='inicial'?esc(ini):''}</i><b>${esc(b.t)}</b><small>${esc(b.a||' ')}</small></span>`};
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
  if(own(S.cov,id)){delete S.cov[id];fila({op:'del',id});save()}else if(B[id].cu)setCu(id,'');else{render();refresh()}
  toast(HAS(id)?'Voltou a capa original.':'Capa removida.');
}
/* cor média da capa, pra pintar a lombada */
const COL={};
function spineColor(id,el){
  if(COL[id]){paint(el,COL[id]);return}
  const s=csrc(id);if(!s){if(own(B,id))paint(el,hexRgb(gen(B[id]).p[0]));return}
  const im=new Image();if(/^https:/.test(s))im.crossOrigin='anonymous';im.onload=()=>{try{const c=document.createElement('canvas');c.width=6;c.height=10;const x=c.getContext('2d');x.drawImage(im,0,0,6,10);const d=x.getImageData(0,0,6,10).data;let r=0,g=0,b=0,n=0;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2];n++}COL[id]=[r/n|0,g/n|0,b/n|0];const e=document.querySelector(`.spine[data-id="${id}"]`);if(e)paint(e,COL[id])}catch(e){}};im.src=s;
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
const chips=b=>`<span class="chip w${b.w}">${W[b.w]}</span>${b.fio?`<span class="chip">${esc(b.fio)}</span>`:''}${S.order.includes(b.id)?`<span class="chip">${esc(BLN()[blockOf(b.id)]||'')}</span>`:''}`;
function render(){renderSky();renderNow();renderToday();renderQday();renderNext();renderList();renderLib();renderDone();renderDiary();renderMeta();renderQuotes();draw()}
const STOPS=[[0,'#14213d','#3b3a6b','#f4a582'],[.35,'#155a6b','#2b7f8a','#ffe3a3'],[.6,'#0f4c5c','#1d6b78','#fff1c9'],[.85,'#3b2350','#7a3f5e','#f6a26b'],[1,'#120d2b','#2e2450','#d9c7ff']];
const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
function renderSky(){
  const lid=S.done.filter(inTrailDone).length,total=lid+S.order.length,pr=total?lid/total:0;
  let i=0;while(i<STOPS.length-2&&pr>STOPS[i+1][0])i++;
  const a=STOPS[i],z=STOPS[i+1],t=(pr-a[0])/(z[0]-a[0]||1),sk=$('#sky');
  sk.style.setProperty('--s1',mix(a[1],z[1],t));sk.style.setProperty('--s2',mix(a[2],z[2],t));sk.style.setProperty('--glow',mix(a[3],z[3],t));
  sk.style.setProperty('--sx',(6+88*pr)+'%');sk.style.setProperty('--sy',(86-34*Math.sin(Math.PI*pr))+'%');
  const rated=S.done.filter(x=>x.r),avg=rated.length?(rated.reduce((s,x)=>s+x.r,0)/rated.length).toFixed(1).replace('.',','):'-';
  $('#pbar').style.width=(pr*100)+'%';
  $('#sub').textContent=S.order[0]?(own(S.re,S.order[0])?'Relendo agora: ':'Lendo agora: ')+B[S.order[0]].t+'.':S.done.length?'Trilha concluída.':'Sua trilha, livro a livro.';
  $('#stats').innerHTML=`<span><b>${lid}</b>lidos da trilha</span><span><b>${S.order.length}</b>faltam</span><span><b>${avg}</b>média de estrelas</span>`;
}
function pagesBox(id){
  const p=S.pg[id];
  if(!p||!p.t)return `<div class="pg"><b style="font-size:15px">Quantas páginas tem sua edição?</b><p class="hint" style="margin:2px 0 0">Com isso eu mostro quanto falta e quando você termina no seu ritmo.</p><form class="inl" id="pgtot" data-id="${id}"><input class="num" name="t" type="number" inputmode="numeric" min="1" max="20000" placeholder="ex.: 184" aria-label="Total de páginas"><button class="sec sm" style="background:var(--card)">Salvar</button></form></div>`;
  const pct=Math.round(p.c/p.t*100),r=rate4(id),left=p.t-p.c;
  const pc=pace(id),rn=running();
  const eta=(p.c>=p.t?'Última página!':r>0?'No seu ritmo, termina em '+plural(Math.max(1,Math.ceil(left/r)),'dia','dias'):'Faltam '+plural(left,'página','páginas'))+(pc&&left>0?' · cerca de '+hm(left/pc*3600)+' de leitura':'');
  const tmr=rn?`<div class="tmr"><span class="live" aria-hidden="true"></span><b id="tmrv" role="timer">${mmss((Date.now()-rn.t0)/1000)}</b><span class="lbl">${rn.id===id?'lendo agora':'lendo '+esc(B[rn.id].t)}</span><button class="pri sm" data-act="tmr-stop">Parei</button></div>`:'';
  return `<div class="pg"><div class="pgbar"><i style="width:${pct}%"></i></div><div class="pgrow"><span><b>pág. ${p.c}</b> de ${p.t} · ${pct}%</span><span class="eta">${esc(eta)}</span></div><div class="pgacts"><button class="sec sm" data-act="pg-step" data-id="${id}" data-d="10">+10</button><button class="sec sm" data-act="pg-step" data-id="${id}" data-d="25">+25</button><button class="sec sm" data-act="pg-set" data-id="${id}">Estou na página…</button>${rn?'':`<button class="sec sm" data-act="tmr-start" data-id="${id}">Cronômetro</button>`}</div>${tmr}</div>`;
}
function renderNow(){
  const cur=S.order[0];
  if(!cur){const fim=S.done.some(inTrailDone);$('#now').innerHTML=`<p class="eyebrow">${fim?'Fim da trilha':'Trilha vazia'}</p><h2 class="big">${fim?'Você leu tudo.':'Nada pra ler ainda.'}</h2><p class="why">${fim?'Escolha os próximos na biblioteca ou monte uma trilha nova.':'Monte uma trilha com os livros que você quer ler, ou adicione um livro.'}</p><div class="acts"><button class="pri" data-act="reset">Montar trilha</button><button class="sec" data-act="add">Adicionar livro</button></div>`;return}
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
  $('#list').innerHTML=groups.map((g,k)=>{const key=g.b+':'+k,cur=g.items.some(([,i])=>i===0),dn=S.done.filter(x=>inTrailDone(x)&&blockOf(x.id)===g.b).length;
    return `<details class="blk${cur?' cur':''}" data-k="${key}"${OPENB.has(key)?' open':''}><summary><span class="stack">${g.items.slice(0,3).map(([id])=>cover(id,'cv-xs')).join('')}</span><span class="bt"><b>${esc(BLN()[g.b]||'')}</b><small>${plural(g.items.length,'livro','livros')}${dn?' · '+dn+' lidos':''}${cur?' · você está aqui':''}</small></span><span class="chev" aria-hidden="true"></span></summary><ol class="list">${g.items.map(([id,i])=>rowHtml(id,i)).join('')}</ol></details>`}).join('')||'<div class="empty"><p>A trilha está vazia.</p><button class="pri" data-act="reset">Montar trilha</button></div>';
}
function shelfList(){
  const L=S.done.slice().reverse();
  if(UI.sort==='nota')L.sort((a,b)=>b.r-a.r);
  else if(UI.sort!=='tit')L.sort((a,b)=>(b.at||'').localeCompare(a.at||''));
  else if(UI.sort==='tit')L.sort((a,b)=>B[a.id].t.localeCompare(B[b.id].t,'pt'));
  return L;
}
const hsh=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
function renderDone(){
  {const nd=S.done.filter(x=>!x.at).length;$('#donen').innerHTML=esc(plural(S.done.length,'livro lido','livros lidos')+(S.done.filter(x=>x.r).length?' · '+S.done.filter(x=>x.r).length+' com nota':''))+(nd?' · <button class="lnk" data-act="datar">'+nd+' sem data</button>':'')}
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
  const fios=cnt(b=>b.fio).filter(([f])=>f).slice(0,6),max=fios.length?fios[0][1]:1,authors=cnt(b=>b.a).filter(([a,n])=>a&&n>1).slice(0,4);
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
const TABS=['agora','trilha','biblioteca','estante','diario'];
function setTab(t,scroll){
  if(!TABS.includes(t))t='agora';UI.tab=t;storeUI();
  TABS.forEach(k=>{$('#t-'+k).hidden=k!==t});
  $$('.tabs button').forEach(b=>{if(b.dataset.t===t)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  $('#sky').classList.toggle('compact',t!=='agora');
  $('#h1').textContent=t==='agora'?(doneIds().includes('ondas')||S.order[0]==='ondas'?'De As Ondas em diante':'Sua trilha de leitura'):{trilha:'A trilha',biblioteca:'Biblioteca',estante:'Já lidos',diario:'Diário de bordo'}[t];
  $('#fab').hidden=t==='agora'||t==='diario';
  try{history.replaceState(null,'','#'+t)}catch(e){}
  if(scroll!==false)window.scrollTo({top:0});
  if(t==='agora')draw();if(t==='estante')renderDone();if(t==='biblioteca')renderLib();
}

/* ---------- Janelas ---------- */
let M=null,tt=null,CVT=null,NT=null;
function modal(h,ctx){M=ctx||null;$('#mbody').classList.toggle('tall',!!(ctx&&ctx.tall));$('#mbody').innerHTML=h;$('#m').hidden=false;const f=ctx&&ctx.type==='onb'?null:$('#mbody').querySelector('input:not([type=radio]):not([type=file]),button');if(f)f.focus({preventScroll:true})}
function closeM(){const wasNote=M&&M.type==='book';$('#m').hidden=true;M=null;if(wasNote)render()}
function refresh(){if(M&&M.type==='book'){if(own(B,M.id))openBook(M.id);else closeM()}}
function toast(msg,canUndo,act){const t=$('#toast');t.innerHTML=`<span>${esc(msg)}</span>${act?`<button data-act="${esc(act.act)}" data-id="${esc(act.id)}">${esc(act.label)}</button>`:''}${canUndo?'<button data-act="undo">Desfazer</button>':''}`;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>{t.hidden=true},6500)}
function openRate(id){
  modal(`<h3>${S.order.includes(id)?'Concluiu':'Já leu'} ${esc(B[id].t)}?</h3><p class="mute">Dê uma nota, se quiser. Dá pra mudar depois na estante.</p><div class="stars bigs" id="rs">${[1,2,3,4,5].map(k=>`<button data-act="pick-star" data-r="${k}" aria-label="${k} estrela${k>1?'s':''}">★</button>`).join('')}</div><div class="dline"><span>Quando terminou</span>${dchip(S.order.includes(id)?today():'','rate','Escolher mês',id,B[id].t)}</div><label class="fl" style="margin-top:12px"><span>O que ficou? <span class="opt">(opcional, vai pras anotações)</span></span><textarea id="rv" rows="3" maxlength="2000" placeholder="Uma frase, um trecho, uma sensação"></textarea></label><div class="acts"><button class="pri" data-act="ok">Concluir</button><button class="ghost" data-act="close">Cancelar</button></div>`,{type:'rate',id,r:0});
}
function openPage(id){
  const p=S.pg[id]||{c:0,t:0};
  modal(`<h3>Em que página você está?</h3><p class="mute">${esc(B[id].t)}</p><form id="pgform" class="form" data-id="${id}"><div style="display:flex;gap:10px"><label class="fl" style="flex:1"><span>Página atual</span><input name="c" type="number" inputmode="numeric" min="0" max="20000" value="${p.c||''}"></label><label class="fl" style="flex:1"><span>Total da edição</span><input name="t" type="number" inputmode="numeric" min="1" max="20000" value="${p.t||''}"></label></div><p class="hint" style="margin:-8px 0 14px">O que você avançar entra no diário de hoje.</p><div class="acts"><button class="pri" type="submit">Salvar</button><button type="button" class="ghost" data-act="close">Cancelar</button></div></form>`,{type:'page',id});
}
function starRow(id,r,cls){return `<span class="stars ${cls||''}">${[1,2,3,4,5].map(k=>`<button data-act="rate" data-id="${id}" data-r="${k}" class="${k<=r?'on':''}" aria-label="${k} estrela${k>1?'s':''}" aria-pressed="${k<=r}">★</button>`).join('')}</span>`}
/* ---------- Biblioteca ---------- */
const LF=[['todos','Todos'],['trilha','Na trilha'],['lidos','Lidos'],['quero','Fora da trilha'],['nao','Não vou ler']];
const lfOf=s=>s==='lido'?'lidos':s==='nao'?'nao':s==='lib'?'quero':'trilha';
function renderLib(){
  const q=norm($('#lq').value),f=LF.some(x=>x[0]===UI.lf)?UI.lf:'todos',all=Object.keys(B),st={};
  all.forEach(id=>{st[id]=status(id)});
  const cnt={todos:all.length,trilha:0,quero:0,lidos:0,nao:0};all.forEach(id=>cnt[lfOf(st[id])]++);
  $('#lfc').innerHTML=LF.map(([k,l])=>`<button class="fchip" data-act="lf" data-v="${k}" aria-pressed="${k===f}">${l} <span>${cnt[k]}</span></button>`).join('');
  const L=all.filter(id=>(f==='todos'||lfOf(st[id])===f)&&(!q||norm(B[id].t+' '+B[id].a).includes(q))).sort((a,b)=>B[a].t.localeCompare(B[b].t,'pt'));
  $('#libn').textContent=plural(all.length,'livro','livros')+' na biblioteca';
  $('#lib').innerHTML=L.length?`<ol class="list flat">${L.map(id=>`<li class="it"><button class="row" data-act="book" data-id="${id}">${cover(id,'cv-s')}<span class="tt"><b>${esc(B[id].t)}</b>${wsmall(id)}</span>${st[id]==='lib'?'':`<span class="tag st-${st[id]}">${STL[st[id]]}</span>`}</button></li>`).join('')}</ol>`:`<div class="empty"><p>Nada aqui${q?' com essa busca':''}.</p><button class="sec sm" data-act="add">+ Adicionar livro</button></div>`;
}

/* ---------- Ficha do livro ---------- */
function openBook(id){
  if(!own(B,id))return;
  const b=B[id],s=status(id),i=S.order.indexOf(id),d=S.done.find(x=>x.id===id),p=S.pg[id],re=S.re[id];
  const st={lendo:'Lendo agora',relendo:i===0?'Relendo agora':'Vai reler · número '+(i+1)+' na trilha',pausado:'Número '+(i+1)+' na trilha · já começou',trilha:i===1?'Próximo':'Número '+(i+1)+' na trilha',lido:d&&d.at?'Lido em '+fmtAtL(d.at):'Lido',nao:'Não vou ler',lib:'Na biblioteca'}[s];
  const meta=[];if(S.st[id])meta.push('Começou em '+fmt(S.st[id]));if(d&&d.at&&d.at.length===10&&S.st[id]&&d.at>=S.st[id])meta.push('leu em '+plural(dayN(d.at)-dayN(S.st[id])+1,'dia','dias'));if(p&&p.t)meta.push(d?p.t+' páginas':'pág. '+p.c+' de '+p.t);if(re&&re.r)meta.push('Na primeira leitura: '+'★'.repeat(re.r));{const tm=timeOn(id),pc=pace(id);if(tm)meta.push(hm(tm)+' cronometrados'+(pc?', cerca de '+Math.round(pc)+' páginas por hora':''))}
  let acts='',extra='';
  if(i===0){acts=`<button class="pri" data-act="finish" data-id="${id}">Concluí este livro</button><button class="sec" data-act="pg-set" data-id="${id}">Atualizar página</button>`;extra=`<button class="lnk" data-act="tolib" data-id="${id}">Tirar da trilha</button>`}
  else if(i>0){acts=`<button class="pri" data-act="read-now" data-id="${id}">Ler agora</button>${i>1?`<button class="sec" data-act="choose" data-id="${id}">Ler a seguir</button>`:''}<button class="sec" data-act="mark" data-id="${id}">Já li</button>`;extra=`<button class="lnk" data-act="tolib" data-id="${id}">Tirar da trilha</button><button class="lnk" data-act="nao" data-id="${id}">Não vou ler</button>`}
  else if(s==='lido'){acts=`<button class="sec" data-act="trail" data-w="next" data-id="${id}">Reler</button>`;extra=`<button class="lnk" data-act="tolib" data-id="${id}">Não li (tirar da estante)</button>`}
  else if(s==='lib'){acts=`<button class="pri" data-act="trail" data-w="fit" data-id="${id}">Pôr na trilha</button><button class="sec" data-act="trail" data-w="next" data-id="${id}">Ler a seguir</button><button class="sec" data-act="trail" data-w="now" data-id="${id}">Ler agora</button><button class="sec" data-act="mark" data-id="${id}">Já li</button>`;extra=`<button class="lnk" data-act="nao" data-id="${id}">Não vou ler</button>`}
  else if(s==='nao'){acts=`<button class="sec" data-act="tolib" data-id="${id}">Voltar a querer ler</button><button class="sec" data-act="trail" data-w="fit" data-id="${id}">Pôr na trilha</button>`}
  const mine=own(S.cov,id)||!!B[id].cu;
  const links=`<button class="lnk" data-act="ol-cover" data-id="${id}">Buscar capa</button><button class="lnk" data-act="pickcover" data-id="${id}">${csrc(id)?'Enviar outra capa':'Enviar uma capa'}</button>${mine?`<button class="lnk" data-act="uncover" data-id="${id}">${HAS(id)?'Voltar à capa original':'Tirar a capa'}</button>`:''}<button class="lnk" data-act="edit" data-id="${id}">Editar</button>${extra}${b.c&&(s==='lib'||s==='nao')?`<button class="lnk" data-act="purge" data-id="${id}">Apagar de vez</button>`:''}<button class="lnk" data-act="close">Fechar</button>`;
  modal(`<div class="bsh">${cover(id,'cv-l')}<div><p class="eyebrow"><span class="tag st-${s}">${STL[s]}</span> <span id="bst">${esc(st)}</span></p><h3>${esc(b.t)}</h3><p class="by">${esc(b.a)}</p></div></div><div class="chips">${chips(b)}</div>${meta.length?`<p class="meta">${esc(meta.join(' · '))}</p>`:''}${b.why?`<p class="why">${esc(b.why)}</p>`:''}${d?`<p class="eyebrow" style="margin-top:16px">Sua nota</p>${starRow(id,d.r,'bigs')}<div class="dline"><span>Quando terminou</span>${dchip(d.at,'book','Escolher mês',id,b.t)}</div><div class="dline"><span>Páginas</span><input class="pgd" type="number" inputmode="numeric" min="1" max="20000" data-id="${id}" value="${p&&p.t||''}" placeholder="ex.: 320" aria-label="Número de páginas"></div>`:''}${acts?`<div class="acts">${acts}</div>`:''}<div class="qbox"><div class="h2row"><p class="eyebrow" style="margin:0">Trechos</p><button class="lnk" data-act="q-add" data-id="${id}">+ Guardar um trecho</button></div>${quotesOf(id).length?`<ul class="qts">${quotesOf(id).map(([x,i])=>quoteHtml(x,i,false)).join('')}</ul>`:''}</div><label class="fl" style="margin-top:18px"><span>Suas anotações <span class="saved" id="nst"></span></span><textarea id="note" data-id="${id}" rows="4" maxlength="8000" placeholder="Trechos, ideias, o que ficou...">${esc(S.notes[id]||'')}</textarea></label><div class="links">${links}</div>`,{type:'book',id});
}

/* ---------- Adicionar e editar livro ---------- */
const blOpts=sel=>BLN().map((n,k)=>k||sel===0||S.bl.length?`<option value="${k}"${k===sel?' selected':''}>${esc(n)}</option>`:'').join('');
function openForm(id,pre){
  const b=id?B[id]:null,cb=S.order.length?blockOf(S.order[0]):(S.bl.length?0:1),bl=id?blockOf(id):cb,w=b?b.w:2;
  const fios=FIOS.slice();if(b&&b.fio&&!fios.includes(b.fio))fios.push(b.fio);
  const cur=S.order[0]?B[S.order[0]].t:'',ini=pre==='next'?'quero':pre||'quero';
  const stOpt=[['quero','Quero ler'],['lendo','Lendo agora'],['lido','Já li'],['guardar','Só guardar']];
  modal(`<h3>${b?'Editar livro':'Adicionar um livro'}</h3>
<form id="bf" class="form" novalidate autocomplete="off">
<div class="fgrid"><div>
<label class="fl"><span>Título</span><input name="t" maxlength="160" value="${b?esc(b.t):''}" enterkeyhint="next"></label>
<label class="fl"><span>Autor</span><input name="a" maxlength="120" value="${b?esc(b.a):''}" enterkeyhint="done"></label>
</div><div class="fprev" id="fprev" aria-hidden="true">${id?cover(id,'cv-f'):`<span class="cv cv-f">${fb({t:'Título',a:'Autor',w})}</span>`}</div></div>
<ol class="olr" id="olr" hidden aria-label="Sugestões da Open Library"></ol>
${b?'':`<fieldset class="fl"><legend>Status</legend><div class="seg seg4">${stOpt.map(([v,l])=>`<label><input type="radio" name="st" value="${v}"${v===ini?' checked':''}><span>${l}</span></label>`).join('')}</div></fieldset>
<fieldset class="fl" id="fpos"${ini==='quero'?'':' hidden'}><legend>Onde ele entra</legend>
<label class="rad"><input type="radio" name="pos" value="fit"${pre!=='next'?' checked':''}><span>Encaixar pelo peso, no bloco:<select name="bl" aria-label="Bloco">${blOpts(bl)}</select></span></label>
<label class="rad"><input type="radio" name="pos" value="next"${pre==='next'?' checked':''}><span>${cur?'Ler a seguir, logo depois de '+esc(cur):'Ler a seguir'}</span></label>
<label class="rad"><input type="radio" name="pos" value="end"><span>No fim da trilha</span></label></fieldset>
<div class="fl" id="frate"${ini==='lido'?'':' hidden'}><span>Sua nota <span class="opt">(opcional)</span></span><div class="stars bigs" id="frs">${[1,2,3,4,5].map(k=>`<button type="button" data-act="form-star" data-r="${k}" aria-label="${k} estrela${k>1?'s':''}">★</button>`).join('')}</div><div class="dline"><span>Quando terminou <span class="opt">(opcional)</span></span>${dchip('','form','Escolher mês','','')}</div></div>
<div class="fl"><span>Capa <span class="opt">(opcional)</span></span><div class="cvpick"><label class="sec sm filebtn">Escolher imagem<input type="file" name="cv" accept="image/*"></label><span class="hint" id="fcvn" style="margin:0">Sem imagem, o app desenha uma capa com o título.</span></div></div>`}
<details class="more"${b?' open':''}><summary>Peso, tema e por que ler <span class="opt">(opcional)</span></summary>
<fieldset class="fl" style="margin-top:10px"><legend>Peso</legend><div class="seg">${[1,2,3].map(k=>`<label><input type="radio" name="w" value="${k}"${k===w?' checked':''}><span>${W[k]}</span></label>`).join('')}</div><p class="hint">Leve: curto ou fácil. Médio: pede atenção. Denso: longo ou de prosa difícil. É o peso que decide onde ele entra na maré.</p></fieldset>
<label class="fl"><span>Tema</span><select name="fio"><option value=""${b&&!b.fio?' selected':''}>Sem tema</option>${fios.map(f=>`<option${b&&b.fio===f?' selected':''}>${esc(f)}</option>`).join('')}</select></label>
<label class="fl"><span>Por que ler</span><textarea name="why" rows="2" maxlength="240">${b?esc(b.why):''}</textarea></label>
${b&&S.order.includes(id)?`<label class="fl"><span>Bloco</span><select name="bl">${blOpts(bl)}</select></label>`:''}
</details>
<p class="err" id="ferr" role="alert"></p>
<div class="acts"><button class="pri" type="submit">${b?'Salvar':'Adicionar'}</button><button type="button" class="ghost" data-act="close">Cancelar</button></div>
</form>`,{type:'form',id:id||null,r:0,tall:true});
}
let FPURL=null;
function formPreview(){
  const f=$('#bf'),p=$('#fprev');if(!f||!p||(M&&M.id))return;
  const g=n=>f.elements.namedItem(n),wv=f.querySelector('[name=w]:checked'),fl=g('cv'),file=fl&&fl.files&&fl.files[0];
  if(file){if(FPURL)URL.revokeObjectURL(FPURL);FPURL=URL.createObjectURL(file);p.innerHTML=`<span class="cv cv-f"><img src="${esc(FPURL)}" alt=""></span>`;$('#fcvn').textContent=file.name;return}
  if(M&&M.cu){p.innerHTML=`<span class="cv cv-f"><img src="${esc(M.cu)}" alt="" referrerpolicy="no-referrer"></span>`;return}
  p.innerHTML=`<span class="cv cv-f">${fb({t:g('t').value.trim()||'Título',a:g('a').value.trim()||'Autor',w:int(wv&&wv.value,1,3,2)})}</span>`;
}
function addBook(c,st,pos,bl,file,r,pages,at){
  keep();
  const id='c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  c.b=bl;S.custom[id]=c;build(S.custom,S.ed);if(pages)S.pg[id]={c:0,t:pages};
  let msg='';
  if(st==='quero'){
    if(pos==='next'&&S.order.length){S.order.splice(1,0,id);setBlock(id,blockOf(S.order[0]));rebalance(2)}
    else if(pos==='end'||!S.order.length){setBlock(id,lastBlock());S.order.push(id)}
    else{placeIn(id,bl);rebalance(2)}
    const i=S.order.indexOf(id);msg=c.t+(i===0?' é o livro atual.':i===1?' é o próximo.':' entrou na trilha, na posição '+(i+1)+'.');
  }else if(st==='lendo'){const cur=S.order[0];S.order.unshift(id);if(cur&&!own(S.re,cur))S.paused[cur]=true;if(S.order[1])setBlock(id,blockOf(S.order[1]));msg='Agora você está lendo '+c.t+'.'}
  else if(st==='lido'){S.done.push({id,r:r||0,at:okAt(at)?at:''});msg=c.t+' foi pra estante.'}
  else msg=c.t+' foi guardado na biblioteca.';
  save();toast(msg,true);
  if(file)setCover(id,file);
}
function submitBook(f){
  const g=n=>f.elements.namedItem(n),t=g('t').value.trim().slice(0,160),a=g('a').value.trim().slice(0,120),err=$('#ferr');
  if(!t){err.textContent='Escreva o título.';g('t').focus();return}
  const id=M&&M.id;
  if(!id&&!a){err.textContent='Escreva o autor.';g('a').focus();return}
  if(!id){const dup=Object.keys(B).find(k=>norm(B[k].t)===norm(t));if(dup){err.textContent=`${B[dup].t} já está na biblioteca (${STL[status(dup)].toLowerCase()}).`;return}}
  const wv=f.querySelector('[name=w]:checked');
  const c={t,a,w:int(wv&&wv.value,1,3,2),fio:g('fio').value.slice(0,40),why:g('why').value.trim().slice(0,240)};
  const ble=g('bl'),bl=int(ble&&ble.value,0,BLN().length-1,id?blockOf(id):1);
  if(id){c.cu=B[id].cu||'';closeM();editBook(id,c,bl);return}
  c.cu=M&&M.cu&&CURE.test(M.cu)?M.cu:'';const pages=M&&M.pages||0;
  const sv=f.querySelector('[name=st]:checked'),pv=f.querySelector('[name=pos]:checked'),fl=g('cv'),file=fl&&fl.files&&fl.files[0],r=M?M.r:0,dp=f.querySelector('.dchip[data-k=form]'),at=dp?dp.dataset.v:'';
  closeM();addBook(c,sv?sv.value:'quero',pv?pv.value:'fit',bl,file,r,pages,at);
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
  if(e.target.id==='m'){if(!DOWNBG||onbLocked()||(M&&M.type==='keep'))return;if(formDirty()){toast('Pra sair sem salvar, toque em Cancelar.');return}closeM();return}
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
    case 'trail':closeM();toTrail(id,el.dataset.w);if(el.dataset.w==='now')setTab('agora');break;
    case 'tolib':closeM();toLib(id);break;
    case 'nao':closeM();notRead(id);break;
    case 'lf':UI.lf=el.dataset.v;storeUI();renderLib();break;
    case 'marcar-lidos':openOnb('lidos',{only:true});break;
    case 'onb-mode':case 'onb-t':case 'onb-go':case 'onb-fresh':case 'onb-f':onbAct(a,el);break;
    case 'mp-open':case 'mp-x':case 'mp-y':case 'mp-m':case 'mp-clear':case 'mp-unmark':mpAct(a,el);break;
    case 'datar':openOnb('lidos',{only:true,f:'semdata'});break;
    case 'form-star':if(M){M.r=M.r===+el.dataset.r?0:+el.dataset.r;$$('#frs button').forEach((b,k)=>b.classList.toggle('on',k<M.r))}break;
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
    case 'copia':restauraCopia(+el.dataset.i);break;
    case 'keep-nuvem':case 'keep-aqui':keepChoice(a);break;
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
    case 'ol-pick':olPick(+el.dataset.k);break;
    case 'ol-cover':olCoverSearch(id);break;
    case 'olc-pick':{const x=M&&M.ol&&M.ol[+el.dataset.k];if(x&&M.id){const bid=M.id;setCu(bid,olCover(x.c,'L'));if(x.p&&!(S.pg[bid]&&S.pg[bid].t)){S.pg[bid]={c:S.done.some(d=>d.id===bid)?x.p:0,t:x.p};save()}openBook(bid);toast('Capa trocada.',true)}break}
    case 'q-add':openQuote(id);break;
    case 'q-del':delQuote(+el.dataset.i);break;
    case 'tmr-start':tmrStart(id);break;
    case 'tmr-stop':tmrStop();break;
    case 'tmr-drop':UI.run=null;storeUI();clearInterval(TMI);closeM();renderNow();toast('Tempo descartado.');break;
    case 'goal':openGoal();break;
    case 'goal-off':closeM();keep();delete S.goal[YR()];save();toast('Meta retirada.',true);break;
    case 'retro':openRetro();break;
    case 'retro-y':openRetro(el.dataset.y);break;
    case 'retro-share':retroShare();break;
    case 'retro-dl':retroDl();break;
    case 'retro-m':openRetro(el.dataset.v==='mes'?'mes':undefined);break;
    case 'retro-mes':openRetro('mes');break;
    case 'retro-pages':retroPages();break;
    case 'close':closeM();break;
    case 'pick-star':if(M){M.r=+el.dataset.r;$$('#rs button').forEach((b,k)=>b.classList.toggle('on',k<M.r))}break;
    case 'ok':if(M){const c=M,rv=$('#rv')?$('#rv').value:'',dp=$('#mbody .dchip[data-k=rate]'),at=dp?dp.dataset.v:undefined;closeM();if(c.type==='rate')finish(c.id,c.r,rv,at);else okExtra(c)}break;
    case 'reset':closeM();openOnb('inicio',{reset:S.setup});break;
  }
});
document.addEventListener('submit',e=>{
  const f=e.target;
  if(['lg','mf','fg','np','mfaconf'].includes(f.id)){e.preventDefault();authSubmit(f);return}
  if(f.id==='pgtot'){e.preventDefault();const t=int(f.elements.namedItem('t').value,1,20000,0);if(t)setPage(f.dataset.id,undefined,t);return}
  if(f.id==='qf'){e.preventDefault();const tx=f.elements.namedItem('tx').value.trim().slice(0,1200);if(!tx){$('#qerr').textContent='Escreva o trecho.';return}addQuote(f.dataset.id,tx,int(f.elements.namedItem('pg').value,0,20000,0));return}
  if(f.id==='tmrf'){e.preventDefault();const id=f.dataset.id,s=int(f.dataset.s,0,86400,0),p=S.pg[id]||{c:0},c=int(f.elements.namedItem('c').value,0,20000,p.c);closeM();tmrSave(id,s,c);return}
  if(f.id==='gf'){e.preventDefault();const g=int(f.elements.namedItem('g').value,1,500,0);if(!g)return;closeM();keep();S.goal[YR()]=g;save();toast('Meta de '+YR()+': '+plural(g,'livro','livros')+'.',true);return}
  if(f.id==='pgform'){e.preventDefault();const id=f.dataset.id,c=int(f.elements.namedItem('c').value,0,20000,0),t=int(f.elements.namedItem('t').value,1,20000,0);closeM();setPage(id,c,t||undefined);return}
  if(f.id==='onbadd'){e.preventDefault();const t=f.elements.namedItem('t').value.trim().slice(0,160),a=f.elements.namedItem('a').value.trim().slice(0,120);if(!t||!ONB)return;let id=Object.keys(B).find(k=>norm(B[k].t)===norm(t));if(!id){id='c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);S.custom[id]={t,a,w:2,fio:'',b:1,why:''};build(S.custom,S.ed);quiet()}ONB.quero.add(id);ONB.q='';onbRender();return}
  if(f.id!=='bf')return;e.preventDefault();submitBook(f);
});
document.addEventListener('change',e=>{
  if(e.target.id==='cvin'){const file=e.target.files&&e.target.files[0];if(file&&CVT&&own(B,CVT))setCover(CVT,file)}
  else if(e.target.id==='sort'){UI.sort=e.target.value;storeUI();renderDone()}
  else if(e.target.name==='st'&&e.target.closest('#bf')){$('#fpos').hidden=e.target.value!=='quero';$('#frate').hidden=e.target.value!=='lido'}
  else if(e.target.closest&&e.target.closest('#bf')&&(e.target.name==='cv'||e.target.name==='w'))formPreview();
  else if(e.target.name==='pace'&&ONB){ONB.pace=+e.target.value;onbDraft();const p=$('#oprev');if(p)p.textContent=onbPrev()}
  else if(e.target.id==='bkin'){const file=e.target.files&&e.target.files[0];if(file)importar(file)}
});
document.addEventListener('input',e=>{
  if(e.target.id==='q')renderList();
  else if(e.target.id==='lq')renderLib();
  else if(e.target.id==='oq'&&ONB){ONB.q=e.target.value;onbRender()}
  else if(e.target.closest&&e.target.closest('#bf')&&(e.target.name==='t'||e.target.name==='a')){formPreview();olForm()}
  else if(e.target.id==='mq')$('#all').innerHTML=allList(e.target.value);
  else if(e.target.id==='note'){const id=e.target.dataset.id,v=e.target.value;clearTimeout(NT);$('#nst').textContent='';NT=setTimeout(()=>{if(!own(B,id))return;if(v.trim())S.notes[id]=v.slice(0,8000);else delete S.notes[id];quiet();const n=$('#nst');if(n)n.textContent='salvo'},500)}
});
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches&&d.matches('details.blk')){if(d.open)OPENB.add(d.dataset.k);else OPENB.delete(d.dataset.k)}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#m').hidden&&!onbLocked())closeM()});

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
  if(hasContent(S)&&(LAST===0||(S.touched&&S.ts>LAST)))guardaCopia('antes de receber a trilha da nuvem');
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
  nw.q=Array.isArray(nw.q)?nw.q:[];for(const x of Array.isArray(od.q)?od.q:[])if(x&&!nw.q.some(y=>y&&y.id===x.id&&y.tx===x.tx))nw.q.push(x);
  nw.ses=Array.isArray(nw.ses)?nw.ses:[];for(const x of Array.isArray(od.ses)?od.ses:[])if(x&&!nw.ses.some(y=>y&&y.id===x.id&&y.d===x.d&&y.s===x.s))nw.ses.push(x);
  nw.goal=obj(nw.goal);for(const [k,v] of Object.entries(obj(od.goal)))if(!own(nw.goal,k))nw.goal[k]=v;
  const dn=Array.isArray(nw.done)?nw.done:[];
  for(const x of Array.isArray(od.done)?od.done:[]){const y=x&&dn.find(z=>z&&z.id===x.id);if(y&&!y.r&&x.r)y.r=x.r;if(y&&!y.at&&okAt(x.at))y.at=x.at}
  return nw;
}
async function flushFila(){
  while(FILA.length){
    const q=FILA[0];
    try{
      if(q.op==='put'){const c=LC[q.id];if(c&&S.cov[q.id]===c.v)await Nuvem.putCapa(q.id,c.d,+c.v)}
      else if(!own(S.cov,q.id))await Nuvem.delCapa(q.id);
    }catch(e){if(!(e&&e.status>=400&&e.status<500&&e.status!==401&&e.status!==403))throw e;/* capa recusada: fica só neste aparelho e não trava a trilha */}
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
    else if(LAST===0&&hasContent(S)&&hasContent(rem.estado)){if(!(M&&M.type==='keep'))askKeep(rem);return}
    else{
      guardaCopia('antes de juntar com a trilha da nuvem');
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
    else syncErr(e,manual);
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
  for(const k of [KEY,LKEY,TKEY,QKEY,OKEY,DKEY,CKEY])try{localStorage.removeItem(k)}catch(e){}
  S=fix(START());LC={};LAST=0;FILA=[];UNDO=null;SY.welcome=false;render();
}
async function sair(apagar){await Nuvem.logout();if(apagar)wipeLocal()}
function welcome(){
  if(!$('#gate').hidden)return;
  openOnb('inicio');
}

/* ---------- Conta e backup ---------- */
function openConta(){
  const c=Nuvem.configured,lg=c&&Nuvem.logged();
  const top=lg?`<p class="mute">Conectado como <b>${esc(Nuvem.email())}</b>.</p><p class="meta" id="cst">${esc($('#sync').textContent)}</p><div class="acts"><button class="sec" data-act="sync-agora">Sincronizar agora</button></div><h4 class="sh">Verificação em duas etapas</h4><div id="mfabox"><p class="mute">Consultando...</p></div>`
    :`<p class="mute">${esc(Nuvem.problem||'A sincronização está desligada: tudo fica salvo só neste aparelho. O PASSO_A_PASSO explica como ligar o login.')}</p>`;
  modal(`<h3>Conta e backup</h3>${top}<h4 class="sh">Backup</h4><p class="mute">Um arquivo com tudo: trilha, notas, páginas, diário, anotações e capas trocadas. Guarde um de vez em quando.</p><div class="acts"><button class="sec" data-act="exportar">Baixar backup</button><button class="sec" data-act="importar">Importar backup</button></div>${(()=>{const a=copias();return a.length?`<h4 class="sh">Cópias automáticas deste aparelho</h4><p class="mute">Guardadas sozinhas antes de a nuvem trocar ou juntar a trilha daqui.</p><ul class="copias">${a.map((c,i)=>`<li><span>${esc(new Date(c.t).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}))} · ${esc(resumoEst(c.s))}</span><button class="sec sm" data-act="copia" data-i="${i}">Restaurar</button></li>`).join('')}</ul>`:''})()}<div class="links">${lg?'<button class="lnk" data-act="sair">Sair deste aparelho</button><button class="lnk" data-act="sair-apagar">Sair e apagar os dados daqui</button>':''}<button class="lnk" data-act="reset">Recomeçar a trilha</button><button class="lnk" data-act="close">Fechar</button></div>`,{type:'conta'});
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
Nuvem.on('entrou',()=>{checkOwner();hideGate();SY.mfa=false;SY.welcome=false;setSync('Conectado');syncNow();setTimeout(runAcao,400)});
Nuvem.on('saiu',why=>{SY.mfa=false;setSync('Desconectado');showGate('login',why==='expirou'?'Sua sessão terminou. Entre de novo.':'')});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')schedule(300);else if(S.touched&&S.ts>LAST)syncNow()});
window.addEventListener('online',()=>schedule(300));
setInterval(()=>{if(document.visibilityState==='visible')syncNow()},120000);
if(Nuvem.problem)setSync(Nuvem.problem);
else if(!Nuvem.configured){setSync('Salvo só neste aparelho (sincronização desligada)');if(!S.setup)openOnb('inicio')}
else if(Nuvem.recoveryPending())showGate('nova');
else if(Nuvem.linkError())showGate('login','Esse link expirou ou já foi usado. Peça outro em "Esqueci a senha".');
else if(Nuvem.logged()){checkOwner();setSync('Salvo neste aparelho');syncNow()}
else showGate('login');
runAcao();
if(running()){clearInterval(TMI);TMI=setInterval(tmrTick,1000)}
}
