const $=id=>document.getElementById(id),T=32;
const CROPS=[{n:'Junco',cost:5,days:2,sell:12,c:'#c9a227'},{n:'Morango-do-brejo',cost:15,days:4,sell:45,c:'#e0485a'}];
const novo=()=>({x:5,y:4,day:1,coins:30,wet:100,seed:0,flies:0,bag:0,value:0,plots:{},won:false,area:'fazenda',descobertas:[]});
let s=novo(),target=null,tongue=null,flies=[],keys={},last=0,step=0;
try{s=Object.assign(s,JSON.parse(localStorage.getItem('brejo'))||{})}catch(e){console.warn('Não foi possível carregar o progresso.',e);$('save-status').textContent='Não foi possível carregar o progresso salvo.'}
const save=()=>{try{localStorage.setItem('brejo',JSON.stringify(s));$('save-status').textContent=''}catch(e){console.warn('Não foi possível salvar o progresso.',e);$('save-status').textContent='Não foi possível salvar o progresso neste navegador.'}};
const say=t=>$('msg').textContent=t;
const inR=(x,y,a,b,w,h)=>x>=a&&x<a+w&&y>=b&&y<b+h;
const zone=(x,y)=>{
 if(trilhaEm(x,y))return 'trilha';
 if(descobertaEm(x,y))return 'descoberta';
 if(s.area=='clareira'&&inR(x,y,1,9,5,4))return 'lago';
 if(s.area!='fazenda')return 'grama';
 return inR(x,y,1,1,3,2)?'casa':inR(x,y,15,1,3,2)?'loja':inR(x,y,1,9,5,4)?'lago':inR(x,y,16,7,2,2)?'caixa':inR(x,y,7,5,8,5)?'horta':inR(x,y,18,11,2,2)?'ponte':'grama';
};
function hud(){
 $('hud').textContent=`Dia ${s.day}  ·  ${s.coins} moedas  ·  Umidade ${Math.ceil(s.wet)}%  ·  Moscas ${s.flies}  ·  Colheita ${s.bag}`;
 $('location').textContent=`${AREAS[s.area].nome} · Descobertas ${s.descobertas.length}/${DESCOBERTAS.length}`;
 $('goal-progress').value=s.won?500:Math.min(s.coins,500);
 $('goal-value').textContent=s.won?'Ponte consertada!':`${Math.min(s.coins,500)} / 500 moedas`;
 $('hint').textContent=hint();
 CROPS.forEach((c,i)=>{$('s'+i).textContent=`${i+1}: ${c.n} · ${c.cost} moedas`;$('s'+i).title=`Cresce em ${c.days} dias; venda por ${c.sell} moedas`;$('s'+i).setAttribute('aria-pressed',s.seed==i)})}
