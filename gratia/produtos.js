// Dados compartilhados da loja Gratia (loja e provador virtual usam este arquivo)
// ===== CONFIGURAÇÃO =====
// Troque pelo número do WhatsApp da Gratia (DDI + DDD + número, só dígitos)
const WHATS = '5500000000000';
const FRETE_GRATIS = 299;

const COLORS = {
  marrom:{n:'Marrom Gratia',c:'#322020',p:'#eeeeee'},
  off:{n:'Off-white',c:'#efede8',p:'#322020'},
  preto:{n:'Preto',c:'#171212',p:'#eeeeee'},
  areia:{n:'Areia',c:'#d8c9b2',p:'#322020'},
  verde:{n:'Verde oliva',c:'#4b4f37',p:'#eeeeee'}
};
const FITS = {classica:'Clássica',oversized:'Oversized',feminina:'Feminina'};

// Estampas: HTML do texto que vai no peito da camiseta
const PRODUCTS = [
  {id:'gratia-plena',name:'Gratia Plena',fit:'classica',price:119.9,colors:['marrom','off','preto'],tag:'Mais vendida',
    art:'<span class="p-big" style="--fs:30cqw">Gratia</span><span class="p-big p-it" style="--fs:30cqw">plena</span><span class="p-sm">Lc 1,28</span>',
    desc:'"Ave, cheia de graça." A saudação do anjo a Maria, em latim, com a tipografia da marca.'},
  {id:'totus-tuus',name:'Totus Tuus',fit:'oversized',price:139.9,colors:['off','marrom','areia'],tag:'Novo',
    art:'<span class="p-big" style="--fs:34cqw">Totus</span><span class="p-big" style="--fs:34cqw">Tuus</span><span class="p-sm">S. João Paulo II</span>',
    desc:'"Todo teu, Maria." O lema de São João Paulo II em uma oversized de caimento amplo.'},
  {id:'fiat',name:'Fiat',fit:'classica',price:119.9,colors:['areia','marrom','off'],
    art:'<span class="p-big" style="--fs:52cqw">Fiat</span><span class="p-sm">faça-se em mim</span>',
    desc:'O "sim" de Maria em uma única palavra. Minimalista e cheia de sentido.'},
  {id:'sursum-corda',name:'Sursum Corda',fit:'feminina',price:114.9,colors:['off','areia','marrom'],
    art:'<span class="p-big p-it" style="--fs:28cqw">Sursum</span><span class="p-big" style="--fs:30cqw">Corda</span><span class="p-sm">corações ao alto</span>',
    desc:'"Corações ao alto." O convite do Prefácio da Missa, em modelagem feminina baby look.'},
  {id:'ora-et-labora',name:'Ora et Labora',fit:'oversized',price:139.9,colors:['preto','marrom','verde'],
    art:'<span class="p-big" style="--fs:28cqw">Ora</span><span class="p-big p-it" style="--fs:20cqw">et</span><span class="p-big" style="--fs:28cqw">Labora</span>',
    desc:'O lema beneditino que une oração e trabalho. Para a rotina de quem santifica o dia.'},
  {id:'pax-et-bonum',name:'Pax et Bonum',fit:'classica',price:119.9,colors:['verde','off','areia'],
    art:'<span class="p-cross">✝</span><span class="p-big" style="--fs:24cqw">Pax et</span><span class="p-big" style="--fs:24cqw">Bonum</span>',
    desc:'A saudação franciscana: paz e bem. Uma camiseta para levar serenidade por onde passar.'},
  {id:'amdg',name:'A.M.D.G.',fit:'oversized',price:139.9,colors:['marrom','preto','off'],tag:'Edição MMXXVI',
    art:'<span class="p-big" style="--fs:26cqw">A.M.</span><span class="p-big" style="--fs:26cqw">D.G.</span><span class="p-sm">ad maiorem Dei gloriam</span>',
    desc:'Para a maior glória de Deus. O lema de Santo Inácio de Loyola em edição de lançamento.'},
  {id:'utere-gratia',name:'Utere Gratia',fit:'feminina',price:114.9,colors:['marrom','areia','off'],
    art:'<span class="p-sm" style="margin:0 0 4cqw">UTERE</span><span class="p-big" style="--fs:36cqw">Gra</span><span class="p-big" style="--fs:36cqw;padding-left:14cqw">tia</span>',
    desc:'A assinatura da marca no peito. Use a graça, todos os dias.'}
];
const SIZES = {classica:['P','M','G','GG','XG'],oversized:['P','M','G','GG'],feminina:['P','M','G','GG']};

const money = v => v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});

function tee(colorKey, art){
  const c = COLORS[colorKey];
  return `<div class="tee" style="--pc:${c.p}">
    <svg viewBox="0 0 300 320" aria-hidden="true"><path d="M104 18c12 16 28 24 46 24s34-8 46-24l62 26 40 70-46 24-16-30v202H64V108l-16 30L2 114l40-70z" fill="${c.c}" stroke="rgba(0,0,0,.12)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M104 18c12 16 28 24 46 24s34-8 46-24" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="6" stroke-linecap="round"/>
    <path d="M64 108v-10M236 108v-10" stroke="rgba(0,0,0,.08)" stroke-width="2"/></svg>
    <div class="print">${art}</div></div>`;
}

// ===== FOTOS REAIS (opcional, por camiseta e por cor) =====
// Quando uma camiseta tem fotos numa cor, a loja e o provador usam as fotos em vez do desenho/3D.
//   peca: foto da camiseta sozinha (PNG com fundo transparente, de preferência)
//   giro: sequência de fotos da pessoa vestindo a camiseta, girando no lugar (01, 02, 03...),
//         numa pasta, com a quantidade de fotos. 4 fotos já funcionam; 24 a 36 ficam bem suaves.
// Exemplo (dentro do produto, ao lado de colors):
//   fotos:{ marrom:{ peca:'fotos/gratia-plena/marrom/peca.png',
//                    giro:{pasta:'fotos/gratia-plena/marrom/giro', qtd:24, ext:'png'} } }
function fotosDe(p, ck){ return (p.fotos && p.fotos[ck]) || null; }
function giroUrls(f, base=''){
  if(!f || !f.giro) return [];
  if(Array.isArray(f.giro)) return f.giro.map(u=>base+u);
  const {pasta, qtd, ext='png'} = f.giro;
  return Array.from({length:qtd}, (_,i)=>`${base}${pasta}/${String(i+1).padStart(2,'0')}.${ext}`);
}
// Foto da peça, se houver; senão, o desenho da camiseta
function pic(p, ck, base=''){
  const f = fotosDe(p, ck);
  if(f && f.peca) return `<div class="tee foto"><img src="${base}${f.peca}" alt="${p.name}" loading="lazy" draggable="false"></div>`;
  return tee(ck, p.art);
}
