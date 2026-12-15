'use strict';
/* Farol (antes Trilha de leitura). Código do app; os dados pessoais ficam no servidor, não aqui. */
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
/* v16: cmbyn entra aqui de propósito, para mostrar a capa desenhada da fruta no lugar da foto */
const NOCOVER=new Set(['engenho','albergue','enquanto','malibu','crematorio','amorobvio','grimorio','cartas','cmbyn']);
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
const ATRE=/^\d{4}-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/,okAt=v=>typeof v==='string'&&ATRE.test(v)&&v.slice(0,7)>='1900-01'&&v<=today();
const dayN=s=>{const[y,m,d]=s.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
const plural=(n,a,b)=>n+' '+(n===1?a:b);

/* ---------- Estado ----------
   Catálogo + livros que você adiciona (custom) + edições (ed). order[0] é o livro atual.
   pg: páginas por livro {c: onde está, t: total}. log: páginas lidas por dia. st: dia em que começou. notes: anotações. */
function cleanBook(x,base){
  x=obj(x);const t=str(x.t,160)||(base?base.t:'');if(!t)return null;
  return {t,a:typeof x.a==='string'?x.a.trim().slice(0,120):(base?base.a:''),w:int(x.w,1,3,base?base.w:2),fio:typeof x.fio==='string'?x.fio.trim().slice(0,40):(base?base.fio:''),b:int(x.b,0,119,base?base.b:1),why:typeof x.why==='string'?x.why.trim().slice(0,240):(base?base.why:''),cu:typeof x.cu==='string'&&CURE.test(x.cu)?x.cu:'',pp:int(x.pp,0,20000,base?(+base.pp||0):0),g:typeof x.g==='string'&&/^[tsrfxlpn]$/.test(x.g)?x.g:''};
}
function build(custom,ed,vis){
  if(vis===undefined)vis=S&&!S.lg?refsDe(S):null;
  for(const k of Object.keys(B))delete B[k];
  ORDER0.forEach(id=>{if(!vis||vis.has(id))B[id]={...BASE[id]}});
  Object.keys(ed).forEach(id=>{if(!B[id])return;const e=ed[id];Object.assign(B[id],{t:e.t,a:e.a,w:e.w,fio:e.fio,why:e.why,cu:e.cu||'',pp:e.pp||0,g:e.g||''})});
  Object.keys(custom).forEach((id,n)=>{B[id]={id,...custom[id],p:false,i:1000+n,c:true}});
}
function fix(d){
  d=obj(d);
  /* v<4: estado criado pelas versões antigas (a sua conta). Nele os livros da trilha original que faltarem
     entram na trilha, como antes. A partir da v4, livro que não está em lugar nenhum fica na biblioteca. */
  const lg=own(d,'lg')?!!d.lg:(+d.v||0)<4;
  const bl=(Array.isArray(d.bl)?d.bl:[]).map(x=>str(x,40)).filter(Boolean).slice(0,120),nb=bl.length||BL.length;
  const custom={},ed={},rmIn=obj(d.rm);
  for(const [id,x] of Object.entries(obj(d.custom)))if(/^c[a-z0-9]{4,24}$/.test(id)&&!own(BASE,id)&&!own(rmIn,'del:'+id)){const c=cleanBook(x,null);if(c)custom[id]=c}
  for(const [id,x] of Object.entries(obj(d.ed)))if(own(BASE,id)){const c=cleanBook(x,BASE[id]);if(c)ed[id]=c}
  build(custom,ed,lg?null:refsDe(d));
  const seen=new Set(),ok=id=>typeof id==='string'&&own(B,id)&&!seen.has(id);
  const done=(Array.isArray(d.done)?d.done:[]).filter(x=>x&&ok(x.id)&&seen.add(x.id)).map(x=>{const o={id:x.id,r:int(x.r,0,5,0),at:ATRE.test(str(x.at,10))?str(x.at,10):'',m:int(x.m,0,9e15,0)};if(x.pr!==undefined&&x.pr!==null&&x.pr!==''&&isFinite(+x.pr))o.pr=int(x.pr,0,20000,0);const an=antOk(x.ant);if(an.length)o.ant=an;const rv=rsOk(x.rs);if(rv)o.rs=rv;return o});
  const order=(Array.isArray(d.order)?d.order:[]).filter(id=>ok(id)&&seen.add(id));
  const nao=(Array.isArray(d.nao)?d.nao:[]).filter(id=>ok(id)&&seen.add(id));
  const gone=(Array.isArray(d.gone)?d.gone:[]).filter(id=>ok(id)&&seen.add(id));
  const lib=lg?[]:(Array.isArray(d.lib)?d.lib:[]).filter(id=>ok(id)&&seen.add(id));
  const fixo=(Array.isArray(d.fixo)?d.fixo:[]).filter((id,i,a)=>typeof id==='string'&&order.indexOf(id)>0&&a.indexOf(id)===i);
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
  for(const [k,v] of Object.entries(obj(d.cov)))if(own(B,k)&&typeof v==='string'&&/^\d{6,16}$/.test(v))cov[k]=v;
  for(const [k,v] of Object.entries(obj(d.pg)))if(own(B,k)){const o=obj(v);pg[k]={c:int(o.c,0,20000,0),t:int(o.t,0,20000,0)}}
  Object.entries(obj(d.log)).filter(([k])=>DRE.test(k)).sort().slice(-20000).forEach(([k,v])=>{log[k]=int(v,0,5000,0)});
  for(const [k,v] of Object.entries(obj(d.st)))if(own(B,k)&&DRE.test(v))st[k]=v;
  for(const [k,v] of Object.entries(obj(d.notes)))if(own(B,k)&&typeof v==='string'&&v.trim())notes[k]=v.slice(0,8000);
  const q=(Array.isArray(d.q)?d.q:[]).filter(x=>x&&own(B,x.id)&&typeof x.tx==='string'&&x.tx.trim()).slice(-5000).map(x=>({id:x.id,tx:x.tx.trim().slice(0,1200),pg:int(x.pg,0,20000,0),at:typeof x.at==='string'&&DRE.test(x.at)?x.at:''}));
  const ses=(Array.isArray(d.ses)?d.ses:[]).filter(x=>x&&own(B,x.id)&&DRE.test(String(x.d))).slice(-10000).map(x=>({id:x.id,d:x.d,s:int(x.s,1,86400,1),p:int(x.p,0,5000,0)}));
  const goal={};for(const [k,v] of Object.entries(obj(d.goal)))if(/^\d{4}$/.test(k)){const n=int(v,1,500,0);if(n)goal[k]=n}
  const rm={};for(const [k,v] of Object.entries(rmIn))if(k.length<=40&&+v>0)rm[k]=+v;
  /* releitura: o livro na trilha guarda a leitura anterior; se ele saiu da trilha sem terminar, volta pra estante */
  for(const [k,v] of Object.entries(obj(d.re))){
    if(!own(B,k))continue;const o=obj(v),x={r:int(o.r,0,5,0),at:ATRE.test(str(o.at,10))?str(o.at,10):''};
    if(o.pr!==undefined&&o.pr!==null&&o.pr!==''&&isFinite(+o.pr))x.pr=int(o.pr,0,20000,0);
    const an=antOk(o.ant);if(an.length)x.ant=an;{const rv=rsOk(o.rs);if(rv)x.rs=rv}
    if(order.includes(k))re[k]=x;else if(!seen.has(k)){seen.add(k);done.push(deRe(k,x,Date.now()));delete rm[k]}
  }
  const out={v:4,m1:true,q,ses,goal,lg,setup:lg||!!d.setup,pace:int(d.pace,0,12,0),ts:+d.ts||0,touched:!!d.touched,done,order,nao,gone,blk,bl,paused,re,cov,custom,ed,pg,log,st,notes,rm,av:int(d.av,0,1e6,0),lib,fixo,modo:!lg&&d.modo==='auto'?'auto':'manual'};
  /* campos de versões futuras ficam guardados e voltam intactos pra nuvem */
  for(const k of Object.keys(d))if(!own(out,k)&&!/^(__proto__|constructor|prototype)$/.test(k))out[k]=d[k];
  return out;
}
const START=()=>({v:4,setup:false,done:[],order:[]});
let S;
try{const j=localStorage.getItem(KEY);S=fix(j?JSON.parse(j):START())}catch(e){/* estado ilegível: guarda o texto cru antes de começar do zero */try{localStorage.setItem('trilha-ilegivel-v1',localStorage.getItem(KEY)||'')}catch(_){}S=fix(START())}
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
  S.order=S.order.filter(x=>x!==id);S.nao=S.nao.filter(x=>x!==id);S.gone=S.gone.filter(x=>x!==id);S.lib=S.lib.filter(x=>x!==id);S.fixo=S.fixo.filter(x=>x!==id);
  const d=S.done.find(x=>x.id===id);S.done=S.done.filter(x=>x.id!==id);return d;
}
/* pôr na trilha: 'now' (ler agora), 'next' (a seguir) ou 'fit' (no fim, encaixado pelo peso) */
function toTrail(id,where){
  keep();const d=detach(id);delete S.re[id];
  /* releitura: guarda a leitura anterior (data, nota e páginas) e zera o marcador de página */
  if(d){const o={r:d.r,at:d.at},tot=pagesOf(id);if(d.at&&tot)o.pr=offLog(d);if(d.ant&&d.ant.length)o.ant=d.ant;if(d.rs)o.rs=d.rs;S.re[id]=o;delete S.st[id];delete S.paused[id];if(S.pg[id])S.pg[id].c=0}
  const cur=S.order[0];
  if(where==='now'){S.order.unshift(id);if(cur&&!own(S.re,cur))S.paused[cur]=true;if(S.order[1])setBlock(id,blockOf(S.order[1]))}
  else if(where==='next'&&S.order.length){S.order.splice(1,0,id);if(S.lg){setBlock(id,blockOf(S.order[0]));rebalance(2)}else if(S.modo==='auto')S.fixo.push(id)}
  else if(!S.lg)S.order.push(id);
  else{const lb=lastBlock();setBlock(id,lb);S.order.push(id);rebalance(Math.min(2,S.order.length))}
  save();
  const i=S.order.indexOf(id),t=B[id].t;
  toast(d?(i===0?'Relendo '+t+'.':t+' vai ser relido, na posição '+(i+1)+'.'):(i===0?'Agora você está lendo '+t+'.'+(cur?' '+B[cur].t+' ficou pausado.':''):i===1?t+' é o próximo.':t+' entrou na trilha, na posição '+(i+1)+'.'),true);
}
function toLib(id){
  keep();const re=S.re[id];detach(id);delete S.re[id];
  if(re){S.done.push(deRe(id,re));save();toast('Releitura cancelada. '+B[id].t+' continua na estante.',true);return}
  if(S.lg&&!B[id].lib&&!S.gone.includes(id))S.gone.push(id);else if(!S.lg&&!S.lib.includes(id))S.lib.push(id);save();toast(B[id].t+' voltou pra biblioteca.',true);
}
function notRead(id){if(own(S.re,id)){toLib(id);return}keep();detach(id);S.nao.push(id);save();toast(B[id].t+' foi pra "não vou ler".',true)}
function markRead(id,r,at,rs){
  keep();const inOrder=S.order.includes(id),old=S.re[id];detach(id);delete S.re[id];delete S.paused[id];
  if(!r&&old&&old.r)r=old.r;
  const when=at===undefined?(inOrder?today():''):(okAt(at)?at:'');
  const rec={id,r:r||0,at:when};
  {const pr=prDe(id);if(pr!==undefined)rec.pr=pr}{const v=rsOk(rs);if(v)rec.rs=v}
  if(old)withAnt(rec,old);
  S.done.push(rec);
  if(inOrder){if(S.pg[id]&&S.pg[id].t)S.pg[id].c=S.pg[id].t;if(when===today()&&!own(S.log,today()))S.log[today()]=0}
  save();toast(B[id].t+(inOrder?' concluído.':' foi pra estante.')+(r?' '+'★'.repeat(r):''),true,{act:'exp',id,label:'Exportar'});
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
  return `${ONB&&ONB.step==='quero'?`<p class="eyebrow">Passo 2 de 3</p><h3>${esc(title)}</h3><p class="mute">${esc(sub)}</p>`:`<p class="eyebrow">${esc(sub)}</p><h3>${esc(title)}</h3>`}
<input class="search" id="oq" type="search" placeholder="Buscar título ou autor" aria-label="Buscar" value="${esc(ONB.q)}" style="margin-top:12px">
<ol class="pickg" id="og">${L.map(id=>`<li><button class="pick" data-act="onb-t" data-id="${id}" aria-pressed="${set.has(id)}">${cover(id,'cv-f')}<b>${esc(B[id].t)}</b><small>${esc(B[id].a)}</small></button>${dates&&set.has(id)?onbChip(id):''}</li>`).join('')||'<li class="mute">Nada encontrado.</li>'}</ol>
<div class="sticky"><span class="mute" id="ocnt" style="margin:0">${onbCnt(set.size)}</span><span style="display:flex;gap:8px">${back?`<button class="ghost" data-act="onb-go" data-s="${back}">Voltar</button>`:''}<button class="pri" data-act="onb-go" data-s="${next}">${next==='fim'?(ONB&&ONB.mode==='review'?'Pronto':'Salvar'):'Continuar'}</button></span></div>`;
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
    h=onbPick(o.lidos,onbLidosIds(o),'Quais desses você já leu?','Toque nas capas',o.mode==='montar'?'quero':'fim',o.mode==='review'?'':'inicio',o.dates).replace('<ol class="pickg"',onbFilters(o)+'<p class="hint" style="margin:6px 0 0">'+(o.mode==='review'?'Toque na capa de um livro que você leu: ele vai pra estante e já pergunta o mês. Tudo fica salvo na hora.':'Toque na capa de um livro que você leu e diga o mês em que terminou. Não lembra? É só pular.')+'</p><ol class="pickg"').replace('</ol>\n<div class="sticky">','</ol>'+onbOlLidos(o)+'\n<div class="sticky">').replace('placeholder="Buscar título ou autor"','placeholder="Buscar qualquer livro"');
  }else if(o.step==='quero'){
    const ids=catalogIds().filter(id=>!o.lidos.has(id)).sort(byTitle);
    h=onbPick(o.quero,ids,'O que você quer ler?','Busque qualquer livro ou escolha entre as sugestões. Eu ordeno tudo no próximo passo.','ritmo','lidos').replace('<input class="search" id="oq" type="search" placeholder="Buscar título ou autor"','<input class="search" id="oq" type="search" placeholder="Buscar qualquer livro"').replace('<ol class="pickg"',onbQueroTop(o)+'<h4 class="sh">Sugestões, de A a Z</h4><ol class="pickg"');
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
  S.done=S.done.filter(x=>o.lidos.has(x.id)).concat(lidos.filter(id=>!old.has(id)).map(id=>{const o={id,r:0,at:''},pr=prDe(id);if(pr!==undefined)o.pr=pr;return o}));
  for(const x of S.done)if(o.dates.has(x.id)){const v=o.dates.get(x.id);x.at=okAt(v)?v:''}
  for(const id of lidos){S.order=S.order.filter(x=>x!==id);S.nao=S.nao.filter(x=>x!==id);if(own(S.re,id)){const x=S.done.find(d=>d.id===id);if(x)withAnt(x,S.re[id])}delete S.re[id]}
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
    const set=o.quero;if(set.has(id)){set.delete(id);onbSolta(id)}else set.add(id);
    $$(`#og [data-act=onb-t][data-id="${id}"]`).forEach(b=>b.setAttribute('aria-pressed',String(set.has(id))));onbDraft();const c=$('#ocnt');if(c)c.textContent=onbCnt(set.size);const w=$('#chosw');if(w)w.outerHTML=onbChos(o);return;
  }
  if(a==='onb-f'){o.f=el.dataset.v;onbRender();$('#mbody').scrollTop=0;return}
  if(a==='onb-go'){const s=el.dataset.s;if(s==='fim'){onbFinish();return}o.step=s;o.q='';onbDraft();onbRender();$('#mbody').scrollTop=0}
}

/* ---------- Sprint 1: busca na Open Library ----------
   Só o texto da busca sai do aparelho (sem conta, sem cookies, sem referer). Capas ficam como link
   pro covers.openlibrary.org; a capa enviada por você continua tendo prioridade. */
const olCover=(c,s)=>'https://covers.openlibrary.org/b/id/'+c+'-'+s+'.jpg';
let OLC=null,OLT=null;
/* bg: busca em segundo plano (páginas que faltam), com controle próprio pra não cancelar a busca que a pessoa está fazendo */
async function olSearch(q,bg){
  let ctl;if(bg)ctl=new AbortController();else{if(OLC)OLC.abort();ctl=OLC=new AbortController()}
  let late=false;const tm=setTimeout(()=>{late=true;ctl.abort()},15000);
  const u='https://openlibrary.org/search.json?q='+encodeURIComponent(q.slice(0,120))+'&fields=title,author_name,cover_i,number_of_pages_median,first_publish_year,subject&limit=8';
  let j;
  try{const r=await fetch(u,{signal:ctl.signal,credentials:'omit',referrerPolicy:'no-referrer',mode:'cors'});if(!r.ok)throw new Error('ol '+r.status);j=await r.json()}
  catch(e){if(late)throw new Error('ol demorou');throw e}
  finally{clearTimeout(tm)}
  return (Array.isArray(j&&j.docs)?j.docs:[]).map(d=>({t:str(d.title,160),a:Array.isArray(d.author_name)?str(d.author_name.slice(0,3).join(', '),120):'',c:Number.isInteger(d.cover_i)&&d.cover_i>0&&d.cover_i<1e12?d.cover_i:0,p:int(d.number_of_pages_median,1,20000,0),g:subjGenre(d.subject,d.first_publish_year),y:int(d.first_publish_year,1,3000,0)})).filter(x=>x.t);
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
  M.olLock=true;const te=f.elements.namedItem('t'),dig=te.value.trim(),mant=dig.length>=3&&!tituloParece(dig,x.t),cc=capaIrma(x,M.ol);
  te.value=mant?dig.charAt(0).toUpperCase()+dig.slice(1):x.t;if(x.a)f.elements.namedItem('a').value=x.a;
  M.cu=cc?olCover(cc,'L'):'';M.pages=x.p||0;$('#olr').hidden=true;{const pe=f.elements.namedItem('pp');if(pe&&x.p)pe.value=x.p;const ge=f.elements.namedItem('g');if(ge&&x.g&&!ge.value)ge.value=x.g}
  const fl=f.elements.namedItem('cv');if(fl)fl.value='';
  formPreview();
  $('#fcvn').textContent=cc?(mant?'Capa da edição "'+x.t+'" (Open Library)':'Capa da Open Library')+(x.p?' · '+x.p+' páginas':''):'Sem capa na Open Library: o app usa a capa tipográfica.';
  setTimeout(()=>{if(M)M.olLock=false},600);
}
function setCu(id,url){
  if(!own(B,id)||(url&&!CURE.test(url)))return;keep();
  if(B[id].c){if(url)S.custom[id].cu=url;else delete S.custom[id].cu}
  else{const e=S.ed[id]||{t:BASE[id].t,a:BASE[id].a,w:BASE[id].w,fio:BASE[id].fio,why:BASE[id].why};if(url)e.cu=url;else delete e.cu;const b=BASE[id];if(!e.cu&&!e.g&&b.t===e.t&&b.a===e.a&&b.w===e.w&&b.fio===e.fio&&b.why===e.why)delete S.ed[id];else S.ed[id]=e}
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
  else if(a==='adicionar')openBusca();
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
function addQuote(id,tx,pg){keep();S.q.push({id,tx,pg,at:today()});if(S.q.length>5000)S.q=S.q.slice(-5000);save();openBook(id);toast('Trecho guardado.',true)}
function delQuote(i){const x=S.q[i];if(!x)return;keep();S.q.splice(i,1);save();toast('Trecho apagado.',true)}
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
  const p=S.pg[id]||{c:0,t:0},d=Math.max(0,(p.t?Math.min(c,p.t):c)-p.c);
  if(s>=30)S.ses.push({id,d:today(),s:Math.min(s,86400),p:d});
  if(S.ses.length>10000)S.ses=S.ses.slice(-10000);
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
  const books=leituras().filter(x=>x.at.startsWith(y)),days=Object.keys(S.log).filter(k=>k.startsWith(y)).sort();
  const pages=days.reduce((a,k)=>a+(S.log[k]||0),0),secs=S.ses.filter(x=>x.d.startsWith(y)).reduce((a,x)=>a+x.s,0);
  let best=0,run=0,prev=null;for(const d of days){const n=dayN(d);run=prev!==null&&n===prev+1?run+1:1;best=Math.max(best,run);prev=n}
  const five=[...new Set(books.filter(x=>x.r===5).map(x=>x.id))],top=books.slice().sort((a,b)=>b.r-a.r)[0];
  const au={};books.forEach(x=>{const a=B[x.id].a;if(a)au[a]=(au[a]||0)+1});const ta=Object.entries(au).sort((a,b)=>b[1]-a[1])[0];
  const longest=books.map(x=>[x.id,(S.pg[x.id]||{}).t||0]).sort((a,b)=>b[1]-a[1])[0];
  return {y,books,n:books.length,pages,days:days.length,best,secs,five,top:top&&top.r?top.id:'',author:ta&&ta[1]>1?ta[0]:'',longest:longest&&longest[1]?longest:null,quotes:S.q.filter(x=>x.at.startsWith(y)).length};
}
function renderMeta(){
  const y=YR(),g=S.goal[y]||0,st=yearStats(y),el=$('#meta');
  const doy=dayN(today())-dayN(y+'-01-01')+1,exp=g?g*doy/365:0;
  const line=!g?'Defina quantos livros quer terminar este ano.':st.n>=g?'Meta batida!'+(st.n>g?' '+plural(st.n-g,'livro','livros')+' além.':''):st.n>=Math.floor(exp)?'No ritmo, ou à frente dele.':'Um pouco atrás do ritmo: faltam '+plural(g-st.n,'livro','livros')+'.';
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
document.addEventListener('change',e=>{if(e.target.id==='mpys'&&MP){MP.y=+e.target.value;mpSync()}if(e.target.id==='xrs'&&M&&M.type==='exp'){M.rs=e.target.checked;UI.xr=M.rs;storeUI();expPrev()}});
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
    const rec=old?Object.assign({},old,{at:okAt(v)?v:old.at||''}):{id,r:0,at:okAt(v)?v:''};if(rec.pr===undefined){const pr=prDe(id);if(pr!==undefined)rec.pr=pr}if(own(S.re,id))withAnt(rec,S.re[id]);S.done.push(rec);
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
const onbLocked=()=>!!(M&&M.type==='onb'&&ONB&&ONB.mode!=='review'&&!(ONB.step==='inicio'&&ONB.reset))||!!(M&&(M.type==='pe'||M.type==='pronta')&&PE&&!PE.reset);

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
  const c=$('#ocnt');if(c)c.textContent=onbCnt(o.lidos.size);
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

/* cor em hexadecimal para [r,g,b] (as capas desenhadas hoje saem do gênero, seção v15) */
const hexRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));

/* ---------- v13: retrospectiva do mês e botão de baixar ---------- */
const pLabel=p=>p.length===7?MES[+p.slice(5,7)-1].toLowerCase()+' de '+p.slice(0,4):p;
const pShort=p=>p.length===7?MESC[+p.slice(5,7)-1]+'/'+p.slice(0,4):p;
const prevM=p=>{let y=+p.slice(0,4),m=+p.slice(5,7)-1;if(!m){m=12;y--}return y+'-'+String(m).padStart(2,'0')};
function retroMonths(){
  const s=new Set();
  leituras().forEach(x=>s.add(x.at.slice(0,7)));
  Object.keys(S.log).forEach(k=>{if(S.log[k])s.add(k.slice(0,7))});
  S.ses.forEach(x=>s.add(x.d.slice(0,7)));
  return [...s].filter(m=>/^\d{4}-\d{2}$/.test(m)).sort().reverse();
}
/* números do período (ano "2026" ou mês "2026-12"), no estilo do resumo mensal dos apps de música */
/* páginas de um livro terminado que não passaram pelo diário. Contam no mês em que ele terminou. */
function offLog(x){
  const tot=pagesOf(x.id);
  if(x.old)return x.pr!==undefined?Math.min(x.pr,tot||x.pr):tot;
  if(!S.st[x.id])return tot;
  if(x.pr!==undefined)return Math.min(x.pr,tot||x.pr);
  /* marcado como lido pela lista antes da v21: o marcador parou antes do fim, então vale o que faltava */
  {const p=S.pg[x.id];if(p&&p.t&&p.c<p.t)return Math.max(0,tot-p.c)}
  /* terminado antes da v18: desconta o que o diário registrou entre o começo e o fim */
  const a=S.st[x.id],z=x.at?(x.at.length===10?x.at:x.at+'-31'):today();
  let lg=0;for(const [k,v] of Object.entries(S.log))if(k>=a&&k<=z)lg+=+v||0;
  return Math.max(0,tot-lg);
}
function pStats(p){
  const st=yearStats(p);let bd=null;
  /* livros terminados no período que não foram acompanhados no app (marcados como lidos): as páginas deles
     não estão no diário, então entram pelo total da edição */
  st.logPages=st.pages;
  st.pages+=st.books.reduce((a,x)=>a+offLog(x),0);
  st.noPages=[...new Set(st.books.filter(x=>!pagesOf(x.id)).map(x=>x.id))];
  for(const [k,v] of Object.entries(S.log))if(k.startsWith(p)&&v>0&&(!bd||v>bd[1]))bd=[k,v];
  const fc={},tb={};
  st.books.forEach(x=>{const f=B[x.id].fio;if(f)fc[f]=(fc[f]||0)+2});
  S.ses.filter(x=>x.d.startsWith(p)&&own(B,x.id)).forEach(x=>{tb[x.id]=(tb[x.id]||0)+x.s;const f=B[x.id].fio;if(f)fc[f]=(fc[f]||0)+1});
  const tf=Object.entries(fc).sort((a,b)=>b[1]-a[1])[0],mt=Object.entries(tb).sort((a,b)=>b[1]-a[1])[0];
  st.bestDay=bd;st.fio=tf?tf[0]:'';
  st.feat=st.top||(mt?mt[0]:'')||(st.books.length?st.books[st.books.length-1].id:'');
  if(p.length===7){const pv=yearStats(prevM(p));st.prevPages=pv.pages+pv.books.reduce((a,x)=>a+offLog(x),0);st.prevLabel=MES[+prevM(p).slice(5,7)-1].toLowerCase()}
  return st;
}
const canShareFiles=()=>{try{return !!(navigator.canShare&&navigator.canShare({files:[new File([new Blob(['x'])],'t.png',{type:'image/png'})]}))}catch(e){return false}};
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
  const ids=pStats(p).noPages,got={};toast('Procurando as páginas na Open Library...');
  for(const id of ids){
    try{const R=await olSearch(B[id].t+' '+(B[id].a||''),true);const x=R.find(r=>r.p>0);if(x)got[id]=x.p}
    catch(e){if(e&&e.name==='AbortError')continue;break}
  }
  const ok=Object.keys(got).filter(id=>own(B,id)&&!pagesOf(id)),n=ok.length;
  if(n){keep();for(const id of ok)S.pg[id]={c:S.order.includes(id)?0:got[id],t:got[id]};save()}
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
   2) Uma capa recusada pelo servidor não trava mais a sincronização da trilha. */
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
  trocaS(fix(c.s));S.setup=true;quiet();UNDO=null;render();closeM();toast('Cópia restaurada. Ela vai pra nuvem na próxima sincronização.');
}
/* mensagem de erro com o motivo que o servidor deu (ajuda a achar a causa) */
function syncErr(e,manual){
  erroGuarda('sincronização: '+(e&&e.status)+' '+(e&&e.code||'')+' '+String(e&&e.message||'').slice(0,90));
  const det=e&&e.status?` (${e.status}${e.code&&e.code!=='undefined'?' · '+e.code:''}${e.message?': '+String(e.message).slice(0,90):''})`:'';
  if(e&&(e.status===401||e.status===403)){SY.mfa=false;setSync('O servidor recusou o acesso'+det+'. Salvo neste aparelho')}
  else if(e&&e.status===0)setSync('Sem conexão com o servidor. Salvo neste aparelho');
  else setSync('Não consegui sincronizar agora'+det+'. Salvo neste aparelho');
  if(manual)toast('Não consegui sincronizar agora.');
}

/* ---------- v15: capas desenhadas por gênero ----------
   Cada livro sem capa ganha uma ilustração em SVG que combina com o gênero:
   terror e suspense com cara de terror e suspense, romance com cara de romance, e os livros
   mais formais (clássicos, literatura, não ficção) com estética sóbria. Sempre a mesma pra cada livro
   (sorteio fixo a partir do título e do autor), com várias composições e paletas por gênero. */
const GEN={semideuses:'f',enquanto:'r',mentindo:'s',orlando:'k',it:'t',crematorio:'n',princesa:'p',meianoite:'f',morisaki:'l',sombra:'f',quinze:'r',daisy:'r',malibu:'r',doismorrem:'r',lugares:'r',vermelho:'r',noitesbrancas:'k',giz:'s',vilarejo:'t',bruxa:'p',amorobvio:'r',ladykillers:'s',ondas:'k',farol:'k',quarto:'n',estrangeiro:'k',castelo:'t',ivan:'k',lanterna:'l',subsolo:'k',colina:'t',metamorfose:'k',veronika:'l',tabacaria:'p',dorian:'k',tristeza:'k',cmbyn:'r',gatsby:'k',ove:'l',cafe:'l',bras:'k',capitaes:'k',apanhador:'k',less:'l',quartovista:'r',dalloway:'k',mulher:'n',frank:'t',charing:'n',veneza:'k',medicina:'n',cartas:'n',anna:'k',encontre:'r',respiracao:'n',arantes:'n',descanso:'l',estrela:'k',estrada:'l',someone:'l',sunburn:'r',ripley:'s',parafuso:'t',arquitetura:'n',malnosso:'s',teto:'n',sangue:'s',vidas:'k',cortico:'k',engenho:'k',processo:'k',maurice:'r',intermitencias:'l',vestigios:'l',redoma:'k',ariel:'p',moscas:'k',addie:'f',cemanos:'k',orgulho:'k',giovanni:'r',espiritos:'l',irmaos:'l',amiga:'l',anne:'n',anos:'k',arturo:'k',morro:'k',saboroso:'t',leveza:'l',estepe:'k',falencia:'k',aia:'x',albergue:'s',pachinko:'l',rosa:'s',noite:'t',aguaviva:'p',karamazov:'k',sertao:'k',adriano:'k',ulysses:'k',ruina:'f',grimorio:'f',cegueira:'l',admiravel:'x',laranja:'x',casmurro:'k',klara:'x',algernon:'x',chiang:'x',sidarta:'k',sofia:'n',btk:'s',sexta13:'t',maldicaomar:'t',soltormenta:'f',corcaiu:'t',sussurros:'t',dunwich:'t',cthulhu:'t',antigos:'t',exteriores:'t',servicais:'t',favlove:'t',doyle:'t',poe:'t',cabomedo:'s',parada:'r',ficaentre:'r',anticristo:'n',contosclarice:'k',cronicas:'n'};
const GENL={t:'Terror',s:'Suspense e crime',r:'Romance',f:'Fantasia',x:'Ficção científica',k:'Clássicos',l:'Ficção contemporânea',p:'Poesia',n:'Não ficção'};
const FIOGEN={'O lado escuro':'s','Amor e identidade':'r','Fantasia':'f','Repertório':'l','Carreira':'n'};
function genreOf(b){
  if(b&&b.g&&GENL[b.g])return b.g;
  if(b&&b.id&&GEN[b.id])return GEN[b.id];
  return (b&&FIOGEN[b.fio])||'';
}
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rr=(r,a,b)=>a+(b-a)*r(),ri=(r,a,b)=>Math.floor(rr(r,a,b+1)),pick=(r,a)=>a[Math.floor(r()*a.length)],f1=n=>Math.round(n*10)/10;
function hx2(h){h=String(h).replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16)||0)}
/* v16: a escolha do modelo e da paleta fica num lugar só, para a capa e a cor da lombada sempre baterem.
   Me Chame pelo Seu Nome tem capa fixa (a fruta); título com número em não ficção, literatura ou ficção científica usa a grade com o número. */
/* ---------- capa tipográfica ----------
   Uma família só (Newsreader), cor pelo gênero (três tons por gênero, sorteio fixo pelo título e autor)
   e o autor embaixo, sobre uma régua fina. Substitui os desenhos de antes, que destoavam na retrospectiva. */
const TIPO={t:['#2a2236','#1f2b2b','#3a2026'],s:['#2f3a40','#45372a','#233544'],r:['#6e2738','#86394a','#5c2f48'],f:['#2d4a3e','#4a3f22','#2e3e5c'],x:['#1f3f4f','#2b3140','#24484f'],k:['#3b2f2a','#2f3d35','#4a2b2b'],l:['#1d4b57','#6b3a2e','#3e5a3a'],p:['#7a4a2a','#55653a','#6b3a4a'],n:['#2f3d58','#3d4a3a','#5a4a2f']};
const TIPO_INK='#f3f1eb';
function coverPick(b){const g=genreOf(b),r=rng(hsh(norm(b.t||'')+'|'+norm(b.a||'')));return {g,r,pal:[pick(r,TIPO[g]||TIPO.l),TIPO_INK]}}
function coverArt(b){
  const {g,pal}=coverPick(b);
  return {g,pos:'pt',f:'tipo',ink:pal[1],band:pal[0],svg:`<svg class="art" viewBox="0 0 200 300" preserveAspectRatio="none" aria-hidden="true"><rect width="200" height="300" fill="${pal[0]}"/><rect width="9" height="300" fill="#000" fill-opacity=".16"/></svg>`};
}
const coverPal=b=>coverPick(b).pal;

/* ---------- v15: número de páginas de todos os livros ----------
   Páginas aproximadas da edição brasileira mais comum de cada livro do catálogo. Servem de padrão:
   o número da sua edição (Agora, "Quantas páginas tem sua edição?", ou a ficha) sempre vale mais. */
