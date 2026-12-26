/* Painel da Rejane: uma lista, uma ficha e o botão Salvar. Nesta demonstração tudo fica guardado só neste navegador. */
(()=>{
const $=s=>document.querySelector(s),copia=x=>JSON.parse(JSON.stringify(x)),corpo=document.body,largo=matchMedia('(min-width:900px)');
const el=(t,p={},...f)=>{const e=document.createElement(t);for(const[k,v]of Object.entries(p))k in e&&k!=='list'?e[k]=v:e.setAttribute(k,v);e.append(...f.filter(x=>x!=null&&x!==false));return e};
const CH='rejane-painel-v1',PORTAS=['d1','d2','d3','d4','d5'],VAZIO={v:{},fora:[],novos:[],ordem:PORTAS};
const le=()=>{try{const x=JSON.parse(localStorage.getItem(CH));return x&&x.v&&x.fora&&x.novos&&x.ordem?x:null}catch{return null}},poe=v=>{try{localStorage.setItem(CH,JSON.stringify(v));return true}catch{return false}};
/* ---- o que pode mudar em cada parte */
const t=(k,nome,sel,o)=>({k,nome,sel,tipo:'texto',max:60,...o}),h=(sel,o)=>({k:'titulo',nome:'Título',sel,tipo:'titulo',area:1,max:70,...o}),l=(k,nome,sel,o)=>({k,nome,sel,tipo:'link',...o}),f=(k,sel,o)=>({k,nome:'Foto',sel,tipo:'foto',...o});
const texto=(o={})=>t('texto','Texto','p',{area:1,max:190,...o}),porta=(n,nome,outros=[])=>({nome,sel:'.d'+n,porta:1,sub:'texto',foto:outros.some(c=>c.k==='foto')&&'foto',letra:nome.replace('Porta ',''),grupos:[{campos:[...outros,texto()]}]});
const PARTES={
capa:{nome:'Capa',sel:'.abre',sub:'texto',foto:'foto',fixo:1,grupos:[{campos:[f('foto','.foto',{grande:1}),texto({nome:'Frase de abertura',max:110}),t('botao','Texto da campainha','.campainha span',{max:34}),l('link','Link da campainha','.campainha')]}]},
portas:{nome:'Título das portas',sel:'.corredor',fixo:1,letra:'Aa',grupos:[{campos:[h('h2',{max:44})]}]},
d1:porta(1,'Porta 2011',[t('palavra','Palavra atrás da porta','.sala b',{max:11})]),d2:porta(2,'Porta nº 1',[f('foto','.sala img'),l('link','Link da foto','.sala a')]),d3:porta(3,'Porta 2×'),d4:porta(4,'Porta 17',[f('foto','.sala img')]),d5:porta(5,'Porta 2026',[f('foto','.sala img')]),
mentoria:{nome:'Mentoria',sel:'.mentoria',sub:'frase',foto:'foto',fixo:1,grupos:[{campos:[f('foto','.perfil',{grande:1}),t('frase','Frase','blockquote',{area:1,max:110})]},{nome:'Corretor Nº 1',campos:[t('m1','Texto','.m1 p',{area:1,max:130})]},{nome:'Imobiliária Nº 1',campos:[t('m2','Texto','.m2 p',{area:1,max:130})]}]},
fora:{nome:'Título dos quadros',sel:'.parede',fixo:1,letra:'Aa',grupos:[{campos:[h('h2',{max:44})]}]},
palestra:{nome:'Quadro da palestra',sel:'.q1',sub:'texto',foto:'foto',grupos:[{campos:[f('foto','img'),t('texto','Legenda','.leg',{area:1,max:110}),l('link','Link do quadro',':scope')]}]},
rotina:{nome:'Quadro da rotina',sel:'.q2',sub:'texto',foto:'foto',grupos:[{campos:[f('foto','img'),t('texto','Legenda','.leg',{area:1,max:70}),l('link','Link do quadro',':scope')]}]},
livro:{nome:'Livro',sel:'.livro',sub:'nome',letra:'L',grupos:[{campos:[t('texto','Frase antes do título','.leg',{max:50}),t('nome','Título do livro','b',{area:1,max:70})]}]},
casa:{nome:'Imóveis no Rio',sel:'.casa',letra:'I',grupos:[{campos:[h('h2',{max:44}),texto({max:220}),t('botao','Texto do link','a',{max:30}),l('link','Link','a')]}]},
fim:{nome:'Fim da página',sel:'footer',sub:'frase',fixo:1,letra:'@',grupos:[{campos:[t('frase','Frase','p',{area:1,max:80}),t('insta','Seu @','a',{max:30}),l('link','Link do Instagram','a'),t('nome','Assinatura','small',{area:1,max:110})]}]}};
const NOVO={nome:'Porta nova',novo:1,porta:1,foto:'foto',sub:'texto',grupos:[{campos:[t('numero','Ano ou número da porta','.numero',{max:4}),f('foto','.sala img',{livre:1}),texto()]}]};
const parte=id=>PARTES[id]||NOVO,campos=p=>p.grupos.flatMap(g=>g.campos),ids=o=>['capa','portas',...o.ordem,'mentoria','fora','palestra','rotina','livro','casa','fim'];
/* ---- o que veio pronto na página */
const limpo=x=>x.replaceAll(String.fromCharCode(160),' ').trim(),acha=(raiz,c)=>c.sel===':scope'?raiz:raiz.querySelector(c.sel);
const pronto={},base=(async()=>{const d=new DOMParser().parseFromString(await(await fetch('../index.html')).text(),'text/html');for(const[id,p]of Object.entries(PARTES)){const raiz=d.querySelector(p.sel);for(const c of campos(p)){const e=acha(raiz,c);pronto[id+'.'+c.k]=c.tipo==='foto'?e.getAttribute('src'):c.tipo==='link'?e.getAttribute('href'):limpo(e.textContent)}}})();
let D=le()||copia(VAZIO);
const valor=(o,id,k)=>o.v[id+'.'+k]??pronto[id+'.'+k]??'',grava=(o,id,k,x)=>{const q=id+'.'+k;if(x===(pronto[q]??''))delete o.v[q];else o.v[q]=x};
const nomeDe=(o,id)=>PARTES[id]?PARTES[id].nome:'Porta '+(valor(o,id,'numero')||'nova'),src=x=>/^(data:|https?:)/.test(x)?x:'../'+x;
/* ---- a lista */
const avisa=x=>document.querySelectorAll('.nota').forEach(e=>e.textContent=e.offsetParent||!x||e.closest('#lista')&&!largo.matches&&!corpo.classList.contains('na-ficha')||e.closest('#ficha')&&largo.matches?x:'');
function lista(){$('#itens').replaceChildren(...ids(D).map(id=>{const p=parte(id),ft=p.foto&&valor(D,id,p.foto),fora=D.fora.includes(id),sub=typeof p.sub==='function'?p.sub(D):valor(D,id,p.sub||'titulo');let m;if(ft)m=el('img',{src:src(ft),alt:'',width:64,height:64});else{m=el('i',{ariaHidden:'true'});m.textContent=p.novo?valor(D,id,'numero')||'+':p.letra;m.className=m.textContent.length>3?'n4':''}
 return el('li',{},el('a',{href:'#'+id,'aria-current':String(rota===id)},m,el('span',{},el('b',{textContent:nomeDe(D,id)}),el('span',{textContent:sub}),fora&&el('em',{textContent:'Fora da página'}))))}));
 $('#volta-tudo').hidden=JSON.stringify(D)===JSON.stringify(VAZIO)}
/* ---- a ficha */
const url=x=>{x=x.trim();if(!x)return null;if(!/^https?:\/\//i.test(x))x='https://'+x;try{const u=new URL(x);return/^https?:$/.test(u.protocol)&&/\.[a-z]{2,}$/i.test(u.hostname)?u.href:null}catch{return null}};
function lerFoto(arq,grande){return new Promise((ok,erro)=>{const u=URL.createObjectURL(arq),i=new Image;i.onerror=()=>erro('Não consegui abrir essa imagem.');i.onload=()=>{const k=Math.min(1,(grande?1500:1100)/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);const x=c.getContext('2d');x.fillStyle='#efe3d3';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);if(i.naturalWidth<(grande?1000:600))return erro('Essa foto tem '+i.naturalWidth+' px de largura e perderia nitidez. Envie uma com '+(grande?1000:600)+' px ou mais.');ok(c.toDataURL('image/jpeg',.86))};i.src=u})}
let rota='',mudou=false,salva=null,num=0,espera=[];
function ficha(id){const novo=id==='novo',R=copia(D);if(novo){id='n'+Date.now();R.novos.push(id);R.ordem.push(id)}
 const p=parte(id),checa=[],fotos={},mexeu=()=>{mudou=true;avisa('')};mudou=false;espera=[];
 const campo=c=>{const er=el('em',{className:'erro',id:'e'+ ++num,role:'alert'}),x=valor(R,id,c.k),q=id+'.'+c.k;
  if(c.tipo==='foto'){const im=el('img',{alt:''}),i=el('input',{type:'file',accept:'image/*','aria-label':'Trocar a foto','aria-describedby':er.id}),v0=el('button',{type:'button',className:'fio',textContent:'Voltar à foto original'}),txt=el('span');
   const mostra=y=>{if(y)im.src=src(y);else im.removeAttribute('src');im.hidden=!y;txt.textContent=y?'Trocar a foto':'Escolher a foto';v0.hidden=!pronto[q]||y===pronto[q]},poeF=y=>{grava(R,id,c.k,y);mostra(y);er.textContent=''};fotos[c.k]=poeF;mostra(x);
   v0.onclick=()=>{poeF(pronto[q]);mexeu()};i.onchange=async()=>{const a=i.files[0];if(!a)return;try{const y=await lerFoto(a,c.grande);poeF(y);mexeu()}catch(e){er.textContent=typeof e==='string'?e:'Não consegui abrir essa imagem.'}i.value=''};
   return el('div',{className:'foto','data-k':c.k},im,el('div',{},el('label',{},txt,i),v0),er)}
  const eLink=c.tipo==='link',i=el(c.area?'textarea':'input',{value:x,maxLength:eLink?300:c.max,'aria-describedby':er.id});if(c.area){i.rows=1;i.onkeydown=e=>{if(e.key==='Enter')e.preventDefault()}}else{i.type=eLink?'url':'text';if(eLink){i.autocapitalize='off';i.autocomplete='off'}}
  const cresce=()=>{if(c.area){i.style.height='auto';i.style.height=i.scrollHeight+2+'px'}};espera.push(cresce);
  const ok=()=>{const y=i.value.replace(/\n/g,' ').trim();let m='',g=y;
   if(c.tipo==='link'){g=url(y);if(!g)m='Confira o endereço do link.';else if(g===pronto[q]+'/')g=pronto[q]}
   else if(!y&&!c.livre)m='Escreva alguma coisa aqui.';
   er.textContent=m;m?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');if(!m)grava(R,id,c.k,g);return m?i:null};checa.push(ok);
  i.oninput=()=>{cresce();mexeu();if(er.textContent)ok()};
  return el('label',{className:'campo','data-k':c.k},el('b',{textContent:c.nome}),i,er)};
 const fim=[];if(p.porta){
  const lugar=el('select',{onchange:()=>{const o=R.ordem.filter(x=>x!==id);o.splice(lugar.value==='capa'?0:o.indexOf(lugar.value)+1,0,id);R.ordem=o;mexeu()}},...['capa',...R.ordem.filter(x=>x!==id)].map(x=>el('option',{value:x,textContent:x==='capa'?'Primeira porta':'Depois da '+nomeDe(R,x)})));lugar.value=R.ordem.indexOf(id)?R.ordem[R.ordem.indexOf(id)-1]:'capa';
  fim.push(el('label',{className:'campo','data-k':'lugar'},el('b',{textContent:'Lugar no corredor'}),lugar))}
 if(!p.fixo){fim.push(el('label',{className:'ajuste'},el('input',{type:'checkbox',checked:!R.fora.includes(id),onchange:e=>{R.fora=R.fora.filter(x=>x!==id);if(!e.target.checked)R.fora.push(id);mexeu()}}),el('b',{textContent:'Mostrar na página'})));
  if(p.novo&&!novo)fim.push(el('button',{type:'button',className:'fio apagar',textContent:'Apagar esta porta',onclick:async()=>{if(await pergunta('Apagar esta porta?','Ela sai da lista e da página.',['Apagar','Cancelar'])!=='Apagar')return;for(const q in D.v)if(q.startsWith(id+'.'))delete D.v[q];for(const k of['novos','ordem','fora'])D[k]=D[k].filter(x=>x!==id);poe(D);mudou=false;ir('');avisa('Porta apagada.')}}))}
 salva=async()=>{const erros=checa.map(x=>x()).filter(Boolean);if(erros.length){erros[0].focus();erros[0].scrollIntoView({block:'center'});return false}
  if(!poe(R)){avisa('As fotos passaram do espaço deste aparelho. Use uma foto menor.');return false}D=R;mudou=false;return true};
 const nome=novo?'Porta nova':nomeDe(D,id),fo=el('form',{noValidate:true,autocomplete:'off',onsubmit:async e=>{e.preventDefault();if(!await salva())return;const hora=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}).replace(':','h');if(largo.matches){if(novo){rota=id;history.replaceState(null,"","#"+id)}lista();ficha(id)}else ir(largo.matches?id:'');avisa('Salvo às '+hora+'.')}},
  el('header',{},el('button',{type:'button',id:'voltar',className:'fio',textContent:'Voltar',onclick:()=>ir('')}),el('h2',{textContent:nome,tabIndex:-1}),el('p',{className:'nota',role:'status'}),el('button',{className:'papel',id:'salvar',textContent:'Salvar'})),
  el('div',{className:'campos'},el('h1',{textContent:nome,tabIndex:-1}),...p.grupos.flatMap(g=>g.nome?[el('fieldset',{},el('legend',{textContent:g.nome}),...g.campos.map(campo))]:g.campos.map(campo)),...(fim.length?[el('fieldset',{className:'ajustes'},...fim)]:[])));
 $('#ficha').replaceChildren(fo);espera.forEach(x=>x())}
/* ---- perguntas */
function pergunta(titulo,texto,botoes){const d=$('#pergunta');d.querySelector('h2').textContent=titulo;d.querySelector('p').textContent=texto;return new Promise(ok=>{d.returnValue='';d.querySelector('div').replaceChildren(...botoes.map((b,i)=>el('button',{type:'button',className:i?'fio':'papel',textContent:b,onclick:()=>d.close(b)})));d.onclose=()=>ok(d.returnValue);d.showModal()})}
$('#volta-tudo').onclick=async()=>{if(await pergunta('Desfazer todas as mudanças?','A página volta a ser como era no começo.',['Desfazer','Cancelar'])!=='Desfazer')return;D=copia(VAZIO);poe(D);mudou=false;ir('');troca();avisa('A página voltou ao começo.')};
/* ---- a página com as mudanças */
function aplica(w){const doc=w.document,nos={},molde=doc.querySelector('.d1').cloneNode(true),ol=doc.querySelector('ol');
 molde.className='nova';molde.querySelector('.sala').innerHTML='<img alt="">';const fl=molde.querySelector('.folha'),cx=doc.createElement('div'),n=doc.createElement('b');cx.className='folha';n.className='numero';cx.append(Object.assign(fl.cloneNode(),{src:'img/folha0.webp',className:'',alt:''}),n);fl.replaceWith(cx);
 for(const[id,p]of Object.entries(PARTES))nos[id]=doc.querySelector(p.sel);for(const id of D.novos)nos[id]=molde.cloneNode(true);
 for(const id of D.ordem)D.fora.includes(id)?nos[id].remove():ol.append(nos[id]);
 for(const id of ids(D)){if(!PARTES[id]?.porta&&D.fora.includes(id)){nos[id].remove();continue}for(const c of campos(parte(id))){const q=id+'.'+c.k;if(PARTES[id]&&!(q in D.v))continue;const x=valor(D,id,c.k),e=acha(nos[id],c);
  if(c.tipo==='foto'){if(!x){e.remove();continue}e.src=x;e.loading='eager';if(!PARTES[id])e.alt='';e.style.objectFit='cover';if(id!=='mentoria'&&e.hasAttribute('width'))e.style.aspectRatio=e.getAttribute('width')+'/'+e.getAttribute('height')}
  else if(c.tipo==='link')e.setAttribute('href',x);else e.textContent=x}}
 doc.querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener'});w.dispatchEvent(new w.Event('resize'))}
function ver(){const i=el('iframe',{title:'Sua página',src:'../index.html'});i.onload=()=>aplica(i.contentWindow);$('#ver').append(i);$('#ver').hidden=false;$('#painel').inert=true;$('#fecha-ver').focus({preventScroll:true})}
$('#fecha-ver').onclick=()=>history.length>1&&veio?history.back():ir('');
/* ---- caminhos: o voltar do aparelho também funciona */
let veio=false,rolagem=0;const ir=x=>{if(location.hash.slice(1)===x)return troca();if(x)location.hash=x;else{history.pushState(null,'',location.pathname+location.search);troca()}};
async function troca(){let x=location.hash.slice(1);if(x!=='ver'&&x!=='novo'&&x&&!ids(D).includes(x))x='';
 if(mudou&&x!==rota){history.pushState(null,'','#'+rota);if($('#pergunta').open)return;const r=await pergunta('Salvar antes de sair?','Você mudou esta parte e ainda não salvou.',['Salvar','Sair sem salvar']);if(r==='Salvar'){if(!await salva())return}else if(r==='Sair sem salvar')mudou=false;else return;return ir(x)}
 const tinha=$('#ver iframe');if(tinha){tinha.remove();$('#ver').hidden=true;$('#painel').inert=false}
 if(x==='ver'){veio=true;return ver()}
 if(tinha&&x===rota&&$('#ficha form'))return;
 if(!rota&&!largo.matches)rolagem=scrollY;const era=rota;rota=x||(largo.matches?'capa':'');avisa('');corpo.classList.toggle('na-ficha',!!rota);
 lista();if(rota){ficha(rota);scrollTo(0,0);if(x)$(largo.matches?'#ficha h2':'#ficha h1').focus({preventScroll:true})}else{$('#ficha').replaceChildren();scrollTo(0,rolagem);if(era)$(`#itens a[href="#${era}"]`)?.focus({preventScroll:true})}}
addEventListener('hashchange',troca);addEventListener('popstate',()=>{if(!location.hash)troca()});largo.addEventListener('change',()=>{if(!mudou&&!corpo.classList.contains('fora'))troca()});
addEventListener('beforeunload',e=>{if(mudou)e.preventDefault()});addEventListener('resize',()=>espera.forEach(x=>x()));
$('#abrir').onclick=async()=>{await base;corpo.classList.remove('fora');$('#entrar').hidden=true;$('#painel').hidden=false;troca();document.fonts.ready.then(()=>espera.forEach(x=>x()))};
corpo.dataset.pronto=1;
})();
