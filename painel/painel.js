/* Painel da Rejane: uma lista, uma ficha e o botão Salvar. Nesta demonstração tudo fica guardado só neste navegador. */
(()=>{
const $=s=>document.querySelector(s),copia=x=>JSON.parse(JSON.stringify(x)),corpo=document.body,largo=matchMedia('(min-width:900px)');
const el=(t,p={},...f)=>{const e=document.createElement(t);for(const[k,v]of Object.entries(p))k in e?e[k]=v:e.setAttribute(k,v);e.append(...f.filter(x=>x!=null&&x!==false&&x!==0&&x!==''));return e};
const CH='rejane-painel-v3',VAZIO={v:{},fora:[],novos:[],e:['e1','e2','e3','e4','e5'],t:['t1','t2','t3','t4','t5','t6']};
const le=()=>{try{const x=JSON.parse(localStorage.getItem(CH));return x&&x.v&&x.fora&&x.novos&&x.e&&x.t?x:null}catch{return null}},poe=v=>{try{localStorage.setItem(CH,JSON.stringify(v));return true}catch{return false}};
/* ---- o que pode mudar em cada parte */
const t=(k,nome,sel,o)=>({k,nome,sel,tipo:'texto',max:60,...o}),h=(max=44)=>t('titulo','Título','h2',{area:1,max}),l=()=>({k:'link',nome:'Endereço do link',sel:'.liga',tipo:'link'}),f=(sel,o)=>({k:'foto',nome:'Foto',sel,tipo:'foto',min:900,...o});
const b=()=>t('botao','Texto do link','.liga',{max:32}),p=(max=190,nome='Texto')=>t('texto',nome,'p',{area:1,max});
const ESCOLHA=[t('titulo','Escolha','summary',{max:26}),p(),b(),l()],MARCO=[t('titulo','Ano ou conquista','b',{max:18}),p(150)];
const PARTES={
capa:{nome:'Capa',sel:'.abre',sub:'texto',campos:[f('picture img',{min:1000,capa:1}),p(110,'Frase de abertura'),b(),l()]},
comecar:{nome:'Título das escolhas',sel:'.escolhe',sub:'titulo',campos:[h()]},
frase:{nome:'Frase',sel:'.frase',sub:'texto',campos:[f('img'),t('texto','Frase','blockquote',{area:1,max:110})]},
traj:{nome:'Título da trajetória',sel:'.traj',sub:'titulo',campos:[h(36)]},
palco:{nome:'Palco',sel:'.palco',sub:'titulo',campos:[f('img'),h(),p(220),b(),l()]},
fim:{nome:'Fim da página',sel:'.fecho',sub:'titulo',campos:[f('img'),h(70),b(),l(),t('nome','Assinatura','small',{area:1,max:110})]}};
VAZIO.e.forEach((id,i)=>PARTES[id]={sel:`.escolhe li:nth-child(${i+1})`,sub:'texto',campos:ESCOLHA});
VAZIO.t.forEach((id,i)=>PARTES[id]={sel:`.fio li:nth-child(${i+1})`,sub:'texto',campos:MARCO});
const FAM={e:{nome:'Escolha nova',cria:'Criar uma escolha nova',primeiro:'Primeira da lista',apaga:'Apagar esta escolha',fim:'Escolha apagada.'},t:{nome:'Marco novo',cria:'Criar um marco novo',primeiro:'Primeiro da trajetória',apaga:'Apagar este marco',fim:'Marco apagado.'}};
const fam=id=>(/^n?([et])\d+$/.exec(id)||[])[1],parte=id=>PARTES[id]||{sub:'texto',campos:fam(id)==='e'?ESCOLHA:MARCO};
const grupos=o=>[['',['capa']],['Por onde começar',['comecar',...o.e],'e'],['Destaque',['frase']],['Trajetória',['traj',...o.t],'t'],['Final',['palco','fim']]],ids=o=>grupos(o).flatMap(g=>g[1]);
/* ---- o que veio pronto na página */
const limpo=x=>x.replaceAll(String.fromCharCode(160),' ').replace(/\s+/g,' ').trim();
const pronto={},original=(async()=>{const x=await(await fetch('../index.html')).text(),d=new DOMParser().parseFromString(x,'text/html');for(const[id,p]of Object.entries(PARTES)){const raiz=d.querySelector(p.sel);for(const c of p.campos){const e=raiz.querySelector(c.sel);pronto[id+'.'+c.k]=c.tipo==='foto'?c.capa?'img/abre-cel.webp':e.getAttribute('src'):c.tipo==='link'?e.getAttribute('href'):limpo(e.textContent)}}return x})();
let D=le()||copia(VAZIO);
const DIRECT='https://ig.me/m/rejanebandeira',valor=(o,id,k)=>o.v[id+'.'+k]??pronto[id+'.'+k]??(k==='link'?DIRECT:''),grava=(o,id,k,x)=>{const q=id+'.'+k;if(x===pronto[q])delete o.v[q];else o.v[q]=x};
const nomeDe=(o,id)=>PARTES[id]?.nome||valor(o,id,'titulo')||FAM[fam(id)].nome,src=x=>x.startsWith('data:')?x:'../'+x;
/* ---- a lista */
const avisa=x=>document.querySelectorAll('.nota').forEach(e=>e.textContent=x);
function lista(){$('#itens').replaceChildren(...grupos(D).map(([nome,is,g])=>el('section',{},nome&&el('h2',{textContent:nome}),el('ul',{},...is.map(id=>{const p=parte(id),ft=p.campos.some(c=>c.k==='foto')&&valor(D,id,'foto');
 return el('li',{},el('a',{href:'#'+id,'aria-current':String(rota===id)},ft&&el('img',{src:src(ft),alt:'',width:58,height:58}),el('span',{},el('b',{textContent:nomeDe(D,id)}),el('span',{textContent:valor(D,id,p.sub)}),D.fora.includes(id)&&el('em',{textContent:'Fora da página'}))))})),g&&el('a',{className:'fio',href:'#novo-'+g,textContent:FAM[g].cria}))));
 $('#volta-tudo').hidden=JSON.stringify(D)===JSON.stringify(VAZIO)}
/* ---- a ficha */
const url=x=>{x=x.trim();if(!x)return null;if(!/^https?:\/\//i.test(x))x='https://'+x;try{const u=new URL(x);return/^https?:$/.test(u.protocol)&&/\.[a-z]{2,}$/i.test(u.hostname)?u.href:null}catch{return null}};
const abre=u=>new Promise((ok,erro)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>erro('Não consegui abrir essa imagem.');i.src=u});
async function lerFoto(arq,min){const u=URL.createObjectURL(arq);try{const i=await abre(u);if(i.naturalWidth<min)throw'Essa foto tem '+i.naturalWidth+' px de largura e perderia nitidez. Envie uma com '+min+' px ou mais.';
 const k=Math.min(1,1700/Math.max(i.naturalWidth,i.naturalHeight)),c=el('canvas',{width:Math.round(i.naturalWidth*k),height:Math.round(i.naturalHeight*k)});c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.88)}finally{URL.revokeObjectURL(u)}}
let rota='',mudou=false,salva=null,num=0,espera=[];
function ficha(id){const novo=/^novo-([et])$/.exec(id),R=copia(D);if(novo){id='n'+novo[1]+Date.now();R.novos.push(id);R[novo[1]].push(id)}
 const p=parte(id),g=fam(id),checa=[],mexeu=()=>{mudou=true;avisa('')};mudou=false;espera=[];
 const campo=c=>{const er=el('em',{className:'erro',id:'e'+ ++num,role:'alert'}),x=valor(R,id,c.k),q=id+'.'+c.k;
  if(c.tipo==='foto'){const im=el('img',{alt:'',src:src(x)}),i=el('input',{type:'file',accept:'image/*','aria-describedby':er.id}),v0=el('button',{type:'button',className:'fio',textContent:'Voltar à foto original',hidden:x===pronto[q]});
   const poeF=y=>{grava(R,id,c.k,y);im.src=src(y);v0.hidden=y===pronto[q];er.textContent='';mexeu()};
   v0.onclick=()=>poeF(pronto[q]);i.onchange=async()=>{const a=i.files[0];if(!a)return;try{poeF(await lerFoto(a,c.min))}catch(e){er.textContent=typeof e==='string'?e:'Não consegui abrir essa imagem.'}i.value=''};
   return el('div',{className:'foto','data-k':c.k},im,el('div',{},el('label',{},'Trocar a foto',i),v0),er)}
  const eLink=c.tipo==='link',i=el(c.area?'textarea':'input',{value:x,maxLength:eLink?300:c.max,'aria-describedby':er.id});if(c.area){i.rows=1;i.onkeydown=e=>{if(e.key==='Enter')e.preventDefault()}}else{i.type=eLink?'url':'text';if(eLink){i.autocapitalize='off';i.autocomplete='off'}}
  const cresce=()=>{if(c.area){i.style.height='auto';i.style.height=i.scrollHeight+'px'}};espera.push(cresce);
  const ok=()=>{let y=limpo(i.value),m='';
   if(eLink){y=url(y);if(!y)m='Confira o endereço do link.';else if(y===pronto[q]+'/')y=pronto[q]}else if(!y)m='Escreva alguma coisa aqui.';
   er.textContent=m;m?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');if(!m)grava(R,id,c.k,y);return m?i:null};checa.push(ok);
  i.oninput=()=>{cresce();mexeu();if(er.textContent)ok()};
  return el('label',{className:'campo','data-k':c.k},el('b',{textContent:c.nome}),i,er)};
 const fim=[];if(g){const F=FAM[g],lugar=el('select',{onchange:()=>{const o=R[g].filter(x=>x!==id);o.splice(lugar.value?o.indexOf(lugar.value)+1:0,0,id);R[g]=o;mexeu()}},...['',...R[g].filter(x=>x!==id)].map(x=>el('option',{value:x,textContent:x?'Depois de “'+nomeDe(R,x)+'”':F.primeiro})));lugar.value=R[g][R[g].indexOf(id)-1]||'';
  fim.push(el('label',{className:'campo','data-k':'lugar'},el('b',{textContent:'Lugar'}),lugar),
  el('label',{className:'ajuste'},el('input',{type:'checkbox',checked:!R.fora.includes(id),onchange:e=>{R.fora=R.fora.filter(x=>x!==id);if(!e.target.checked)R.fora.push(id);mexeu()}}),el('b',{textContent:'Mostrar na página'})));
  if(!PARTES[id]&&!novo)fim.push(el('button',{type:'button',className:'fio apagar',textContent:F.apaga,onclick:async()=>{if(await pergunta(F.apaga+'?','Sai da lista e da página.',['Apagar','Cancelar'])!=='Apagar')return;for(const q in D.v)if(q.startsWith(id+'.'))delete D.v[q];for(const k of['novos','fora',g])D[k]=D[k].filter(x=>x!==id);poe(D);mudou=false;ir('');avisa(F.fim)}}))}
 salva=async()=>{const erros=checa.map(x=>x()).filter(Boolean);if(erros.length){erros[0].focus();erros[0].scrollIntoView({block:'center'});return false}
  if(!poe(R)){avisa('As fotos passaram do espaço deste aparelho. Use uma foto menor.');return false}D=R;mudou=false;return true};
 const nome=novo?FAM[g].nome:nomeDe(D,id),fo=el('form',{noValidate:true,autocomplete:'off',onsubmit:async e=>{e.preventDefault();if(!await salva())return;const hora=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}).replace(':','h');if(largo.matches){if(novo){rota=id;history.replaceState(null,'','#'+id)}lista();ficha(id)}else ir('');avisa('Salvo às '+hora+'.')}},
  el('header',{},el('button',{type:'button',id:'voltar',className:'fio',textContent:'Voltar',onclick:()=>ir('')}),el('h2',{textContent:nome,tabIndex:-1}),el('p',{className:'nota',role:'status'}),el('button',{className:'cheio',id:'salvar',textContent:'Salvar'})),
  el('div',{className:'campos'},el('h1',{textContent:nome,tabIndex:-1}),...p.campos.map(campo),fim.length&&el('fieldset',{className:'ajustes'},...fim)));
 $('#ficha').replaceChildren(fo);espera.forEach(x=>x())}
/* ---- perguntas */
function pergunta(titulo,texto,botoes){const d=$('#pergunta');d.querySelector('h2').textContent=titulo;d.querySelector('p').textContent=texto;return new Promise(ok=>{d.returnValue='';d.querySelector('div').replaceChildren(...botoes.map((b,i)=>el('button',{type:'button',className:i?'fio':'cheio',textContent:b,onclick:()=>d.close(b)})));d.onclose=()=>ok(d.returnValue);d.showModal()})}
$('#volta-tudo').onclick=async()=>{if(await pergunta('Desfazer todas as mudanças?','A página volta a ser como era no começo.',['Desfazer','Cancelar'])!=='Desfazer')return;D=copia(VAZIO);poe(D);mudou=false;ir('');avisa('A página voltou ao começo.')};
/* ---- a página com as mudanças: ela já nasce com o que foi salvo */
const LIVRO='Mulheres Maravilhas do Mercado Imobiliário';
function escreve(e,x){const d=e.ownerDocument;
 if(e.tagName==='H2'){const w=x.split(' '),fim=d.createElement('em');fim.textContent=w.pop();e.replaceChildren(w.length?w.join(' ')+' ':'',fim)}
 else if(e.tagName==='SUMMARY')e.replaceChildren(x,e.querySelector('svg'));
 else if(x.includes(LIVRO)){const[a,b]=x.split(LIVRO),i=d.createElement('i');i.textContent=LIVRO;e.replaceChildren(a,i,b)}else e.textContent=x}
/* a foto da capa vale para celular e computador: no computador ela entra à direita e se desfaz no fundo */
async function deitada(x){const i=await abre(x);if(i.width/i.height>1.3)return x;const H=Math.min(1712,i.height),W=Math.round(H*1.6),c=el('canvas',{width:W,height:H}),g=c.getContext('2d'),w=Math.min(W,i.width*H/i.height),e=W-w;g.fillStyle='#1e160f';g.fillRect(0,0,W,H);g.drawImage(i,e,0,w,H);const d=g.createLinearGradient(e-1,0,e+w*.34,0);d.addColorStop(0,'#1e160f');d.addColorStop(1,'#1e160f00');g.fillStyle=d;g.fillRect(e-1,0,w,H);return c.toDataURL('image/jpeg',.9)}
async function monta(){const doc=new DOMParser().parseFromString(await original,'text/html'),nos={},listas={e:doc.querySelector('.escolhe ul'),t:doc.querySelector('.fio ol')},moldes={e:listas.e.children[0].cloneNode(true),t:listas.t.children[0].cloneNode(true)};
 for(const[id,p]of Object.entries(PARTES))nos[id]=doc.querySelector(p.sel);for(const id of D.novos)nos[id]=moldes[fam(id)].cloneNode(true);
 for(const g of['e','t'])listas[g].replaceChildren(...D[g].filter(id=>!D.fora.includes(id)).map(id=>nos[id]));
 for(const id of ids(D))for(const c of parte(id).campos){const q=id+'.'+c.k;if(PARTES[id]&&!(q in D.v))continue;const x=valor(D,id,c.k),e=nos[id].querySelector(c.sel);
  if(c.capa){nos[id].querySelector('source').srcset=x;e.src=await deitada(x)}else if(c.tipo==='foto'){e.src=x;e.className='trocada'}else if(c.tipo==='link')e.setAttribute('href',x);else escreve(e,x)}
 if(!listas.e.children.length)nos.comecar.remove();
 doc.querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener'});
 doc.head.prepend(Object.assign(doc.createElement('base'),{href:new URL('../',location.href.split('#')[0]).href}));
 doc.head.append(Object.assign(doc.createElement('style'),{textContent:'img.trocada{aspect-ratio:4/5;object-fit:cover;object-position:50% 20%;-webkit-mask:linear-gradient(#0000,#000 16%,#000 70%,#0000),linear-gradient(90deg,#0000,#000 14%,#000 86%,#0000)!important;-webkit-mask-composite:source-in!important;mask:linear-gradient(#0000,#000 16%,#000 70%,#0000),linear-gradient(90deg,#0000,#000 14%,#000 86%,#0000)!important;mask-composite:intersect!important}'}));
 return'<!doctype html>'+doc.documentElement.outerHTML}
async function ver(){const i=el('iframe',{title:'Sua página'});$('#ver').append(i);$('#ver').hidden=false;$('#painel').inert=true;$('#fecha-ver').focus({preventScroll:true});i.srcdoc=await monta()}
$('#fecha-ver').onclick=()=>veio?history.back():ir('');
/* ---- caminhos: o voltar do aparelho também funciona */
let veio=false,andou=false,rolagem=0;const ir=x=>{if(location.hash.slice(1)===x)return troca();if(x)location.hash=x;else{history.pushState(null,'',location.pathname+location.search);troca()}};
async function troca(){let x=location.hash.slice(1);if(x!=='ver'&&!/^novo-[et]$/.test(x)&&x&&!ids(D).includes(x))x='';
 if(mudou&&x!==rota){history.pushState(null,'','#'+rota);if($('#pergunta').open)return;const r=await pergunta('Salvar antes de sair?','Você mudou esta parte e ainda não salvou.',['Salvar','Sair sem salvar']);if(r==='Salvar'){if(!await salva())return}else if(r==='Sair sem salvar')mudou=false;else return;return ir(x)}
 const tinha=$('#ver iframe');if(tinha){tinha.remove();$('#ver').hidden=true;$('#painel').inert=false}
 if(x==='ver'){veio=andou;andou=true;return ver()}andou=true;
 if(tinha&&x===rota&&$('#ficha form'))return;
 if(!rota&&!largo.matches)rolagem=scrollY;const era=rota;rota=x||(largo.matches?'capa':'');avisa('');corpo.classList.toggle('na-ficha',!!rota);
 lista();if(rota){ficha(rota);scrollTo(0,0);if(x)$(largo.matches?'#ficha h2':'#ficha h1').focus({preventScroll:true})}else{$('#ficha').replaceChildren();scrollTo(0,rolagem);if(era)$(`#itens a[href="#${era}"]`)?.focus({preventScroll:true})}}
addEventListener('hashchange',troca);addEventListener('popstate',()=>{if(!location.hash)troca()});largo.addEventListener('change',()=>{if(!mudou&&!corpo.classList.contains('fora'))troca()});
addEventListener('beforeunload',e=>{if(mudou)e.preventDefault()});addEventListener('resize',()=>espera.forEach(x=>x()));
$('#abrir').onclick=async()=>{await original;corpo.classList.remove('fora');$('#entrar').hidden=true;$('#painel').hidden=false;scrollTo(0,0);troca();document.fonts.ready.then(()=>espera.forEach(x=>x()))};
corpo.dataset.pronto=1;
})();