const PAG={semideuses:368,enquanto:304,mentindo:384,orlando:256,it:1104,crematorio:256,princesa:208,meianoite:308,morisaki:160,sombra:288,quinze:208,daisy:360,malibu:352,doismorrem:392,lugares:336,vermelho:400,noitesbrancas:96,giz:272,vilarejo:96,bruxa:208,amorobvio:336,ladykillers:304,ondas:256,farol:240,quarto:200,estrangeiro:128,castelo:176,ivan:96,lanterna:224,subsolo:152,colina:240,metamorfose:104,veronika:224,tabacaria:64,dorian:256,tristeza:128,cmbyn:288,gatsby:208,ove:368,cafe:208,bras:240,capitaes:280,apanhador:256,less:288,quartovista:272,dalloway:224,mulher:96,frank:304,charing:112,veneza:128,medicina:304,cartas:864,anna:816,encontre:304,respiracao:224,arantes:192,descanso:288,estrela:88,estrada:240,someone:304,sunburn:320,ripley:304,parafuso:176,arquitetura:432,malnosso:352,teto:160,sangue:432,vidas:176,cortico:256,engenho:208,processo:288,maurice:272,intermitencias:208,vestigios:272,redoma:288,ariel:224,moscas:240,addie:512,cemanos:448,orgulho:424,giovanni:208,espiritos:480,irmaos:200,amiga:336,anne:352,anos:440,arturo:448,morro:416,saboroso:192,leveza:320,estepe:256,falencia:384,aia:368,albergue:300,pachinko:528,rosa:592,noite:704,aguaviva:96,karamazov:1008,sertao:560,adriano:336,ulysses:1112,ruina:352,grimorio:448,cegueira:312,admiravel:312,laranja:224,casmurro:256,klara:304,algernon:288,chiang:368,sidarta:176,sofia:560,btk:304,sexta13:400,maldicaomar:304,soltormenta:336,corcaiu:240,sussurros:256,dunwich:240,cthulhu:208,antigos:400,exteriores:400,servicais:400,favlove:288,doyle:256,poe:272,cabomedo:224,parada:320,ficaentre:368,anticristo:144,contosclarice:656,cronicas:760};
/* páginas de um livro: a sua edição, senão o número do livro adicionado, senão o do catálogo */
const pagesOf=id=>(S.pg[id]&&S.pg[id].t)||(B[id]&&(+B[id].pp||PAG[id]))||0;

/* ---------- v15: nada se perde ----------
   1) Livros lidos se juntam pela união dos dois lados: um aparelho nunca apaga o que o outro marcou.
      Só sai da estante o que foi desmarcado depois de marcado (com a hora de cada mudança).
   2) Uma data, nota ou número de páginas preenchido nunca é trocado por um vazio na junção.
   3) Versão antiga do app não grava por cima de dados de uma versão mais nova: ela recarrega.
   4) Campos que esta versão não conhece (de versões futuras) são guardados e devolvidos intactos. */
const APPV=27;
var PREV=null,PREVO=null;
const doneSig=x=>(x.r||0)+'|'+(x.at||'')+'|'+(x.rs||'');
function trackDone(){
  if(PREVO===S&&PREV){
    const now=Date.now(),cur=new Set();S.rm=obj(S.rm);
    for(const x of S.done){cur.add(x.id);const p=PREV.get(x.id);if(p===undefined){x.m=now;delete S.rm[x.id]}else if(p!==doneSig(x))x.m=now}
    for(const id of PREV.keys())if(!cur.has(id))S.rm[id]=now;
  }
  PREVO=S;PREV=new Map(S.done.map(x=>[x.id,doneSig(x)]));
}
function mergeDone(nw,od){
  const rm={...obj(od.rm)};for(const [k,v] of Object.entries(obj(nw.rm)))rm[k]=Math.max(+v||0,+rm[k]||0);
  const by=new Map();
  for(const x of [...(Array.isArray(nw.done)?nw.done:[]),...(Array.isArray(od.done)?od.done:[])]){
    if(!x||typeof x.id!=='string')continue;
    const y=by.get(x.id);if(!y){by.set(x.id,{...x});continue}
    const a=(+x.m||0)>(+y.m||0)?x:y,b=a===x?y:x,z={...b,...a};
    if(!z.at&&b.at)z.at=b.at;if(!z.r&&b.r)z.r=b.r;z.m=Math.max(+x.m||0,+y.m||0);if(!z.rs&&b.rs)z.rs=b.rs;const an=antUne(a.ant,b.ant);if(an.length)z.ant=an;else delete z.ant;by.set(x.id,z);
  }
  nw.done=[...by.values()].filter(x=>!(rm[x.id]&&rm[x.id]>(+x.m||0)));
  for(const k of Object.keys(rm))if(!k.startsWith('del:')&&Date.now()-rm[k]>400*864e5)delete rm[k];
  nw.rm=rm;
  const inDone=new Set(nw.done.map(x=>x.id)),has=new Set([...(nw.order||[]),...(nw.nao||[]),...(nw.gone||[])]);
  nw.order=(Array.isArray(nw.order)?nw.order:[]).filter(id=>!inDone.has(id));
  for(const id of Array.isArray(od.order)?od.order:[])if(!inDone.has(id)&&!has.has(id)){nw.order.push(id);has.add(id)}
  for(const k of ['nao','gone']){nw[k]=Array.isArray(nw[k])?nw[k]:[];for(const id of Array.isArray(od[k])?od[k]:[])if(!inDone.has(id)&&!has.has(id)){nw[k].push(id);has.add(id)}}
  for(const [k,v] of Object.entries(obj(od.pg))){const q=obj(nw.pg&&nw.pg[k]);if(!q.t&&obj(v).t){nw.pg=obj(nw.pg);nw.pg[k]={c:Math.max(+q.c||0,+obj(v).c||0),t:+obj(v).t}}}
  for(const [k,v] of Object.entries(obj(od.custom))){const c=obj(nw.custom)[k];if(c&&!c.pp&&v&&v.pp)c.pp=v.pp}
  return nw;
}
const isOutdated=st=>(+obj(st).av||0)>APPV;
function outdated(){
  setSync('Há uma versão nova do app. Atualizando...');
  let n=0;try{n=+sessionStorage.getItem('trilha-recarga')||0}catch(e){}
  if(n<2){try{sessionStorage.setItem('trilha-recarga',String(n+1))}catch(e){}setTimeout(()=>location.reload(),600)}
  else setSync('Há uma versão nova do app. Feche e abra de novo pra atualizar (nada foi gravado por esta versão).');
}
/* atualização automática: quando um service worker novo assume, recarrega assim que não houver janela aberta */
let RELOAD=false;
if('serviceWorker' in navigator&&location.protocol!=='file:'){
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!$('#m')||$('#m').hidden)location.reload();else RELOAD=true});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{})});
}

/* ---------- v15: versões guardadas na nuvem ---------- */
async function openHist(){
  modal(`<p class="eyebrow">Conta</p><h3>Versões guardadas na nuvem</h3><p class="mute">O servidor guarda sozinho uma versão da sua trilha a cada meia hora de uso e sempre que um livro lido ou uma data some. Ficam as 60 mais recentes.</p><div id="hist"><p class="mute">Carregando...</p></div><div class="acts"><button class="ghost" data-act="conta">Voltar</button></div>`,{type:'hist'});
  let L=null,err='';try{L=await Nuvem.historico()}catch(e){err=e&&e.status===404?'O histórico ainda não está ligado no servidor: rode o arquivo supabase/historico.sql no Supabase (PASSO_A_PASSO, seção 9).':'Não consegui buscar as versões agora.'}
  const el=$('#hist');if(!el)return;
  el.innerHTML=err?`<p class="mute">${esc(err)}</p>`:!L.length?'<p class="mute">Ainda não há versões guardadas. A primeira aparece na próxima mudança.</p>':`<ul class="copias">${L.map(v=>`<li><span>${esc(new Date(v.criado_em).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}))} · ${plural(+v.lidos||0,'lido','lidos')}, ${plural(+v.datas||0,'com data','com data')}</span><button class="sec sm" data-act="hist-rest" data-i="${esc(String(v.id))}">Restaurar</button></li>`).join('')}</ul>`;
}
async function histRestore(id){
  let v=null;try{v=await Nuvem.historicoEstado(id)}catch(e){}
  if(!v||!v.estado){toast('Não consegui buscar essa versão.');return}
  keep();guardaCopia('antes de restaurar uma versão da nuvem');
  const ts=S.ts;trocaS(fix(v.estado));S.setup=true;S.ts=ts;quiet();UNDO=null;render();closeM();
  toast('Versão restaurada. Ela vai pra nuvem agora.');schedule(300);
}

/* ---------- v15: páginas de livros adicionados (Open Library), uma vez por sessão ---------- */
let AUTOP=false;
async function autoPages(){
  if(AUTOP||navigator.onLine===false)return;AUTOP=true;
  const ids=Object.keys(S.custom).filter(id=>!pagesOf(id)).slice(0,30);let n=0;
  for(const id of ids){try{const R=await olSearch(B[id].t+' '+(B[id].a||''),true);const x=R.find(z=>z.p>0);if(x&&S.custom[id]&&!S.custom[id].pp){S.custom[id].pp=x.p;n++}}catch(e){if(!(e&&e.name==='AbortError'))break}}
  if(n){build(S.custom,S.ed);save()}
}

/* ---------- v15: 12 visuais da retrospectiva do mês (a ordem muda a cada ano) ---------- */
const RTEMAS=[
  {n:'Entardecer no mar',bg:['#2a1e3f','#7a3b4f','#cf6a4c'],ink:'#f2f8f7',num:'#ffd2c2',sub:'rgba(242,248,247,.85)',foot:'#f3f7f6',fink:'#13252a',d:'mar'},
  {n:'Noite estrelada',bg:['#050a1f','#0f1d4a','#26357a'],ink:'#eef2ff',num:'#ffe9a8',sub:'rgba(238,242,255,.8)',foot:'#0b1230',fink:'#eef2ff',d:'estrelas'},
  {n:'Aurora',bg:['#04141a','#0b2e33','#0f3d3e'],ink:'#e9fff7',num:'#8cffc1',sub:'rgba(233,255,247,.8)',foot:'#e9fff7',fink:'#04141a',d:'aurora'},
  {n:'Floresta',bg:['#0e2a1c','#1f4d32','#3b6b45'],ink:'#f1f7ee',num:'#f6d98b',sub:'rgba(241,247,238,.82)',foot:'#0b1f15',fink:'#f1f7ee',d:'floresta'},
  {n:'Outono',bg:['#4a1c0c','#8a3b12','#c9711c'],ink:'#fff5e6',num:'#ffe08a',sub:'rgba(255,245,230,.85)',foot:'#fff5e6',fink:'#4a1c0c',d:'folhas'},
  {n:'Cerejeiras',bg:['#fff1f4','#ffd6e0','#ffb3c6'],ink:'#4a1d2b',num:'#c9184a',sub:'rgba(74,29,43,.8)',foot:'#4a1d2b',fink:'#fff1f4',d:'petalas'},
  {n:'Deserto',bg:['#f9e0b5','#f2b880','#e08e5a'],ink:'#3d2314',num:'#8c2f1b',sub:'rgba(61,35,20,.8)',foot:'#3d2314',fink:'#f9e0b5',d:'dunas'},
  {n:'Chuva',bg:['#1c2733','#2f3e4e','#4a5d70'],ink:'#eef3f7',num:'#9fd3ff',sub:'rgba(238,243,247,.8)',foot:'#eef3f7',fink:'#1c2733',d:'chuva'},
  {n:'Neon',bg:['#12002b','#2b0057','#55007a'],ink:'#fdf0ff',num:'#ff4fd8',sub:'rgba(253,240,255,.82)',foot:'#000000',fink:'#fdf0ff',d:'neon'},
  {n:'Papel e tinta',bg:['#f6f0e3','#efe6d2','#e6dbc2'],ink:'#1d1a16',num:'#8b1e1e',sub:'rgba(29,26,22,.75)',foot:'#1d1a16',fink:'#f6f0e3',d:'papel'},
  {n:'Mar profundo',bg:['#021526','#03305a','#0a4d7a'],ink:'#e7f6ff',num:'#7ee0ff',sub:'rgba(231,246,255,.8)',foot:'#e7f6ff',fink:'#021526',d:'fundo'},
  {n:'Neve',bg:['#eaf4fb','#d6e8f5','#bcd7ec'],ink:'#14304a',num:'#2f6fa5',sub:'rgba(20,48,74,.78)',foot:'#14304a',fink:'#eaf4fb',d:'neve'}
];
const RANO={n:'Ano',bg:['#14213d','#155a6b','#2b7f8a'],ink:'#f2f8f7',num:'#ffd2c2',sub:'rgba(242,248,247,.85)',foot:'#f3f7f6',fink:'#13252a',d:'mar'};
function temaDoMes(p){
  if(p.length!==7)return RANO;
  const y=+p.slice(0,4),m=+p.slice(5,7)-1,r=rng(hsh('retro-'+y)),o=RTEMAS.map((_,i)=>i);
  for(let i=o.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}
  return RTEMAS[o[m]];
}
function retroDeco(x,T,W,H,r){
  const sky=()=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,T.bg[0]);g.addColorStop(.55,T.bg[1]);g.addColorStop(1,T.bg[2]);x.fillStyle=g;x.fillRect(0,0,W,H)};sky();
  const dot=(cx,cy,R,c)=>{x.fillStyle=c;x.beginPath();x.arc(cx,cy,R,0,Math.PI*2);x.fill()};
  const glow=(cx,cy,R,c)=>{const g=x.createRadialGradient(cx,cy,4,cx,cy,R);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H)};
  const wave=(y0,col,a,amp)=>{x.fillStyle=col;x.beginPath();x.moveTo(0,y0);for(let i=0;i<=W;i+=20)x.lineTo(i,y0+Math.sin(i/170+a)*(amp||22));x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.fill()};
  switch(T.d){
    case 'mar':glow(820,260,260,'rgba(255,227,163,.65)');dot(820,260,64,'#ffe3a3');wave(1120,'rgba(255,255,255,.12)',0);wave(1180,T.foot,1.3);break;
    case 'estrelas':for(let i=0;i<220;i++)dot(r()*W,r()*1150,r()*2.4+.4,`rgba(255,255,255,${(r()*.7+.3).toFixed(2)})`);dot(850,230,70,'#fff3c4');dot(878,212,62,T.bg[0]);x.fillStyle=T.foot;x.fillRect(0,1180,W,H);break;
    case 'aurora':for(let k=0;k<4;k++){x.strokeStyle=`rgba(${k%2?'120,255,190':'120,200,255'},${.16+k*.05})`;x.lineWidth=80-k*14;x.beginPath();for(let i=0;i<=W;i+=20){const y=260+k*70+Math.sin(i/150+k)*60;i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke()}for(let i=0;i<120;i++)dot(r()*W,r()*1100,r()*1.8+.3,'rgba(255,255,255,.7)');x.fillStyle=T.foot;x.fillRect(0,1180,W,H);break;
    case 'floresta':for(let l=0;l<3;l++)for(let px=-40;px<W+40;px+=60+r()*60){const h=260+r()*240-l*60,y=1180-l*30;x.fillStyle=l===2?'#071a10':`rgba(10,40,25,${.45+l*.2})`;x.beginPath();x.moveTo(px,y);x.lineTo(px+45,y-h);x.lineTo(px+90,y);x.fill()}for(let i=0;i<40;i++)dot(r()*W,700+r()*450,r()*3+1,'rgba(246,217,139,.8)');x.fillStyle=T.foot;x.fillRect(0,1180,W,H);break;
    case 'folhas':for(let i=0;i<60;i++){x.save();x.translate(r()*W,r()*1150);x.rotate(r()*6.3);x.fillStyle=['#ffb703','#fb8500','#e85d04','#9d0208'][i%4];x.globalAlpha=.55+r()*.4;x.beginPath();x.ellipse(0,0,18,9,0,0,Math.PI*2);x.fill();x.restore()}x.globalAlpha=1;x.fillStyle=T.foot;x.fillRect(0,1180,W,H);break;
    case 'petalas':for(let i=0;i<80;i++){x.save();x.translate(r()*W,r()*1150);x.rotate(r()*6.3);x.fillStyle=i%3?'#ff8fab':'#ffffff';x.globalAlpha=.5+r()*.45;x.beginPath();x.ellipse(0,0,14,8,0,0,Math.PI*2);x.fill();x.restore()}x.globalAlpha=1;x.fillStyle=T.foot;x.fillRect(0,1180,W,H);break;
    case 'dunas':glow(870,240,280,'rgba(255,250,230,.8)');dot(870,240,80,'#fff8e8');[[980,'#e9a066'],[1060,'#d9834e'],[1140,'#c46a3a']].forEach(([y,c],k)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,y);x.quadraticCurveTo(W*.35,y-120+k*20,W*.7,y-20);x.quadraticCurveTo(W*.9,y-60,W,y-10);x.lineTo(W,H);x.lineTo(0,H);x.fill()});x.fillStyle=T.foot;x.fillRect(0,1180,W,H);break;
    case 'chuva':x.strokeStyle='rgba(200,225,255,.35)';x.lineWidth=2;for(let i=0;i<260;i++){const px=r()*W,py=r()*1180;x.beginPath();x.moveTo(px,py);x.lineTo(px-10,py+34);x.stroke()}x.fillStyle=T.foot;x.fillRect(0,1180,W,H);break;
    case 'neon':{const cx=850,cy=250,R=150;const sg=x.createLinearGradient(0,cy-R,0,cy+R);sg.addColorStop(0,'#ffd166');sg.addColorStop(1,'#ff4fd8');x.fillStyle=sg;x.beginPath();x.arc(cx,cy,R,0,Math.PI*2);x.fill();x.fillStyle=T.bg[1];for(let i=0;i<6;i++)x.fillRect(cx-R,cy+20+i*30,R*2,6+i*3);x.strokeStyle='rgba(255,79,216,.6)';x.lineWidth=2;for(let i=0;i<12;i++){const y=900+i*i*2.2;x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke()}for(let i=-10;i<=10;i++){x.beginPath();x.moveTo(540,900);x.lineTo(540+i*120,1180);x.stroke()}x.fillStyle=T.foot;x.fillRect(0,1180,W,H);break}
    case 'papel':x.strokeStyle='rgba(120,90,60,.18)';x.lineWidth=2;for(let y=180;y<1180;y+=48){x.beginPath();x.moveTo(60,y);x.lineTo(W-60,y);x.stroke()}x.strokeStyle='rgba(139,30,30,.4)';x.beginPath();x.moveTo(140,0);x.lineTo(140,1180);x.stroke();x.fillStyle=T.foot;x.fillRect(0,1180,W,H);break;
    case 'fundo':for(let k=0;k<6;k++){x.fillStyle=`rgba(180,230,255,${.05+k*.01})`;x.beginPath();const a=120+k*150;x.moveTo(a,0);x.lineTo(a+90,0);x.lineTo(a+260,1180);x.lineTo(a+120,1180);x.fill()}for(let i=0;i<50;i++){x.strokeStyle='rgba(200,240,255,.5)';x.lineWidth=2;x.beginPath();x.arc(r()*W,300+r()*850,r()*10+3,0,Math.PI*2);x.stroke()}wave(1180,T.foot,.6,18);break;
    case 'neve':for(let i=0;i<160;i++)dot(r()*W,r()*1150,r()*5+1.5,'rgba(255,255,255,.95)');x.fillStyle='#ffffff';x.beginPath();x.moveTo(0,1100);x.quadraticCurveTo(300,1000,620,1090);x.quadraticCurveTo(860,1150,W,1060);x.lineTo(W,H);x.lineTo(0,H);x.fill();x.fillStyle=T.foot;x.fillRect(0,1180,W,H);break;
  }
}
function subjGenre(a,y){
  const s=(Array.isArray(a)?a:[]).slice(0,40).join(' ').toLowerCase();
  if(/horror|ghost|vampire|supernatural|terror|haunted|cthulhu/.test(s))return 't';
  if(/science fiction|dystopia|robot|space|ficção científica|cyberpunk/.test(s))return 'x';
  if(/fantasy|magic|dragons|witch|fantasia|wizard/.test(s))return 'f';
  if(/mystery|detective|crime|thriller|suspense|murder|serial killer/.test(s))return 's';
  if(/poetry|poems|poesia/.test(s))return 'p';
  if(/romance|love stories|love story/.test(s))return 'r';
  if(/biography|history|philosophy|essays|psychology|self-help|nonfiction|non-fiction|science|business|economics|memoir/.test(s))return 'n';
  if(/fiction|novel|literature|classic|ficção|literatura|romance/.test(s)){const n=+y||0;return n&&n<1980?'k':n?'l':''}
  return '';
}
trackDone();
setTimeout(()=>{if(Object.keys(S.custom).some(id=>!pagesOf(id)))autoPages()},5000);

/* anos com algo pra mostrar na retrospectiva */
function retroYears(){
  const s=new Set();
  leituras().forEach(x=>s.add(x.at.slice(0,4)));
  Object.keys(S.log).forEach(k=>{if(S.log[k])s.add(k.slice(0,4))});
  S.ses.forEach(x=>s.add(x.d.slice(0,4)));
  return [...s].filter(y=>/^\d{4}$/.test(y)).sort().reverse();
}
const RY=()=>M&&M.type==='retro'&&M.y||YR();

/* ---------- Guardar ---------- */
let UNDO=null;
const keep=()=>{UNDO=JSON.stringify(S)};
function store(){
  if(PREVO!==S)trackDone();
  const v=JSON.stringify(S);
  for(let k=0;k<3;k++){
    try{localStorage.setItem(KEY,v);return true}catch(e){}
    /* aparelho cheio: as cópias automáticas saem primeiro, a trilha nunca */
    const a=copias();if(!a.length)break;
    try{if(a.length>1)localStorage.setItem(CKEY,JSON.stringify(a.slice(0,1)));else localStorage.removeItem(CKEY)}catch(e){try{localStorage.removeItem(CKEY)}catch(_){}}
  }
  if(Date.now()-AVISO>60000){AVISO=Date.now();setTimeout(()=>toast('O armazenamento deste aparelho está cheio e a última mudança pode não ter ficado salva aqui. Em Conta, baixe um backup.'),60)}
  return false;
}
function setSync(t){$('#sync').textContent=t;const c=$('#cst');if(c)c.textContent=t}
function quiet(){reSolto();autoOrdem();trackDone();S.av=Math.max(+S.av||0,APPV);S.ts=Date.now();S.touched=true;store();schedule()}
function save(){quiet();render();refresh()}

/* ---------- Ações ---------- */
/* o texto escrito ao concluir vira a resenha da leitura (antes ia para as anotações) */
function finish(id,r,rs,at){markRead(id,r,at,rs)}
function pause(id){if(S.order.length<2)return;keep();S.order.splice(0,1);S.order.splice(1,0,id);S.paused[id]=true;save();toast(B[id].t+' pausado. Agora você está lendo '+B[S.order[0]].t+'.',true)}
function choose(id){
  if(id===S.order[1]){toast('Esse já é o próximo.');return}
  keep();S.order.splice(S.order.indexOf(id),1);S.order.splice(1,0,id);
  if(blockOf(id)!==blockOf(S.order[0]))setBlock(id,blockOf(S.order[0]));
  const n=S.lg?rebalance(2):0;if(!S.lg&&S.modo==='auto'&&!S.fixo.includes(id))S.fixo.push(id);save();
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
  if(own(S.cov,id))fila({op:'del',id});if(own(LC,id)){delete LC[id];storeLC()}S.rm['del:'+id]=Date.now();
  ['custom','cov','blk','paused','re','pg','st','notes'].forEach(k=>delete S[k][id]);S.q=S.q.filter(x=>x.id!==id);S.ses=S.ses.filter(x=>x.id!==id);build(S.custom,S.ed);save();toast(t+' foi apagado.',true);
}
function editBook(id,c,bl){
  keep();const old=B[id],oldBl=blockOf(id),oldW=old.w,oldP=pagesOf(id);
  if(old.c){c.b=S.custom[id].b;S.custom[id]=c}
  else{const b=BASE[id];if(b.t===c.t&&b.a===c.a&&b.w===c.w&&b.fio===c.fio&&b.why===c.why&&!c.cu&&!c.g)delete S.ed[id];else{S.ed[id]={t:c.t,a:c.a,w:c.w,fio:c.fio,why:c.why};if(c.cu)S.ed[id].cu=c.cu;if(c.g)S.ed[id].g=c.g}}
  build(S.custom,S.ed);
  /* o número de páginas digitado vira o da sua edição */
  if(c.pp&&c.pp!==oldP){const p=S.pg[id]||{c:0,t:0},lido=S.done.some(x=>x.id===id)&&!S.order.includes(id);S.pg[id]={c:lido?c.pp:Math.min(p.c,c.pp),t:c.pp}}
  let moved=false;
  if(S.order.includes(id)&&bl!==oldBl){setBlock(id,bl);const i=S.order.indexOf(id);if(i>=2){S.order.splice(i,1);placeIn(id,bl)}moved=true}
  const n=S.lg&&(moved||c.w!==oldW)&&S.order.includes(id)?rebalance(2):0;
  save();toast('Livro atualizado.'+(n?' Reorganizei '+n+' livros.':''),true);
}
/* páginas: o que avança entra no diário do dia */
function setPage(id,c,t){
  keep();const p=S.pg[id]||{c:0,t:0};
  if(t!==undefined){p.t=t;if(p.c>t)p.c=t}
  if(c!==undefined){c=Math.max(0,p.t?Math.min(c,p.t):c);const d=c-p.c;if(d>0)S.log[today()]=(S.log[today()]||0)+d;p.c=c;if(c>0&&!S.st[id])S.st[id]=today()}
  S.pg[id]=p;save();
  if(p.t&&p.c>=p.t&&S.order[0]===id)toast('Chegou na última página!',false,{label:'Concluir',act:'finish',id});
}
function readToday(){if(own(S.log,today())){toast('Hoje já está marcado.');return}keep();S.log[today()]=0;save();toast('Dia marcado no diário.',true)}
function undo(){if(!UNDO)return;trocaS(fix(JSON.parse(UNDO)));UNDO=null;save();if(M&&M.type==='exp'&&!leituraDe(M.id))closeM();toast('Desfeito.')}

