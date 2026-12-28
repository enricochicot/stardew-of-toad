$('c').onpointerdown=e=>{cancelarReinicio();const r=e.target.getBoundingClientRect(),c=$('c');target={x:Math.max(0,Math.min(19,Math.floor((e.clientX-r.left-c.clientLeft)/c.clientWidth*20))),y:Math.max(0,Math.min(13,Math.floor((e.clientY-r.top-c.clientTop)/c.clientHeight*14)))}};
onkeydown=e=>{const k=e.key.toLowerCase();if((k==' '||k=='enter')&&e.target instanceof HTMLElement&&e.target.closest('button, summary'))return;keys[k]=true;if(k==' '){e.preventDefault();if(!e.repeat){cancelarReinicio();act()}}if(k=='f'&&!e.repeat){cancelarReinicio();lick()}if(k=='1'||k=='2'){cancelarReinicio();s.seed=k-1;save();hud()}if(k.startsWith('arrow'))e.preventDefault()};
onkeyup=e=>keys[e.key.toLowerCase()]=false;
onblur=()=>keys={};
for(const i of[0,1])$('s'+i).onclick=()=>{cancelarReinicio();s.seed=i;save();hud()};
$('agir').onclick=()=>{cancelarReinicio();target=null;act()};
$('lingua').onclick=()=>{cancelarReinicio();lick()};
let confirmar=false,tempoConfirmacao;
function cancelarReinicio(){confirmar=false;clearTimeout(tempoConfirmacao);$('novo').textContent='Recomeçar'}
$('novo').onclick=()=>{if(!confirmar){confirmar=true;$('novo').textContent='Confirmar reinício';say('Toque em Confirmar reinício para apagar o progresso.');tempoConfirmacao=setTimeout(()=>{cancelarReinicio();say('Reinício cancelado.')},5000)}else{cancelarReinicio();s=novo();target=null;spawn();save();hud();say('Novo brejo.')}};
spawn();hud();requestAnimationFrame(loop);
