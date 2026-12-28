const AREAS={
 fazenda:{nome:'Fazenda',trilhas:[
  {x:9,y:0,destino:'bosque',entrada:{x:10,y:12},texto:'Bosque ↑'},
  {x:9,y:13,destino:'clareira',entrada:{x:10,y:1},texto:'Clareira ↓'}
 ]},
 bosque:{nome:'Bosque dos Juncos',trilhas:[
  {x:9,y:13,destino:'fazenda',entrada:{x:10,y:1},texto:'Fazenda ↓'}
 ]},
 clareira:{nome:'Clareira das Águas',trilhas:[
  {x:9,y:0,destino:'fazenda',entrada:{x:10,y:12},texto:'Fazenda ↑'}
 ]}
};
const DESCOBERTAS=[
 {id:'arvore',area:'bosque',x:3,y:4,nome:'Árvore ancestral',texto:'Você encontrou uma antiga árvore. Entre as raízes havia 12 moedas!',cor:'#5b8948'},
 {id:'pedra',area:'bosque',x:15,y:5,nome:'Pedra das rãs',texto:'Uma rã entalhada guarda 12 moedas para visitantes atentos!',cor:'#85968a'},
 {id:'flores',area:'clareira',x:14,y:4,nome:'Jardim silvestre',texto:'Entre as flores você encontrou uma bolsinha com 12 moedas!',cor:'#e3a8a2'},
 {id:'ninho',area:'clareira',x:16,y:10,nome:'Ninho abandonado',texto:'No ninho vazio havia 12 moedas esquecidas!',cor:'#b58b5d'}
];
function trilhaEm(x,y){
 return AREAS[s.area].trilhas.find(t=>x>=t.x&&x<t.x+2&&y==t.y);
}
function descobertaEm(x,y){
 return DESCOBERTAS.find(d=>d.area==s.area&&d.x==x&&d.y==y);
}