function hint(){
 const x=Math.round(s.x),y=Math.round(s.y),z=zone(x,y),p=s.plots[x+','+y];
 if(z=='trilha')return `Trilha: interaja para ir para ${AREAS[trilhaEm(x,y).destino].nome}.`;
 if(z=='descoberta'){
  const d=descobertaEm(x,y);
  return `${d.nome}: ${s.descobertas.includes(d.id)?'você já explorou este lugar.':'interaja para explorar este lugar.'}`;
 }
 if(z=='horta'){
  if(!p)return 'Horta: interaja para arar a terra.';
  if(p.crop==null)return `Horta: interaja para plantar ${CROPS[s.seed].n}.`;
  const c=CROPS[p.crop];
  if(p.age>=c.days)return `${c.n}: pronto para colher!`;
  return `${c.n}: ${p.age}/${c.days} dias de crescimento · ${p.water?'regado':'precisa de água'}.`;
 }
 return {casa:'Casa: interaja para dormir e começar um novo dia.',loja:'Sementes: interaja para trocar a semente escolhida.',lago:'Lago: interaja para recuperar a umidade.',caixa:'Caixa: interaja para vender a colheita.',ponte:'Ponte: junte 500 moedas para consertá-la.',grama:'Toque no mapa para caminhar ou explore com WASD / setas.'}[z];
}
function spawn(){flies=Array.from({length:4},()=>({x:60+Math.random()*520,y:60+Math.random()*320}))}
function spend(n){if(s.wet<n){say('Seu sapo está seco. Vá ao lago ou durma.');return false}s.wet-=n;return true}
function act(){
 const x=Math.round(s.x),y=Math.round(s.y),z=zone(x,y),k=x+','+y,p=s.plots[k],c=CROPS[s.seed];
 if(z=='trilha'){
  const trilha=trilhaEm(x,y);s.area=trilha.destino;s.x=trilha.entrada.x;s.y=trilha.entrada.y;target=null;tongue=null;spawn();say(`Você chegou a ${AREAS[s.area].nome}.`);
 }
 else if(z=='descoberta'){
  const d=descobertaEm(x,y);
  if(s.descobertas.includes(d.id))say(`${d.nome}: você já explorou este lugar.`);
  else{s.descobertas.push(d.id);s.coins+=12;say(d.texto)}
 }
 else if(z=='lago'){s.wet=100;say('Tchibum. Umidade cheia.')}
 else if(z=='casa'){
  s.day++;s.wet=100;const chuva=Math.random()<.2;
  for(const q of Object.values(s.plots)){if(q.crop!=null&&(q.water||chuva))q.age++;q.water=false}
  spawn();say(chuva?'Choveu à noite: todas as plantas cresceram.':'Novo dia. Só cresceu o que foi regado.')}
 else if(z=='loja'){s.seed=1-s.seed;say('Semente escolhida: '+CROPS[s.seed].n)}
 else if(z=='caixa'){if(s.bag){say(`Vendeu ${s.bag} por ${s.value} moedas.`);s.coins+=s.value;s.bag=s.value=0}else say('Nada para vender.')}
 else if(z=='ponte'){if(s.coins>=500&&!s.won){s.coins-=500;s.won=true;say(`Ponte consertada em ${s.day} dias. Você venceu!`)}else say(s.won?'A ponte está firme.':'O conserto custa 500 moedas.')}
 else if(z=='horta'){
  if(!p){if(spend(4)){s.plots[k]={};say('Terra arada.')}}
  else if(p.crop==null){
   if(s.coins<c.cost)say('Moedas insuficientes.');
   else if(spend(3)){s.coins-=c.cost;p.crop=s.seed;p.age=0;if(s.flies){s.flies--;p.age=1;say('Plantou com adubo de mosca: um dia a menos.')}else say('Plantado. Agora regue.')}}
  else if(p.age>=CROPS[p.crop].days){s.bag++;s.value+=CROPS[p.crop].sell;delete p.crop;p.water=false;say('Colhido. Leve à caixa de venda.')}
  else if(p.water)say('Já está regado. Durma para crescer.');
  else if(spend(3)){p.water=true;say('Regado.')}}
 else say('Nada para fazer aqui.');
 if(s.coins<5&&!s.bag&&!Object.values(s.plots).some(q=>q.crop!=null)){s.coins=5;say('A vizinha emprestou 5 moedas para você recomeçar.')}
 save();hud()}
function lick(){
 const px=s.x*T+16,py=s.y*T+16;
 const i=flies.findIndex(f=>Math.hypot(f.x-px,f.y-py)<110);
 if(i<0)return say('Nenhuma mosca ao alcance da língua.');
 tongue={x:flies[i].x,y:flies[i].y,t:.15};flies.splice(i,1);s.flies++;say('Nhac.');save();hud()}
function loop(t){
 const dt=Math.min((t-last)/1000,.05);last=t;
 let dx=!!(keys.d||keys.arrowright)-!!(keys.a||keys.arrowleft),dy=!!(keys.s||keys.arrowdown)-!!(keys.w||keys.arrowup);
 if(dx||dy)target=null;
 else if(target){dx=target.x-s.x;dy=target.y-s.y;if(Math.hypot(dx,dy)<.1){s.x=target.x;s.y=target.y;target=null;dx=dy=0;act()}}
 const m=Math.hypot(dx,dy);
 if(m){const v=(s.wet>25?6:3)*dt,d=target?Math.min(v,m):v;s.x=Math.max(0,Math.min(19,s.x+dx/m*d));s.y=Math.max(0,Math.min(13,s.y+dy/m*d));s.wet=Math.max(0,s.wet-dt);if((step+=dt)>.15){step=0;hud()}}
 for(const f of flies){f.x=Math.max(10,Math.min(630,f.x+(Math.random()-.5)*4));f.y=Math.max(10,Math.min(438,f.y+(Math.random()-.5)*4))}
 if(tongue&&(tongue.t-=dt)<0)tongue=null;
 draw(t,m>0);requestAnimationFrame(loop)}