/* ---------- Capas ---------- */
const HAS=id=>own(BASE,id)&&!NOCOVER.has(id)&&!BASE[id].lib;
function csrc(id){if(own(S.cov,id)&&LC[id]&&LC[id].v===S.cov[id])return LC[id].d;if(B[id]&&B[id].cu)return B[id].cu;return HAS(id)?'covers/'+id+(BR.has(id)?'-br':'')+'.jpg':''}
const fb=b=>{const a=coverArt(b),c=hexRgb(a.ink||'#ffffff'),cl=(c[0]*.299+c[1]*.587+c[2]*.114)>150?'sd':'sl',lw=String(b.t||'').length>24||Math.max(0,...String(b.t||'').split(/\s+/).map(w=>w.length))>=11?' lw':'';return `<span class="fb gv ${a.pos} f-${a.f} ${cl}${lw}" style="--ink:${a.ink}">${a.svg}<b>${esc(b.t)}</b><small>${esc(b.a||' ')}</small></span>`};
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
  const s=csrc(id);if(!s){if(own(B,id))paint(el,hexRgb(coverPal(B[id])[0]));return}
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
function render(){renderSky();renderNow();renderToday();renderQday();renderNext();renderList();draw();renderTab(UI.tab)}
/* biblioteca, estante e diário são desenhados quando aparecem (setTab) e, se estiverem na tela, a cada mudança */
function renderTab(t){if(t==='biblioteca')renderLib();else if(t==='estante')renderDone();else if(t==='diario'){renderDiary();renderMeta();renderQuotes()}}
const STOPS=[[0,'#14213d','#3b3a6b','#f4a582'],[.35,'#155a6b','#2b7f8a','#ffe3a3'],[.6,'#0f4c5c','#1d6b78','#fff1c9'],[.85,'#3b2350','#7a3f5e','#f6a26b'],[1,'#120d2b','#2e2450','#d9c7ff']];
const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const wsmall=(id,extra)=>`<small><i class="dot w${B[id].w}"></i>${W[B[id].w]}${B[id].a?' · '+esc(B[id].a):''}${extra||''}</small>`;
const OPENB=new Set();let OPENINIT=false;
function shelfList(){
  const L=shelf().reverse();
  if(UI.sort==='nota')L.sort((a,b)=>b.r-a.r);
  else if(UI.sort!=='tit')L.sort((a,b)=>(b.at||'').localeCompare(a.at||''));
  else if(UI.sort==='tit')L.sort((a,b)=>B[a.id].t.localeCompare(B[b.id].t,'pt'));
  return L;
}
const hsh=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
function renderDone(){
  {const nd=S.done.filter(x=>!x.at).length;$('#donen').innerHTML=nd?'<button class="lnk" data-act="datar">'+plural(nd,'livro','livros')+' sem data: pôr o mês</button>':''}
  $$('.segc button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===UI.view)));
  $('#sort').value=UI.sort;
  const L=shelfList(),el=$('#done');
  if(!L.length){el.innerHTML='<div class="empty est0"><p class="bqt">Os livros que você terminar ficam aqui.</p><p class="mute">Com a nota, o mês e a resenha. No fim de cada mês sai uma retrospectiva para compartilhar.</p></div>';return}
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
  /* o mês soma o diário e os livros terminados no mês sem acompanhamento no app (mesma conta da retrospectiva) */
  const month=pStats(ym).pages;
  const yearBooks=leituras().filter(x=>x.at.startsWith(yr)).length,days=Object.keys(S.log).length;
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
  const SH=shelf(),D=SH.map(x=>B[x.id]),cnt=(f)=>{const m={};D.forEach(b=>{const k=f(b);m[k]=(m[k]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1])};
  const fios=cnt(b=>b.fio).filter(([f])=>f).slice(0,6),max=fios.length?fios[0][1]:1,authors=cnt(b=>b.a).filter(([a,n])=>a&&n>1).slice(0,4);
  const five=SH.filter(x=>x.r===5).map(x=>x.id),pages=Object.values(S.log).reduce((a,v)=>a+(+v||0),0)+leituras().reduce((a,x)=>a+offLog(x),0);
  $('#retro').innerHTML=`<h2 style="font-size:22px">Seu jeito de ler</h2><p class="mute">${plural(SH.length,'livro','livros')} na estante${pages?' · '+plural(pages,'página lida','páginas lidas'):''}.</p><div class="bars">${fios.map(([f,n])=>`<div class="bar"><span>${esc(f)}</span><u style="width:${Math.max(6,n/max*100)}%"></u><em>${n}</em></div>`).join('')}</div>${authors.length?`<p class="meta" style="margin-top:14px">Autores que você mais leu: ${authors.map(([a,n])=>`<b>${esc(a)}</b> (${n})`).join(', ')}</p>`:''}${five.length?`<p class="eyebrow" style="margin-top:16px">Suas cinco estrelas</p><div class="strip">${five.map(id=>`<button class="bk" data-act="book" data-id="${id}">${cover(id,'cv-f')}<b>${esc(B[id].t)}</b></button>`).join('')}</div>`:''}`;
  const N=Object.keys(S.notes).filter(id=>own(B,id));
  $('#notes').innerHTML=N.length?N.map(id=>`<li><button class="row" data-act="book" data-id="${id}">${cover(id,'cv-s')}<span class="tt"><b>${esc(B[id].t)}</b><small>${esc(S.notes[id])}</small></span></button></li>`).join(''):'<li class="mute">Nada ainda. Abra qualquer livro e escreva trechos, ideias ou o que ficou.</li>';
}
const fig=$('#fig'),sv=$('#tsvg');
let MW=0;const ro=new ResizeObserver(()=>{draw();const w=$('main').clientWidth;if(w!==MW){MW=w;if(UI.view==='lombadas'&&UI.tab==='estante')renderDone()}});ro.observe(fig);ro.observe($('main'));

/* ---------- Abas ---------- */
const TABS=['agora','trilha','biblioteca','estante','diario'];

/* ---------- Janelas ---------- */
let M=null,tt=null,CVT=null,NT=null;
function closeM(){const wasNote=M&&M.type==='book';$('#m').hidden=true;M=null;if(wasNote)render();if(typeof RELOAD!=='undefined'&&RELOAD)location.reload()}
function refresh(){if(M&&M.type==='book'){if(own(B,M.id))openBook(M.id);else closeM()}}
function toast(msg,canUndo,act){const t=$('#toast');t.innerHTML=`<span>${esc(msg)}</span>${act?`<button data-act="${esc(act.act)}" data-id="${esc(act.id)}">${esc(act.label)}</button>`:''}${canUndo?'<button data-act="undo">Desfazer</button>':''}`;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>{t.hidden=true},6500)}
function openPage(id){
  const p=S.pg[id]||{c:0,t:0};
  modal(`<h3>Em que página você está?</h3><p class="mute">${esc(B[id].t)}</p><form id="pgform" class="form" data-id="${id}"><div style="display:flex;gap:10px"><label class="fl" style="flex:1"><span>Página atual</span><input name="c" type="number" inputmode="numeric" min="0" max="20000" value="${p.c||''}"></label><label class="fl" style="flex:1"><span>Total da edição</span><input name="t" type="number" inputmode="numeric" min="1" max="20000" value="${p.t||''}"></label></div><p class="hint" style="margin:-8px 0 14px">O que você avançar entra no diário de hoje.</p><div class="acts"><button class="pri" type="submit">Salvar</button><button type="button" class="ghost" data-act="close">Cancelar</button></div></form>`,{type:'page',id});
}
function starRow(id,r,cls){return `<span class="stars ${cls||''}">${[1,2,3,4,5].map(k=>`<button data-act="rate" data-id="${id}" data-r="${k}" class="${k<=r?'on':''}" aria-label="${k} estrela${k>1?'s':''}" aria-pressed="${k<=r}">★</button>`).join('')}</span>`}
/* ---------- Biblioteca ---------- */
const LF=[['todos','Todos'],['trilha','Na trilha'],['lidos','Lidos'],['quero','Fora da trilha'],['nao','Não vou ler']];
const lfOf=s=>s==='lido'?'lidos':s==='nao'?'nao':s==='lib'?'quero':'trilha';

/* ---------- Ficha do livro ---------- */
function openBook(id){
  if(!own(B,id))return;
  const b=B[id],s=status(id),i=S.order.indexOf(id),d=S.done.find(x=>x.id===id),p=S.pg[id],re=S.re[id];
  const st={lendo:'Lendo agora',relendo:i===0?'Relendo agora':'Vai reler · número '+(i+1)+' na trilha',pausado:'Número '+(i+1)+' na trilha · já começou',trilha:i===1?'Próximo':'Número '+(i+1)+' na trilha',lido:d&&d.at?'Lido em '+fmtAtL(d.at):'Lido',nao:'Não vou ler',lib:'Na biblioteca'}[s];
  const meta=[];if(S.st[id])meta.push('Começou em '+fmt(S.st[id]));if(!(S.pg[id]&&S.pg[id].t)&&pagesOf(id))meta.push('cerca de '+pagesOf(id)+' páginas');if(d&&d.at&&d.at.length===10&&S.st[id]&&d.at>=S.st[id])meta.push('leu em '+plural(dayN(d.at)-dayN(S.st[id])+1,'dia','dias'));if(p&&p.t)meta.push(d?p.t+' páginas':'pág. '+p.c+' de '+p.t);if(re&&re.at)meta.push('lido antes em '+fmtAtL(re.at));if(re&&re.r)meta.push('na leitura anterior: '+'★'.repeat(re.r));if(d&&d.ant&&d.ant.length)meta.push('lido antes em '+d.ant.map(a=>fmtAtL(a.at)).join(', '));{const tm=timeOn(id),pc=pace(id);if(tm)meta.push(hm(tm)+' cronometrados'+(pc?', cerca de '+Math.round(pc)+' páginas por hora':''))}
  let acts='',extra='';
  const desiste=`<button class="lnk" data-act="tolib" data-id="${id}">Desistir de reler</button>`;
  if(i===0){acts=`<button class="pri" data-act="finish" data-id="${id}">Concluí este livro</button><button class="sec" data-act="pg-set" data-id="${id}">Atualizar página</button>`;extra=re?desiste:`<button class="lnk" data-act="tolib" data-id="${id}">Tirar da trilha</button>`}
  else if(i>0){acts=`<button class="pri" data-act="read-now" data-id="${id}">Ler agora</button>${i>1?`<button class="sec" data-act="choose" data-id="${id}">Ler a seguir</button>`:''}<button class="sec" data-act="mark" data-id="${id}">Já li</button>`;extra=re?desiste:`<button class="lnk" data-act="tolib" data-id="${id}">Tirar da trilha</button><button class="lnk" data-act="nao" data-id="${id}">Não vou ler</button>`}
  else if(s==='lido'){acts='';extra=`<button class="lnk" data-act="tolib" data-id="${id}">Não li (tirar da estante)</button>`}
  else if(s==='lib'){acts=`<button class="pri" data-act="trail" data-w="fit" data-id="${id}">Pôr na trilha</button><button class="sec" data-act="trail" data-w="next" data-id="${id}">Ler a seguir</button><button class="sec" data-act="trail" data-w="now" data-id="${id}">Ler agora</button><button class="sec" data-act="mark" data-id="${id}">Já li</button>`;extra=`<button class="lnk" data-act="nao" data-id="${id}">Não vou ler</button>`}
  else if(s==='nao'){acts=`<button class="sec" data-act="tolib" data-id="${id}">Voltar a querer ler</button><button class="sec" data-act="trail" data-w="fit" data-id="${id}">Pôr na trilha</button>`}
  const lidoAc=s==='lido'&&d?`<button class="lnk" data-act="rs-edit" data-id="${id}">${d.rs?'Editar resenha':'Escrever uma resenha'}</button><button class="lnk" data-act="exp" data-id="${id}">Exportar leitura</button>`:'';
  const links=`${lidoAc}<button class="lnk" data-act="ol-cover" data-id="${id}">Trocar capa</button>${s==='lido'?`<button class="lnk" data-act="trail" data-w="next" data-id="${id}">Reler</button>`:''}<button class="lnk" data-act="edit" data-id="${id}">Editar</button>${extra}${b.c&&(s==='lib'||s==='nao')?`<button class="lnk" data-act="purge" data-id="${id}">Apagar de vez</button>`:''}<button class="lnk" data-act="close">Fechar</button>`;
  modal(`<div class="bsh">${cover(id,'cv-l')}<div><p class="eyebrow"><span class="tag st-${s}">${STL[s]}</span> <span id="bst">${esc(st)}</span></p><h3>${esc(b.t)}</h3><p class="by">${esc(b.a)}</p></div></div><div class="chips">${chips(b)}</div>${meta.length?`<p class="meta">${esc(meta.join(' · '))}</p>`:''}${b.why?`<p class="why">${esc(b.why)}</p>`:''}${d?`<p class="eyebrow" style="margin-top:16px">Sua nota</p>${starRow(id,d.r,'bigs')}<div class="dline"><span>Quando terminou</span>${dchip(d.at,'book','Escolher mês',id,b.t)}</div><div class="dline"><span>Páginas</span><input class="pgd" type="number" inputmode="numeric" min="1" max="20000" data-id="${id}" value="${p&&p.t||''}" placeholder="ex.: 320" aria-label="Número de páginas"></div>`:''}${rsBox(id,d,re)}${acts?`<div class="acts">${acts}</div>`:''}<div class="qbox"><div class="h2row"><p class="eyebrow" style="margin:0">Trechos</p><button class="lnk" data-act="q-add" data-id="${id}">+ Guardar um trecho</button></div>${quotesOf(id).length?`<ul class="qts">${quotesOf(id).map(([x,i])=>quoteHtml(x,i,false)).join('')}</ul>`:''}</div><label class="fl" style="margin-top:18px"><span>Suas anotações <span class="saved" id="nst"></span></span><textarea id="note" data-id="${id}" rows="4" maxlength="8000" placeholder="Trechos, ideias, o que ficou...">${esc(S.notes[id]||'')}</textarea></label><div class="links">${links}</div>`,{type:'book',id});
}

/* ---------- Adicionar e editar livro ---------- */
const blOpts=sel=>BLN().map((n,k)=>k||sel===0||S.bl.length?`<option value="${k}"${k===sel?' selected':''}>${esc(n)}</option>`:'').join('');
function openForm(id,pre){
  const b=id?B[id]:null,cb=S.order.length?blockOf(S.order[0]):(S.bl.length?0:1),bl=id?blockOf(id):cb,w=b?b.w:2;
  const fios=FIOS.slice();if(b&&b.fio&&!fios.includes(b.fio))fios.push(b.fio);
  const cur=S.order[0]?B[S.order[0]].t:'',ini=pre==='next'?'quero':pre||'quero';
  const stOpt=[['quero','Quero ler'],['lendo','Lendo'],['lido','Já li'],['guardar','Guardar']];
  modal(`<h3>${b?'Editar livro':'Adicionar um livro'}</h3>
<form id="bf" class="form" novalidate autocomplete="off">
<div class="fgrid"><div>
<label class="fl"><span>Título</span><input name="t" maxlength="160" value="${b?esc(b.t):''}" enterkeyhint="next"></label>
<label class="fl"><span>Autor</span><input name="a" maxlength="120" value="${b?esc(b.a):''}" enterkeyhint="next"></label>
<label class="fl"><span>Páginas <span class="opt">(aproximado; a busca preenche)</span></span><input name="pp" type="number" inputmode="numeric" min="1" max="20000" value="${id?(pagesOf(id)||''):''}" enterkeyhint="done"></label>
</div><div class="fprev" id="fprev" aria-hidden="true">${id?cover(id,'cv-f'):`<span class="cv cv-f">${fb({t:'Título',a:'Autor',w})}</span>`}</div></div>
<ol class="olr" id="olr" hidden aria-label="Sugestões da Open Library"></ol>
${b?'':`<fieldset class="fl"><legend>Status</legend><div class="seg seg4">${stOpt.map(([v,l])=>`<label><input type="radio" name="st" value="${v}"${v===ini?' checked':''}><span>${l}</span></label>`).join('')}</div></fieldset>
<fieldset class="fl" id="fpos"${ini==='quero'?'':' hidden'}><legend>Onde ele entra</legend>
<label class="rad"><input type="radio" name="pos" value="fit"${pre!=='next'?' checked':''}>${S.lg?`<span>Encaixar pelo peso, no bloco:<select name="bl" aria-label="Bloco">${blOpts(bl)}</select></span>`:`<span>${S.modo==='auto'?'Deixar o Farol encaixar':'No fim da trilha'}</span>`}</label>
<label class="rad"><input type="radio" name="pos" value="next"${pre==='next'?' checked':''}><span>${cur?'Ler a seguir, logo depois de '+esc(cur):'Ler a seguir'}</span></label>
${S.lg?'<label class="rad"><input type="radio" name="pos" value="end"><span>No fim da trilha</span></label>':''}</fieldset>
<div class="fl" id="frate"${ini==='lido'?'':' hidden'}><span>Sua nota <span class="opt">(opcional)</span></span><div class="stars bigs" id="frs">${[1,2,3,4,5].map(k=>`<button type="button" data-act="form-star" data-r="${k}" aria-label="${k} estrela${k>1?'s':''}">★</button>`).join('')}</div><div class="dline"><span>Quando terminou <span class="opt">(opcional)</span></span>${dchip('','form','Escolher mês','','')}</div></div>
<div class="fl"><span>Capa <span class="opt">(opcional)</span></span><div class="cvpick"><label class="sec sm filebtn">Escolher imagem<input type="file" name="cv" accept="image/*"></label><span class="hint" id="fcvn" style="margin:0">Sem imagem, o app desenha uma capa com o título.</span></div></div>`}
<details class="more"${b?' open':''}><summary>Peso, tema e por que ler <span class="opt">(opcional)</span></summary>
<fieldset class="fl" style="margin-top:10px"><legend>Peso</legend><div class="seg">${[1,2,3].map(k=>`<label><input type="radio" name="w" value="${k}"${k===w?' checked':''}><span>${W[k]}</span></label>`).join('')}</div><p class="hint">Leve: curto ou fácil. Médio: pede atenção. Denso: longo ou de prosa difícil. É o peso que decide onde ele entra na maré.</p><p class="hint" id="fwh"></p></fieldset>
<label class="fl"><span>Tema</span><select name="fio"><option value=""${b&&!b.fio?' selected':''}>Sem tema</option>${fios.map(f=>`<option${b&&b.fio===f?' selected':''}>${esc(f)}</option>`).join('')}</select></label>
<label class="fl"><span>Gênero <span class="opt">(muda o desenho da capa)</span></span><select name="g"><option value="">Automático</option>${Object.entries(GENL).map(([k,l])=>`<option value="${k}"${b&&b.g===k?' selected':''}>${l}</option>`).join('')}</select></label>
<label class="fl"><span>Por que ler</span><textarea name="why" rows="2" maxlength="240">${b?esc(b.why):''}</textarea></label>
${b&&S.lg&&S.order.includes(id)?`<label class="fl"><span>Bloco</span><select name="bl">${blOpts(bl)}</select></label>`:''}
</details>
<p class="err" id="ferr" role="alert"></p>
<div class="acts"><button class="pri" type="submit">${b?'Salvar':'Adicionar'}</button><button type="button" class="ghost" data-act="close">Cancelar</button></div>
</form>`,{type:'form',id:id||null,r:0,tall:true,wTouched:!!(b&&pagesOf(id)&&b.w!==pesoPag(pagesOf(id)))});pesoAuto();
}
let FPURL=null;
function formPreview(){
  const f=$('#bf'),p=$('#fprev');if(!f||!p||(M&&M.id))return;
  const g=n=>f.elements.namedItem(n),wv=f.querySelector('[name=w]:checked'),fl=g('cv'),file=fl&&fl.files&&fl.files[0];
  if(file){if(FPURL)URL.revokeObjectURL(FPURL);FPURL=URL.createObjectURL(file);p.innerHTML=`<span class="cv cv-f"><img src="${esc(FPURL)}" alt=""></span>`;$('#fcvn').textContent=file.name;return}
  if(M&&M.cu){p.innerHTML=`<span class="cv cv-f"><img src="${esc(M.cu)}" alt="" referrerpolicy="no-referrer"></span>`;return}
  p.innerHTML=`<span class="cv cv-f">${fb({t:g('t').value.trim()||'Título',a:g('a').value.trim()||'Autor',w:int(wv&&wv.value,1,3,2),g:(g('g')&&g('g').value)||'',fio:(g('fio')&&g('fio').value)||''})}</span>`;
}
function addBook(c,st,pos,bl,file,r,pages,at){
  keep();
  const id='c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  c.b=bl;S.custom[id]=c;build(S.custom,S.ed);{const tot=c.pp||pages;if(tot)S.pg[id]={c:st==='lido'?tot:0,t:tot}}
  let msg='';
  if(st==='quero'&&!S.lg){if(pos==='next'&&S.order.length){S.order.splice(1,0,id);if(S.modo==='auto')S.fixo.push(id)}else S.order.push(id);save();const i=S.order.indexOf(id);toast(c.t+(i===0?' é o livro atual.':i===1?' é o próximo.':' entrou em '+posAt(i)+'º.'),true);if(file)setCover(id,file);return}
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
  {const dup=Object.keys(B).find(k=>k!==id&&norm(B[k].t)===norm(t));if(dup){err.textContent=`${B[dup].t} já está na biblioteca (${STL[status(dup)].toLowerCase()}).`;g('t').focus();return}}
  const wv=f.querySelector('[name=w]:checked');
  const pp=int(g('pp')&&g('pp').value,0,20000,0);
  if(!pp){err.textContent='Diga quantas páginas ele tem (pode ser aproximado).';g('pp').focus();return}
  const c={t,a,w:int(wv&&wv.value,1,3,2),fio:g('fio').value.slice(0,40),why:g('why').value.trim().slice(0,240),pp,g:/^[tsrfxlpn]$/.test(g('g').value)?g('g').value:''};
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
  if(e.target.id==='m'){if(!DOWNBG||onbLocked())return;if(formDirty()){toast(M&&M.type==='rs'?'O rascunho está guardado. Pra sair, toque em Cancelar.':M&&M.type==='rate'?'Pra sair sem concluir, toque no X.':M&&/^(senha|apagar|coment)$/.test(M.type)?'Pra sair sem salvar, toque no X.':'Pra sair sem salvar, toque em Cancelar.');return}closeM();return}
  const el=e.target.closest('[data-act]');if(!el)return;
  const a=el.dataset.act,id=el.dataset.id;
  if(id!==undefined&&!own(B,id))return;
  if(v24Act(a,el,id))return;
  switch(a){
    case 'tab':closeM();setTab(el.dataset.t);break;
    case 'book':openBook(id);break;
    case 'finish':case 'mark':$('#toast').hidden=true;openRate(id);break;
    case 'pause':closeM();pause(id);break;
    case 'swap':openSwap();break;
    case 'full':openFull();break;
    case 'fs-go':{const i=+el.dataset.i;if(M&&M.type==='full'){if(i===M.c)openBook(M.seq[i]);else $('#fs').scrollTo({left:i*fsStep(),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}break}
    case 'fs-open':{if(M&&M.type==='full'){const sid=M.seq[M.c];if(M.c===S.done.filter(inTrailDone).length&&S.order[0]===sid){closeM();setTab('agora')}else openBook(sid)}break}
    case 'tema':setTema(el.dataset.v);break;
    case 'onb-ol':onbOlPick(+el.dataset.k);break;
    case 'onb-man':if(ONB){ONB.man=!ONB.man;onbRender();const f=$('#onbadd');if(f)f.elements.namedItem('t').focus()}break;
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
    case 'add':openBusca();break;
    case 'add-next':openForm(null,'next');break;
    case 'pickcover':cvEscolher(id,'file');break;
    case 'cv-foto':cvEscolher(id,'cam');break;
    case 'uncover':{const olc=M&&M.type==='olc';resetCover(id);if(olc&&own(B,id))openBook(id);break}
    case 'olc-keep':if(M&&M.id)openBook(M.id);break;
    case 'crop-ok':cropOk();break;
    case 'crop-outra':if(CROP)cvEscolher(CROP.id,CROP.src);break;
    case 'rs-mais':{const p=el.parentNode.querySelector('.rstx');if(p)p.classList.remove('cut');el.remove();break}
    case 'pg-step':{const p=S.pg[id]||{c:0,t:0};setPage(id,p.c+(+el.dataset.d));break}
    case 'pg-set':openPage(id);break;
    case 'li-hoje':readToday();break;
    case 'install':installApp();break;
    case 'view':UI.view=el.dataset.v;storeUI();renderDone();break;
    case 'undo':$('#toast').hidden=true;undo();break;
    case 'conta':closeM();openConta();break;
    case 'copia':restauraCopia(+el.dataset.i);break;
    case 'hist':openHist();break;
    case 'hist-rest':histRestore(el.dataset.i);break;
    case 'sync-agora':syncNow(true);break;
    case 'exportar':exportar();break;
    case 'importar':{const inp=$('#bkin');inp.value='';inp.click();break}
    case 'sair':closeM();sair(false);break;
    case 'sair-apagar':modal(`<h3>Sair e apagar os dados daqui?</h3><p class="mute">Desconecta e apaga deste aparelho a trilha, as notas e as capas guardadas. Na sua conta, tudo continua salvo.</p><div class="acts"><button class="pri" data-act="ok">Sair e apagar</button><button class="ghost" data-act="close">Cancelar</button></div>`,{type:'sair-apagar'});break;
    case 'mfa-on':mfaOn();break;
    case 'mfa-off':modal(`<h3>Desativar a verificação em duas etapas?</h3><p class="mute">Depois disso, a senha sozinha volta a bastar pra entrar.</p><div class="acts"><button class="pri" data-act="ok">Desativar</button><button class="ghost" data-act="close">Cancelar</button></div>`,{type:'mfa-off',f:el.dataset.f});break;
    case 'ver-senha':{const i=el.closest('.pw')&&el.closest('.pw').querySelector('input');if(!i)break;const on=i.type==='password';i.type=on?'text':'password';el.textContent=on?'Esconder':'Mostrar';el.setAttribute('aria-pressed',String(on));break}
    case 'g-priv':gateStep('priv');break;
    case 'g-voltar':gateStep(GPREV);break;
    case 'senha':openSenha();break;
    case 'sair-outros':sairOutros();break;
    case 'apagar-conta':openApagar();break;
    case 'coment':openComent();break;
    case 'cm-tipo':cmTipo(el.dataset.v);break;
    case 'privacidade':openPriv();break;
    case 'copias':openCopias();break;
    case 'mf-voltar':Nuvem.cancelLogin();gateStep('login');break;
    case 'esqueci':gateStep('esqueci');break;
    case 'fg-voltar':gateStep('login');break;
    case 'fg-reenviar':fgReenviar();break;
    case 'padrao':closeM();S.touched=true;quiet();toast('Trilha padrão salva na sua conta.');break;
    case 'ol-pick':olPick(+el.dataset.k);break;
    case 'ol-cover':olCoverSearch(id);break;
    case 'olc-pick':{const x=M&&M.ol&&M.ol[+el.dataset.k];if(x&&M.id){const bid=M.id;setCu(bid,olCover(x.c,'L'));if(x.p&&!(S.pg[bid]&&S.pg[bid].t)){S.pg[bid]={c:S.done.some(d=>d.id===bid)?x.p:0,t:x.p};save()}openBook(bid);toast('Capa trocada.',true)}break}
    case 'q-add':openQuote(id);break;
    case 'exp':openExp(id);break;
    case 'exp-f':if(M&&M.type==='exp'){M.f=el.dataset.v==='quadrado'?'quadrado':'story';UI.xf=M.f;storeUI();$$('#mbody [data-act=exp-f]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===M.f)));expPrev()}break;
    case 'exp-dl':expDl();break;
    case 'exp-share':expShare();break;
    case 'rs-edit':openResenha(id);break;
    case 'rs-back':clearTimeout(RSDT);rsDraftSet(id,null);openBook(id);break;
    case 'rs-del':salvaResenha(id,'');break;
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
    case 'ano-go':anoGo(+el.dataset.d||0);break;
    case 'ano-tap':{const r=el.getBoundingClientRect();anoGo(e.clientX-r.left<r.width*.3?-1:1);break}
    case 'ano-y':openAno(el.dataset.y);break;
    case 'ano-dl':anoDl();break;
    case 'ano-share':anoShare();break;
    case 'close':closeM();break;
    case 'pick-star':if(M){M.r=+el.dataset.r;$$('#rs button').forEach((b,k)=>b.classList.toggle('on',k<M.r))}break;
    case 'ok':if(M){const c=M,rv=$('#rv')?$('#rv').value:'',dp=$('#mbody .dchip[data-k=rate]'),at=dp?dp.dataset.v:undefined;closeM();if(c.type==='rate'){finish(c.id,c.r,rv,at);if(c.conc&&leituraDe(c.id))openExp(c.id,true)}else okExtra(c)}break;
    case 'reset':closeM();openPrimeira(S.setup);break;
  }
});
document.addEventListener('submit',e=>{
  const f=e.target;
  if(['lg','mf','fg','np','mfaconf'].includes(f.id)){e.preventDefault();authSubmit(f);return}
  if(f.id==='senhaf'){e.preventDefault();trocaSenha(f);return}
  if(f.id==='apagarf'){e.preventDefault();apagaConta(f);return}
  if(f.id==='cmf'){e.preventDefault();mandaComent(f);return}
  if(f.id==='rsf'){e.preventDefault();salvaResenha(f.dataset.id,f.elements.namedItem('rs').value);return}
  if(f.id==='olcq'){e.preventDefault();const q=f.elements.namedItem('q').value.trim();if(q.length>=2)olCoverSearch(f.dataset.id,q);return}
  if(f.id==='pgtot'){e.preventDefault();const t=int(f.elements.namedItem('t').value,1,20000,0);if(t)setPage(f.dataset.id,undefined,t);return}
  if(f.id==='qf'){e.preventDefault();const tx=f.elements.namedItem('tx').value.trim().slice(0,1200);if(!tx){$('#qerr').textContent='Escreva o trecho.';return}addQuote(f.dataset.id,tx,int(f.elements.namedItem('pg').value,0,20000,0));return}
  if(f.id==='tmrf'){e.preventDefault();const id=f.dataset.id,s=int(f.dataset.s,0,86400,0),p=S.pg[id]||{c:0},c=int(f.elements.namedItem('c').value,0,20000,p.c);closeM();tmrSave(id,s,c);return}
  if(f.id==='gf'){e.preventDefault();const g=int(f.elements.namedItem('g').value,1,500,0);if(!g)return;closeM();keep();S.goal[YR()]=g;save();toast('Meta de '+YR()+': '+plural(g,'livro','livros')+'.',true);return}
  if(f.id==='pgform'){e.preventDefault();const id=f.dataset.id,c=int(f.elements.namedItem('c').value,0,20000,0),t=int(f.elements.namedItem('t').value,1,20000,0);closeM();setPage(id,c,t||undefined);return}
  if(f.id==='onbadd'){e.preventDefault();const t=f.elements.namedItem('t').value.trim().slice(0,160),a=f.elements.namedItem('a').value.trim().slice(0,120);if(!t||!ONB)return;let id=Object.keys(B).find(k=>norm(B[k].t)===norm(t));if(!id){id='c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);S.custom[id]={t,a,w:2,fio:'',b:1,why:''};build(S.custom,S.ed);quiet();(ONB.made=ONB.made||new Set()).add(id)}if(ONB.step==='lidos'){if(!ONB.lidos.has(id))onbMark(id,true);ONB.q='';ONB.man=false;onbRender();onbPedeMes(id);return}ONB.quero.add(id);ONB.q='';onbRender();return}
  if(f.id==='pef'){e.preventDefault();peEscreveu(f);return}
  if(f.id!=='bf')return;e.preventDefault();submitBook(f);
});
document.addEventListener('change',e=>{
  if(e.target.id==='cvin'||e.target.id==='cvcam'){const file=e.target.files&&e.target.files[0];if(file&&CVT&&own(B,CVT))openCrop(CVT,file,e.target.id==='cvcam'?'cam':'file')}
  else if(e.target.id==='sort'){UI.sort=e.target.value;storeUI();renderDone()}
  else if(e.target.name==='st'&&e.target.closest('#bf')){$('#fpos').hidden=e.target.value!=='quero';$('#frate').hidden=e.target.value!=='lido'}
  else if(e.target.closest&&e.target.closest('#bf')&&(e.target.name==='cv'||e.target.name==='w')){if(e.target.name==='w'&&M)M.wTouched=true;formPreview();pesoAuto()}
  else if(e.target.name==='pace'&&ONB){ONB.pace=+e.target.value;onbDraft();const p=$('#oprev');if(p)p.textContent=onbPrev()}
  else if(e.target.id==='bkin'){const file=e.target.files&&e.target.files[0];if(file)importar(file)}
});
document.addEventListener('input',e=>{
  if(e.target.id==='q')renderList();
  else if(e.target.id==='lq')renderLib();
  else if(e.target.id==='oq'&&ONB&&M&&M.type==='onb'){ONB.q=e.target.value;onbRender();onbOlQ()}
  else if(e.target.closest&&e.target.closest('#bf')&&(e.target.name==='t'||e.target.name==='a')){formPreview();olForm()}
  else if(e.target.closest&&e.target.closest('#bf')&&e.target.name==='pp')pesoAuto();
  else if(e.target.id==='bq')buscar(e.target.value);
  else if(e.target.id==='peq'&&PE){PE.q=e.target.value;buscar(e.target.value,'#per','pe-ol')}
  else if(e.target.closest&&e.target.closest('#pef')){const f=e.target.form,c=$('#pecv');if(PE&&PE.esc)PE.esc={t:f.elements.namedItem('t').value,a:f.elements.namedItem('a').value,p:f.elements.namedItem('p').value};const er=f.querySelector('.err');if(er)er.textContent='';if(c)c.innerHTML=`<span class="cv cv-f">${fb({t:f.elements.namedItem('t').value.trim()||'Título',a:f.elements.namedItem('a').value.trim()||'Autor',w:pesoPag(+f.elements.namedItem('p').value)})}</span>`}
  else if(e.target.id==='mq')$('#all').innerHTML=allList(e.target.value);
  else if(e.target.classList&&e.target.classList.contains('rsed'))rsCresce(e.target);
  if(e.target.hasAttribute&&e.target.hasAttribute('data-medir'))senhaMede(e.target);
  if(e.target.form&&/^(senhaf|cmf|apagarf|np)$/.test(e.target.form.id)){const fe=e.target.form.querySelector('.err');if(fe)fe.textContent=''}
  if(e.target.closest&&e.target.closest('#apagarf')){const b=$('#apagarf button[type=submit]');if(b)b.disabled=!apagarOk(e.target.value)}
  else if(e.target.name==='rs'&&e.target.closest('#rsf')){const id=e.target.closest('#rsf').dataset.id,v=e.target.value;clearTimeout(RSDT);RSDT=setTimeout(()=>{rsDraftSet(id,v);const n=$('#rsdr');if(n)n.textContent='Rascunho guardado no aparelho'},400)}
  else if(e.target.id==='note'){const id=e.target.dataset.id,v=e.target.value;clearTimeout(NT);$('#nst').textContent='';NT=setTimeout(()=>{if(!own(B,id))return;if(v.trim())S.notes[id]=v.slice(0,8000);else delete S.notes[id];quiet();const n=$('#nst');if(n)n.textContent='salvo'},500)}
});
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches&&d.matches('details.blk')){if(d.open)OPENB.add(d.dataset.k);else OPENB.delete(d.dataset.k)}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#m').hidden&&!onbLocked()){if(formDirty()){toast(M&&M.type==='rs'?'O rascunho está guardado. Pra sair, toque em Cancelar.':M&&M.type==='rate'?'Pra sair sem concluir, toque no X.':M&&/^(senha|apagar|coment)$/.test(M.type)?'Pra sair sem salvar, toque no X.':'Pra sair sem salvar, toque em Cancelar.');return}closeM()}});

/* ---------- v19: visual B ----------
   O céu vira uma faixa: o horizonte é a trilha, a parte clara é o que já foi lido e o sol fica onde você está.
   Uma tela por vez com seções soltas, um botão principal por bloco, links sem sublinhado.
   Novidades: trilha inteira (capas rolando, o livro do meio maior), aparência clara ou escura escolhida em Conta,
   busca na Open Library ao montar a trilha e um visual de retrospectiva que sai dos gêneros que cada pessoa leu. */
function posAt(i){return S.done.filter(inTrailDone).length+i+1}
function wv(w){return `<i class="dot w${w}" aria-hidden="true"></i>`}
function dLong(d){
  if(!d)return '';if(d.length!==10)return fmtAtL(d);
  const y=d.slice(0,4),dd=+d.slice(8,10);
  return (dd===1?'1º':dd)+' de '+MES[+d.slice(5,7)-1].toLowerCase()+(y!==today().slice(0,4)?' de '+y:'');
}
function trailName(){return doneIds().includes('ondas')||S.order[0]==='ondas'?'De As Ondas em diante':'Sua trilha de leitura'}
function avgStars(){const r=shelf().filter(x=>x.r);return r.length?(r.reduce((s,x)=>s+x.r,0)/r.length).toFixed(1).replace('.',','):''}

function renderSky(){
  const lid=S.done.filter(inTrailDone).length,total=lid+S.order.length,pr=total?lid/total:0;
  let i=0;while(i<STOPS.length-2&&pr>STOPS[i+1][0])i++;
  const a=STOPS[i],z=STOPS[i+1],t=(pr-a[0])/(z[0]-a[0]||1),sk=$('#sky');
  sk.style.setProperty('--s1',mix(a[1],z[1],t));sk.style.setProperty('--s2',mix(a[2],z[2],t));sk.style.setProperty('--glow',mix(a[3],z[3],t));
  sk.style.setProperty('--pr',pr.toFixed(4));
  const fal=S.order.length;
  $('#hzl').textContent=total?plural(lid,'lido','lidos'):'';
  $('#hzr').textContent=total?(fal?fal+' pela frente':'trilha concluída'):'';
  bandSub();
}
function bandSub(){
  const t=UI.tab||'agora',el=$('#sub');if(!el)return;
  const lid=S.done.filter(inTrailDone).length,fal=S.order.length,total=lid+fal,avg=avgStars();
  let x='';
  if(t==='agora')x=total?'':(S.done.length?'Trilha concluída.':'Sua trilha, livro a livro.');
  else if(t==='trilha')x=total?plural(total,'livro','livros')+', '+(fal?fal+' pela frente.':'todos lidos.'):'Nenhum livro na trilha ainda.';
  else if(t==='biblioteca')x=plural(Object.keys(B).length,'livro','livros')+' no total.';
  else if(t==='estante'){const n=shelf().length;x=n?plural(n,'livro lido','livros lidos')+(avg?', média de '+avg+'.':'.'):'Nenhum livro lido ainda.'}
  else if(t==='diario'){const s=streaks(),has=own(S.log,today());x=(s.cur?plural(s.cur,'dia seguido','dias seguidos')+'. ':'')+(has?'Hoje já foi.':'Hoje ainda não.')}
  el.textContent=x;el.hidden=!x;
}

function setTab(t,scroll){
  if(!TABS.includes(t))t='agora';UI.tab=t;storeUI();
  TABS.forEach(k=>{$('#t-'+k).hidden=k!==t});
  $$('.tabs button').forEach(b=>{if(b.dataset.t===t)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  $('#sky').classList.toggle('compact',t!=='agora');
  $('#h1').textContent=t==='agora'?trailName():{trilha:'Trilha',biblioteca:'Biblioteca',estante:'Estante',diario:'Diário de bordo'}[t];
  $('#fab').hidden=!(t==='trilha'||t==='biblioteca');
  bandSub();
  try{history.replaceState(null,'','#'+t)}catch(e){}
  if(scroll!==false)window.scrollTo({top:0});
  if(t==='agora')draw();else renderTab(t);
}

function pagesBox(id){
  const p=S.pg[id];
  if(!p||!p.t)return `<div class="pg"><b style="font-size:15px">Quantas páginas tem sua edição?</b><p class="hint" style="margin:2px 0 0">Com isso eu mostro quanto falta e quando você termina no seu ritmo.</p><form class="inl" id="pgtot" data-id="${id}"><input class="num" name="t" type="number" inputmode="numeric" min="1" max="20000" placeholder="ex.: 184" value="${pagesOf(id)||''}" aria-label="Total de páginas"><button class="sec sm">Salvar</button></form></div>`;
  const pct=Math.round(p.c/p.t*100),r=rate4(id),left=p.t-p.c,pc=pace(id),rn=running();
  const eta=(p.c>=p.t?'Última página!':r>0?'No seu ritmo, termina em '+plural(Math.max(1,Math.ceil(left/r)),'dia','dias')+'.':'Faltam '+plural(left,'página','páginas')+'.')+(pc&&left>0?' Cerca de '+hm(left/pc*3600)+' de leitura.':'');
  const tmr=rn?`<div class="tmr"><span class="live" aria-hidden="true"></span><b id="tmrv" role="timer">${mmss((Date.now()-rn.t0)/1000)}</b><span class="lbl">${rn.id===id?'lendo agora':'lendo '+esc(B[rn.id].t)}</span><button class="pri sm" data-act="tmr-stop">Parei</button></div>`:'';
  return `<div class="pg"><div class="pgl"><span>pág. ${p.c}</span><div class="pgbar" role="img" aria-label="${pct}% lido"><i style="width:${pct}%"></i></div><span class="pgt">de ${p.t}</span></div><p class="eta pgeta">${esc(eta)}</p><div class="pgacts"><button class="sec sm" data-act="pg-step" data-id="${id}" data-d="10">+10</button><button class="sec sm" data-act="pg-step" data-id="${id}" data-d="25">+25</button><button class="sec sm" data-act="pg-set" data-id="${id}">Estou na página…</button>${rn?'':`<button class="sec sm tmb" data-act="tmr-start" data-id="${id}" aria-label="Cronômetro" title="Cronômetro"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13.5" r="7"/><path d="M12 10v3.5l2.2 1.5M9.5 3h5"/></svg></button>`}</div>${tmr}</div>`;
}

function renderNow(){
  const cur=S.order[0];
  if(!cur){const fim=S.done.some(inTrailDone);$('#now').innerHTML=`<div class="nowc"><p class="eyebrow">${fim?'Fim da trilha':'Trilha vazia'}</p><h2 class="big">${fim?'Você leu tudo.':'Nada pra ler ainda.'}</h2><p class="why">${fim?'Escolha os próximos na biblioteca ou monte uma trilha nova.':'Monte uma trilha com os livros que você quer ler, ou adicione um livro.'}</p></div><div class="acts"><button class="pri" data-act="reset">Montar trilha</button><button class="sec" data-act="add">Adicionar livro</button></div>`;return}
  const b=B[cur],st=S.st[cur]?'lendo desde '+dLong(S.st[cur]):'lendo agora';
  $('#now').innerHTML=`<div class="nowc"><button class="cvb" data-act="book" data-id="${cur}" aria-label="Detalhes de ${esc(b.t)}">${cover(cur,'cv-l')}</button><h2 class="big">${esc(b.t)}</h2><p class="by">${b.a?esc(b.a)+', ':''}o ${posAt(0)}º da trilha</p><p class="nmeta">${wv(b.w)}${esc(W[b.w].charAt(0).toUpperCase()+W[b.w].slice(1))}, ${esc(st)}</p></div>${pagesBox(cur)}<div class="acts nowa"><button class="pri" data-act="finish" data-id="${cur}">Concluí este livro</button>${S.order.length>1?`<button class="sec" data-act="pause" data-id="${cur}">Pausar</button>`:''}</div>`;
}

function renderToday(){
  const s=streaks(),t=S.log[today()],has=own(S.log,today());
  const line=has?(t?'Hoje: '+plural(t,'página','páginas')+'.':'Hoje: dia de leitura marcado.'):s.cur?'Hoje ainda não. Leia um pouco para não quebrar.':'Leia um pouco hoje para começar uma sequência.';
  $('#today').innerHTML=`<div class="t"><span class="flame" aria-hidden="true">${s.cur}</span><div><b>${s.cur===1?'dia seguido lendo':'dias seguidos lendo'}</b><small>${esc(line)}${s.best>s.cur?' Recorde: '+s.best+'.':''}</small></div></div>${has?'<button class="sec sm" data-act="tab" data-t="diario">Ver diário</button>':'<button class="sec sm" data-act="li-hoje">Li hoje</button>'}`;
}

function renderQday(){
  const el=$('#qday'),Q=S.q.filter(x=>own(B,x.id));
  if(!Q.length){el.hidden=true;return}
  const x=Q[hsh(today())%Q.length];el.hidden=false;
  el.innerHTML=`<figure class="qd"><blockquote class="big-q">${esc(x.tx)}</blockquote><figcaption><button class="lnk" data-act="book" data-id="${x.id}">${esc(B[x.id].t)}</button>${x.pg?'<span>, p. '+x.pg+'</span>':''}</figcaption></figure>`;
}

function renderNext(){
  const n=S.order[1],el=$('#next');
  if(!n){el.hidden=true;return}
  el.hidden=false;
  const b=B[n],c=B[S.order[0]],f=fat(doneIds().concat([c.id]));
  const fit=b.w<=cap(f)?`Depois de um livro ${W[c.w]}, um ${W[b.w]} mantém o ritmo.`:`Esse é pesado pro ritmo atual. Se quiser, troque por algo mais leve.`;
  const more=S.order.slice(2,7);
  el.innerHTML=`<div class="h2row"><h2>Na sequência</h2><button class="lnk go" data-act="full">Trilha inteira</button></div><div class="nxg"><button class="cvb" data-act="book" data-id="${n}" aria-label="Detalhes de ${esc(b.t)}">${cover(n,'cv-m')}</button><div><p class="eyebrow">O próximo, ${posAt(1)}º</p><h3>${esc(b.t)}</h3><p class="by">${esc(b.a)}</p><p class="nmeta">${wv(b.w)}${esc(fit)}</p></div></div><button class="lnk" data-act="swap">Trocar o próximo</button>${more.length?`<ol class="nstrip">${more.map((id,k)=>`<li><button class="cvb" data-act="book" data-id="${id}" aria-label="${posAt(k+2)}º: ${esc(B[id].t)}">${cover(id,'cv-f')}</button><span aria-hidden="true">${posAt(k+2)}</span></li>`).join('')}</ol>`:''}`;
}

function draw(){
  const Wd=fig.clientWidth,H=fig.clientHeight;if(!Wd||!H)return;
  const past=doneIds().slice(-2),up=S.order.slice(0,Wd<520?8:12),seq=past.concat(up);
  if(!seq.length){sv.innerHTML='';$('#tcap').textContent='';return}
  const px=24,top=34,bot=34,x=i=>seq.length<2?Wd/2:px+i*(Wd-2*px)/(seq.length-1),y=w=>H-bot-(w/3)*(H-top-bot)*.94;
  const pts=seq.map((id,i)=>[x(i),y(B[id].w)]);
  let d=`M${pts[0][0]},${pts[0][1]}`;
  for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],m=(a[0]+b[0])/2;d+=` C${m},${a[1]} ${m},${b[1]} ${b[0]},${b[1]}`}
  const area=`${d} L${pts[pts.length-1][0]},${H-bot+4} L${pts[0][0]},${H-bot+4} Z`,ci=past.length,base=S.done.filter(inTrailDone).length;
  let s=`<defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sea2);stop-opacity:.35"/><stop offset="1" style="stop-color:var(--sea2);stop-opacity:0"/></linearGradient></defs><path class="ar" d="${area}"/><path class="ln" d="${d}"/>`;
  if(up.length){const [cx,cy]=pts[ci];s+=`<line class="bm" x1="${cx}" y1="${cy-12}" x2="${cx}" y2="${top-8}"/><text class="tl" x="${cx}" y="${top-14}" text-anchor="middle">agora</text><circle class="halo" cx="${cx}" cy="${cy}" r="9"/>`}
  pts.forEach(([X,Y],i)=>{const id=seq[i],w=B[id].w,cls=i===ci?'pc':i<ci?'pp':'pw'+w;s+=`<circle class="${cls}" cx="${X}" cy="${Y}" r="${i===ci?8:5}"><title>${esc(B[id].t)}, ${W[w]}</title></circle><text class="tn${i===ci?' tc':''}" x="${X}" y="${H-10}" text-anchor="middle">${i<ci?'✓':base+i-ci+1}</text>`});
  sv.setAttribute('viewBox',`0 0 ${Wd} ${H}`);sv.innerHTML=s;
  const c={1:0,2:0,3:0},nx=up.slice(1);nx.forEach(id=>c[B[id].w]++);
  let twin=false;for(let i=1;i<up.length;i++)if(B[up[i]].w===3&&B[up[i-1]].w===3)twin=true;
  const parts=[[c[1],'leve','leves'],[c[2],'médio','médios'],[c[3],'denso','densos']].filter(([n])=>n).map(([n,a,b])=>plural(n,a,b));
  $('#tcap').textContent=nx.length?`Nos próximos ${nx.length}: ${parts.length>1?parts.slice(0,-1).join(', ')+' e '+parts[parts.length-1]:parts[0]}.${twin?' Tem dois densos seguidos: vale trocar um deles.':c[3]?' Nenhum denso logo depois de outro.':''}`:'';
}

function rowHtml(id,i){
  const b=B[id],n=posAt(i);
  if(i===0){const p=S.pg[id],pct=p&&p.t?Math.round(p.c/p.t*100):0;
    return `<li class="it cur"><button class="row" data-act="book" data-id="${id}"><span class="n">${n}</span>${cover(id,'cv-s')}<span class="tt"><b>${esc(b.t)}</b><small>${p&&p.t?`<u class="mbar"><i style="width:${pct}%"></i></u>pág. ${p.c} de ${p.t}`:esc(b.a)}</small></span><span class="tag">lendo</span></button></li>`}
  const tag=i===1?'<span class="tag nx">próximo</span>':isPaused(id)?'<span class="tag ps">já começou</span>':'';
  return `<li class="it"><button class="row" data-act="book" data-id="${id}"><span class="n">${n}</span><span class="tt"><span class="tl"><b>${esc(b.t)}</b><i class="ld" aria-hidden="true"></i>${wv(b.w)}</span><small>${esc(b.a)}${tag}</small></span></button></li>`;
}
function renderList(){
  if(!S.lg){renderTrilhaNova();return}
  const q=norm($('#q').value),fal=S.order.length;$('#tcnt').textContent='';
  if(q){
    const hits=S.order.map((id,i)=>[id,i]).filter(([id])=>norm(B[id].t+' '+B[id].a).includes(q));
    $('#list').innerHTML=hits.length?`<ol class="list flat sum">${hits.map(([id,i])=>rowHtml(id,i)).join('')}</ol>`:'<p class="mute">Nada encontrado na trilha.</p>';return;
  }
  const groups=[];S.order.forEach((id,i)=>{const bl=blockOf(id),g=groups[groups.length-1];if(g&&g.b===bl)g.items.push([id,i]);else groups.push({b:bl,items:[[id,i]]})});
  if(!OPENINIT&&groups.length){OPENB.add(groups[0].b+':0');OPENINIT=true}
  $('#list').innerHTML=groups.map((g,k)=>{const key=g.b+':'+k,cur=g.items.some(([,i])=>i===0),dn=S.done.filter(x=>inTrailDone(x)&&blockOf(x.id)===g.b).length;
    return `<details class="blk${cur?' cur':''}" data-k="${key}"${OPENB.has(key)?' open':''}><summary><span class="bt"><b>${esc(BLN()[g.b]||'')}</b></span><small>${cur?g.items.length+' pela frente'+(dn?', '+plural(dn,'lido','lidos'):''):plural(g.items.length,'livro','livros')}</small><span class="chev" aria-hidden="true"></span></summary><ol class="list sum">${g.items.map(([id,i])=>rowHtml(id,i)).join('')}</ol></details>`}).join('')||'<div class="empty"><p>A trilha está vazia.</p><button class="pri" data-act="reset">Montar trilha</button></div>';
}

function renderLib(){
  const q=norm($('#lq').value),f=LF.some(x=>x[0]===UI.lf)?UI.lf:'todos',all=Object.keys(B),st={};
  all.forEach(id=>{st[id]=status(id)});
  const cnt={todos:all.length,trilha:0,quero:0,lidos:0,nao:0};all.forEach(id=>cnt[lfOf(st[id])]++);
  $('#lfc').innerHTML=LF.map(([k,l])=>`<button class="fchip" data-act="lf" data-v="${k}" aria-pressed="${k===f}">${l} <span>${cnt[k]}</span></button>`).join('');
  const L=all.filter(id=>(f==='todos'||lfOf(st[id])===f)&&(!q||norm(B[id].t+' '+B[id].a).includes(q))).sort((a,b)=>B[a].t.localeCompare(B[b].t,'pt'));
  $('#libn').textContent='';
  const stt=(id,s)=>s==='trilha'||s==='pausado'?posAt(S.order.indexOf(id))+'º na trilha':s==='lib'?'':STL[s];
  let last='',h='';
  for(const id of L){
    const c=norm(B[id].t).charAt(0).toUpperCase(),lt=/[A-Z]/.test(c)?c:'#';
    if(lt!==last&&!q){h+=`<li class="lh" aria-hidden="true">${lt}</li>`;last=lt}
    const s=st[id],tx=stt(id,s);
    h+=`<li class="it"><button class="row" data-act="book" data-id="${id}">${cover(id,'cv-s')}<span class="tt"><b>${esc(B[id].t)}</b><small>${wv(B[id].w)}${esc(B[id].a||W[B[id].w])}</small></span>${tx?`<span class="tag st-${s}">${esc(tx)}</span>`:''}</button></li>`;
  }
  $('#lib').innerHTML=L.length?`<ol class="list flat lib">${h}</ol>`:`<div class="empty"><p>Nada aqui${q?' com essa busca':''}.</p><button class="sec sm" data-act="add">Adicionar livro</button></div>`;
}

/* ---------- Janelas: um X no canto; "Fechar" no fim some quando ele existe ---------- */
const XT=new Set(['busca','onde','pronta','senha','apagar','coment','priv','copias','crop','exp','book','retro','conta','swap','hist','quote','goal','page','tmr','help','olc','full','form','rate','import','mfa','mfa-off','sair-apagar']);
function modal(h,ctx){
  const pv=M;M=ctx||null;const mb=$('#mbody'),t=ctx&&ctx.type;
  mb.classList.toggle('tall',!!(ctx&&ctx.tall));mb.classList.toggle('full',t==='full');mb.classList.toggle('pe1',t==='pe');mb.classList.toggle('anoS',t==='ano');
  const x=t&&XT.has(t)?'<button class="mx" data-act="close" aria-label="Fechar"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15"/></svg></button>':'';
  mb.innerHTML=x+h;if(!pv||!M||pv.type!==M.type||pv.id!==M.id)mb.scrollTop=0;$('#m').hidden=false;
  const f=t==='onb'?null:mb.querySelector('input:not([type=radio]):not([type=file]),button:not(.mx)');
  if(f)f.focus({preventScroll:true});
}

/* ---------- Trilha inteira: capas rolando para os lados, o livro do meio fica maior ---------- */
function fullSeq(){return lidosEmOrdem().map(x=>x.id).concat(S.order)}
function openFull(){
  const seq=fullSeq(),n=seq.length,lid=S.done.filter(inTrailDone).length;if(!n)return;
  modal(`<div class="fh"><h3>Trilha inteira</h3><p class="mute">${plural(n,'livro','livros')}. ${S.order.length?'Você está no '+(lid+1)+'º.':'Você leu todos.'}</p></div>
<div class="fs" id="fs" tabindex="0" aria-label="Livros da trilha, role para os lados">${seq.map((id,i)=>`<button class="fsi" data-act="fs-go" data-i="${i}" aria-label="${i+1}º: ${esc(B[id].t)}">${cover(id,'cv-f')}</button>`).join('')}</div>
<div class="fd" id="fd" aria-live="polite"></div>
<div class="fr"><svg id="fr" viewBox="0 0 342 34" preserveAspectRatio="none" role="img" aria-label="Posição na trilha: ${lid} lidos de ${n}"></svg><div class="frl"><span>1</span><span>${n}</span></div></div>
<div class="acts"><button class="pri" id="fsb" data-act="fs-open">Abrir a ficha</button></div>`,{type:'full',tall:true,seq,c:-1});
  const fs=$('#fs'),go=Math.min(lid,n-1);
  fs.addEventListener('scroll',()=>{if(FSR)return;FSR=requestAnimationFrame(()=>{FSR=0;fullCenter()})},{passive:true});
  requestAnimationFrame(()=>{fs.scrollLeft=go*fsStep();fullCenter(go)});
}
let FSR=0;
function fsStep(){const a=$('#fs .fsi');return a?a.getBoundingClientRect().width:124}
function fullCenter(force){
  const fs=$('#fs');if(!fs||!M||M.type!=='full')return;
  const seq=M.seq,n=seq.length,c=force!==undefined?force:Math.max(0,Math.min(n-1,Math.round(fs.scrollLeft/fsStep())));
  if(c===M.c)return;M.c=c;
  $$('#fs .fsi').forEach((e,i)=>{const d=Math.abs(i-c);e.className='fsi'+(d===0?' d0':d===1?' d1':d===2?' d2':'');if(d===0)e.setAttribute('aria-current','true');else e.removeAttribute('aria-current')});
  const id=seq[c],b=B[id],lid=S.done.filter(inTrailDone).length,dn=S.done.find(x=>x.id===id),ahead=c-lid;
  const info=c<lid?(dn&&dn.at?'Lido em '+fmtAtL(dn.at):'Lido')+(dn&&dn.r?', '+plural(dn.r,'estrela','estrelas'):''):ahead===0?(S.pg[id]&&S.pg[id].t?'Lendo, página '+S.pg[id].c+' de '+S.pg[id].t:'Lendo agora'):ahead===1?'O próximo':'Daqui a '+plural(ahead,'livro','livros');
  $('#fd').innerHTML=`<p class="fpos${ahead===0?' on':''}">${ahead===0?'Lendo agora, ':''}${c+1}º de ${n}</p><p class="ft">${esc(b.t)}</p><p class="by">${esc(b.a)}</p><p class="nmeta">${wv(b.w)}${esc(info)}, ${W[b.w]}</p>`;
  const X=i=>n<2?171:i*342/(n-1);let dd='',nx='';
  for(let i=0;i<n;i++){if(i===lid&&lid<n)continue;const seg=`M${X(i).toFixed(1)} 16v8`;if(i<lid)dd+=seg;else nx+=seg}
  $('#fr').innerHTML=`<path d="${dd}" class="frd"/><path d="${nx}" class="frn"/>${lid<n?`<path d="M${X(lid).toFixed(1)} 12v16" class="frc"/>`:''}<circle cx="${X(c).toFixed(1)}" cy="5" r="3.5" class="frm"/>`;
  $('#fsb').textContent=ahead===0?'Voltar para a leitura':'Abrir a ficha';
}

/* ---------- Aparência: clara ou escura, escolhida pela pessoa; sem escolha, vale a do aparelho ---------- */
const AKEY='trilha-tema-v1';
function temaAtual(){const v=document.documentElement.dataset.theme;return v==='dark'||v==='light'?v:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}
function temaBox(){const v=temaAtual();return `<div class="segc tema" role="radiogroup" aria-label="Aparência">${[['light','Claro','<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>'],['dark','Escuro','<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>']].map(([k,l,ic])=>`<button role="radio" data-act="tema" data-v="${k}" aria-checked="${k===v}"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg>${l}</button>`).join('')}</div>`}
function setTema(v){
  if(v!=='light'&&v!=='dark')return;
  document.documentElement.dataset.theme=v;try{localStorage.setItem(AKEY,v)}catch(e){}
  $$('.tema button').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.v===v)));
  draw();
}

/* ---------- Montar a trilha: busca na Open Library e listas de A a Z ---------- */
const byTitle=(a,b)=>B[a].t.localeCompare(B[b].t,'pt',{sensitivity:'base'});
function onbCnt(n){return plural(n,ONB&&ONB.step==='quero'?'escolhido':'marcado',ONB&&ONB.step==='quero'?'escolhidos':'marcados')}
let ONBT=null;
function onbOlQ(){
  const o=ONB;if(!o||(o.step!=='quero'&&o.step!=='lidos'))return;
  const q=(o.q||'').trim();clearTimeout(ONBT);
  if(q.length<3){if(o.ol){o.ol=null;onbRender()}return}
  if(o.ol&&o.ol.q===q)return;
  ONBT=setTimeout(async()=>{
    const vivo=()=>ONB&&M&&M.type==='onb'&&ONB.q.trim()===q;if(!vivo())return;
    ONB.ol={q,st:'busca',R:[]};onbOlRender();
    try{const R=await olSearch(q);if(vivo()){ONB.ol={q,st:'ok',R};onbOlRender()}}
    catch(e){if(e&&e.name==='AbortError')return;if(vivo()){ONB.ol={q,st:'erro',R:[]};onbOlRender()}}
  },450);
}
function onbOlPick(k){
  const o=ONB,x=o&&o.ol&&o.ol.R&&o.ol.R[k];if(!x)return;
  let id=Object.keys(B).find(i=>norm(B[i].t)===norm(x.t)&&(!x.a||!B[i].a||norm(B[i].a).split(' ')[0]===norm(x.a).split(' ')[0]));
  if(!id){
    id='c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    S.custom[id]={t:x.t,a:x.a,w:pesoPag(x.p),fio:'',b:1,why:'',cu:x.c?olCover(x.c,'L'):'',pp:x.p||0,g:x.g||''};
    build(S.custom,S.ed);quiet();(o.made=o.made||new Set()).add(id);
  }
  if(o.step==='lidos'){onbLidoNovo(id);return}
  if(o.quero.has(id)){o.quero.delete(id);onbSolta(id)}else o.quero.add(id);
  onbDraft();onbRender();
}
function onbChos(o){
  const L=[...o.quero].filter(id=>own(B,id)&&!o.lidos.has(id));
  /* os últimos escolhidos primeiro; com a trilha inteira marcada, mostra só 11 e o resto vira número */
  const V=L.slice(-11).reverse();
  return `<div id="chosw">${L.length?`<h4 class="sh">Escolhidos até agora, ${L.length}</h4><div class="chos">${V.map(id=>`<button class="cvb" data-act="onb-t" data-id="${id}" aria-label="Tirar ${esc(B[id].t)}">${cover(id,'cv-s')}</button>`).join('')}${L.length>V.length?`<span class="chmore">e mais ${L.length-V.length}</span>`:''}</div>`:''}</div>`;
}
function onbQueroTop(o){
  const q=(o.q||'').trim(),ol=o.ol&&o.ol.q===q?o.ol:null;let h='';
  if(q.length>=3){
    h+='<h4 class="sh">Na Open Library</h4>';
    if(!ol||ol.st==='busca')h+='<p class="hint">Procurando...</p>';
    else if(ol.st==='erro')h+='<p class="hint">Sem conexão com a Open Library. Dá pra escrever título e autor abaixo.</p>';
    else if(!ol.R.length)h+='<p class="hint">Nada encontrado. Dá pra escrever título e autor abaixo.</p>';
    else h+=`<ul class="onbol">${ol.R.slice(0,5).map((x,k)=>{const id=Object.keys(B).find(i=>norm(B[i].t)===norm(x.t)),on=!!(id&&o.quero.has(id));return `<li>${x.c?`<span class="cv cv-s"><img src="${olCover(x.c,'S')}" alt="" loading="lazy" referrerpolicy="no-referrer"></span>`:`<span class="cv cv-s">${fb({t:x.t,a:x.a,w:2})}</span>`}<span class="tt"><b>${esc(x.t)}</b><small>${esc([x.a,x.p?x.p+' páginas':''].filter(Boolean).join(', '))}</small></span><button type="button" class="sec sm${on?' on':''}" data-act="onb-ol" data-k="${k}" aria-pressed="${on}">${on?'Escolhido':'Pôr'}</button></li>`}).join('')}</ul>`;
  }
  h+=o.man?`<form class="onbadd" id="onbadd"><input class="num" name="t" maxlength="160" placeholder="Título" aria-label="Título do livro" enterkeyhint="next" value="${esc(q)}"><input class="num" name="a" maxlength="120" placeholder="Autor" aria-label="Autor" enterkeyhint="done"><button class="sec sm">Pôr</button></form>`:'<button type="button" class="lnk" data-act="onb-man">Não achou? Escrever título e autor</button>';
  return h+onbChos(o);
}

/* ---------- Retrospectiva: o visual do ano sai dos gêneros que a pessoa mais leu ----------
   Cada gênero tem uma paisagem; a hora do dia muda de um ano para outro. Quando o segundo gênero
   pesa parecido com o primeiro, os dois se misturam (romance com um pouco de terror: cerejeiras com lua). */
function RVIS(){return {
  l:{d:'mar',com:'ondas',v:[{n:'mar ao amanhecer',bg:['#1d3557','#5b8fb9','#f3c9a6'],ink:'#f6fbff',num:'#fff1d6'},{n:'mar ao entardecer',bg:['#2a1e3f','#7a3b4f','#cf6a4c'],ink:'#fff6f0',num:'#ffe3a3'},{n:'mar à noite',bg:['#081a2e','#123a5a','#1f5d7a'],ink:'#eaf6ff',num:'#ffe3a3'}]},
  t:{d:'estrelas',com:'lua',v:[{n:'noite de lua cheia',bg:['#050a1f','#0f1d4a','#26357a'],ink:'#eef2ff',num:'#ffe9a8'},{n:'noite de neblina',bg:['#101418','#262d36','#4a525e'],ink:'#eef1f4',num:'#d9e2ea'},{n:'noite vermelha',bg:['#14060a','#3a0d17','#6b1a24'],ink:'#fff0f0',num:'#ffb3a1'}]},
  s:{d:'chuva',com:'chuva',v:[{n:'chuva na cidade',bg:['#1c2733','#2f3e4e','#4a5d70'],ink:'#eef3f7',num:'#9fd3ff'},{n:'garoa ao entardecer',bg:['#2a2733','#4e4a5e','#8a7f8f'],ink:'#f6f2f7',num:'#ffd9b3'},{n:'temporal',bg:['#0d1218','#1d2833','#33404d'],ink:'#e9f0f6',num:'#b8e0ff'}]},
  r:{d:'petalas',com:'pétalas',v:[{n:'cerejeiras ao sol',bg:['#fff1f4','#ffd6e0','#ffb3c6'],ink:'#4a1d2b',num:'#c9184a'},{n:'cerejeiras ao entardecer',bg:['#3a1a3c','#8a3d63','#f2a7c3'],ink:'#fff2f7',num:'#ffd6e6'},{n:'cerejeiras à noite',bg:['#2b1431','#6e2f5a','#d87aa2'],ink:'#fff2f7',num:'#ffd6e6'}]},
  f:{d:'aurora',com:'aurora',v:[{n:'aurora',bg:['#04141a','#0b2e33','#0f3d3e'],ink:'#e9fff7',num:'#8cffc1'},{n:'aurora sobre o gelo',bg:['#061a24','#0d3b4a','#3f7f8f'],ink:'#effbff',num:'#a8ffd9'},{n:'aurora de inverno',bg:['#020b12','#0a2230','#12404a'],ink:'#e6fbff',num:'#7ef0d0'}]},
  x:{d:'neon',com:'estrelas',v:[{n:'neon',bg:['#12002b','#2b0057','#55007a'],ink:'#fdf0ff',num:'#ff8fe5'},{n:'espaço profundo',bg:['#02040a','#0a1430','#1a2a5a'],ink:'#eef3ff',num:'#9fc4ff'},{n:'cidade do futuro',bg:['#0a1a1f','#0f3a40','#1f6b6b'],ink:'#ecfffd',num:'#7ff5e6'}]},
  p:{d:'papel',com:'tinta',v:[{n:'papel e tinta',bg:['#f6f0e3','#efe6d2','#e6dbc2'],ink:'#1d1a16',num:'#8b1e1e'},{n:'papel antigo',bg:['#efe2c8','#e3cfa6','#d4b98a'],ink:'#2b2014',num:'#7a2e12'},{n:'tinta azul',bg:['#eef2f6','#dde6ef','#c9d6e3'],ink:'#14304a',num:'#1f4e8a'}]},
  n:{d:'neve',com:'neve',v:[{n:'manhã de neve',bg:['#eaf4fb','#d6e8f5','#bcd7ec'],ink:'#14304a',num:'#2f6fa5'},{n:'neve ao entardecer',bg:['#2b3550','#6b6f93','#e9b9a6'],ink:'#f7f4ff',num:'#ffe0c9'},{n:'noite de neve',bg:['#0b1626','#1b2d45','#3a5573'],ink:'#eef6ff',num:'#cfe6ff'}]}
}}
function alphaHex(h,a){const c=hx2(h);return `rgba(${c[0]},${c[1]},${c[2]},${a})`}
function visualDoAno(y){
  const c={};leituras().filter(x=>x.at.startsWith(y)).forEach(x=>{let g=genreOf(B[x.id]);if(g==='k'||!g)g='l';c[g]=(c[g]||0)+1});
  const ord='lrtsfxpn',R=Object.entries(c).sort((a,b)=>b[1]-a[1]||ord.indexOf(a[0])-ord.indexOf(b[0]));
  const V=RVIS(),g1=R.length?R[0][0]:'l',g2=R[1]&&R[1][1]>=2&&R[1][1]>=R[0][1]*.4?R[1][0]:'';
  const b=V[g1].v[((+y)%3+3)%3];
  return {T:{n:b.n,bg:b.bg,ink:b.ink,num:b.num,sub:alphaHex(b.ink,.8),foot:'rgba(0,0,0,0)',fink:b.ink,d:V[g1].d,g2},nome:b.n+(g2?' com '+V[g2].com:'')};
}
function retroOver(x,g,W,H,r){
  const dot=(cx,cy,R,c)=>{x.fillStyle=c;x.beginPath();x.arc(cx,cy,R,0,Math.PI*2);x.fill()};
  x.save();
  if(g==='l'){x.fillStyle='rgba(255,255,255,.10)';for(const y0 of [980,1050]){x.beginPath();x.moveTo(0,y0);for(let i=0;i<=W;i+=20)x.lineTo(i,y0+Math.sin(i/170+y0)*20);x.lineTo(W,H);x.lineTo(0,H);x.fill()}}
  else if(g==='t'){dot(880,210,62,'rgba(255,243,196,.95)');dot(904,194,56,'rgba(0,0,0,.55)')}
  else if(g==='s'){x.strokeStyle='rgba(220,235,255,.28)';x.lineWidth=2;for(let i=0;i<140;i++){const px=r()*W,py=r()*1150;x.beginPath();x.moveTo(px,py);x.lineTo(px-9,py+30);x.stroke()}}
  else if(g==='r'){for(let i=0;i<46;i++){x.save();x.translate(r()*W,r()*1150);x.rotate(r()*6.3);x.fillStyle=i%3?'#ffc2d8':'#ffffff';x.globalAlpha=.45+r()*.45;x.beginPath();x.ellipse(0,0,13,7,0,0,Math.PI*2);x.fill();x.restore()}}
  else if(g==='f'){for(let k=0;k<2;k++){x.strokeStyle=`rgba(${k?'120,255,190':'120,200,255'},.16)`;x.lineWidth=60;x.beginPath();for(let i=0;i<=W;i+=20){const y=200+k*80+Math.sin(i/150+k)*50;i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke()}}
  else if(g==='x'){for(let i=0;i<120;i++)dot(r()*W,r()*700,r()*2+.4,'rgba(255,255,255,.75)')}
  else if(g==='p'){x.strokeStyle='rgba(0,0,0,.08)';x.lineWidth=2;for(let y=180;y<1150;y+=48){x.beginPath();x.moveTo(60,y);x.lineTo(W-60,y);x.stroke()}}
  else if(g==='n'){for(let i=0;i<110;i++)dot(r()*W,r()*1150,r()*4+1.5,'rgba(255,255,255,.85)')}
  x.restore();
}
function retroCanvas(){
  const p=RY(),mes=p.length===7,st=pStats(p),V=mes?{T:temaDoMes(p)}:visualDoAno(p),T=V.T,W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  const r=rng(hsh('deco-'+p));
  retroDeco(x,Object.assign({},T,{foot:'rgba(0,0,0,0)'}),W,H,r);
  if(!mes&&T.g2)retroOver(x,T.g2,W,H,r);
  const serif='"Newsreader", Georgia, serif',sans='"Figtree", system-ui, sans-serif',fit=(t,n)=>t.length>n?t.slice(0,n-1)+'…':t,nf=v=>Number(v).toLocaleString('pt-BR');
  x.fillStyle=T.sub;x.font='500 34px '+sans;x.fillText('Farol',80,130);
  x.fillStyle=T.ink;x.font='600 88px '+serif;x.fillText(mes?'Meu mês':'Meu ano',80,250);x.fillText('de leitura',80,340);
  x.fillStyle=T.num;let big=mes?MES[+p.slice(5,7)-1].toLowerCase():p,fs=210;x.font='600 '+fs+'px '+serif;while(x.measureText(big).width>W-160&&fs>90){fs-=10;x.font='600 '+fs+'px '+serif}
  x.fillText(big,74,540);
  if(mes){x.fillStyle=T.sub;x.font='500 40px '+sans;x.fillText(p.slice(0,4),82,600)}
  const nums=[[st.n,st.n===1?'livro':'livros'],[st.pages,'páginas'],[st.days,st.days===1?'dia lendo':'dias lendo']].filter(([v],k)=>!k||v>0);
  let cx=80;const ny=mes?720:700;
  for(const [v,l] of nums){x.fillStyle=T.ink;x.font='600 84px '+serif;const s=nf(v),w1=x.measureText(s).width;x.fillText(s,cx,ny);x.fillStyle=T.sub;x.font='500 32px '+sans;const w2=x.measureText(l).width;x.fillText(l,cx+2,ny+50);cx+=Math.max(w1,w2)+72}
  let ly=ny+140;
  const line=(lab,val)=>{if(ly>1010)return;x.fillStyle=T.sub;x.font='500 36px '+sans;x.fillText(lab,80,ly);const w=x.measureText(lab).width;x.fillStyle=T.ink;x.font='600 38px '+sans;x.fillText(fit(val,Math.max(10,Math.floor((W-160-w)/20))),80+w,ly);ly+=62};
  if(st.feat)line(mes?'O livro do mês: ':'O melhor do ano: ',B[st.feat].t);
  if(st.author)line('Quem você mais leu: ',st.author);else if(st.bestDay)line('Melhor dia: ',dLong(st.bestDay[0])+', '+st.bestDay[1]+' páginas');
  /* a estante do período: uma lombada por livro, a altura vem das páginas */
  const bk=st.books.slice(-40),base=1236;
  if(bk.length){
    const pal=[T.num,T.ink,mix(T.num,T.bg[1],.35),mix(T.ink,T.bg[2],.45),mix(T.bg[2],'#ffffff',.3),mix(T.num,'#ffffff',.35)];
    const ws=bk.map(d=>[0,30,38,48][B[d.id].w]),tot=ws.reduce((a,v)=>a+v+8,0),k=Math.min(1,(W-160)/tot);let sx=80;
    bk.forEach((d,i)=>{const w=ws[i]*k,pg=pagesOf(d.id)||300,h=150+Math.min(1,pg/650)*190+(hsh(d.id)%24);x.fillStyle=pal[hsh(d.id+'c')%pal.length];x.beginPath();if(x.roundRect)x.roundRect(sx,base-h,w,h,[4,4,1,1]);else x.rect(sx,base-h,w,h);x.fill();x.fillStyle='rgba(0,0,0,.12)';x.fillRect(sx+w-4*k,base-h+4,3*k,h-6);sx+=w+8*k});
    x.strokeStyle=T.sub;x.globalAlpha=.7;x.lineWidth=3;x.beginPath();x.moveTo(60,base+2);x.lineTo(W-60,base+2);x.stroke();x.globalAlpha=1;
  }else{x.fillStyle=T.ink;x.font='600 44px '+serif;x.fillText('Um livro de cada vez.',80,1220)}
  return cv;
}
function openRetro(p){
  const ys=retroYears(),ms=retroMonths(),mes=p==='mes'||(typeof p==='string'&&p.length===7),tm=today().slice(0,7);
  if(!mes&&ys.length)return openAno(p);
  if(mes)p=ms.includes(p)?p:ms.includes(tm)?tm:ms[0]||tm;else p=ys.includes(p)?p:ys.includes(YR())?YR():ys[0]||YR();
  const st=pStats(p),L=mes?ms:ys,c=(v,l)=>`<div class="rc"><b>${typeof v==='number'?v.toLocaleString('pt-BR'):v}</b><span>${l}</span></div>`;
  const cmp=mes&&st.prevPages&&st.pages?Math.round((st.pages-st.prevPages)/st.prevPages*100):null;
  const fd=st.feat?st.books.find(x=>x.id===st.feat)||S.done.find(x=>x.id===st.feat):null,row=(a,b)=>`<div class="rrow"><span>${a}</span><span>${b}</span></div>`;
  modal(`<h3>Retrospectiva</h3><div class="rtabs"><div class="rmode" role="group" aria-label="Período">${[['mes','Mês'],['ano','Ano']].map(([k,l])=>`<button class="fchip" data-act="retro-m" data-v="${k}" aria-pressed="${(k==='mes')===mes}">${l}</button>`).join('')}</div>${L.length>1?`<div class="rys fchips" role="group" aria-label="${mes?'Mês':'Ano'}">${L.map(v=>`<button class="fchip" data-act="retro-y" data-y="${v}" aria-pressed="${v===p}">${pShort(v)}</button>`).join('')}</div>`:''}</div>
<h4 class="rh">${mes?'Seu mês de leitura':'Seu ano de leitura'}, ${esc(pLabel(p))}</h4>
<img id="rprev" class="rprev" alt="Prévia da imagem da retrospectiva">
<div class="acts"><button class="pri" data-act="retro-dl">Baixar imagem</button>${canShareFiles()?'<button class="sec" data-act="retro-share">Compartilhar</button>':''}</div>
<div class="rgrid">${c(st.n,st.n===1?'livro terminado':'livros terminados')}${st.pages?c(st.pages,'páginas lidas'):''}${st.days?c(st.days,st.days===1?'dia de leitura':'dias de leitura'):''}${st.best>1?c(st.best,'dias seguidos, no máximo'):''}${st.secs?c(hm(st.secs),'cronometrados'):''}${st.quotes?c(st.quotes,st.quotes===1?'trecho guardado':'trechos guardados'):''}${st.five.length?c(st.five.length,'com cinco estrelas'):''}</div>
<div class="rrows">${cmp!==null?row('Em relação a '+esc(st.prevLabel),(cmp>=0?'+':'')+cmp+'% de páginas'):''}${st.bestDay?row('Melhor dia',esc(dLong(st.bestDay[0]))+', '+plural(st.bestDay[1],'página','páginas')):''}${st.fio?row(mes?'Tema do mês':'Tema do ano',esc(st.fio)):''}${st.author?row(mes?'Autor do mês':'Autor do ano',esc(st.author)):''}${!mes&&st.longest?row('Mais longo',esc(B[st.longest[0]].t)+', '+st.longest[1]+' páginas'):''}</div>
${st.feat?`<p class="eyebrow" style="margin-top:18px">${mes?'O livro do mês':'O melhor do ano'}</p><div class="rtop">${cover(st.feat,'cv-m')}<div><b>${esc(B[st.feat].t)}</b><p class="by">${esc(B[st.feat].a)}</p><p class="mini">${fd&&fd.r?'★'.repeat(fd.r):''}</p></div></div>`:''}${st.noPages.length?`<p class="hint" style="margin-top:12px">${plural(st.noPages.length,'livro','livros')} ${mes?'do mês':'do ano'} sem número de páginas, então as páginas deles não entram na conta. <button class="lnk" data-act="retro-pages">Buscar na Open Library</button> ou ponha na ficha de cada um.</p>`:''}${S.done.some(x=>!x.at)?'<p class="hint" style="margin-top:12px">Livros lidos sem data não entram aqui. Dá pra pôr a data na ficha de cada um ou em Estante, "Marcar o que já li".</p>':''}${mes&&ys.includes(p.slice(0,4))?`<button class="lnk rano" data-act="ano-y" data-y="${p.slice(0,4)}">Ver o ano inteiro, ${p.slice(0,4)}</button>`:''}`,{type:'retro',y:p});
  retroBlob().then(b=>{const im=$('#rprev');if(!(im&&b&&M&&M.y===p))return;if(RPURL)URL.revokeObjectURL(RPURL);RPURL=URL.createObjectURL(b);im.src=RPURL});
}

/* ---------- v27: a retrospectiva do ano ganha arte própria ----------
   O mês continua uma folha curta com o céu do mês. O ano vira a noite do Farol: cada livro terminado é uma
   estrela (o tamanho vem das páginas), ligadas na ordem de leitura, com o farol de livros iluminando.
   Cinco partes em tela cheia, como story: abertura, ritmo, estante, gostos e fechamento. */
const AC={luz:'#f3d9a4',cre:'#efe9dc',ter:'#bf5d42',mar:'#7fa9ad'};
function anoStats(y){
  y=String(y);const st=pStats(y),bk=st.books.slice().sort((a,b)=>a.at<b.at?-1:a.at>b.at?1:0);
  const meses=MESC.map((_,i)=>{const p=y+'-'+String(i+1).padStart(2,'0'),m=yearStats(p);return m.pages+m.books.reduce((a,x)=>a+offLog(x),0)});
  const dias=new Set(Object.keys(S.log).filter(k=>k.startsWith(y)&&S.log[k]>0));
  /* a maior sequência, com o primeiro e o último dia */
  let seq=null,ini=null,prev=null,run=0;
  [...dias].sort().forEach(d=>{const n=dayN(d);if(prev!==null&&n===prev+1)run++;else{run=1;ini=d}if(!seq||run>seq.n)seq={n:run,de:ini,ate:d};prev=n});
  /* quanto tempo cada livro levou: só os acompanhados no app, com o dia do começo e do fim */
  const dur=bk.filter(x=>!x.old&&S.st[x.id]&&x.at.length===10&&S.st[x.id]<=x.at).map(x=>[x.id,dayN(x.at)-dayN(S.st[x.id])+1]).sort((a,b)=>a[1]-b[1]);
  const gen={};let semg=0;bk.forEach(x=>{const g=genreOf(B[x.id]);if(g)gen[g]=(gen[g]||0)+1;else semg++});
  const notas=[5,4,3,2,1].map(n=>[n,bk.filter(x=>x.r===n).length]),rated=bk.filter(x=>x.r>0);
  const Q=S.q.filter(x=>x.at&&x.at.startsWith(y)&&own(B,x.id)&&x.tx),nota=id=>(bk.find(x=>x.id===id)||{}).r||0;
  const tr=Q.slice().sort((a,b)=>nota(b.id)-nota(a.id)||(a.at<b.at?1:-1))[0]||null;
  const py=String(+y-1),pv=pStats(py);
  const longo=bk.map(x=>[x.id,pagesOf(x.id)]).sort((a,b)=>b[1]-a[1])[0];
  const corrente=y===YR(),diasAno=corrente?dayN(today())-dayN(y+'-01-01')+1:(dayN((+y+1)+'-01-01')-dayN(y+'-01-01'));
  return {y,st,bk,meses,dias,seq,dur,gen:Object.entries(gen).sort((a,b)=>b[1]-a[1]),semg,notas,rated,tr,nq:Q.length,
    prev:pv.n||pv.pages?{y:py,n:pv.n,pages:pv.pages,days:pv.days}:null,goal:S.goal[y]||0,longo:longo&&longo[1]?longo:null,corrente,diasAno,
    seguinte:corrente&&S.order[0]&&own(B,S.order[0])?S.order[0]:''};
}
/* posições das estrelas: um arco do canto de baixo para o alto, com um pouco de acaso fixo por ano */
function anoPts(A,x0,y0,w,h){
  const n=A.bk.length,r=rng(hsh('ceu-'+A.y));
  return A.bk.map((x,i)=>{const f=n>1?i/(n-1):.5,j=n>24?(r()-.5)*h*.34:(r()-.5)*h*.32+(i%2?-h*.1:h*.04);
    return {id:x.id,x:n>1?x0+f*w:x0+w/2,y:Math.min(y0+h,Math.max(y0,y0+h*(1-f)*.85+j)),p:pagesOf(x.id)||250,at:x.at}});
}
function anoCeu(A,x0,y0,w,h,o){
  o=o||{};const P=anoPts(A,x0,y0,w,h),k=o.k||1,f=v=>v.toFixed(1);let s='';
  if(P.length>2&&P.length<=24)s+=`<path d="M${P.map(p=>f(p.x)+' '+f(p.y)).join(' L')}" fill="none" stroke="${AC.luz}" stroke-opacity=".38" stroke-width="${k}" stroke-dasharray="${2*k} ${3*k}"/>`;
  const mx=Math.max(...P.map(p=>p.p),300),dx=P.length>1?w/(P.length-1):w,enc=Math.min(1,Math.max(.4,dx*.42/6.8));
  P.forEach(p=>{const R=(2.2+Math.min(1,p.p/mx)*4.6)*k*enc;s+=`<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(R*(enc<1?2.2:3.2))}" fill="${AC.luz}" fill-opacity="${enc<1?.07:.1}"/><circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(R)}" fill="#f8e7c3"/>`;
    if(p.id===A.st.top)s+=`<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(R+5*k)}" fill="none" stroke="${AC.luz}" stroke-width="${k}"/>`});
  if(o.rot&&P.length){const t=(x,y,c,tx,a)=>`<text x="${f(x)}" y="${f(y)}" font-family="Figtree, sans-serif" font-size="${11*k}" fill="${c}"${a?' fill-opacity="'+a+'"':''}>${esc(tx)}</text>`,mn=p=>MES[+p.at.slice(5,7)-1].toLowerCase();
    const a=P[0],z=P[P.length-1];
    if(P.length>1){s+=t(a.x-2*k,a.y+22*k,AC.cre,mn(a),.7);if(mn(z)!==mn(a))s+=t(z.x+10*k,z.y+4*k,AC.cre,mn(z),.7)}
    const b=P.find(p=>p.id===A.st.top);if(b)s+=t(b.x+12*k,b.y-10*k,AC.luz,'o melhor do ano')}
  return s;
}
function anoEstrelas(W,H,n,seed){const r=rng(hsh(seed));let s='';for(let i=0;i<n;i++)s+=`<circle cx="${(r()*W).toFixed(1)}" cy="${(r()*H).toFixed(1)}" r="${[.6,.8,1,1.2][Math.floor(r()*4)]}" fill="${AC.cre}" fill-opacity="${(.25+r()*.45).toFixed(2)}"/>`;return s}
/* o farol de livros na ilha, com o mar, o reflexo e o facho apontando para a constelação */
function anoFarol(cx,sea,s,bx,by,W,H,id){
  const f=v=>(+v).toFixed(1),ly=sea-104*s,T=AC.ter;let o=`<defs><linearGradient id="${id}m" x1="0" y1="${sea}" x2="0" y2="${H}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1d4c5e"/><stop offset="1" stop-color="#14344a"/></linearGradient><radialGradient id="${id}g" cx="${cx}" cy="${f(ly)}" r="${f(50*s)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${AC.luz}" stop-opacity=".55"/><stop offset=".45" stop-color="${AC.luz}" stop-opacity=".16"/><stop offset="1" stop-color="${AC.luz}" stop-opacity="0"/></radialGradient><filter id="${id}s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter><linearGradient id="${id}b" x1="${cx}" y1="${f(ly)}" x2="${bx}" y2="${by}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f6e3b8" stop-opacity=".62"/><stop offset=".55" stop-color="${AC.luz}" stop-opacity=".16"/><stop offset="1" stop-color="${AC.luz}" stop-opacity="0"/></linearGradient><linearGradient id="${id}c" x1="${cx}" y1="${f(ly)}" x2="${W}" y2="${f(ly-20)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${AC.luz}" stop-opacity=".35"/><stop offset="1" stop-color="${AC.luz}" stop-opacity="0"/></linearGradient></defs>`;
  o+=`<path d="M0 ${sea}H${W}V${H}H0Z" fill="url(#${id}m)"/><path d="M0 ${sea}H${W}" stroke="${AC.cre}" stroke-opacity=".18"/>`;
  for(const [k,a] of [[18,.05],[46,.05],[84,.06]]){const y=sea+k*s;o+=`<path d="M0 ${f(y)}C${f(W*.18)} ${f(y-7*s)} ${f(W*.34)} ${f(y+6*s)} ${f(W*.52)} ${f(y)}S${f(W*.84)} ${f(y-8*s)} ${W} ${f(y-s)}V${H}H0Z" fill="${AC.cre}" fill-opacity="${a}"/>`}
  [[22,.55],[30,.42],[16,.38],[26,.28],[12,.22],[20,.15],[8,.1]].forEach(([w,a],i)=>{o+=`<rect x="${f(cx-w*s/2+(i%2*2-1)*2*s)}" y="${f(sea+8*s+i*8*s)}" width="${f(w*s)}" height="${f(2*s)}" rx="${f(s)}" fill="${AC.luz}" fill-opacity="${a}"/>`});
  const dx=bx-cx,dy=by-ly,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,a0=4*s,a1=46*s;
  o+=`<path d="M${f(cx+nx*a0)} ${f(ly+ny*a0)}L${f(bx+nx*a1)} ${f(by+ny*a1)}L${f(bx-nx*a1)} ${f(by-ny*a1)}L${f(cx-nx*a0)} ${f(ly-ny*a0)}Z" fill="url(#${id}b)" filter="url(#${id}s)"/>`;
  o+=`<path d="M${cx} ${f(ly-3*s)}L${W+10} ${f(ly-26*s)}L${W+10} ${f(ly+8*s)}L${cx} ${f(ly+3*s)}Z" fill="url(#${id}c)" filter="url(#${id}s)"/><circle cx="${cx}" cy="${f(ly)}" r="${f(50*s)}" fill="url(#${id}g)"/>`;
  const P=(...a)=>a.map((v,i)=>i%2?f(sea+v*s):f(cx+v*s)).join(' ');
  o+=`<path d="M${P(-62,1)}C${P(-54,-7,-44,-9,-34,-13)}C${P(-20,-19,8,-21,22,-15)}C${P(34,-11,48,-8,60,1)}Z" fill="#1a2a40"/><path d="M${P(4,-20)}C${P(14,-19,24,-15,34,-11)}C${P(44,-8,52,-5,60,1)}L${P(10,1)}Z" fill="#111d30"/><path d="M${P(-66,1.5)}C${P(-30,5,30,5,66,1.5)}C${P(30,3,-30,3,-66,1.5)}Z" fill="${AC.cre}" fill-opacity=".35"/>`;
  let y=sea-16*s;
  [[34,'#efe9dc'],[32,T],[33,'#e9e0cd'],[29,T],[30,'#efe9dc'],[27,T]].forEach(([wi,c])=>{const hh=11*s,x=cx-wi*s/2,w=wi*s;
    o+=`<rect x="${f(x)}" y="${f(y-hh)}" width="${f(w)}" height="${f(hh)}" rx="${f(1.4*s)}" fill="${c}"/>`;
    if(c===T)o+=`<rect x="${f(x+4*s)}" y="${f(y-hh+2.5*s)}" width="${f(w-8*s)}" height="${f(s)}" fill="#e9c08a" fill-opacity=".75"/><rect x="${f(x+4*s)}" y="${f(y-3.5*s)}" width="${f(w-8*s)}" height="${f(s)}" fill="#e9c08a" fill-opacity=".75"/>`;
    else for(const j of [3.5,5.5,7.5])o+=`<path d="M${f(x+2*s)} ${f(y-hh+j*s)}H${f(x+w-2*s)}" stroke="#c9bda6" stroke-width="${f(.6*s)}"/>`;
    o+=`<rect x="${f(cx+w*.12)}" y="${f(y-hh)}" width="${f(w*.38)}" height="${f(hh)}" rx="${f(1.4*s)}" fill="#0e1a2e" fill-opacity=".16"/>`;y-=hh});
  o+=`<rect x="${f(cx-20*s)}" y="${f(y-2.5*s)}" width="${f(40*s)}" height="${f(2.5*s)}" rx="${f(s)}" fill="#1a2a40"/><path d="M${f(cx-19*s)} ${f(y-9*s)}H${f(cx+19*s)}" stroke="#1a2a40" stroke-width="${f(1.2*s)}"/>`;
  for(let k=-3;k<=3;k++)o+=`<path d="M${f(cx+k*6*s)} ${f(y-9*s)}V${f(y-2.5*s)}" stroke="#1a2a40" stroke-width="${f(.9*s)}"/>`;
  const ty=y-2.5*s;
  o+=`<rect x="${f(cx-9*s)}" y="${f(ty-15*s)}" width="${f(18*s)}" height="${f(15*s)}" fill="#f6e3b8"/>`;
  for(const k of [-3,3])o+=`<path d="M${f(cx+k*s)} ${f(ty-15*s)}V${f(ty)}" stroke="#c99a5a" stroke-width="${f(.8*s)}"/>`;
  o+=`<path d="M${f(cx-12*s)} ${f(ty-15*s)}Q${f(cx)} ${f(ty-29*s)} ${f(cx+12*s)} ${f(ty-15*s)}Z" fill="${T}"/><path d="M${f(cx)} ${f(ty-15*s)}Q${f(cx+6*s)} ${f(ty-22*s)} ${f(cx+12*s)} ${f(ty-15*s)}Z" fill="#0e1a2e" fill-opacity=".18"/><path d="M${f(cx)} ${f(ty-22*s)}V${f(ty-27*s)}" stroke="#1a2a40" stroke-width="${f(s)}" stroke-linecap="round"/>`;
  return o;
}
const nfmt=v=>Number(v).toLocaleString('pt-BR');
const anoRow=(a,b)=>`<div class="arw"><span>${a}</span><span>${b}</span></div>`;
const anoNum=(v,l)=>`<div><b>${nfmt(v)}</b><span>${l}</span></div>`;
function anoNums(A){const s=A.st;return anoNum(s.n,s.n===1?'livro':'livros')+(s.pages?anoNum(s.pages,'páginas'):'')+(s.days?anoNum(s.days,s.days===1?'dia lendo':'dias lendo'):'')}
function anoPartes(A){const L=['abre','ritmo'];if(A.bk.length){L.push('estante');if(A.gen.length||A.rated.length||A.tr)L.push('gostos')}L.push('fim');return L}
function anoParte(A,q){
  const s=A.st,SV=(w,h,c,ex)=>`<svg class="aart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"${ex||''}>${c}</svg>`;
  if(q==='abre'){
    const art=anoEstrelas(390,640,70,'e1-'+A.y)+anoCeu(A,44,300,262,250,{rot:true})+anoFarol(312,690,1,150,400,390,844,'af1');
    return `<div class="aceu">${SV(390,844,art)}</div><div class="atx"><h2 class="ah">Seu ano<br>de leitura</h2><p class="aano">${esc(A.y)}</p></div>${A.bk.length?`<p class="anota">Cada estrela é ${A.bk.length===1?'o livro':'um livro'} que você terminou${A.bk.length>1?'. As maiores têm mais páginas':''}.</p>`:`<p class="anota">Nenhum livro terminado em ${esc(A.y)}, mas a leitura ficou no diário.</p>`}<div class="anums">${anoNums(A)}</div>`;
  }
  if(q==='ritmo'){
    const mx=Math.max(...A.meses,1),im=A.meses.indexOf(Math.max(...A.meses)),cm=A.corrente?+today().slice(5,7)-1:11;
    let g=`<path d="M0 132.5H342" stroke="${AC.cre}" stroke-opacity=".22"/>`;
    A.meses.forEach((p,i)=>{const hh=p?Math.max(6,Math.round(p/mx*108)):0,x=i*28.5+4,on=i===im&&p>0,t=132-hh;
      if(hh)g+=`<path d="M${x} 132V${t+4}Q${x} ${t} ${x+4} ${t}H${x+16}Q${x+20} ${t} ${x+20} ${t+4}V132Z" fill="${on?AC.luz:AC.mar}" fill-opacity="${on?1:.55}"/>`;
      g+=`<text x="${x+10}" y="148" text-anchor="middle" font-family="Figtree, sans-serif" font-size="11" font-weight="${on?600:400}" fill="${on?AC.luz:AC.cre}" fill-opacity="${on?1:i>cm?.35:.7}">${MES[i][0]}</text>`;
      if(on)g+=`<text x="${x+10}" y="${t-7}" text-anchor="middle" font-family="Figtree, sans-serif" font-size="11" font-weight="600" fill="${AC.luz}">${nfmt(p)}</text>`});
    let c='';const hj=today(),r=rng(hsh('dias-'+A.y)),sq=A.seq&&A.seq.n>1?A.seq:null;
    for(let m=0;m<12;m++){const yy=m*10,ln=new Date(Date.UTC(+A.y,m+1,0)).getUTCDate();c+=`<text x="0" y="${yy+7.5}" font-family="Figtree, sans-serif" font-size="10" fill="${AC.cre}" fill-opacity=".7">${MESC[m]}</text>`;
      for(let d=1;d<=ln;d++){const k=A.y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0'),x=28+(d-1)*10;
        if(k>hj)c+=`<rect x="${x+.5}" y="${yy+.5}" width="7" height="7" rx="1.5" fill="none" stroke="${AC.cre}" stroke-opacity=".14"/>`;
        else if(A.dias.has(k)){const v=S.log[k]||0,lv=sq&&k>=sq.de&&k<=sq.ate?1:v>=40?.75:v>=15?.55:.38;c+=`<rect x="${x}" y="${yy}" width="8" height="8" rx="1.5" fill="${AC.luz}" fill-opacity="${lv}"/>`}
        else c+=`<rect x="${x}" y="${yy}" width="8" height="8" rx="1.5" fill="${AC.cre}" fill-opacity=".08"/>`}}
    const top=A.meses[im]?`${MES[im]} foi o seu mês mais forte, com <b>${plural(A.meses[im],'página','páginas')}</b>.`:'Seu ano em páginas, mês a mês.';
    const rows=(s.days?anoRow('Dias com leitura',`${s.days} de ${A.diasAno}${A.corrente?' até hoje':''}`):'')+(sq?anoRow('Maior sequência',`${sq.n} dias, ${sq.de.slice(5,7)===sq.ate.slice(5,7)?'de '+(+sq.de.slice(8))+' a '+dLong(sq.ate):'de '+dLong(sq.de)+' a '+dLong(sq.ate)}`):'')+(s.bestDay?anoRow('Melhor dia',esc(dLong(s.bestDay[0]))+', '+plural(s.bestDay[1],'página','páginas')):'')+(s.logPages&&s.days?anoRow('Num dia de leitura',plural(Math.round(s.logPages/s.days),'página','páginas')+', em média'):'')+(s.secs?anoRow('Tempo cronometrado',hm(s.secs)):'');
    return `<div class="atx"><h2 class="ah">O ritmo do ano</h2><p class="asub">${top}${A.corrente?' '+MES[cm]+' ainda não acabou.':''}</p>
<p class="aey">Páginas por mês</p><svg class="agraf" viewBox="0 0 342 152" role="img" aria-label="Páginas por mês em ${esc(A.y)}">${g}</svg>
<p class="aey">Os ${dayN((+A.y+1)+'-01-01')-dayN(A.y+'-01-01')} dias</p><svg class="adias" viewBox="0 0 338 118" role="img" aria-label="Dias do ano com leitura">${c}</svg>
<div class="arows">${rows}</div></div>`;
  }
  if(q==='estante'){
    const pal=['#efe9dc',AC.ter,'#d6a54e','#6f9fa3','#e6dcc8','#8a4a3c','#c9bda6','#3f6f78'],esc2=['#bf5d42','#8a4a3c','#3f6f78','#6f9fa3'];
    const n=A.bk.length,por=n<=9?n:Math.ceil(n/Math.min(4,Math.ceil(n/9))),fil=[];for(let i=0;i<n;i+=por)fil.push(A.bk.slice(i,i+por));
    const mx=Math.max(...A.bk.map(x=>pagesOf(x.id)||250),300),alt=fil.length>2?112:156;
    const pr=fil.map((F,fi)=>{const w=Math.min(40,Math.floor((330-(F.length-1)*3)/F.length));
      return `<div class="aprat" style="height:${alt}px">${F.map(x=>{const c=pal[hsh(x.id+'c')%pal.length],dk=esc2.includes(c),h=Math.round(alt*.64+Math.min(1,(pagesOf(x.id)||250)/mx)*alt*.34),fx=dk?'#e9c08a':'rgba(23,35,64,.25)';
        return `<span class="alomb" style="width:${w}px;height:${h}px;background:${c};color:${dk?AC.cre:'#172340'}" title="${esc(B[x.id].t)}"><i style="top:7px;background:${fx}"></i><i style="bottom:7px;background:${fx}"></i>${w>=26?`<em style="max-height:${h-26}px">${esc(B[x.id].t)}</em>`:''}</span>`}).join('')}</div><div class="ameses"><span>${MES[+F[0].at.slice(5,7)-1].toLowerCase()}</span><span>${MES[+F[F.length-1].at.slice(5,7)-1].toLowerCase()}</span></div>`}).join('');
    const d=A.dur,rows=(A.longo&&n>1?anoRow('O mais longo',esc(B[A.longo[0]].t)+', '+A.longo[1]+' p.'):'')+(d.length>1?anoRow('O mais rápido',esc(B[d[0][0]].t)+', em '+plural(d[0][1],'dia','dias'))+anoRow('O mais demorado',esc(B[d[d.length-1][0]].t)+', '+plural(d[d.length-1][1],'dia','dias')):'');
    return `<div class="atx"><h2 class="ah">${n===1?'O livro do ano':'Os '+n+' livros do ano'}</h2><p class="asub">${n>1?'Na ordem em que você terminou. A altura vem das páginas.':'Terminado em '+esc(MES[+A.bk[0].at.slice(5,7)-1].toLowerCase())+'.'}</p>${pr}<div class="arows">${rows}</div></div>`;
  }
  if(q==='gostos'){
    const G=A.gen.slice(0,5),gm=G.length?G[0][1]:1,R=A.rated.length,med=R?(A.rated.reduce((a,x)=>a+x.r,0)/R).toFixed(1).replace('.',','):'';
    const st=`<svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1l1.5 3.2 3.5.4-2.6 2.4.7 3.5L6 8.8 2.9 10.5l.7-3.5L1 4.6l3.5-.4z" fill="${AC.luz}"/></svg>`,nm=Math.max(...A.notas.map(x=>x[1]),1);
    const sub=R?(R===A.bk.length?`Você deu nota ${R===1?'ao livro do ano':'a todos os '+R}`:`Você deu nota a ${R} dos ${A.bk.length}`)+`. Média de <b>${med} ${med==='1,0'?'estrela':'estrelas'}</b>.`:'Os gêneros que você mais leu.';
    return `<div class="atx"><h2 class="ah">Do que você gostou</h2><p class="asub">${sub}</p>
${G.length?`<p class="aey">Gêneros</p>${G.map(([g,v],i)=>`<div class="agen"><span>${esc(GENL[g]||g)}</span><span class="abar"><i style="width:${Math.max(4,v/gm*100)}%;background:${i?'rgba(127,169,173,.7)':AC.luz}"></i></span><span>${v}</span></div>`).join('')}${A.semg?`<p class="apeq esq">${plural(A.semg,'livro sem gênero fica','livros sem gênero ficam')} de fora. Dá pra escolher o gênero na ficha.</p>`:''}`:''}
${R?`<p class="aey">Notas</p><div class="anotas" role="img" aria-label="Distribuição das notas">${A.notas.map(([k,v])=>`<div><span>${v}</span><i style="height:${Math.max(2,Math.round(v/nm*84))}px;background:${k===5?AC.luz:'rgba(127,169,173,.55)'}"></i><span>${k} ${st}</span></div>`).join('')}</div>`:''}
<div class="arows">${s.author?anoRow('Quem você mais leu',esc(s.author)):''}${s.fio?anoRow('Tema do ano',esc(s.fio)):''}</div>
${A.tr?`<blockquote class="atrecho"><p>${esc(A.tr.tx)}</p><cite>${esc(B[A.tr.id].t)}${A.tr.pg?', p. '+esc(A.tr.pg):''}${A.nq>1?' · 1 de '+A.nq+' trechos guardados':''}</cite></blockquote>`:''}</div>`;
  }
  /* fechamento */
  const art=anoEstrelas(390,330,40,'e5-'+A.y)+anoCeu(A,40,120,250,120,{k:.75})+anoFarol(318,300,.8,160,180,390,346,'af5');
  const P=A.prev,dif=(a,b,pc)=>{if(!b)return '';const d=a-b;return pc?(d>=0?'+':'')+Math.round(d/b*100)+'%':(d>=0?'+':'')+nfmt(d)};
  const cmp=(k,a,b,pc)=>`<div class="arw"><span>${k}</span><span><span class="acmp">${nfmt(b)} → </span><b>${nfmt(a)}</b> <em${a<b?' class="amenos"':''}>${dif(a,b,pc)}</em></span></div>`;
  const mais=P&&(s.n>P.n||s.pages>P.pages),tit=!P?'Seu primeiro ano<br>no Farol':mais?'Você leu mais<br>do que em '+esc(P.y):'Mais um ano<br>de leitura';
  const g=A.goal,meta=g?`<p class="ameta">${s.n>=g?`Meta de ${esc(A.y)}: ${plural(g,'livro','livros')}. ${s.n>g?'Passou em '+(s.n-g)+'.':'Batida.'}`:`Meta de ${esc(A.y)}: ${s.n} de ${g} livros.`}</p><div class="agoal"><i style="width:${Math.min(100,s.n/g*100)}%"></i>${s.n>g?`<u style="left:${g/s.n*100}%"></u>`:''}</div>`:'';
  const ys=retroYears().filter(v=>v!==A.y);
  return `<div class="aceu fim">${SV(390,346,art)}</div><div class="atx afim"><h2 class="ah">${tit}</h2>
${P?`<div class="arows">${cmp('Livros',s.n,P.n)}${s.pages||P.pages?cmp('Páginas',s.pages,P.pages,true):''}${s.days||P.days?cmp('Dias lendo',s.days,P.days):''}</div>`:`<div class="anums sol">${anoNums(A)}</div>`}
${meta}${A.seguinte?`<p class="aseg">Você segue com <b>${esc(B[A.seguinte].t)}</b>. Em ${+A.y+1} a gente continua daqui.</p>`:''}
<div class="aacts"><button class="apri" data-act="ano-dl">Baixar imagem do ano</button>${canShareFiles()?'<button class="asec" data-act="ano-share">Compartilhar</button>':''}</div>
<p class="apeq">A imagem sai em formato de story${A.bk.length>1?', com a constelação '+(A.bk.length===1?'do livro':'dos '+A.bk.length+' livros'):''}.</p>
${ys.length?`<div class="aoutros">${ys.slice(0,4).map(v=>`<button class="alnk" data-act="ano-y" data-y="${v}">Ver ${v}</button>`).join('')}</div>`:''}</div>`;
}
function openAno(y,i){
  const ys=retroYears();y=String(y||'');if(!ys.includes(y))y=ys.includes(YR())?YR():ys[0]||YR();
  const A=anoStats(y),L=anoPartes(A);i=Math.max(0,Math.min(L.length-1,i||0));const q=L[i];
  const bar=L.map((_,k)=>`<span${k<=i?' class="on"':''}></span>`).join('');
  modal(`<div class="ano ano-${q}"><div class="aprog" role="progressbar" aria-label="Parte ${i+1} de ${L.length}" aria-valuemin="1" aria-valuemax="${L.length}" aria-valuenow="${i+1}">${bar}</div>
<div class="atopo"><span>Seu ano no Farol</span><button class="ax" data-act="close" aria-label="Fechar"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15"/></svg></button></div>
${i?'<button class="asr" data-act="ano-go" data-d="-1">Voltar</button>':''}
<div class="acorpo" data-act="ano-tap">${anoParte(A,q)}</div>${i<L.length-1?'<button class="anx" data-act="ano-go" data-d="1" aria-label="Seguir"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M7 4l5 5-5 5"/></svg></button>':''}</div>`,{type:'ano',y,i,n:L.length});
  const nx=$('#mbody .anx')||$('#mbody .apri');if(nx)nx.focus({preventScroll:true});
}
function anoGo(d){if(!(M&&M.type==='ano'))return;const j=M.i+d;if(j<0||j>=M.n)return;openAno(M.y,j)}
document.addEventListener('keydown',e=>{if(!(M&&M.type==='ano')||$('#m').hidden)return;if(e.key==='ArrowRight'){e.preventDefault();anoGo(1)}else if(e.key==='ArrowLeft'){e.preventDefault();anoGo(-1)}});
/* a imagem do ano em story (1080x1920): a mesma noite da abertura */
function anoSVG(A){
  const art=anoEstrelas(390,560,80,'es-'+A.y)+anoCeu(A,40,250,250,250)+anoFarol(312,575,.95,150,360,390,693,'afs');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 390 693"><defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#172340"/><stop offset=".58" stop-color="#18405a"/><stop offset="1" stop-color="#2f7f8a"/></linearGradient></defs><rect width="390" height="693" fill="url(#ceu)"/>${art}</svg>`;
}
async function anoCanvas(y){
  const A=anoStats(y),W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  try{await document.fonts.ready}catch(e){}
  const im=new Image(),u=URL.createObjectURL(new Blob([anoSVG(A)],{type:'image/svg+xml'}));
  await new Promise(r=>{im.onload=r;im.onerror=r;im.src=u});
  try{x.drawImage(im,0,0,W,H)}catch(e){x.fillStyle='#172340';x.fillRect(0,0,W,H)}
  URL.revokeObjectURL(u);
  const serif='"Newsreader", Georgia, serif',sans='"Figtree", system-ui, sans-serif',s=A.st;
  x.fillStyle='rgba(239,233,220,.74)';x.font='600 36px '+sans;x.fillText('Farol',78,118);
  x.fillStyle=AC.cre;x.font='600 78px '+serif;x.fillText('Meu ano de leitura',78,232);
  x.fillStyle=AC.luz;x.font='600 252px '+serif;x.fillText(A.y,66,470);
  const nums=[[s.n,s.n===1?'livro':'livros'],[s.pages,'páginas'],[s.days,s.days===1?'dia lendo':'dias lendo']].filter(([v],k)=>!k||v>0);
  let cx=78;for(const [v,l] of nums){x.fillStyle=AC.cre;x.font='600 78px '+serif;const t=nfmt(v),w1=x.measureText(t).width;x.fillText(t,cx,1606);x.fillStyle='rgba(239,233,220,.74)';x.font='500 32px '+sans;const w2=x.measureText(l).width;x.fillText(l,cx+2,1652);cx+=Math.max(w1,w2)+64}
  if(s.top){const lab='O melhor do ano: ';x.font='500 34px '+sans;x.fillStyle='rgba(239,233,220,.74)';x.fillText(lab,78,1760);const w=x.measureText(lab).width;x.fillStyle=AC.cre;x.font='600 34px '+sans;let t=B[s.top].t;while(x.measureText(t).width>W-156-w&&t.length>4)t=t.slice(0,-2);if(t!==B[s.top].t)t=t.trimEnd()+'…';x.fillText(t,78+w,1760)}
  return cv;
}
async function anoBlob(y){const cv=await anoCanvas(y),b=await new Promise(r=>cv.toBlob(r,'image/png'));if(!b)toast('Não consegui gerar a imagem.');return b}
async function anoDl(){const y=M&&M.type==='ano'?M.y:YR(),b=await anoBlob(y);if(!b)return;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='retrospectiva-'+y+'.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);toast('Imagem baixada.')}
async function anoShare(){const y=M&&M.type==='ano'?M.y:YR(),b=await anoBlob(y);if(!b)return;const f=new File([b],'retrospectiva-'+y+'.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Meu ano de leitura'});return}catch(e){if(e&&e.name==='AbortError')return}}anoDl()}

function onbLidosIds(o){
  let ids=catalogIds().sort(byTitle);
  if(!o.q&&o.mode==='review'&&o.f==='marcados')ids=ids.filter(id=>o.lidos.has(id));
  else if(!o.q&&o.mode==='review'&&o.f==='semdata')ids=ids.filter(id=>o.lidos.has(id)&&!o.dates.get(id));
  return ids;
}

/* ---------- v20: polimento de lógica ----------
   Releituras: o livro relido guarda as leituras anteriores em "ant" (data, nota e páginas), e todas contam na
   retrospectiva, na meta e na estante. Abas: duas janelas do app no mesmo aparelho não apagam o trabalho uma da outra. */
var AVISO=0,RPURL=null;
function antOk(a){
  return (Array.isArray(a)?a:[]).map(obj).filter(x=>ATRE.test(str(x.at,10))).slice(-20).map(x=>{const o={at:str(x.at,10),r:int(x.r,0,5,0)};if(x.pr!==undefined&&x.pr!==null&&x.pr!==''&&isFinite(+x.pr))o.pr=int(x.pr,0,20000,0);const rv=rsOk(x.rs);if(rv)o.rs=rv;return o});
}
function antUne(a,b){const m=new Map();for(const x of antOk(b).concat(antOk(a)))m.set(x.at,x);return [...m.values()].sort((x,y)=>x.at.localeCompare(y.at)).slice(-20)}
/* registro da estante a partir de uma releitura (a leitura anterior volta a ser a que vale) */
function deRe(id,x,m){const o={id,r:int(x.r,0,5,0),at:x.at||''};if(m)o.m=m;if(x.pr!==undefined)o.pr=x.pr;if(x.ant&&x.ant.length)o.ant=x.ant.slice();if(x.rs)o.rs=x.rs;return o}
/* ao terminar de reler: a leitura anterior entra na lista das antigas */
function withAnt(rec,old){const a=antOk(old.ant);if(old.at&&ATRE.test(old.at)){const o={at:old.at,r:int(old.r,0,5,0)};if(old.pr!==undefined)o.pr=old.pr;if(old.rs)o.rs=old.rs;a.push(o)}const u=antUne(a,rec.ant);if(u.length)rec.ant=u;return rec}
/* releitura que saiu da trilha sem terminar (trilha remontada, trilha pronta): volta pra estante */
function reSolto(){
  for(const id of Object.keys(S.re))if(!S.order.includes(id)){const x=S.re[id];delete S.re[id];if(own(B,id)&&!S.done.some(d=>d.id===id)&&!S.nao.includes(id)&&!S.gone.includes(id))S.done.push(deRe(id,x))}
}
/* cada leitura terminada com data: as da estante, as anteriores de um relido e a anterior de quem está sendo relido */
function leituras(){
  const L=[],old=(id,x)=>{if(x.at)L.push({id,r:x.r||0,at:x.at,pr:x.pr,old:true})};
  for(const x of S.done){if(x.at)L.push(x);(x.ant||[]).forEach(a=>old(x.id,a))}
  for(const [id,x] of Object.entries(S.re)){old(id,x);(x.ant||[]).forEach(a=>old(id,a))}
  return L;
}
/* a estante: os lidos e os que estão sendo relidos */
function shelf(){return S.done.concat(Object.keys(S.re).filter(id=>S.order.includes(id)&&own(B,id)).map(id=>({id,r:S.re[id].r||0,at:S.re[id].at||'',re:true})))}
/* troca o estado inteiro (desfazer, restaurar, importar) registrando o que entrou e saiu da estante, pra a nuvem saber */
function trocaS(n){PREVO=n;S=n}
function onbSolta(id){
  const o=ONB;if(!o||!o.made||!o.made.has(id)||!own(S.custom,id))return;
  if(S.order.includes(id)||S.done.some(x=>x.id===id)||own(S.notes,id))return;
  o.made.delete(id);delete S.custom[id];build(S.custom,S.ed);quiet();
}
/* outra janela do app neste aparelho salvou: esta passa a usar o mesmo estado */
window.addEventListener('storage',e=>{
  if(e.storageArea!==localStorage)return;
  if(e.key===KEY&&e.newValue){
    let d;try{d=JSON.parse(e.newValue)}catch(_){return}
    if((+obj(d).ts||0)<=(+S.ts||0))return;
    S=fix(d);UNDO=null;if(!editing()){render();refresh()}
  }else if(e.key===TKEY)LAST=int(e.newValue,0,1e16,0);
  else if(e.key===LKEY){try{const n={};for(const [k,v] of Object.entries(obj(JSON.parse(e.newValue||'{}')))){const x=obj(v);if(/^\d{6,16}$/.test(x.v)&&typeof x.d==='string'&&x.d.length<=400000&&IMGRE.test(x.d))n[k]={v:x.v,d:x.d}}LC=n;for(const k of Object.keys(COL))delete COL[k];if(!editing()){render();refresh()}}catch(_){}}
});

/* ---------- v21: resenha e exportar leitura ----------
   A resenha fica na própria leitura (campo rs), então um livro relido guarda a resenha de cada vez que foi lido.
   Exportar leitura gera uma imagem no formato de story (1080x1920) ou quadrado (1080x1080), como no Letterboxd:
   capa, título, autor, nota, quando terminou e, se a pessoa quiser, a resenha. O fundo sai da cor da capa. */
const leituraDe=id=>S.done.find(x=>x.id===id);
/* páginas da leitura que ainda não estão no diário: o que faltava da página marcada até o fim */
function prDe(id){const tot=pagesOf(id);if(!S.st[id]||!tot)return undefined;return Math.max(0,tot-((S.pg[id]&&S.pg[id].c)||0))}
function rsOk(v){return typeof v==='string'&&v.trim()?v.replace(/\r/g,'').trim().slice(0,8000):''}


/* ---------- exportar leitura ---------- */
var XPURL=null,XSEQ=0;
async function expPrev(){
  if(!M||M.type!=='exp')return;
  const n=++XSEQ,{id,f,rs}=M,b=await expBlob(id,f,rs);
  const im=$('#xprev');if(!b||!im||n!==XSEQ||!M||M.type!=='exp')return;
  if(XPURL)URL.revokeObjectURL(XPURL);XPURL=URL.createObjectURL(b);im.src=XPURL;im.className='rprev xprev '+f;
}
async function expBlob(id,f,rs){
  /* o canvas só usa a fonte que já carregou: pede as que a imagem usa antes de desenhar */
  try{await Promise.all(['600 70px Newsreader','500 40px Newsreader','500 30px Figtree','600 30px Figtree'].map(v=>document.fonts.load(v)))}catch(e){}
  try{const c=await expCanvas(id,f,rs);return await new Promise(r=>c.toBlob(r,'image/png'))}
  catch(e){toast('Não consegui gerar a imagem.');return null}
}
const expNome=(id,f)=>'leitura-'+norm(B[id].t).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)+'-'+f+'.png';
async function expDl(){
  if(!M||M.type!=='exp')return;const {id,f,rs}=M,b=await expBlob(id,f,rs);if(!b)return;
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=expNome(id,f);document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);toast('Imagem baixada.');
}
async function expShare(){
  if(!M||M.type!=='exp')return;const {id,f,rs}=M,b=await expBlob(id,f,rs);if(!b)return;
  const file=new File([b],expNome(id,f),{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:B[id].t});return}catch(e){if(e&&e.name==='AbortError')return}}
  expDl();
}

/* capa: o arquivo, a enviada ou a da Open Library; sem nenhuma (ou se a imagem não carregar), a desenhada */
function expLoad(src,co){return new Promise(r=>{const im=new Image();if(co)im.crossOrigin='anonymous';im.onload=()=>r(im);im.onerror=()=>r(null);im.src=src})}
async function expCapa(id){
  const s=csrc(id);
  if(s){const im=await expLoad(s,/^https:/.test(s));if(im)return {im}}
  const a=coverArt(B[id]),svg=a.svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" ');
  return {im:await expLoad('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)),art:a};
}
/* cor da capa, puxando para a parte mais saturada (a média pura costuma dar marrom) */
function expCor(im){
  try{const c=document.createElement('canvas');c.width=16;c.height=24;const x=c.getContext('2d');x.drawImage(im,0,0,16,24);const d=x.getImageData(0,0,16,24).data;let r=0,g=0,b=0,n=0;
    for(let i=0;i<d.length;i+=4){const mx=Math.max(d[i],d[i+1],d[i+2]),mn=Math.min(d[i],d[i+1],d[i+2]),w=.12+(mx?(mx-mn)/mx:0);r+=d[i]*w;g+=d[i+1]*w;b+=d[i+2]*w;n+=w}
    return [r/n,g/n,b/n];
  }catch(e){return null}
}
function rgbHsl([r,g,b]){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return [h,s,l]}
const hsl=(h,s,l,a)=>`hsla(${h.toFixed(1)},${(s*100).toFixed(1)}%,${(l*100).toFixed(1)}%,${a===undefined?1:a})`;
/* quebra o texto em linhas; se sobrar, a última termina em reticências */
function expLinhas(x,t,w,max){
  const out=[],par=new Set();
  for(const p of String(t||'').replace(/\r/g,'').split(/\n+/)){
    if(out.length)par.add(out.length);
    let ln='';
    for(let wd of p.split(/\s+/).filter(Boolean)){
      const tt=ln?ln+' '+wd:wd;
      if(x.measureText(tt).width<=w){ln=tt;continue}
      if(ln)out.push(ln);
      while(x.measureText(wd).width>w&&wd.length>2){let k=wd.length-1;while(k>1&&x.measureText(wd.slice(0,k)+'-').width>w)k--;out.push(wd.slice(0,k)+'-');wd=wd.slice(k)}
      ln=wd;
    }
    if(ln)out.push(ln);
  }
  out.par=par;if(out.length<=max)return out;
  const L=out.slice(0,max);let l=L[max-1];
  while(l.length>1&&x.measureText(l+'…').width>w){const c=l.replace(/\s*\S+$/,'');l=c&&c!==l?c:l.slice(0,-1)}
  L[max-1]=l.replace(/[\s,.;:!?-]+$/,'')+'…';L.par=par;return L;
}
/* escreve as linhas; parágrafo novo ganha meia linha a mais */
function expEscreve(x,L,X,y,lh,desenha){L.forEach((l,i)=>{if(L.par&&L.par.has(i))y+=lh*.45;if(desenha)x.fillText(l,X,y);y+=lh});return y
}
function expEstrela(x,cx,cy,R){x.beginPath();for(let i=0;i<10;i++){const r=i%2?R*.46:R,a=-Math.PI/2+i*Math.PI/5;x.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a))}x.closePath();x.fill()}
/* desenha a capa com sombra, cantos de livro e um brilho de lombada à esquerda */
function expDesenhaCapa(x,cp,X,Y,w,h){
  const rr=()=>{x.beginPath();if(x.roundRect)x.roundRect(X,Y,w,h,[4,10,10,4]);else x.rect(X,Y,w,h)};
  x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=70;x.shadowOffsetY=34;x.fillStyle='#111';rr();x.fill();x.restore();
  x.save();rr();x.clip();
  if(cp.im){const k=Math.max(w/cp.im.width,h/cp.im.height),iw=cp.im.width*k,ih=cp.im.height*k;x.drawImage(cp.im,X+(w-iw)/2,Y+(h-ih)/2,iw,ih)}else{x.fillStyle='#2a2f33';x.fillRect(X,Y,w,h)}
  if(cp.art){
    /* capa tipográfica: título no alto, autor embaixo sobre uma régua */
    const b=cp.b,pad=w*.11,lt=String(b.t||'').length>24,s=Math.round(w*(lt?.125:.155));
    x.fillStyle=cp.art.ink||'#fff';x.textBaseline='alphabetic';x.textAlign='left';
    x.font='600 '+s+'px Newsreader, Georgia, serif';
    let y=Y+pad*1.1+s*.82;expLinhas(x,b.t,w-pad*2.1,6).forEach(l=>{x.fillText(l,X+pad*1.15,y);y+=s*1.04});
    const au=Math.round(w*.06),ya=Y+h-pad;x.globalAlpha=.38;x.fillRect(X+pad*1.15,ya-au*1.9,w-pad*2.25,Math.max(1,w/300));x.globalAlpha=.88;
    x.font='500 '+au+'px Figtree, sans-serif';x.fillText(expLinhas(x,b.a||'',w-pad*2.25,1)[0]||'',X+pad*1.15,ya);x.globalAlpha=1;
  }
  const g=x.createLinearGradient(X,0,X+w*.07,0);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(.35,'rgba(0,0,0,.16)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X,Y,w*.07,h);
  x.restore();
}
async function expCanvas(id,f,comRs){
  const d=leituraDe(id),b=B[id],cp=await expCapa(id);cp.b=b;
  const W=1080,H=f==='quadrado'?1080:1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  let [hh,ss]=rgbHsl((cp.im&&expCor(cp.im))||hexRgb(coverPal(b)[0]));ss=Math.min(.58,Math.max(.1,ss*1.05));
  const serif='Newsreader, Georgia, serif',sans='Figtree, system-ui, sans-serif',ink='#f6f1e8',sub='rgba(246,241,232,.66)',coral='#ff7d5c';
  /* fundo: degradê na cor da capa, uma luz atrás do livro e grão de papel */
  const bg=x.createLinearGradient(0,0,0,H);bg.addColorStop(0,hsl(hh,ss,.25));bg.addColorStop(1,hsl(hh,ss*.85,.1));x.fillStyle=bg;x.fillRect(0,0,W,H);
  const rs=comRs&&d&&d.rs?d.rs:'',r=d?d.r||0:0;
  const quando=d&&d.at?'Lido em '+fmtAtL(d.at.slice(0,7)):'Lido',pags=pagesOf(id)?pagesOf(id).toLocaleString('pt-BR')+' páginas':'',rel=d&&d.ant&&d.ant.length?'releitura':'';
  const pad=f==='quadrado'?80:96;let cx,cy,cw,ch;
  /* story: o bloco (capa e textos) fica centrado entre as faixas que o Instagram cobre em cima e embaixo */
  const corpo=(y,des)=>{
    x.font='600 70px '+serif;x.fillStyle=ink;y=expEscreve(x,expLinhas(x,b.t,W-pad*2,2),pad,y,80,des);
    x.font='500 38px '+sans;x.fillStyle=sub;if(des)x.fillText(expLinhas(x,b.a||'',W-pad*2,1)[0]||'',pad,y);y+=78;
    if(r){if(des)estrelas(pad,y,24);y+=64}
    x.font='500 30px '+sans;x.fillStyle=sub;if(des)x.fillText(expLinhas(x,[quando,pags,rel].filter(Boolean).join(' · '),W-pad*2,1)[0],pad,y);y+=44;
    if(rs){y+=44;if(des){x.fillStyle=coral;x.fillRect(pad,y-40,56,4)}y+=36;x.font='500 38px '+serif;x.fillStyle='rgba(246,241,232,.92)';y=expEscreve(x,expLinhas(x,rs,W-pad*2,nr),pad,y,54,des)}
    return y;
  };
  let nr=0;
  if(f==='quadrado'){cw=360;ch=540;cx=pad;cy=(H-ch)/2-10}
  else{cw=rs?420:540;ch=cw*1.5;cx=(W-cw)/2;cy=290;
    if(rs){nr=1;while(nr<12&&corpo(cy+ch+118,false)<=1700)nr++;nr=Math.max(1,nr-1)}
    const sobra=1700-corpo(cy+ch+118,false);if(sobra>0)cy+=Math.min(sobra/2,140)}
  const glow=x.createRadialGradient(cx+cw/2,cy+ch/2,40,cx+cw/2,cy+ch/2,Math.max(cw,ch)*1.1);glow.addColorStop(0,hsl(hh,ss,.38,.55));glow.addColorStop(1,hsl(hh,ss,.38,0));x.fillStyle=glow;x.fillRect(0,0,W,H);
  const nz=document.createElement('canvas');nz.width=nz.height=160;const nx=nz.getContext('2d'),id2=nx.createImageData(160,160),rn=rng(hsh('grao-'+id));
  for(let i=0;i<id2.data.length;i+=4){const v=rn()<.5?0:255;id2.data[i]=id2.data[i+1]=id2.data[i+2]=v;id2.data[i+3]=Math.floor(rn()*14)}
  nx.putImageData(id2,0,0);x.fillStyle=x.createPattern(nz,'repeat');x.fillRect(0,0,W,H);
  x.textBaseline='alphabetic';
  /* assinatura: o ícone do app (sol sobre a onda) e o nome, pequenos, no pé da imagem */
  const assina=(X,Y,dir)=>{x.font='600 28px '+sans;const tw=x.measureText('Farol').width,R=19,cx=dir<0?X-tw-14-R:X+R,cy=Y-9;
    x.fillStyle='rgba(246,241,232,.14)';x.beginPath();x.arc(cx,cy,R,0,Math.PI*2);x.fill();
    x.strokeStyle='rgba(246,241,232,.85)';x.lineWidth=2.6;x.lineCap='round';x.beginPath();x.moveTo(cx-11,cy+3);x.bezierCurveTo(cx-6,cy-2,cx-2,cy-2,cx+1,cy+2);x.bezierCurveTo(cx+4,cy+6,cx+8,cy+5,cx+12,cy+1);x.stroke();
    x.fillStyle='#ffe3a3';x.beginPath();x.arc(cx+5,cy-7,3.4,0,Math.PI*2);x.fill();
    x.fillStyle='rgba(246,241,232,.74)';x.textAlign='left';x.fillText('Farol',dir<0?X-tw:X+R*2+14,Y)};
  expDesenhaCapa(x,cp,cx,cy,cw,ch);
  const estrelas=(X,Y,R)=>{for(let k=0;k<5;k++){x.fillStyle=k<r?coral:'rgba(246,241,232,.2)';expEstrela(x,X+R+k*R*2.3,Y-R*.9,R)}};
  if(f==='quadrado'){
    /* coluna do texto ao lado da capa: título em cima; a resenha (ou o mês) termina na altura do pé da capa */
    const tx=cx+cw+56,tw=W-pad-tx,pe=cy+ch-6;let y=cy+24;
    if(r){estrelas(tx,y+18,18);y+=58}
    x.font='600 56px '+serif;x.fillStyle=ink;expLinhas(x,b.t,tw,3).forEach(l=>{y+=56;x.fillText(l,tx,y)});
    x.font='500 30px '+sans;x.fillStyle=sub;y+=48;x.fillText(expLinhas(x,b.a||'',tw,1)[0]||'',tx,y);
    if(rs){
      x.font='500 32px '+serif;const lh=46,livre=pe-(y+64),n=Math.max(1,Math.min(7,Math.floor(livre/lh)+1)),L=expLinhas(x,rs,tw,n);
      x.fillStyle='rgba(246,241,232,.92)';let ry=pe-(L.length-1)*lh;L.forEach(l=>{x.fillText(l,tx,ry);ry+=lh});
    }else{x.font='500 26px '+sans;x.fillStyle=sub;x.fillText(expLinhas(x,[quando,pags,rel].filter(Boolean).join(' · '),tw,1)[0],tx,pe)}
    assina(W-pad,H-62,-1);
  }else{corpo(cy+ch+118,true);assina(pad,H-150,1)}
  return cv;
}

/* ---------- v21: "Marcar o que já li" também busca na Open Library e aceita livro escrito à mão ---------- */
function onbOlLidos(o){
  return `<div id="olw">${onbOlBloco(o)}</div>`+(o.man?`<form class="onbadd" id="onbadd"><input class="num" name="t" maxlength="160" placeholder="Título" aria-label="Título do livro" enterkeyhint="next" value="${esc((o.q||'').trim())}"><input class="num" name="a" maxlength="120" placeholder="Autor" aria-label="Autor" enterkeyhint="done"><button class="sec sm">Já li</button></form>`:'<button type="button" class="lnk" data-act="onb-man">Não achou? Escrever título e autor</button>');
}
function onbOlBloco(o){
  const q=(o.q||'').trim(),ol=o.ol&&o.ol.q===q?o.ol:null;let h='';
  if(q.length<3)return h;
  h+='<h4 class="sh">Não está aqui? Na Open Library</h4>';
  if(!ol||ol.st==='busca')h+='<p class="hint">Procurando...</p>';
  else if(ol.st==='erro')h+='<p class="hint">Sem conexão com a Open Library. Dá pra escrever título e autor abaixo.</p>';
  else if(!ol.R.length)h+='<p class="hint">Nada encontrado. Dá pra escrever título e autor abaixo.</p>';
  else h+=`<ul class="onbol">${ol.R.slice(0,5).map((x,k)=>{const id=onbOlId(x),on=!!(id&&o.lidos.has(id));return `<li>${x.c?`<span class="cv cv-s"><img src="${olCover(x.c,'S')}" alt="" loading="lazy" referrerpolicy="no-referrer"></span>`:`<span class="cv cv-s">${fb({t:x.t,a:x.a,w:2})}</span>`}<span class="tt"><b>${esc(x.t)}</b><small>${esc([x.a,x.p?x.p+' páginas':''].filter(Boolean).join(', '))}</small></span><button type="button" class="sec sm${on?' on':''}" data-act="onb-ol" data-k="${k}" aria-pressed="${on}">${on?'Lido':'Já li'}</button></li>`}).join('')}</ul>`;
  return h;
}
/* resultado da busca: na lista de lidos, troca só o bloco da Open Library, pra não fechar o seletor de mês aberto */
function onbOlRender(){const o=ONB,w=$('#olw');if(o&&o.step==='lidos'&&w)w.innerHTML=onbOlBloco(o);else onbRender()}
/* o mesmo livro já está no app? título igual e o primeiro nome do autor batendo */
const onbOlId=x=>Object.keys(B).find(i=>norm(B[i].t)===norm(x.t)&&(!x.a||!B[i].a||norm(B[i].a).split(' ')[0]===norm(x.a).split(' ')[0]));
/* depois de marcar como lido um livro que acabou de entrar, já abre o mês */
function onbPedeMes(id){const bt=$(`#og [data-act=onb-t][data-id="${id}"]`),ch=bt&&bt.parentNode.querySelector('.dchip');if(ch){bt.scrollIntoView({block:'center'});mpOpen(ch,{grid:true})}}
function onbLidoNovo(id){const o=ONB;if(!o)return;if(o.lidos.has(id)){onbMark(id,false);onbSolta(id)}else onbMark(id,true);onbRender();if(o.lidos.has(id))onbPedeMes(id)}

/* ---------- v22: concluir em dois tempos, resenha, exportar e capas ----------
   Concluir abre uma folha com nota, mês e resenha; ao confirmar, a mesma folha vira a de compartilhar.
   A ficha mostra a resenha como texto. Exportar tem prévia grande e a resenha num interruptor. */
const IC={
  down:'<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2.5v9M5.5 8 9 11.5 12.5 8M3.5 14.5h11"/></svg>',
  share:'<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2.5v9M5.5 6 9 2.5 12.5 6M3.5 9.5v5h11v-5"/></svg>',
  cam:'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M3 6.5h3l1.5-2h5l1.5 2h3v9.5H3z"/><circle cx="10" cy="11" r="3"/></svg>',
  img:'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3.5" width="14" height="13" rx="1.5"/><path d="m3.5 14 4-4.5 3 3 2-2 4 3.5"/><circle cx="13" cy="7.5" r="1.3"/></svg>',
  busca:'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="8.8" cy="8.8" r="5.3"/><path d="m12.8 12.8 4 4"/></svg>'
};
const NOTAS=['Uma estrela','Duas estrelas','Três estrelas','Quatro estrelas','Cinco estrelas'];

/* a Trilha inteira mostra o que já foi lido na ordem em que foi lido: pelo mês e, quando há, pelo dia.
   Sem data vem primeiro; no mesmo mês sem dia, por título. */
function lidosEmOrdem(){
  const k=x=>{const a=x.at||'';return [a.slice(0,7),a.length===10?a.slice(8):'00']};
  return S.done.filter(inTrailDone).sort((x,y)=>{const [ma,da]=k(x),[mb,db]=k(y);return ma.localeCompare(mb)||da.localeCompare(db)||byTitle(x.id,y.id)});
}

function openRate(id){
  const b=B[id],conc=S.order.includes(id);
  modal(`<div class="vcol"><div class="rhead">${cover(id,'cv-m')}<div><p class="mute">${conc?'Você terminou':'Você leu'}</p><h3>${esc(b.t)}</h3>${b.a?`<p class="by">${esc(b.a)}</p>`:''}</div></div>
<p class="rlab">Sua nota</p><div class="stars bigs" id="rs">${[1,2,3,4,5].map(k=>`<button data-act="pick-star" data-r="${k}" aria-label="${k} estrela${k>1?'s':''}">★</button>`).join('')}</div>
<div class="dline rdl"><span>Quando terminou</span>${dchip(conc?today():'','rate','Escolher mês',id,b.t)}</div>
<label class="rlab" for="rv">Resenha <span class="opt">(opcional)</span></label><textarea id="rv" class="rsed" rows="4" maxlength="8000" placeholder="O que ficou com você?"></textarea>
<div class="sticky rbar"><button class="pri" data-act="ok">Concluir</button></div></div>`,{type:'rate',id,r:0,conc,tall:true});
}
/* textos da resenha crescem com o que se escreve */
function rsCresce(t){if(!t||!t.classList||!t.classList.contains('rsed'))return;t.style.height='auto';t.style.height=Math.min(t.scrollHeight+2,window.innerHeight*.6)+'px'}

function rsBox(id,d,re){
  const old=[];
  if(d&&d.ant)d.ant.forEach(a=>old.push(a));
  if(re){old.push(re);(re.ant||[]).forEach(a=>old.push(a))}
  const ant=old.filter(a=>a&&(a.at||a.r||a.rs)).sort((a,b)=>String(b.at||'').localeCompare(String(a.at||'')));
  let h='';
  if(d&&d.rs){const longa=d.rs.length>420||d.rs.split('\n').length>6;h+=`<div class="rsbox"><p class="rlab">Sua resenha</p><p class="rstx${longa?' cut':''}">${esc(d.rs)}</p>${longa?'<button class="lnk" data-act="rs-mais">Ler tudo</button>':''}</div>`}
  if(ant.length)h+=`<div class="rsbox rsant"><p class="rlab">Leituras anteriores</p><ul>${ant.map(a=>`<li><span>${esc(a.at?fmtAtL(String(a.at).slice(0,7)):'Antes do app')}</span>${a.r?`<span class="mini" aria-label="${a.r} de 5 estrelas">${'★'.repeat(a.r)}<i>${'★'.repeat(5-a.r)}</i></span>`:''}${a.rs?`<p class="rsold">${esc(a.rs)}</p>`:''}</li>`).join('')}</ul></div>`;
  return h;
}

/* rascunho da resenha: fica no aparelho enquanto a pessoa escreve, então fechar sem querer não perde o texto */
const RSDK='trilha-rsdr-v1';
function rsDrafts(){try{return obj(JSON.parse(localStorage.getItem(RSDK)||'{}'))}catch(e){return {}}}
function rsDraft(id){const v=rsDrafts()[id];return typeof v==='string'?v:null}
function rsDraftSet(id,v){try{const o=rsDrafts();if(v===null)delete o[id];else o[id]=String(v).slice(0,8000);localStorage.setItem(RSDK,JSON.stringify(o))}catch(e){}}
let RSDT=null;
function openResenha(id){
  const d=leituraDe(id);if(!d)return;
  const dr=rsDraft(id),v=dr!==null?dr:(d.rs||''),rec=dr!==null&&dr!==(d.rs||'');
  modal(`<form id="rsf" class="rsf" data-id="${id}"><div class="rsbar"><button type="button" class="lnk rsno" data-act="rs-back" data-id="${id}">Cancelar</button><b>Resenha</b><button class="lnk rssave">Salvar</button></div>
<div class="rsbook">${cover(id,'cv-s')}<div><p>${esc(B[id].t)}</p>${d.r?`<span class="mini" aria-label="${d.r} de 5 estrelas">${'★'.repeat(d.r)}<i>${'★'.repeat(5-d.r)}</i></span>`:''}</div></div>
<textarea name="rs" class="rsbig" maxlength="8000" aria-label="Resenha de ${esc(B[id].t)}" placeholder="O que ficou com você?">${esc(v)}</textarea>
<div class="rsfoot"><span id="rsdr">${rec?'Rascunho recuperado':'Rascunho guardado no aparelho'}</span>${d.rs?`<button type="button" class="lnk rsdel" data-act="rs-del" data-id="${id}">Apagar resenha</button>`:''}</div></form>`,{type:'rs',id,tall:true});
  const t=$('#rsf textarea');if(t&&matchMedia('(pointer:fine)').matches){t.focus();t.setSelectionRange(t.value.length,t.value.length)}
}
function salvaResenha(id,v){
  const d=leituraDe(id);if(!d)return;keep();
  const t=rsOk(v);if(t)d.rs=t;else delete d.rs;rsDraftSet(id,null);
  save();openBook(id);toast(t?'Resenha salva.':'Resenha apagada.',true,t?{act:'exp',id,label:'Exportar'}:null);
}

/* exportar leitura e a folha "pronto" depois de concluir usam a mesma prévia */
function proLinha(d){return [d.r?NOTAS[d.r-1]:'Sem nota',d.at?fmtAtL(d.at.slice(0,7)):''].filter(Boolean).join(', ')+'.'}
function openExp(id,pronto){
  const d=leituraDe(id);if(!d)return;
  const f=UI.xf==='quadrado'?'quadrado':'story',rs=pronto?!!d.rs:!!d.rs&&UI.xr!==false,share=canShareFiles();
  const fmtc=`<div class="segc xfmt" role="group" aria-label="Formato">${[['story','Story'],['quadrado','Quadrado']].map(([k,l])=>`<button data-act="exp-f" data-v="${k}" aria-pressed="${k===f}">${l}</button>`).join('')}</div>`;
  const head=pronto?`<h3>${esc(B[id].t)} está na estante</h3><p class="mute">${esc(proLinha(d))} Quer mostrar para alguém? <button class="lnk xund" data-act="undo">Desfazer</button></p>`:`<h3>Exportar leitura</h3><p class="mute">${esc(B[id].t)}</p>`;
  const rsRow=pronto?'':d.rs?`<label class="swrow"><span>Mostrar a resenha</span><input type="checkbox" role="switch" class="sw" id="xrs"${rs?' checked':''}></label>`:`<div class="links xnors"><button class="lnk" data-act="rs-edit" data-id="${id}">Escrever uma resenha</button></div>`;
  const bar=`<div class="sticky xbar"><button class="${share?'sec':'pri'}" data-act="exp-dl">${IC.down}Baixar</button>${share?`<button class="pri" data-act="exp-share">${IC.share}Compartilhar</button>`:''}</div>`;
  modal(`<div class="vcol">${head}${pronto?'':fmtc}<div class="xpw${pronto?' mini':''}"><img id="xprev" class="rprev xprev ${f}" alt="Prévia da imagem para exportar"></div>${pronto?fmtc:''}${rsRow}${bar}</div>`,{type:'exp',id,f,rs,pronto:!!pronto,tall:true});
  if(pronto)$('#toast').hidden=true;
  expPrev();
}

/* ---------- capas: trocar, fotografar e recortar ---------- */
/* o título que a fonte devolve parece o que a pessoa escreveu? Se não (tradução), fica o da pessoa */
function tituloParece(a,b){
  const na=norm(a),nb=norm(b);if(!na||!nb)return true;
  if(nb.startsWith(na)||na.startsWith(nb))return true;
  const w=na.split(/\s+/).filter(x=>x.length>=3);if(!w.length)return true;
  return w.filter(x=>nb.includes(x)).length>=Math.ceil(w.length*.6);
}
/* mesmo livro com capa em outro resultado (a Open Library às vezes repete a obra) */
function capaIrma(x,L){
  if(x.c)return x.c;const p=s=>norm(s||'').split(' ')[0];
  const y=(L||[]).find(z=>z.c&&norm(z.t)===norm(x.t)&&(!x.a||!z.a||p(z.a)===p(x.a)));return y?y.c:0;
}
function olCoverSearch(id,q){
  const b=B[id];if(!b)return;
  const orig=HAS(id),mine=own(S.cov,id)||!!b.cu,cur=csrc(id);
  const opts=`<li><button class="pick on" data-act="olc-keep" aria-pressed="true">${cover(id,'cv-f')}<small><b>Capa atual</b>${cur?(own(S.cov,id)?'Enviada por você':b.cu?'Open Library':'Original'):'Tipográfica'}</small></button></li>`
    +(mine&&orig?`<li><button class="pick" data-act="uncover" data-id="${id}" aria-pressed="false"><span class="cv cv-f"><img src="covers/${id}${BR.has(id)?'-br':''}.jpg" alt=""></span><small><b>Capa original</b>Do catálogo</small></button></li>`:'')
    +(mine&&!orig?`<li><button class="pick" data-act="uncover" data-id="${id}" aria-pressed="false"><span class="cv cv-f">${fb(b)}</span><small><b>Capa tipográfica</b>Feita pelo app</small></button></li>`:'');
  modal(`<h3>Trocar capa</h3><p class="mute">${esc(b.t)}${b.a?', '+esc(b.a):''}</p>
<ol class="olg cvg" id="olg">${opts}<li class="hint olw">Procurando na Open Library...</li></ol>
<div class="links cvrows"><button class="lnk cvrow" data-act="cv-foto" data-id="${id}">${IC.cam}<span>Fotografar a capa<small>Do seu exemplar, com recorte no formato do livro</small></span></button><button class="lnk cvrow" data-act="pickcover" data-id="${id}">${IC.img}<span>Escolher uma imagem<small>Da galeria ou dos arquivos</small></span></button></div>
<form id="olcq" class="olcq" data-id="${id}"><label class="rlab" for="olcqi">Buscar por outro título</label><div class="olcqr"><input id="olcqi" name="q" type="search" maxlength="120" enterkeyhint="search" placeholder="Título original" value="${esc(q||'')}"><button class="sec">Buscar</button></div></form>`,{type:'olc',id,ol:[]});
  olCoverFill(id,q);
}
async function olCoverFill(id,q){
  const b=B[id],seq=(OLCS=(OLCS||0)+1),still=()=>M&&M.type==='olc'&&M.id===id&&seq===OLCS;
  let R=[],A=[];
  try{
    R=(await olSearch(q||(b.t+' '+(b.a||'')),true)).map(x=>Object.assign(x,{c:capaIrma(x,[])}));
    const viu=new Set();R=R.filter(x=>x.c&&!viu.has(x.c)&&viu.add(x.c));
    /* poucas capas: a obra pode estar com o título original. Procura pelas obras do autor */
    if(!q&&R.length<3&&b.a){const au=b.a.split(/,| e /)[0].trim();if(au){A=(await olSearch('author:"'+au+'"',true)).filter(x=>x.c&&!viu.has(x.c)&&viu.add(x.c)).slice(0,6)}}
  }catch(e){if(still()){const w=$('#olg .olw');if(w)w.textContent='Sem conexão com a Open Library agora. Dá pra fotografar ou escolher uma imagem.'}return}
  if(!still())return;
  M.ol=R.concat(A);
  const cap=(x,ob)=>{const ed=!tituloParece(b.t,x.t);return `<small><b>${ob?'Outra obra do autor':ed?'Outra edição':'Open Library'}</b>${esc([ed||ob?x.t:'',x.y||''].filter(Boolean).join(', '))}</small>`};
  const li=(x,k,ob)=>`<li><button class="pick" data-act="olc-pick" data-k="${k}" aria-pressed="false"><span class="cv cv-f"><img src="${olCover(x.c,'M')}" alt="" loading="lazy" referrerpolicy="no-referrer"></span>${cap(x,ob)}</button></li>`;
  const w=$('#olg .olw');if(w)w.remove();
  const g=$('#olg');if(!g)return;
  g.insertAdjacentHTML('beforeend',R.map((x,k)=>li(x,k,false)).join('')+A.map((x,k)=>li(x,R.length+k,true)).join('')+(M.ol.length?'':'<li class="hint olw">Nenhuma outra capa na Open Library. Dá pra fotografar o seu exemplar ou buscar pelo título original.</li>'));
}
var OLCS=0;

/* recorte: a pessoa arrasta os quatro cantos até as bordas da capa; o app endireita a imagem (perspectiva) em 600x900 */
let CROP=null;
function openCrop(id,file,src){
  if(file.type&&!file.type.startsWith('image/')){toast('Escolha uma imagem.');return}
  if(CROP&&CROP.u)URL.revokeObjectURL(CROP.u);
  const u=URL.createObjectURL(file),im=new Image();
  im.onload=()=>{
    const iw=im.naturalWidth,ih=im.naturalHeight,w=Math.min(iw*.78,ih*.78/1.5),h=w*1.5,x0=(iw-w)/2,y0=(ih-h)/2;
    CROP={id,im,u,src,iw,ih,p:[[x0,y0],[x0+w,y0],[x0+w,y0+h],[x0,y0+h]]};
    modal(`<div class="vcol"><h3>Recortar a capa</h3><div class="crw" id="crw"><img src="${u}" alt="Imagem escolhida para a capa" id="crim" draggable="false"><svg class="crs" id="crs" viewBox="0 0 ${iw} ${ih}" preserveAspectRatio="none" aria-hidden="true"></svg>${[0,1,2,3].map(k=>`<button type="button" class="crh" data-k="${k}" aria-label="${['Canto de cima, à esquerda','Canto de cima, à direita','Canto de baixo, à direita','Canto de baixo, à esquerda'][k]}. Use as setas para mover."></button>`).join('')}</div>
<p class="mute crd">Arraste os cantos até as bordas da capa. O app endireita a imagem e guarda só a capa.</p>
<div class="sticky"><button class="sec" data-act="crop-outra">${src==='cam'?'Tirar outra':'Escolher outra'}</button><button class="pri" data-act="crop-ok">Usar esta capa</button></div></div>`,{type:'crop',id,tall:true});
    cropDraw();
  };
  im.onerror=()=>{URL.revokeObjectURL(u);toast('Não consegui abrir essa imagem.')};
  im.src=u;
}
function cropDraw(){
  if(!CROP||!M||M.type!=='crop')return;const {p,iw,ih}=CROP,s=$('#crs');if(!s)return;
  const pts=p.map(q=>q.map(v=>Math.round(v)).join(',')).join(' '),sw=Math.max(iw,ih)/260;
  s.innerHTML=`<path d="M0 0H${iw}V${ih}H0Z M${p.map(q=>q.map(v=>Math.round(v)).join(' ')).join('L')}Z" fill="rgba(5,14,17,.58)" fill-rule="evenodd"/><polygon points="${pts}" fill="none" stroke="#fff" stroke-width="${sw}"/>`;
  $$('#crw .crh').forEach(b=>{const q=p[+b.dataset.k];b.style.left=(q[0]/iw*100)+'%';b.style.top=(q[1]/ih*100)+'%'});
}
function cropMove(k,cx,cy){
  const im=$('#crim');if(!CROP||!im)return;const r=im.getBoundingClientRect();
  CROP.p[k]=[Math.max(0,Math.min(CROP.iw,(cx-r.left)/r.width*CROP.iw)),Math.max(0,Math.min(CROP.ih,(cy-r.top)/r.height*CROP.ih))];cropDraw();
}
document.addEventListener('pointerdown',e=>{
  const h=e.target.closest&&e.target.closest('.crh');if(!h||!CROP)return;e.preventDefault();
  const k=+h.dataset.k;h.setPointerCapture(e.pointerId);h.classList.add('on');
  const mv=ev=>cropMove(k,ev.clientX,ev.clientY),up=()=>{h.classList.remove('on');h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',up);h.removeEventListener('pointercancel',up)};
  h.addEventListener('pointermove',mv);h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);
});
document.addEventListener('keydown',e=>{
  const h=e.target.closest&&e.target.closest('.crh');if(!h||!CROP)return;
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;e.preventDefault();
  const k=+h.dataset.k,st=Math.max(CROP.iw,CROP.ih)/100*(e.shiftKey?4:1),q=CROP.p[k];
  CROP.p[k]=[Math.max(0,Math.min(CROP.iw,q[0]+d[0]*st)),Math.max(0,Math.min(CROP.ih,q[1]+d[1]*st))];cropDraw();
});
/* homografia: leva o retângulo de saída (0,0)-(W,H) para os quatro cantos marcados na foto */
function homog(W,H,p){
  const s=[[0,0],[W,0],[W,H],[0,H]],A=[],bb=[];
  for(let i=0;i<4;i++){const [x,y]=s[i],[u,v]=p[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);bb.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);bb.push(v)}
  for(let c=0;c<8;c++){let m=c;for(let r=c+1;r<8;r++)if(Math.abs(A[r][c])>Math.abs(A[m][c]))m=r;[A[c],A[m]]=[A[m],A[c]];[bb[c],bb[m]]=[bb[m],bb[c]];
    const pv=A[c][c]||1e-12;for(let r=0;r<8;r++)if(r!==c){const f=A[r][c]/pv;for(let j=c;j<8;j++)A[r][j]-=f*A[c][j];bb[r]-=f*bb[c]}}
  return bb.map((v,i)=>v/(A[i][i]||1e-12)).concat(1);
}
function cropRender(){
  const {im,iw,ih,p}=CROP,k=Math.min(1,1600/Math.max(iw,ih)),sw=Math.round(iw*k),sh=Math.round(ih*k);
  const c0=document.createElement('canvas');c0.width=sw;c0.height=sh;const x0=c0.getContext('2d');x0.drawImage(im,0,0,sw,sh);
  const src=x0.getImageData(0,0,sw,sh).data,W=600,H=900,h=homog(W,H,p.map(q=>[q[0]*k,q[1]*k]));
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),out=x.createImageData(W,H),o=out.data;
  for(let y=0;y<H;y++)for(let X=0;X<W;X++){
    const dz=h[6]*X+h[7]*y+h[8],u=(h[0]*X+h[1]*y+h[2])/dz,v=(h[3]*X+h[4]*y+h[5])/dz,i=(y*W+X)*4;
    const xa=Math.max(0,Math.min(sw-1.001,u)),ya=Math.max(0,Math.min(sh-1.001,v)),xi=xa|0,yi=ya|0,fx=xa-xi,fy=ya-yi,a=(yi*sw+xi)*4,b2=a+sw*4;
    for(let ch=0;ch<3;ch++)o[i+ch]=(src[a+ch]*(1-fx)+src[a+4+ch]*fx)*(1-fy)+(src[b2+ch]*(1-fx)+src[b2+4+ch]*fx)*fy;
    o[i+3]=255;
  }
  x.putImageData(out,0,0);
  return new Promise(r=>c.toBlob(r,'image/jpeg',.9));
}
async function cropOk(){
  if(!CROP||!M||M.type!=='crop')return;const {id,u}=CROP;
  let b=null;try{b=await cropRender()}catch(e){}
  URL.revokeObjectURL(u);CROP=null;
  if(!b){toast('Não consegui recortar essa imagem.');return}
  await setCover(id,b);if(own(B,id))openBook(id);
}
function cvEscolher(id,src){CVT=id;CVS=src;const inp=$(src==='cam'?'#cvcam':'#cvin');if(!inp)return;inp.value='';inp.click()}
var CVS='file';


/* ---------- v24: o app deixa de ser a trilha do Wellington ----------
   Quem chega diz o que está lendo, junta os livros que quer ler e escolhe quem decide a ordem:
   o Farol (pela maré: cansaço, nunca dois densos seguidos, sem repetir autor) ou a própria pessoa.
   A conta antiga (lg) continua igual: catálogo inteiro, blocos e ordem dele. */

/* A trilha "De As Ondas em diante" só aparece para quem chega quando isto for true.
   Antes, os textos de "por que ler" que falam com o Wellington precisam de versão neutra. */
const TRILHA_PRONTA=false;
const PRONTA={nome:'De As Ondas em diante',por:'Wellington',desc:'Começa em Virginia Woolf e passa por diários, clássicos curtos e terror gótico. Cada livro vem com um motivo para ler.'};
const prontaIds=()=>ORDER0.filter(id=>!BASE[id].pre&&!BASE[id].lib);
const novoId=()=>'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const pesoPag=p=>p?(p<=200?1:p<=400?2:3):2;
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);

/* livros do catálogo que uma conta nova usa: os que aparecem em algum lugar do estado */
function refsDe(d){
  d=obj(d);const r=new Set(),add=id=>{if(typeof id==='string'&&own(BASE,id))r.add(id)};
  for(const k of ['order','nao','gone','lib','fixo'])(Array.isArray(d[k])?d[k]:[]).forEach(add);
  for(const k of ['done','q','ses'])(Array.isArray(d[k])?d[k]:[]).forEach(x=>add(x&&x.id));
  for(const k of ['re','ed','cov','pg','notes','st','paused','blk'])Object.keys(obj(d[k])).forEach(add);
  return r;
}

/* ---------- ordem automática ---------- */
const temaDe=b=>b.fio||b.g||(b.c?'':genreOf(b));
function penA(b,f,prev,nx){
  let p=Math.max(0,b.w-cap(f))*4;
  if(prev){if(prev.w===3&&b.w===3)p+=6;if(prev.a&&prev.a===b.a)p+=3;const t=temaDe(b);if(t&&t===temaDe(prev))p+=.8}
  if(nx){if(nx.w===3&&b.w===3)p+=6;if(nx.a&&nx.a===b.a)p+=3}
  return p;
}
/* devolve a ordem nova: o atual (o[0]) e os fixados não saem do lugar; o resto entra pela maré,
   com a ordem de antes como desempate, então rodar de novo não muda nada */
function ordenar(o,fixos,cabeca){
  const n=o.length,fx=new Set((fixos||[]).filter(id=>o.indexOf(id)>0)),slots=new Array(n).fill(null);
  if(cabeca!==false&&n)slots[0]=o[0];
  o.forEach((id,i)=>{if(i>0&&fx.has(id))slots[i]=id});
  const pool=o.filter(id=>!slots.includes(id));
  let f=fat(doneIds().concat(slots[0]?[slots[0]]:[])),prev=slots[0]?B[slots[0]]:null;
  for(let i=slots[0]?1:0;i<n;i++){
    if(slots[i]){prev=B[slots[i]];f=f*DEC+prev.w;continue}
    const nx=slots[i+1]?B[slots[i+1]]:null;let best=0,bs=Infinity;
    pool.forEach((id,k)=>{const s=penA(B[id],f,prev,nx)+k*.01;if(s<bs){bs=s;best=k}});
    const id=pool.splice(best,1)[0];slots[i]=id;prev=B[id];f=f*DEC+prev.w;
  }
  return slots;
}
function autoOrdem(){
  if(!S||S.lg||S.modo!=='auto'||S.order.length<3)return;
  S.fixo=S.fixo.filter(id=>S.order.indexOf(id)>0);
  S.order=ordenar(S.order,S.fixo);
}
/* o porquê de cada posição, alinhado com S.order (a posição 0 é o livro atual) */
function motivos(){
  const o=S.order,out=[''];let f=fat(doneIds().concat(o.slice(0,1))),prev=o[0]?B[o[0]]:null;
  for(let i=1;i<o.length;i++){
    const b=B[o[i]];let m;
    if(S.fixo.includes(o[i]))m='Fixado por você em '+posAt(i)+'º';
    else{
      if(b.w===3)m=prev&&prev.w<3?'Denso, depois de um '+W[prev.w]:'Denso';
      else if(prev&&prev.w===3)m=cap1(W[b.w])+', para descansar depois de um denso';
      else if(b.w<=cap(f))m=cap1(W[b.w])+', o ritmo já permite';
      else m=cap1(W[b.w])+', o mais leve que sobrou';
      const t=temaDe(b),tp=prev?temaDe(prev):'';if(b.w<3&&t&&tp&&t!==tp)m+=', e muda de tema';
    }
    out.push(m);prev=b;f=f*DEC+b.w;
  }
  return out;
}

/* ---------- aba Trilha das contas novas: lista numerada, os dois jeitos de ordenar ---------- */
const GRIPI='<svg viewBox="0 0 14 20" aria-hidden="true"><circle cx="4" cy="4" r="1.6"/><circle cx="10" cy="4" r="1.6"/><circle cx="4" cy="10" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="4" cy="16" r="1.6"/><circle cx="10" cy="16" r="1.6"/></svg>';
const PINI='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 2.5h4M7 2.5v4L4.5 9h7L9 6.5v-4M8 9v4.5"/></svg>';
function modoBox(){
  return `<div class="segc tema trm" role="radiogroup" aria-label="Quem decide a ordem">${[['auto','Automática'],['manual','Minha ordem']].map(([k,l])=>`<button role="radio" data-act="v24-modo" data-v="${k}" aria-checked="${S.modo===k}">${l}</button>`).join('')}</div>`;
}
function trRow(id,i,mot){
  const b=B[id],n=posAt(i),fx=S.modo==='auto'&&S.fixo.includes(id);
  if(i===0){const p=S.pg[id],pct=p&&p.t?Math.round(p.c/p.t*100):0;
    return `<li class="trc"><button class="trb" data-act="book" data-id="${id}"><span class="n">${n}</span>${cover(id,'cv-s')}<span class="tt"><small>Lendo</small><b>${esc(b.t)}</b>${p&&p.t?`<span class="trp"><u class="mbar"><i style="width:${pct}%"></i></u>p. ${p.c} de ${p.t}</span>`:`<small>${esc(b.a)}</small>`}</span></button></li>`}
  return `<li class="tri${fx?' fx':''}" data-id="${id}"><button class="trb" data-act="book" data-id="${id}"><span class="n">${n}</span><span class="tt"><span class="tl"><b>${esc(b.t)}</b>${wv(b.w)}</span><small>${esc(b.a)}</small>${mot?`<span class="mot">${esc(mot)}</span>`:''}</span></button>${fx?`<button class="trpin" data-act="v24-solta" data-id="${id}" aria-label="Soltar ${esc(b.t)} (fixado em ${n}º)">${PINI}</button>`:''}<button class="trg" data-act="v24-grip" data-id="${id}" aria-label="Mover ${esc(b.t)}, hoje em ${n}º. Arraste ou use as setas para cima e para baixo.">${GRIPI}</button></li>`;
}
function renderTrilhaNova(){
  const q=norm($('#q').value),o=S.order,mot=S.modo==='auto'?motivos():[];
  if(!o.length){$('#list').innerHTML=`<div class="empty"><p>A trilha está vazia.</p><button class="pri" data-act="add">Adicionar livro</button></div>`;return}
  if(q){const hits=o.map((id,i)=>[id,i]).filter(([id])=>norm(B[id].t+' '+B[id].a).includes(q));
    $('#list').innerHTML=hits.length?`<ol class="trl">${hits.map(([id,i])=>trRow(id,i,mot[i])).join('')}</ol>`:'<p class="mute">Nada encontrado na trilha.</p>';return}
  const head=S.modo==='auto'?`<p class="trh">O Farol decide a ordem. Arraste um livro para fixá-lo num lugar.</p>`:`<div class="trh2"><p class="trh">Segure e arraste para mudar a ordem.</p>${o.length>2?'<button class="sec sm" data-act="v24-organizar">Organizar pra mim</button>':''}</div>`;
  $('#list').innerHTML=`${modoBox()}${head}<ol class="trl">${trRow(o[0],0)}</ol>${o.length>1?`<h3 class="trs">A seguir</h3><ol class="trl" id="trl">${o.slice(1).map((id,k)=>trRow(id,k+1,mot[k+1])).join('')}</ol>`:''}`;
}
function setModo(v){
  if(S.lg||(v!=='auto'&&v!=='manual')||S.modo===v)return;
  keep();S.modo=v;if(v==='manual')S.fixo=[];save();
  toast(v==='auto'?'Ordem automática: o Farol reorganizou a trilha.':'A ordem agora é sua. Livros novos entram no fim.',true);
}
function organizarUmaVez(){
  if(S.order.length<3)return;keep();const antes=S.order.join();
  S.order=ordenar(S.order,[]);save();
  toast(antes===S.order.join()?'A trilha já estava organizada.':'Organizado uma vez: leves e densos alternados. A ordem continua sua.',antes!==S.order.join());
}
function solta(id){const i=S.fixo.indexOf(id);if(i<0)return;keep();S.fixo.splice(i,1);save();toast(B[id].t+' voltou para a ordem do Farol.',true)}
/* mover dentro da trilha (posição 1 em diante). Na automática, pergunta antes. */
function moverPara(id,to){
  const from=S.order.indexOf(id);to=Math.max(1,Math.min(S.order.length-1,to));
  if(from<1||from===to){render();return}
  if(S.modo==='auto'){
    modal(`<h3 class="hc">${esc(B[id].t)} em ${posAt(to)}º?</h3><p class="mute">Na trilha automática o Farol decide a ordem. Você pode fixar só este livro no lugar novo, e o resto continua automático.</p><div class="trdlg"><button class="pri" data-act="v24-fixar" data-id="${id}" data-to="${to}">Fixar em ${posAt(to)}º</button><button class="sec" data-act="v24-minha" data-id="${id}" data-to="${to}">Passar para a minha ordem</button><button class="lnk" data-act="close">Cancelar</button></div>`,{type:'mover',id});
    return;
  }
  keep();S.order.splice(from,1);S.order.splice(to,0,id);save();toast(B[id].t+' agora é o '+posAt(to)+'º.',true);
}
function moverFim(id,to,fixar){
  const from=S.order.indexOf(id);if(from<1)return;keep();closeM();
  S.order.splice(from,1);S.order.splice(to,0,id);
  if(fixar){if(!S.fixo.includes(id))S.fixo.push(id)}else{S.modo='manual';S.fixo=[]}
  save();toast(fixar?B[id].t+' fixado em '+posAt(S.order.indexOf(id))+'º.':'A ordem agora é sua. '+B[id].t+' está em '+posAt(S.order.indexOf(id))+'º.',true);
}
/* arrastar pelo puxador: a linha acompanha o dedo e troca de lugar ao passar do meio da vizinha */
let ARR=null;
document.addEventListener('pointerdown',e=>{
  const g=e.target.closest&&e.target.closest('.trg');if(!g||e.button>0)return;
  const li=g.closest('.tri'),ol=li&&li.parentNode;if(!li||!ol)return;
  e.preventDefault();g.setPointerCapture(e.pointerId);
  ARR={id:li.dataset.id,li,ol,y0:e.clientY,moved:false};li.classList.add('arr');
});
document.addEventListener('pointermove',e=>{
  if(!ARR)return;const {li,ol}=ARR;const dy=e.clientY-ARR.y0;if(Math.abs(dy)>4)ARR.moved=true;
  li.style.transform=`translateY(${dy}px)`;
  const sib=[...ol.children].filter(x=>x!==li);
  for(const s of sib){const r=s.getBoundingClientRect(),mid=r.top+r.height/2,lr=li.getBoundingClientRect();
    if(e.clientY<mid&&s.compareDocumentPosition(li)&Node.DOCUMENT_POSITION_FOLLOWING){const t0=lr.top;ol.insertBefore(li,s);ARR.y0+=li.getBoundingClientRect().top-t0;li.style.transform=`translateY(${e.clientY-ARR.y0}px)`;break}
    if(e.clientY>mid&&s.compareDocumentPosition(li)&Node.DOCUMENT_POSITION_PRECEDING){const t0=lr.top;ol.insertBefore(li,s.nextSibling);ARR.y0+=li.getBoundingClientRect().top-t0;li.style.transform=`translateY(${e.clientY-ARR.y0}px)`;break}}
});
function arrFim(){
  if(!ARR)return;const {id,li,ol,moved}=ARR;ARR=null;li.classList.remove('arr');li.style.transform='';
  if(!moved)return;const to=[...ol.children].indexOf(li)+1;moverPara(id,to);
}
document.addEventListener('pointerup',arrFim);document.addEventListener('pointercancel',()=>{if(ARR){ARR.li.classList.remove('arr');ARR.li.style.transform='';ARR=null;render()}});
document.addEventListener('keydown',e=>{
  const g=e.target.closest&&e.target.closest('.trg');if(!g||(e.key!=='ArrowUp'&&e.key!=='ArrowDown'))return;
  e.preventDefault();const id=g.dataset.id,i=S.order.indexOf(id),to=i+(e.key==='ArrowUp'?-1:1);
  if(to<1||to>=S.order.length)return;moverPara(id,to);
  if(S.modo!=='auto')setTimeout(()=>{const n=$(`.trg[data-id="${id}"]`);if(n)n.focus()},0);
});

/* ---------- adicionar: busca e um toque, depois onde ele entra ---------- */
let BQT=null;
function openBusca(q){
  modal(`<h3>Adicionar um livro</h3><input class="search" id="bq" type="search" placeholder="Buscar título ou autor" aria-label="Buscar livro" value="${esc(q||'')}" autocomplete="off"><ol class="olr bqr" id="bqr" hidden aria-label="Resultados da busca"></ol><div id="bqv"></div><button class="lnk bqm" data-act="v24-escrever">Não achei. Escrever título e autor</button>`,{type:'busca',tall:true});
  if(q)buscar(q);
}
function buscar(q,box,act,depois){
  box=box||'#bqr';act=act||'v24-ol';q=String(q||'').trim();clearTimeout(BQT);
  const el=$(box),vz=$('#bqv');if(!el)return;
  if(q.length<3){el.hidden=true;if(vz)vz.innerHTML='';return}
  BQT=setTimeout(async()=>{
    el.hidden=false;el.innerHTML='<li class="hint">Procurando...</li>';if(vz)vz.innerHTML='';
    try{
      const R=await olSearch(q);if(!M||!$(box))return;M.ol=R;
      if(R.length){el.innerHTML=R.map((x,k)=>olRow(x,k,act)).join('');if(depois)depois()}
      else{el.hidden=true;const z=$('#bqv')||el;const h=`<div class="bqz"><p class="bqt">Nada encontrado para "${esc(q)}".</p><p class="mute">Lançamentos brasileiros às vezes ainda não estão na Open Library, de onde vêm as buscas. Escreva o livro e ele entra do mesmo jeito.</p><button class="pri" data-act="${M&&M.type==='pe'?'pe-escrever':'v24-escrever'}">Escrever título e autor</button></div>`;if($('#bqv'))$('#bqv').innerHTML=h;else{el.hidden=false;el.innerHTML='<li class="hint">'+esc('Nada encontrado para "'+q+'". Escreva o livro à mão.')+'</li>'}}
    }catch(e){if(e.name==='AbortError'||!$(box))return;el.hidden=false;el.innerHTML='<li class="hint">Sem conexão com a Open Library agora. Dá para escrever o livro à mão.</li>'}
  },400);
}
function openOnde(k){
  const x=M&&M.ol&&M.ol[k];if(!x)return;
  const dup=Object.keys(B).find(id=>norm(B[id].t)===norm(x.t)&&(!x.a||!B[id].a||norm(B[id].a)===norm(x.a)));
  if(dup){toast(B[dup].t+' já está na biblioteca ('+STL[status(dup)].toLowerCase()+').');openBook(dup);return}
  const w=pesoPag(x.p),cur=S.order[0]?B[S.order[0]]:null,last=S.order.length?B[S.order[S.order.length-1]]:null;
  let enc='';
  if(S.modo==='auto'&&!S.lg&&S.order.length>1){
    B.__novo={id:'__novo',t:x.t,a:x.a,w,fio:'',g:x.g||'',c:true};const o=ordenar(S.order.concat('__novo'),S.fixo),i=o.indexOf('__novo');delete B.__novo;
    enc=i>=o.length-1?'Entra em '+posAt(i)+'º, no fim da trilha':'Entra em '+posAt(i)+'º, entre '+B[o[i-1]].t+' e '+B[o[i+1]].t;
  }
  const op=(v,l,s)=>`<button class="lnk cvrow ond" data-act="v24-onde" data-v="${v}"><span><span class="ol1">${l}</span><span class="ol2">${esc(s)}</span></span></button>`;
  const ops=(S.modo==='auto'&&!S.lg?op('encaixar','Deixar o Farol encaixar',enc||'O Farol escolhe o lugar pela maré'):'')
    +op('agora','Ler agora',cur?'Vai para o Agora. '+cur.t+' volta a ser o próximo':'Vai para o Agora')
    +op('seguir','Ler a seguir',S.order.length?(S.modo==='auto'&&!S.lg?'Fica fixo em 2º. O resto se reorganiza':'Logo depois de '+cur.t):'Primeiro da trilha')
    +(S.modo!=='auto'||S.lg?op('fim','No fim da trilha',last?'Depois de '+last.t+', o '+posAt(S.order.length)+'º':'Primeiro da trilha'):'')
    +op('lido','Já li','Vai para a estante. Na ficha você dá a nota e o mês')
    +op('guardar','Guardar para depois','Fica na Biblioteca, fora da trilha');
  const ol=M.ol;
  modal(`<div class="ondh">${x.c?`<span class="cv cv-m"><img src="${olCover(x.c,'M')}" alt="" referrerpolicy="no-referrer"></span>`:`<span class="cv cv-m">${fb({t:x.t,a:x.a,w,g:x.g||''})}</span>`}<div><h3>${esc(x.t)}</h3><p class="by">${esc(x.a)}</p><p class="nmeta">${wv(w)}${x.p?cap1(W[w])+', pelas páginas ('+x.p+')':'Médio até você dizer as páginas'}</p></div></div><p class="eyebrow ondq">Onde ele entra?</p><div class="links">${ops}</div><p class="hint">Título, capa e peso podem ser trocados depois, na ficha do livro.</p>`,{type:'onde',k,ol});
}
function addOl(x,v){
  if(!x)return;const tot=x.p||0,w=pesoPag(tot);
  keep();const id=novoId();
  S.custom[id]={t:x.t,a:x.a||'',w,fio:'',b:S.lg?lastBlock():1,why:'',cu:x.c?olCover(x.c,'L'):'',pp:tot,g:x.g||''};build(S.custom,S.ed);
  if(tot)S.pg[id]={c:v==='lido'?tot:0,t:tot};
  const cur=S.order[0];
  if(v==='agora'){S.order.unshift(id);if(cur&&!own(S.re,cur))S.paused[cur]=true;if(S.lg&&S.order[1])setBlock(id,blockOf(S.order[1]))}
  else if(v==='seguir'){S.order.splice(S.order.length?1:0,0,id);if(S.lg&&S.order[0]!==id){setBlock(id,blockOf(S.order[0]));rebalance(2)}else if(S.modo==='auto'&&S.order.indexOf(id)>0)S.fixo.push(id)}
  else if(v==='encaixar'||v==='fim'){if(S.lg){setBlock(id,lastBlock());S.order.push(id);if(v==='encaixar')rebalance(Math.min(2,S.order.length))}else S.order.push(id)}
  else if(v==='lido')S.done.push({id,r:0,at:''});
  else if(!S.lg)S.lib.push(id);
  save();
  const i=S.order.indexOf(id),t=x.t;
  toast(v==='lido'?t+' foi pra estante.':v==='guardar'?t+' foi guardado na biblioteca.':i===0?'Agora você está lendo '+t+'.':i===1?t+' é o próximo.':t+' entrou em '+posAt(i)+'º.',true);
  if(v==='lido')openBook(id);
  return id;
}

/* ---------- primeira entrada: o que está lendo e o que quer ler depois ---------- */
let PE=null;
const PEMARK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.3 5.3Q12 2.3 14.7 5.3Z" fill="#bf5d42"/><rect x="9.9" y="5.3" width="4.2" height="2.9" rx=".4" fill="#f3d9a4"/><rect x="8.5" y="8.2" width="7" height="1.1" rx=".55" fill="currentColor"/><rect x="9.4" y="9.8" width="5.4" height="2.1" rx=".5" fill="#b9ab8d"/><rect x="9.8" y="10.3" width="4.6" height="1.1" fill="#f6f1e6"/><rect x="8.8" y="12.2" width="6.5" height="2.2" rx=".5" fill="#bf5d42"/><rect x="8.9" y="14.7" width="6.6" height="2.1" rx=".5" fill="#b9ab8d"/><rect x="9.3" y="15.2" width="5.8" height="1.1" fill="#f6f1e6"/><rect x="7.9" y="17.1" width="7.9" height="2.3" rx=".5" fill="#bf5d42"/><path d="M2.8 20.6c2.2-1.2 4.2-1.2 6.4 0s4.1 1.2 6.3 0 3.6-1 5.7-.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
function openPrimeira(reset){PE={step:1,agora:null,nada:false,pilha:[],modo:'auto',q:'',reset:!!reset,ver:5};peRender()}
const pePasso=n=>`<span class="pep" aria-label="Passo ${n} de 2"><span class="pebar${n>=1?' on':''}"></span><span class="pebar${n>=2?' on':''}"></span>${n} de 2</span>`;
const peCapa=(x,cls)=>x.c?`<span class="cv ${cls}"><img src="${olCover(x.c,'M')}" alt="" referrerpolicy="no-referrer"></span>`:`<span class="cv ${cls}">${fb({t:x.t,a:x.a,w:pesoPag(x.p),g:x.g||''})}</span>`;
function peRender(){
  const p=PE;if(!p)return;let h='';
  if(p.step===1){
    h=`<div class="petop p1"><span class="pemk">${PEMARK}Farol</span>${pePasso(1)}</div><h3 class="peh">O que você está lendo agora?</h3><p class="mute">Busque pelo título ou pelo autor. O Farol começa por ele.</p>
<input class="search" id="peq" type="search" placeholder="Buscar título ou autor" aria-label="Buscar livro" value="${esc(p.q)}" autocomplete="off"><ol class="olr bqr" id="per" hidden aria-label="Resultados da busca"></ol><div id="bqv"></div>
<div class="pel"><button class="lnk" data-act="pe-escrever">Não achei. Escrever título e autor</button><button class="lnk pem" data-act="pe-nada">Não estou lendo nada agora</button>${p.reset?'<button class="lnk pem" data-act="close">Cancelar</button>':Nuvem.configured&&Nuvem.logged()?'<button class="lnk pem" data-act="importar">Tenho um backup</button>':''}</div>`;
  }else if(p.step==='esc'){
    const vt=p.esc||{t:'',a:'',p:''};
    h=`<div class="petop"><button class="mback" data-act="pe-volta" aria-label="Voltar para a busca"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5"/></svg></button>${pePasso(p.alvo==='pilha'?2:1)}<span></span></div><h3 class="peh">Escreva o livro</h3><p class="mute">A capa nasce com o título. Dá para trocar por uma foto depois, na ficha.</p>
<form id="pef" class="form vform" novalidate autocomplete="off"><div class="pecv" id="pecv" aria-hidden="true"><span class="cv cv-f">${fb({t:vt.t||'Título',a:vt.a||'Autor',w:pesoPag(+vt.p)})}</span></div>
<label class="fl"><span>Título</span><input name="t" maxlength="160" value="${esc(vt.t)}" enterkeyhint="next"></label><label class="fl"><span>Autor</span><input name="a" maxlength="120" value="${esc(vt.a)}" enterkeyhint="next"></label>
<label class="fl"><span>Páginas</span><input name="p" type="number" inputmode="numeric" min="1" max="20000" value="${esc(vt.p)}" enterkeyhint="done"><span class="hint">Opcional. Com elas o Farol sabe se o livro é leve, médio ou denso.</span></label>
<p class="err" role="alert"></p><div class="sticky"><button class="pri" type="submit" style="width:100%">${p.alvo==='pilha'?'Pôr na lista':'Começar por ele'}</button></div></form>`;
  }else{
    const n=p.pilha.length;
    h=`<div class="petop"><button class="mback" data-act="pe-volta" aria-label="Voltar"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5"/></svg></button>${pePasso(2)}<button class="lnk pem" data-act="pe-pular">Pular</button></div>
${p.agora?`<p class="pelendo">${peCapa(p.agora,'cv-xs')}<span>Lendo agora: <b>${esc(p.agora.t)}</b></span></p>`:''}<h3 class="peh">${p.agora?'Quais livros você quer ler depois?':'Quais livros você quer ler?'}</h3><p class="mute">Junte quantos quiser, sem pensar na ordem.</p>
<input class="search" id="peq" type="search" placeholder="Buscar título ou autor" aria-label="Buscar livro para a lista" value="${esc(p.q)}" autocomplete="off"><ol class="olr bqr" id="per" hidden aria-label="Resultados da busca"></ol><div id="bqv"></div>
${n?`<ul class="pepi">${p.pilha.map((x,k)=>`<li>${peCapa(x,'cv-xs')}<span class="tt"><span class="tl"><b>${esc(x.t)}</b>${wv(pesoPag(x.p))}</span><small>${esc(x.a)}</small></span><button class="pex" data-act="pe-tira" data-k="${k}" aria-label="Tirar ${esc(x.t)}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15"/></svg></button></li>`).join('')}</ul>`:''}
<button class="lnk pem" data-act="pe-esc2">Não achou? Escrever título e autor</button>
<h4 class="sh">Quem decide a ordem?</h4><div class="pemo" role="radiogroup" aria-label="Quem decide a ordem">${[['auto','O Farol organiza','Alterna leves e densos, nunca dois densos seguidos, e evita o mesmo autor em sequência. Livros novos se encaixam sozinhos.'],['manual','Eu escolho a ordem','Você arrasta os livros. Quando quiser, pede para o Farol organizar uma vez.']].map(([k,l,s])=>`<button role="radio" data-act="pe-modo" data-v="${k}" aria-checked="${p.modo===k}"><span class="perd" aria-hidden="true"></span><span><b>${l}</b><small>${s}</small></span></button>`).join('')}</div>
${TRILHA_PRONTA?`<button class="lnk cvrow pepr" data-act="pe-pronta">${prontaLeque()}<span><small>Ou siga uma trilha pronta</small><span class="pprn">${esc(PRONTA.nome)}</span></span></button>`:''}
<div class="sticky pefoot"><span class="mute">${n?plural(n,'livro escolhido','livros escolhidos'):p.agora?'Só o livro de agora':'Nenhum livro ainda'}</span><button class="pri" data-act="pe-fim"${!n&&!p.agora?' disabled':''}>Montar a trilha</button></div>`;
  }
  const keepQ=document.activeElement&&document.activeElement.id==='peq';
  modal(h,{type:'pe',tall:true});
  if(keepQ){const i=$('#peq');i.focus();i.setSelectionRange(i.value.length,i.value.length)}
  if(p.q&&(p.step===1||p.step===2))buscar(p.q,'#per','pe-ol');
}
const prontaCapa=(id,cls)=>{const s=HAS(id)?'covers/'+id+(BR.has(id)?'-br':'')+'.jpg':'';return `<span class="cv ${cls}">${s?`<img src="${s}" alt="" loading="lazy">`:fb(BASE[id])}</span>`};
const prontaLeque=()=>`<span class="leque" aria-hidden="true">${['ondas','farol','castelo'].map(id=>prontaCapa(id,'cv-xs')).join('')}</span>`;
function openPronta(todos){
  const L=prontaIds(),vis=todos?L:L.slice(0,5);
  modal(`<div class="prh">${prontaLeque()}<div><h3>${esc(PRONTA.nome)}</h3><p class="mute">${L.length} livros · montada por ${esc(PRONTA.por)}</p></div></div><p class="prd">${esc(PRONTA.desc)}</p><p class="eyebrow">${todos?'Os '+L.length:'Os cinco primeiros'}</p>
<ol class="prl">${vis.map((id,k)=>{const b=BASE[id];return `<li><span class="n">${k+1}</span>${prontaCapa(id,'cv-s')}<span class="tt"><span class="tl"><b>${esc(b.t)}</b>${wv(b.w)}</span><small>${esc(b.a)}</small>${b.why?`<span class="why3">${esc(b.why)}</span>`:''}</span></li>`}).join('')}</ol>
${todos?'':`<button class="lnk" data-act="pe-todos">Ver os ${L.length}</button>`}
<div class="sticky prfoot"><p class="hint" style="margin:0 0 10px">${PE&&(PE.pilha.length||PE.agora)?'A trilha pronta segue a ordem de quem montou. Seus livros entram antes, e o Farol pode reorganizar tudo depois.':'A trilha pronta segue a ordem de quem montou. Dá para deixar o Farol reorganizar depois.'}</p><button class="pri" data-act="pe-seguir" style="width:100%">Seguir esta trilha</button></div>`,{type:'pronta',tall:true});
}
function peFim(pronta){
  const p=PE;if(!p)return;keep();
  const velho=S.order.slice(),cria=x=>{const id=novoId(),tot=x.p||0;S.custom[id]={t:x.t,a:x.a||'',w:pesoPag(tot),fio:'',b:1,why:'',cu:x.c?olCover(x.c,'L'):'',pp:tot,g:x.g||''};if(tot)S.pg[id]={c:0,t:tot};return id};
  /* livro igual a um que já existe (título e autor) não duplica */
  const acha=x=>Object.keys(B).find(id=>norm(B[id].t)===norm(x.t)&&(!x.a||!B[id].a||norm(B[id].a)===norm(x.a)));
  const ids=[];const usa=x=>{let id=acha(x);if(!id){id=cria(x);build(S.custom,S.ed)}if(!ids.includes(id)&&!S.done.some(d=>d.id===id))ids.push(id);return id};
  let cab=null;if(p.agora)cab=usa(p.agora);
  p.pilha.forEach(usa);
  if(pronta){const read=new Set(doneIds());for(const id of prontaIds())if(!ids.includes(id)&&!read.has(id)&&!S.nao.includes(id))ids.push(id)}
  S.order=ids;S.nao=S.nao.filter(x=>!ids.includes(x));S.gone=S.gone.filter(x=>!ids.includes(x));S.lib=S.lib.filter(x=>!ids.includes(x));
  for(const id of velho)if(!ids.includes(id)){if(S.lg){if(!B[id].lib&&!S.gone.includes(id))S.gone.push(id)}else if(!S.lib.includes(id))S.lib.push(id)}
  S.modo=pronta?'manual':p.modo;S.fixo=[];S.bl=[];S.blk={};S.pace=0;
  build(S.custom,S.ed);
  if(S.modo==='auto'&&S.order.length>1)S.order=ordenar(S.order,[],!!cab);
  S.setup=true;PE=null;onbDraftDrop();closeM();save();setTab('agora');
  toast(S.order.length?'Trilha montada: '+plural(S.order.length,'livro','livros')+'.':'Tudo pronto. Adicione livros quando quiser.',true);
}
function peAct(a,el){
  const p=PE;if(!p)return false;
  if(a==='pe-nada'){p.nada=true;p.agora=null;p.step=2;p.q='';peRender();return true}
  if(a==='pe-escrever'){p.alvo=p.step===2?'pilha':'agora';p.esc={t:p.q,a:'',p:''};p.step='esc';peRender();const t=$('#pef [name=t]');if(t)t.focus();return true}
  if(a==='pe-esc2'){p.alvo='pilha';p.esc={t:p.q,a:'',p:''};p.step='esc';peRender();const t=$('#pef [name=t]');if(t)t.focus();return true}
  if(a==='pe-volta'){p.step=p.step==='esc'?(p.alvo==='pilha'?2:1):1;p.q='';peRender();return true}
  if(a==='pe-pular'){peFim(false);return true}
  if(a==='pe-ol'){const x=M&&M.ol&&M.ol[+el.dataset.k];if(!x)return true;p.q='';
    if(p.step===1){p.agora=x;p.step=2}else if(!p.pilha.some(y=>norm(y.t)===norm(x.t))&&!(p.agora&&norm(p.agora.t)===norm(x.t)))p.pilha.push(x);
    peRender();const i=$('#peq');if(i&&p.step===2)i.focus();return true}
  if(a==='pe-tira'){p.pilha.splice(+el.dataset.k,1);peRender();return true}
  if(a==='pe-modo'){p.modo=el.dataset.v==='manual'?'manual':'auto';$$('.pemo [role=radio]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.v===p.modo)));return true}
  if(a==='pe-pronta'){if(TRILHA_PRONTA)openPronta(false);return true}
  if(a==='pe-todos'){openPronta(true);return true}
  if(a==='pe-seguir'){peFim(true);return true}
  if(a==='pe-fim'){peFim(false);return true}
  return false;
}
function peEscreveu(f){
  const p=PE,g=n=>f.elements.namedItem(n),t=g('t').value.trim().slice(0,160),au=g('a').value.trim().slice(0,120),pp=int(g('p').value,0,20000,0),err=f.querySelector('.err');
  if(!t){err.textContent='Escreva o título.';g('t').focus();return}
  if(!au){err.textContent='Escreva o autor.';g('a').focus();return}
  const x={t,a:au,c:0,p:pp,g:''};p.q='';
  if(p.alvo==='pilha'){p.pilha.push(x);p.step=2}else{p.agora=x;p.step=2}
  p.esc=null;peRender();
}

function v24Act(a,el,id){
  if(/^pe-/.test(a))return peAct(a,el);
  switch(a){
    case 'close':if(M&&M.type==='pronta'&&PE){peRender();return true}return false;
    case 'v24-escrever':{const q=$('#bq')?$('#bq').value.trim():'';openForm(null);const f=$('#bf');if(f&&q){f.elements.namedItem('t').value=q;formPreview()}if(f)f.elements.namedItem('t').focus();return true}
    case 'v24-ol':openOnde(+el.dataset.k);return true;
    case 'v24-onde':{const x=M&&M.ol&&M.ol[M.k];closeM();addOl(x,el.dataset.v);return true}
    case 'v24-modo':setModo(el.dataset.v);return true;
    case 'v24-organizar':organizarUmaVez();return true;
    case 'v24-solta':solta(id);return true;
    case 'v24-grip':return true;
    case 'v24-fixar':moverFim(id,+el.dataset.to,true);return true;
    case 'v24-minha':moverFim(id,+el.dataset.to,false);return true;
  }
  return false;
}
/* peso pelas páginas: muda sozinho até a pessoa escolher um peso; a dica mostra os dois */
function pesoAuto(){
  const f=$('#bf');if(!f||!M)return;const pe=f.elements.namedItem('pp'),h=$('#fwh');if(!pe)return;
  const p=int(pe.value,0,20000,0),w=pesoPag(p),cur=f.querySelector('[name=w]:checked');
  if(p&&!M.wTouched){const r=f.querySelector(`[name=w][value="${w}"]`);if(r&&!r.checked){r.checked=true;formPreview()}}
  const cw=int(f.querySelector('[name=w]:checked')&&f.querySelector('[name=w]:checked').value,1,3,2);
  if(h)h.textContent=p?'Pelas páginas, '+W[w]+'.'+(cw!==w?' Você marcou '+W[cw]+', e a trilha trata assim.':''):'';
}

/* ---------- v23: a conta de cada testador ----------
   Convite com "Crie sua senha", trocar senha, sair dos outros aparelhos, apagar a conta,
   enviar comentário, política de privacidade e a versão em Conta. */
const EKEY='farol-erros-v1',SENHA_MIN=15;

/* últimos erros do app: ficam só neste aparelho e só saem se a pessoa ligar a chave em "Enviar comentário" */
function erroGuarda(m){
  try{const a=JSON.parse(localStorage.getItem(EKEY)||'[]'),l=Array.isArray(a)?a:[];l.push({t:new Date().toISOString(),m:String(m||'erro').slice(0,300)});localStorage.setItem(EKEY,JSON.stringify(l.slice(-20)))}catch(e){}
}
function errosRecentes(){
  try{const a=JSON.parse(localStorage.getItem(EKEY)||'[]');return Array.isArray(a)?a.slice(-20).map(x=>({t:String(obj(x).t||'').slice(0,30),m:String(obj(x).m||'').slice(0,300)})):[]}catch(e){return []}
}
window.addEventListener('error',e=>erroGuarda((e.message||'erro')+(e.filename?' @'+String(e.filename).split('/').pop()+':'+e.lineno:'')));
window.addEventListener('unhandledrejection',e=>erroGuarda('promessa: '+String(e.reason&&e.reason.message||e.reason)));
function aparelho(){
  const u=navigator.userAgent||'';
  const so=/Android/.test(u)?'Android':/iPhone|iPad|iPod/.test(u)?'iOS':/Windows/.test(u)?'Windows':/Mac OS X/.test(u)?'macOS':/Linux/.test(u)?'Linux':'outro sistema';
  const nav=/Edg\//.test(u)?'Edge':/OPR\/|Opera/.test(u)?'Opera':/SamsungBrowser/.test(u)?'Samsung Internet':/Firefox\//.test(u)?'Firefox':/Chrome\//.test(u)?'Chrome':/Safari\//.test(u)?'Safari':'outro navegador';
  let inst=false;try{inst=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){}
  return so+', '+nav+(inst?', instalado':'');
}

/* ---------- senha ---------- */
function senhaProblema(p){
  const n=[...p].length;
  if(n<SENHA_MIN)return 'Use pelo menos '+SENHA_MIN+' caracteres. '+(n?'Faltam '+(SENHA_MIN-n)+'.':'Uma frase funciona bem.');
  if(new TextEncoder().encode(p).length>72)return 'Essa senha passou do limite de 72 bytes do servidor. Encurte um pouco.';
  return '';
}
const OKIC='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.5 6 10.5 11 4"/></svg>';
function senhaMede(inp){
  const fe=inp.form&&inp.form.querySelector('.err');if(fe)fe.textContent='';
  const m=inp.closest('.fl')&&inp.closest('.fl').querySelector('.pwm');if(!m)return;
  const n=[...inp.value].length;
  if(!n){m.textContent='';m.classList.remove('ok');return}
  if(n<SENHA_MIN){m.textContent='Faltam '+plural(SENHA_MIN-n,'caractere','caracteres')+'.';m.classList.remove('ok');return}
  m.innerHTML=OKIC+'Comprimento bom';m.classList.add('ok');
}
const pwField=(label,name,ac,medir)=>`<label class="fl"><span>${label}</span><span class="pw"><input name="${name}" type="password" autocomplete="${ac}" maxlength="200" spellcheck="false" autocapitalize="off"${medir?' data-medir':''}><button type="button" class="ghost" data-act="ver-senha" aria-pressed="false">Mostrar</button></span>${medir?`<small class="pwh">Pelo menos ${SENHA_MIN} caracteres. Uma frase que você não usa em outro lugar é o mais seguro.</small><small class="pwm" aria-live="polite"></small>`:''}</label>`;
const mback=()=>'<button class="mback" data-act="conta" aria-label="Voltar para Conta"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5"/></svg></button>';

/* ---------- política de privacidade (na entrada e em Conta) ---------- */
function privHTML(){
  return `<p class="meta">Atualizada em dezembro de 2026</p>
<h4 class="sh">O que o Farol guarda</h4><p>Seu e-mail e a senha, guardada de um jeito que nem o responsável pelo app consegue ler. A trilha, a estante, o diário, as notas, as resenhas, os trechos e as capas que você envia. Os comentários que você manda pelo app.</p>
<h4 class="sh">Onde e para quê</h4><p>No Supabase, um serviço de banco de dados, com regras que só deixam cada conta ler os próprios dados. Serve para uma coisa: guardar sua leitura e manter seus aparelhos iguais. Os e-mails de convite e de senha saem pelo Brevo. As fontes do app vêm do Google Fonts e as capas da Open Library: como em qualquer site, esses serviços recebem o endereço de internet do aparelho quando a página carrega.</p>
<h4 class="sh">O que nunca acontece</h4><p>Nada é vendido, não há anúncios e não há rastreadores. O e-mail só é usado para o convite, para trocar a senha e para responder um comentário seu.</p>
<h4 class="sh">Seus direitos</h4><p>Em Conta você baixa tudo num arquivo e apaga a conta quando quiser, como garante a LGPD (art. 18). Dúvidas: em Conta, Enviar comentário.</p>`;
}
function openPriv(){modal(`${mback()}<h3 class="hc">Política de privacidade</h3><div class="priv">${privHTML()}</div>`,{type:'priv',tall:true})}

/* ---------- Conta ---------- */
const contaRow=(act,label,val)=>`<button class="lnk${val!==undefined?' hasv':''}" data-act="${act}"><span>${label}</span>${val!==undefined?`<span class="rv">${esc(val)}</span>`:''}</button>`;
function openConta(){
  const c=Nuvem.configured,lg=c&&Nuvem.logged(),nc=copias().length;
  const quem=lg?`<p class="cmail">${esc(Nuvem.email())}</p><p class="meta cst" id="cst">${esc($('#sync').textContent)}</p>`
    :`<p class="mute">${esc(Nuvem.problem||'A sincronização está desligada: tudo fica salvo só neste aparelho.')}</p>`;
  const seg=lg?`<h4 class="sh">Segurança</h4><div class="links">${contaRow('senha','Trocar senha')}<button class="lnk hasv" id="mfarow" disabled><span>Verificação em duas etapas</span><span class="rv">Consultando</span></button></div>`:'';
  const dados=`<h4 class="sh">Seus dados</h4><div class="links">${lg?contaRow('sync-agora','Sincronizar agora'):''}${contaRow('exportar','Baixar backup','Arquivo .json')}${contaRow('importar','Importar backup')}${lg?contaRow('hist','Versões guardadas na nuvem'):''}${nc?contaRow('copias','Cópias deste aparelho',String(nc)):''}${contaRow('reset','Recomeçar a trilha')}</div>`;
  const farol=`<h4 class="sh">Farol</h4><div class="links">${lg?contaRow('coment','Enviar comentário'):''}${contaRow('privacidade','Política de privacidade')}<div class="lnk hasv vrow"><span>Versão</span><span class="rv">${APPV}</span></div></div>`;
  const saida=lg?`<div class="links lsai">${contaRow('sair','Sair deste aparelho')}${contaRow('sair-apagar','Sair e apagar os dados daqui')}${contaRow('apagar-conta','Apagar minha conta')}</div><p class="meta">Sair apaga só o que está neste aparelho. Apagar a conta tira tudo da nuvem também.</p>`:'';
  modal(`<h3>Conta</h3>${quem}<h4 class="sh">Aparência</h4>${temaBox()}${seg}${dados}${farol}${saida}`,{type:'conta'});
  if(lg)loadMfa();
}
async function loadMfa(){
  const r=$('#mfarow');if(!r)return;
  try{
    const v=(await Nuvem.factors()).find(f=>f.status==='verified');
    if(!r.isConnected)return;
    r.disabled=false;r.dataset.act=v?'mfa-off':'mfa-on';
    if(v)r.dataset.f=v.id;else delete r.dataset.f;
    r.querySelector('.rv').textContent=v?'Ligada':'Desligada';
  }catch(e){if(r.isConnected)r.querySelector('.rv').textContent=e.status===0?'Sem conexão':'Não consegui ver'}
}
function openCopias(){
  const a=copias();
  modal(`${mback()}<h3 class="hc">Cópias deste aparelho</h3><p class="mute">Guardadas sozinhas antes de a nuvem trocar ou juntar a trilha daqui.</p>${a.length?`<ul class="copias">${a.map((c,i)=>`<li><span>${esc(new Date(c.t).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}))} · ${esc(resumoEst(c.s))}</span><button class="sec sm" data-act="copia" data-i="${i}">Restaurar</button></li>`).join('')}</ul>`:'<p class="mute">Nenhuma cópia por enquanto.</p>'}`,{type:'copias'});
}

/* ---------- trocar senha ---------- */
function openSenha(){
  if(!Nuvem.logged())return;
  modal(`<div class="vcol">${mback()}<h3 class="hc">Trocar senha</h3><form id="senhaf" class="form vform" novalidate>
<input type="email" name="email" autocomplete="username" value="${esc(Nuvem.email())}" hidden>
${pwField('Senha atual','atual','current-password')}${pwField('Senha nova','nova','new-password',true)}
<p class="err" id="senhaerr" role="alert"></p>
<p class="meta">Os outros aparelhos continuam conectados. Se você acha que alguém descobriu a senha antiga, use também "Sair dos outros aparelhos".</p>
<button type="button" class="lnk sout" data-act="sair-outros">Sair dos outros aparelhos</button>
<div class="sticky rbar"><button class="pri" type="submit">Salvar senha nova</button></div></form></div>`,{type:'senha',tall:true});
}
async function trocaSenha(f){
  const er=$('#senhaerr'),a=f.elements.namedItem('atual').value,n=f.elements.namedItem('nova').value;
  if(!a){er.textContent='Digite a senha atual.';return}
  const pr=senhaProblema(n);if(pr){er.textContent=pr;return}
  if(a===n){er.textContent='A senha nova é igual à atual.';return}
  busyBtn(f,true);er.textContent='';
  try{await Nuvem.changePassword(a,n);closeM();toast('Senha trocada.')}
  catch(e){
    er.textContent=e.status===0?'Sem conexão.':e.code==='wrong_password'?'A senha atual está errada.':e.code==='weak_password'?'O servidor achou a senha fraca. Use uma frase mais longa.':e.code==='same_password'?'A senha nova é igual à atual.':(e.code==='reauthentication_needed'||e.code==='insufficient_aal')?'Por segurança, saia e entre de novo antes de trocar a senha.':e.status===429?'Muitas tentativas. Espere alguns minutos.':'Não consegui trocar agora.';
    erroGuarda('trocar senha: '+e.status+' '+e.code);
  }finally{if(f.isConnected)busyBtn(f,false)}
}
async function sairOutros(){
  try{await Nuvem.logoutOthers();toast('Os outros aparelhos foram desconectados.')}
  catch(e){toast(e.status===0?'Sem conexão.':'Não consegui desconectar os outros aparelhos agora.');erroGuarda('sair dos outros: '+e.status+' '+e.code)}
}

/* ---------- apagar a conta ---------- */
function openApagar(){
  if(!Nuvem.logged())return;
  modal(`<div class="vcol">${mback()}<h3 class="hc">Apagar minha conta</h3><p class="alead">Isso apaga tudo, e não tem volta.</p>
<ul class="alist"><li>Sua trilha, a estante e o diário</li><li>As resenhas, os trechos e as capas que você enviou</li><li>As versões guardadas na nuvem e os comentários enviados</li><li>O seu login: o e-mail fica livre de novo</li></ul>
<div class="links"><button class="lnk sub" data-act="exportar"><span><span>Baixar backup antes</span><small>Um arquivo com tudo, para guardar ou importar depois</small></span></button></div>
<form id="apagarf" class="form vform" novalidate><label class="fl"><span>Para confirmar, digite APAGAR</span><input name="c" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20"></label><p class="err" id="apagarerr" role="alert"></p>
<div class="sticky rbar"><p class="meta">Depois disso o app sai e limpa este aparelho.</p><button class="pri perigo" type="submit" disabled>Apagar minha conta</button></div></form></div>`,{type:'apagar',tall:true});
}
const apagarOk=v=>String(v||'').trim().toUpperCase()==='APAGAR';
async function apagaConta(f){
  const er=$('#apagarerr');
  if(!apagarOk(f.elements.namedItem('c').value)){er.textContent='Digite APAGAR para confirmar.';return}
  busyBtn(f,true);er.textContent='';
  try{
    await Nuvem.deleteAccount();
    closeM();wipeLocal();
    for(const k of [UKEY,WKEY])try{localStorage.removeItem(k)}catch(e){}
    showGate('login','Sua conta foi apagada, com todos os dados. Obrigado por ter testado o Farol.');
  }catch(e){
    er.textContent=e.status===0?'Sem conexão. Nada foi apagado.':e.status===404?'O servidor ainda não tem a função de apagar contas. Nada foi apagado.':(e.code==='42501'||e.status===403)?'Por segurança, saia e entre de novo antes de apagar. Nada foi apagado.':'Não consegui apagar agora. Nada foi apagado.';
    erroGuarda('apagar conta: '+e.status+' '+e.code);
    if(f.isConnected)busyBtn(f,false);
  }
}

/* ---------- enviar comentário ---------- */
const CMT=[['problema','Problema'],['ideia','Ideia'],['outro','Outro']];
function openComent(){
  if(!Nuvem.logged())return;
  modal(`<div class="vcol">${mback()}<h3 class="hc">Enviar comentário</h3><p class="mute">Conte o que aconteceu ou o que faltou. Só o responsável pelo Farol lê.</p>
<form id="cmf" class="form vform" novalidate>
<div class="segc tema cmt" role="radiogroup" aria-label="Tipo de comentário">${CMT.map(([v,l],i)=>`<button type="button" role="radio" data-act="cm-tipo" data-v="${v}" aria-checked="${i===0}">${l}</button>`).join('')}</div>
<label class="vh" for="cmtx">Comentário</label><textarea id="cmtx" name="tx" class="rsed cmtx" rows="5" maxlength="4000" placeholder="O que aconteceu, onde, e o que você esperava"></textarea>
<label class="swrow"><span><span>Mandar os últimos erros do app</span><small>Ajuda a achar o problema. Ficam só neste aparelho até você mandar.</small></span><input type="checkbox" role="switch" class="sw" name="er"></label>
<p class="meta">Vai junto: versão ${APPV}, ${esc(aparelho())}. Seu e-mail vai junto para a resposta chegar a você.</p>
<p class="err" id="cmerr" role="alert"></p>
<div class="sticky rbar"><button class="pri" type="submit">Enviar</button></div></form></div>`,{type:'coment',tall:true,tipo:'problema'});
}
function cmTipo(v){
  if(!M||M.type!=='coment'||!CMT.some(x=>x[0]===v))return;
  M.tipo=v;$$('#cmf .cmt button').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.v===v)));
}
async function mandaComent(f){
  const er=$('#cmerr'),tx=f.elements.namedItem('tx').value.trim();
  if(tx.length<3){er.textContent='Escreva o comentário.';return}
  const o={tipo:M&&M.tipo||'problema',texto:tx.slice(0,4000),versao:APPV,aparelho:aparelho().slice(0,120)};
  if(f.elements.namedItem('er').checked)o.erros=errosRecentes();
  busyBtn(f,true);er.textContent='';
  try{await Nuvem.feedback(o);closeM();toast('Comentário enviado. Obrigado.')}
  catch(e){
    er.textContent=e.status===0?'Sem conexão. Tente de novo quando a internet voltar.':e.status===404?'O servidor ainda não aceita comentários.':/limite/i.test(e.message)?'Você já mandou muitos comentários hoje. Tente amanhã.':'Não consegui enviar agora.';
    erroGuarda('comentário: '+e.status+' '+e.code);
    if(f.isConnected)busyBtn(f,false);
  }
}

