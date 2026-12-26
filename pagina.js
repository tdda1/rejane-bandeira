(()=>{
const raiz=document.documentElement,q=s=>document.querySelector(s),todos=s=>[...document.querySelectorAll(s)],lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const parado=matchMedia('(prefers-reduced-motion:reduce)').matches,largo=matchMedia('(min-width:760px) and (min-aspect-ratio:1/1)');
const abre=q('.abre'),foto=q('.foto'),tela=q('.porta'),x=tela.getContext('2d');
/* ---- a porta: enquanto a página chega ela abre uma fresta, na medida do que já carregou; depois abre inteira */
const PC=[0,2,5,9,14,20,27,34,41,48,55,62,69,75,81,86,89,91],CEL=[0,2,5,9,14,20,27,34,41,48,55,61,67,72,77,81,85,88,90,91];
let pc,ang,fotos,atual=0,mostra=-1;
const carrega=u=>new Promise(ok=>{const i=new Image;i.onload=()=>i.decode().then(()=>ok(i),()=>ok(i));i.onerror=()=>ok(null);i.src=u});
let feitos=0,total=1;const conta=p=>{total++;return Promise.resolve(p).catch(()=>{}).then(r=>{feitos++;return r})};
function prepara(){pc=largo.matches;ang=pc?PC:CEL;fotos=ang.map(()=>null);return ang.map((_,k)=>()=>carrega(`img/${pc?'p':'c'}/${String(k).padStart(2,'0')}.webp`).then(i=>fotos[k]=i))}
function mede(){const W=abre.clientWidth,H=abre.clientHeight,d=Math.min(devicePixelRatio||1,2);tela.width=W*d;tela.height=H*d;tela.style.cssText+=`;width:${W}px;height:${H}px`;mostra=-1;desenha(atual)}
function desenha(a){atual=a;let k=0,m=1e9;ang.forEach((g,i)=>{if(fotos[i]&&Math.abs(g-a)<m){m=Math.abs(g-a);k=i}});const i=fotos[k];if(!i||k===mostra)return;mostra=k;const W=tela.width,H=tela.height,s=Math.max(W/i.width,H/i.height);x.clearRect(0,0,W,H);x.drawImage(i,(W-i.width*s)/2,0,i.width*s,i.height*s)}
const quadro=()=>new Promise(requestAnimationFrame);
async function chega(){
 const lista=prepara();mede();
 if(!raiz.classList.contains('carrega')){await lista[lista.length-1]();desenha(91);return}
 let volta=false;try{volta=!!sessionStorage.getItem('rejane');sessionStorage.setItem('rejane',1)}catch{}
 const trava=e=>e.preventDefault();addEventListener('wheel',trava,{passive:false});addEventListener('touchmove',trava,{passive:false});
 const solta=()=>{raiz.classList.remove('carrega','fresta');q('meta[name=theme-color]').content='#efe3d3';removeEventListener('wheel',trava);removeEventListener('touchmove',trava);rola()};
 const fim=setTimeout(()=>{solta();if(!fotos[fotos.length-1])tela.style.display='none'},9000);
 await conta(lista[0]());desenha(0);
 conta(document.fonts?Promise.all(['20px Marcellus','18px Tenor'].map(f=>document.fonts.load(f))):0);
 const chegou=conta(foto.complete?foto.decode():new Promise(r=>{foto.onload=foto.onerror=r}).then(()=>foto.decode()));
 if(parado||volta){const k=lista.length-1;conta(lista[k]());if(!parado)for(const i of[3,6,9,12,15])conta(lista[i]())}else lista.slice(1).forEach(f=>conta(f()));
 total--;
 const t0=performance.now(),minimo=parado||volta?300:1100;let v=0,ant=t0;
 while(true){const t=await quadro();if(!raiz.classList.contains('carrega'))return;v=Math.min(t-t0>6000?1:feitos/total,v+Math.max(0,t-ant)/minimo);ant=t;if(!parado){desenha(9*v);if(atual>1)raiz.classList.add('fresta')}if(v>=1)break}
 raiz.classList.add('fresta');
 if(parado)desenha(91);else{const dur=volta?650:1150,t1=performance.now();for(;;){const p=lim((await quadro()-t1)/dur);desenha(9+82*(p<.5?4*p**3:1-(2-2*p)**3/2));if(p>=1)break}}
 clearTimeout(fim);solta();
}
/* ---- entrar pela porta, abrir o corredor e acender a frase */
const trilho=q(".trilho"),vaos=trilho.getElementsByClassName("vao"),frase=q('blockquote');
frase.innerHTML=frase.textContent.split(' ').map(p=>`<span>${p}</span>`).join(' ');const palavras=[...frase.children];
let espera=0;const pede=()=>{espera||(espera=requestAnimationFrame(rola))};
function rola(){espera=0;const H=innerHeight,W=innerWidth,y=scrollY,A=abre.clientHeight;
 if(!parado&&y<A*1.1&&!raiz.classList.contains('carrega')){const p=lim(y/A);tela.style.transform=`scale(${1+p*(pc?1.1:.55)})`;foto.style.transform=`translateY(${y*.22}px)`}
 const c=trilho.getBoundingClientRect();if(c.top<H&&c.bottom>0||parado){const cabe=largo.matches;[...vaos].forEach((e,i)=>{const r=e.getBoundingClientRect(),v=lim((H*.9-r.top-r.height*.5)/(H*.36)),p=parado?1:cabe?lim(v*2.3-i*.32):Math.min(v,lim((W*.99-r.left-r.width/2)/(W*.42)));e.style.setProperty('--a',(p*p*(3-2*p)).toFixed(4))})}
 const f=frase.getBoundingClientRect();if(f.top<H&&f.bottom>0){const p=parado?1:lim((H*.88-f.top)/(H*.46));palavras.forEach((e,i)=>e.style.setProperty('--o',lim(p*(palavras.length+3)-i).toFixed(2)))}}
addEventListener('scroll',pede,{passive:true});trilho.addEventListener('scroll',pede,{passive:true});
let largura=innerWidth;addEventListener('resize',()=>{if(largo.matches!==pc){prepara().slice(-1)[0]().then(mede)}else if(innerWidth!==largura||pc)mede();largura=innerWidth;pede()});
const olho=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('v');olho.unobserve(e.target)}}),{rootMargin:'0px 0px -14% 0px'});todos('h2').forEach(e=>olho.observe(e));
/* ---- a campainha toca e depois abre a conversa */
let som;function toca(){try{som=som||new(window.AudioContext||window.webkitAudioContext);som.resume();const m=som.createGain();m.gain.value=.22;m.connect(som.destination);[[659.3,0],[523.3,.42]].forEach(([f,d])=>[[1,1],[2.76,.32],[5.4,.1]].forEach(([h,v])=>{const o=som.createOscillator(),g=som.createGain(),t=som.currentTime+d+.01;o.frequency.value=f*h;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+1.5/h);o.connect(g).connect(m);o.start(t);o.stop(t+1.6)}))}catch{}}
q('.campainha').addEventListener('click',e=>{const a=e.currentTarget;a.classList.add('toca');setTimeout(()=>a.classList.remove('toca'),180);toca();if(self!==top||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();setTimeout(()=>location.href=a.href,950)});
chega();rola();
})();