render();
setTab((location.hash||'').slice(1)||UI.tab,false);

/* ---------- Instalar como app (PWA) ---------- */
let BIP=null;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const IOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function instBtn(){const b=$('#inst');b.textContent='Instalar app';b.hidden=standalone()||!(BIP||IOS)}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP=e;instBtn()});
window.addEventListener('appinstalled',()=>{BIP=null;instBtn();toast('Instalado. Agora o Farol abre como app.')});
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
  nw.re=obj(nw.re);for(const [k,v] of Object.entries(obj(od.re)))if(!own(nw.re,k))nw.re[k]=v;
  mergeDone(nw,od);nw.av=Math.max(+nw.av||0,+obj(od).av||0);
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
    if((rem&&isOutdated(rem.estado))||isOutdated(S)){outdated();return}
    if(!rem){
      if(S.touched){const r=await Nuvem.push(snap(),S.ts);if(r.newer)adopt(r.newer.estado,r.newer.ts);else markSynced()}
      else if(!SY.welcome){SY.welcome=true;welcome()}
    }else if(rem.ts===S.ts)markSynced();
    else if(!locChanged)adopt(rem.estado,rem.ts);
    else if(rem.ts<=LAST){const r=await Nuvem.push(snap(),S.ts);if(r.newer)adopt(r.newer.estado,r.newer.ts);else markSynced()}
    else{
      guardaCopia('antes de juntar com a trilha da nuvem');
      const m=fix(merge(S,{...rem.estado,ts:rem.ts}));m.ts=Math.max(Date.now(),rem.ts+1);m.touched=true;S=m;UNDO=null;store();
      if(!editing()){render();refresh()}
      const r=await Nuvem.push(snap(),S.ts);
      if(r.newer)adopt(r.newer.estado,r.newer.ts);else{markSynced();toast('Juntei o que você fez aqui com o que estava na nuvem. Nada foi apagado.')}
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
const GSTEP={login:['#lg','Entrar',''],mfa:['#mf','Verificação em duas etapas','Digite o código de 6 dígitos do seu app autenticador.'],esqueci:['#fg','Esqueci a senha','Digite o e-mail da sua conta. Mandamos um link que abre este app numa tela para criar a senha nova.'],nova:['#np','Criar senha nova','Use uma frase longa, que você não usa em nenhum outro lugar.'],priv:['#gpriv','Política de privacidade','']};
const GFOOT={login:'O Farol está em teste fechado: só entra quem recebeu um convite por e-mail.',nova:'O Farol guarda sua trilha, suas leituras e resenhas para sincronizar seus aparelhos. Nada é vendido nem vira anúncio.'};
let GPREV='login';
/* v25: depois de pedir o link, a tela troca para uma confirmação com o e-mail, e o botão de reenviar
   espera 60 s (o mesmo intervalo que o Supabase exige entre dois pedidos para o mesmo e-mail). */
let FGT=0,FGE='';
function fgEnviado(email){
  FGE=email;$('#fg').hidden=true;$('#fgok').hidden=false;
  $('#gt').textContent='Confira seu e-mail';$('#ginfo').textContent='';
  $('#fgmail').textContent=email;$('#fgnote').textContent='';fgConta(60);
  $('#fgok .pri').focus();
}
function fgConta(n){
  const b=$('#fgre');clearInterval(FGT);
  const p=()=>{b.disabled=n>0;b.textContent=n>0?'Mandar de novo em '+n+' s':'Mandar de novo';if(n--<=0)clearInterval(FGT)};
  p();FGT=setInterval(p,1000);
}
async function fgReenviar(){
  const b=$('#fgre'),nt=$('#fgnote');b.disabled=true;nt.textContent='';
  try{await Nuvem.forgot(FGE);fgConta(60);nt.textContent='Mandamos outro link. Use o mais recente.'}
  catch(e){nt.textContent=e.status===0?'Sem conexão.':e.status===429?'Muitos pedidos seguidos. Espere um pouco antes de pedir outro link.':'Não consegui mandar agora.';b.disabled=false;b.textContent='Mandar de novo'}
}
function gateStep(step,info){
  if(!GSTEP[step])step='login';
  let [sel,title,def]=GSTEP[step];
  const conv=step==='nova'&&Nuvem.recoveryKind()==='invite';
  if(conv){title='Crie sua senha';def='Você foi convidado para testar o Farol. Escolha uma senha e o app abre em seguida.'}
  if(step!=='priv')GPREV=step;
  {const ok=$('#fgok');if(ok)ok.hidden=true;clearInterval(FGT)}
  for(const k of Object.keys(GSTEP))$(GSTEP[k][0]).hidden=GSTEP[k][0]!==sel;
  $('#gt').textContent=title;$('#ginfo').textContent=info||def;
  const ft=step==='priv'||step==='mfa'?'':GFOOT[step==='nova'?'nova':'login'];
  $('#gfoot').innerHTML=ft?esc(ft)+' <button type="button" class="lnk" data-act="g-priv">Política de privacidade</button>':'';
  $$('#gate .err').forEach(x=>{x.textContent=''});
  if(step==='mfa')$('#mf').reset();
  if(step==='esqueci'){const e=$('#lg input[name=email]').value;$('#fg').reset();$('#fg input[name=email]').value=e}
  if(step==='nova'){
    $('#np').reset();const em=Nuvem.recoveryEmail();$('#np .gmail').hidden=!em;$('#np input[name=email]').value=em;
    $('#np button[type=submit]').textContent=conv?'Criar senha e entrar':'Salvar senha nova';$$('#np .pwm').forEach(x=>{x.textContent='';x.classList.remove('ok')});
    $('#np .codebox').hidden=true;Nuvem.recoveryNeedsCode().then(n=>{$('#np .codebox').hidden=!n}).catch(e=>{$('#nperr').textContent=e.status===0?'Sem conexão.':conv?'Esse convite expirou ou já foi usado. Peça um convite novo a quem te convidou.':'Esse link expirou ou já foi usado. Peça outro em "Esqueci a senha".'})
  }
  if(step==='priv'){$('#gpriv').innerHTML=privHTML()+'<div class="acts"><button type="button" class="sec" data-act="g-voltar">Voltar</button></div>';$('#gate').scrollTop=0}
  setTimeout(()=>{const el=step==='login'?($('#lg input[name=email]').value?$('#lg input[name=senha]'):$('#lg input[name=email]')):step==='nova'?$('#np input[name=senha]'):step==='priv'?$('#gpriv button'):$(sel+' input');if(el)el.focus()},40);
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
    try{await Nuvem.forgot(email);fgEnviado(email)}
    catch(e){er.textContent=e.status===0?'Sem conexão.':e.status===429?'Muitos pedidos seguidos. Espere um pouco antes de pedir outro link.':'Não consegui pedir o link agora.'}
    finally{busyBtn(f,false)}
    return;
  }
  if(f.id==='np'){
    const er=$('#nperr'),p1=g('senha').value,code=digits(g('code').value),needCode=!$('#np .codebox').hidden,conv=Nuvem.recoveryKind()==='invite';
    const pr=senhaProblema(p1);if(pr){er.textContent=pr;return}
    if(needCode&&code.length!==6){er.textContent='Digite o código de 6 dígitos do autenticador.';return}
    busyBtn(f,true);er.textContent='';
    try{await Nuvem.setNewPassword(p1,code);zera();toast(conv?'Senha criada. Bem-vindo ao Farol.':'Senha nova salva.')}
    catch(e){
      if(e.status===0)er.textContent='Sem conexão.';
      else if(e.code==='weak_password')er.textContent='O servidor achou a senha fraca. Use uma frase mais longa.';
      else if(e.code==='same_password')er.textContent='É igual à senha antiga. Escolha outra.';
      else if(e.code==='mfa_verification_failed'||e.status===422)er.textContent='Código do autenticador incorreto ou vencido.';
      else er.textContent=conv?'Esse convite expirou ou já foi usado. Peça um convite novo a quem te convidou.':'Esse link expirou ou já foi usado. Peça outro em "Esqueci a senha".';
      erroGuarda('senha nova: '+e.status+' '+e.code);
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
  for(const k of [KEY,LKEY,TKEY,QKEY,OKEY,DKEY,CKEY,RSDK,EKEY])try{localStorage.removeItem(k)}catch(e){}
  S=fix(START());LC={};LAST=0;FILA=[];UNDO=null;SY.welcome=false;UI.run=null;storeUI();clearInterval(TMI);render();
}
async function sair(apagar){await Nuvem.logout();if(apagar)wipeLocal()}
function welcome(){
  if(!$('#gate').hidden)return;
  openPrimeira(false);
}

/* ---------- Conta: ver v23.js ---------- */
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
  const blob=new Blob([JSON.stringify({formato:'farol',versao:1,exportado:new Date().toISOString(),estado:S,capas})],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='farol-backup-'+today()+'.json';
  document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);
  toast('Backup baixado.');
}
async function importar(file){
  if(file.size>10e6){toast('Arquivo grande demais pra ser um backup.');return}
  let d;try{d=obj(JSON.parse(await file.text()))}catch(e){toast('Esse arquivo não é um backup válido.');return}
  const est=d.formato==='farol'||d.formato==='trilha-de-leitura'?obj(d.estado):d;
  if(!Array.isArray(est.order)||!Array.isArray(est.done)){toast('Esse arquivo não é um backup do Farol.');return}
  IMP={est,capas:obj(d.capas)};
  const nc=Object.keys(IMP.capas).length;
  modal(`<h3>Importar este backup?</h3><p class="mute">Ele substitui o que está ${Nuvem.logged()?'neste aparelho e na sua conta':'neste aparelho'}: ${plural(est.done.length,'livro lido','livros lidos')} e ${plural(est.order.length,'livro','livros')} na trilha${nc?', com '+plural(nc,'capa trocada','capas trocadas'):''}. Dá pra desfazer logo depois.</p><div class="acts"><button class="pri" data-act="ok">Importar</button><button class="ghost" data-act="close">Cancelar</button></div>`,{type:'import'});
}
function applyImport(){
  if(!IMP)return;const {est,capas}=IMP;IMP=null;keep();
  trocaS(fix(est));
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
Nuvem.on('saiu',why=>{SY.mfa=false;setSync('Desconectado');if(why!=='apagou')showGate('login',why==='expirou'?'Sua sessão terminou. Entre de novo.':'')});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')schedule(300);else if(S.touched&&S.ts>LAST)syncNow()});
window.addEventListener('online',()=>schedule(300));
setInterval(()=>{if(document.visibilityState==='visible')syncNow()},120000);
if(Nuvem.problem)setSync(Nuvem.problem);
else if(!Nuvem.configured){setSync('Salvo só neste aparelho (sincronização desligada)');if(!S.setup)openPrimeira(false)}
else if(Nuvem.recoveryPending())showGate('nova');
else if(Nuvem.linkError())showGate('login','Esse link expirou ou já foi usado. Peça outro em "Esqueci a senha".');
else if(Nuvem.logged()){checkOwner();setSync('Salvo neste aparelho');syncNow()}
else showGate('login');
runAcao();
if(running()){clearInterval(TMI);TMI=setInterval(tmrTick,1000)}
}
