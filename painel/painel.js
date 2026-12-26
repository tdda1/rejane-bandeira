/* Painel da Rejane, no modelo do Linktree: lista de links, liga e desliga, arrasta, e um botao Publicar.
   Demonstracao: guarda so neste aparelho. Na versao final, publica() grava no servidor. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], CH = 'rejane-painel-v3', copia = x => JSON.parse(JSON.stringify(x));
const el = (t, p = {}, ...f) => { const e = document.createElement(t); for (const [k, v] of Object.entries(p)) if (v != null) k in e && k !== 'list' ? e[k] = v : e.setAttribute(k, v); e.append(...f.flat().filter(x => x != null && x !== false)); return e; };
const sv = (d, vb = '0 0 30 18') => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', vb); s.setAttribute('aria-hidden', 'true'); s.innerHTML = d; return s; };
const SETA = () => sv('<path d="M2 4c8 2 10 11 13 11S20 6 28 4"/>'), PONTOS = () => sv([4, 13, 22].map(y => `<circle cx="4" cy="${y}" r="2"/><circle cx="12" cy="${y}" r="2"/>`).join(''), '0 0 16 26');
const limpo = t => (t || '').replace(/\s+/g, ' ').trim(), novoId = () => 'n' + Date.now().toString(36);

/* ---- para onde cada link leva: WhatsApp, Instagram ou outro endereco */
const so = t => (t || '').replace(/\D/g, ''), zap = n => { n = so(n); return n.length === 10 || n.length === 11 ? '55' + n : n.length > 11 ? n : ''; };
const lePara = h => /^https:\/\/ig\.me\/m\//.test(h) ? { para: 'insta' } : { para: 'site', url: h };
const site = u => { u = limpo(u); if (!u) return ''; if (!/^https?:\/\//i.test(u)) u = 'https://' + u; try { const x = new URL(u); return /^https?:$/.test(x.protocol) && x.hostname.includes('.') ? x.href : ''; } catch { return ''; } };
const conta = () => D.insta.replace(/^.*instagram\.com\//i, '').replace(/[@/\s].*$/, m => m[0] === '@' ? m.slice(1) : '').replace(/^@/, '');
const destino = l => l.para === 'zap' ? (zap(D.zap) ? `https://wa.me/${zap(D.zap)}?text=${encodeURIComponent(fala(l))}` : '') : l.para === 'insta' ? (conta() ? `https://ig.me/m/${conta()}` : '') : site(l.url);
const fala = l => `Olá, Rejane! Vim pela sua página. ${limpo(l.titulo) ? limpo(l.titulo).replace(/[.?!]*$/, '.') : ''}`.trim();
const resumo = l => l.para === 'zap' ? (zap(D.zap) ? 'Abre o seu WhatsApp' : 'Falta o seu WhatsApp') : l.para === 'insta' ? 'Abre o direct do Instagram' : site(l.url) ? new URL(site(l.url)).hostname.replace(/^www\./, '') : 'Falta o endereço';

/* ---- leitura da pagina pronta */
let BASE = '', ORIG, PUB, D, abertoId = null;
function le(html) {
  const d = new DOMParser().parseFromString(html, 'text/html'), t = (s, r = d) => limpo($(s, r)?.textContent), lk = (s, r = d) => ({ botao: t(s, r), ...lePara($(s, r).getAttribute('href')) });
  return { zap: '', insta: '@' + ($('a[href*="ig.me/m/"]', d).getAttribute('href').split('/').pop()), capa: { frase: t('.nome p'), ...lk('.nome .liga') }, titulo: t('.escolhe h2'),
    links: $$('.escolhe li', d).map((li, i) => ({ id: 'l' + i, on: true, titulo: t('summary', li), texto: t('p', li), ...lk('.liga', li) })),
    frase: { texto: t('.frase blockquote') }, traj: { titulo: t('.traj h2'), marcos: $$('.fio li', d).map((li, i) => ({ id: 'm' + i, on: true, titulo: t('b', li), texto: t('p', li) })) },
    palco: { titulo: t('.palco h2'), texto: t('.palco p'), ...lk('.palco .liga') }, fim: { titulo: t('.fecho h2'), ...lk('.fecho .liga') }, fotos: {} };
}
/* ---- o que muda na pagina: a mesma funcao serve para a previa e para publicar */
const dourado = (h, t) => { const p = limpo(t).split(' '), u = p.pop() || ''; h.textContent = p.length ? p.join(' ') + ' ' : ''; h.append(h.ownerDocument.createElement('em')); h.lastChild.textContent = u; };
const liga = (a, l) => { a.textContent = limpo(l.botao); const u = destino(l); u ? a.setAttribute('href', u) : a.removeAttribute('href'); a.hidden = !limpo(l.botao); };
function aplica(d, e) {
  const q = s => $(s, d); q('.nome p').textContent = e.capa.frase; liga(q('.nome .liga'), e.capa); dourado(q('.escolhe h2'), e.titulo);
  const ul = q('.escolhe ul'), molde = ul.children[0].cloneNode(true), tem = {}; $$('li', ul).forEach((li, i) => tem[li.dataset.id || 'l' + i] = li);
  const lista = e.links.filter(l => l.on && limpo(l.titulo)).map(l => { const li = tem[l.id] || molde.cloneNode(true); li.dataset.id = l.id; const s = $('summary', li); s.firstChild.nodeType === 3 ? s.firstChild.data = limpo(l.titulo) : s.prepend(limpo(l.titulo)); $('p', li).textContent = l.texto; liga($('.liga', li), l); return li; });
  if (lista.length !== ul.children.length || lista.some((x, i) => ul.children[i] !== x)) ul.replaceChildren(...(lista.length ? lista : [Object.assign(molde, { hidden: true })]));
  const bq = q('.frase blockquote'), pal = limpo(e.frase.texto).split(' '); if (limpo(bq.textContent) !== pal.join(' ')) { if ($('span', bq)) { bq.textContent = ''; pal.forEach((p, i) => { const s = d.createElement('span'); s.className = 'on'; s.textContent = p; bq.append(i ? ' ' : '', s); }); } else bq.textContent = pal.join(' '); }
  dourado(q('.traj h2'), e.traj.titulo); const ol = q('.fio ol'), ms = e.traj.marcos.filter(m => m.on && limpo(m.titulo)), mm = ol.children[0].cloneNode(true); while (ol.children.length > Math.max(1, ms.length)) ol.lastElementChild.remove(); while (ol.children.length < ms.length) ol.append(mm.cloneNode(true)); ms.forEach((m, i) => { $('b', ol.children[i]).textContent = m.titulo; $('p', ol.children[i]).textContent = m.texto; });
  q('.traj').hidden = !ms.length; q('.traj').style.display = ms.length ? '' : 'none';
  dourado(q('.palco h2'), e.palco.titulo); q('.palco p').textContent = e.palco.texto; liga(q('.palco .liga'), e.palco); dourado(q('.fecho h2'), e.fim.titulo); liga(q('.fecho .liga'), e.fim);
  for (const [k, s] of Object.entries(FOTOS)) if (e.fotos[k]) { const im = q(s); if (im.getAttribute('src') !== e.fotos[k]) { im.src = e.fotos[k]; $$('source', im.parentElement).forEach(x => x.remove()); } }
}
const FOTOS = { capa: '.abre img', frase: '.frase img', palco: '.palco img', fim: '.fecho img' };

/* ---- previa */
const fr = $('#previa iframe'); let forma = '', pronta = false, ped;
const formaDe = e => e.traj.marcos.filter(m => m.on && limpo(m.titulo)).length + '|' + Object.keys(e.fotos).join();
function previa() {
  clearTimeout(ped); ped = setTimeout(() => {
    if (pronta && forma === formaDe(D)) return aplica(fr.contentDocument, D);
    const y = pronta ? fr.contentWindow.scrollY : 0, d = new DOMParser().parseFromString(BASE, 'text/html'); if (!window.PAGINA) d.head.prepend(Object.assign(d.createElement('base'), { href: new URL('../', location.href).href })); aplica(d, D); forma = formaDe(D); pronta = false;
    fr.onload = () => { pronta = true; const w = fr.contentWindow; w.scrollTo({ top: y, behavior: 'instant' }); fr.contentDocument.addEventListener('click', ev => { const a = ev.target.closest('a'); if (a) ev.preventDefault(); }); };
    fr.srcdoc = '<!doctype html>' + d.documentElement.outerHTML.replace("'js chega'", "'js'");
  }, 120);
}
const mostra = s => { if (!pronta) return; const e = $(s, fr.contentDocument); if (e) { const w = fr.contentWindow, dt = $('details', e); if (dt && !dt.open) { $$('.escolhe details', fr.contentDocument).forEach(x => x.open = x === dt); } w.scrollTo({ top: Math.max(0, e.getBoundingClientRect().top + w.scrollY - w.innerHeight * .28), behavior: 'smooth' }); } };

/* ---- guardar e publicar */
const mudou = () => JSON.stringify(D) !== JSON.stringify(PUB);
function guarda(volta) { try { localStorage.setItem(CH, JSON.stringify({ D, PUB })); } catch { avisa('Esta foto é grande demais para a demonstração. Escolha outra.'); volta?.(); return; } estado(); previa(); }
function estado() { const m = mudou(); $('#publicar').disabled = !m; $('#estado').textContent = m ? 'Falta publicar' : 'Tudo publicado'; $('#estado').classList.toggle('muda', m); const r = $('.rodape'); if (r) r.hidden = !m; }
let ta; function avisa(t, b, f) { const a = $('#aviso'), bt = $('button', a); $('span', a).textContent = t; bt.hidden = !b; bt.textContent = b || ''; bt.onclick = () => { a.hidden = true; f?.(); }; a.hidden = false; clearTimeout(ta); ta = setTimeout(() => a.hidden = true, b ? 7000 : 3800); }

/* ---- pecas da tela */
const campo = (nome, o, k, x = {}) => { const i = x.area ? el('textarea', { rows: 2, maxLength: x.max || 220, value: o[k] || '' }) : el('input', { type: x.tipo || 'text', inputMode: x.teclado, maxLength: x.max || 80, value: o[k] || '', placeholder: x.ex || '', autocomplete: 'off', autocapitalize: x.cru ? 'none' : null }); const cresce = () => { if (x.area) { i.style.height = 'auto'; i.style.height = i.scrollHeight + 3 + 'px'; } }; i.oninput = () => { o[k] = i.value; cresce(); x.muda?.(); guarda(); }; if (x.foco) i.onfocus = () => mostra(x.foco); requestAnimationFrame(cresce); return el('label', { className: 'c' }, nome, x.dica && el('small', {}, ' ' + x.dica), i); };
function leva(l, muda, foco) {
  const cx = el('div'), sel = el('select', {}, ...[['zap', 'Meu WhatsApp'], ['insta', 'Direct do meu Instagram'], ['site', 'Outro endereço']].map(([v, t]) => el('option', { value: v, textContent: t, selected: l.para === v }))), ex = el('div');
  const pinta = () => { ex.replaceChildren(); if (l.para === 'zap') { const d = el('p', { className: 'dica' }), s = () => { const ok = zap(D.zap); d.className = 'dica' + (ok ? '' : ' erro'); d.textContent = ok ? `A pessoa já chega com a mensagem: “${fala(l)}”` : 'Escreva o número com DDD.'; }; ex.append(campo('Seu WhatsApp', D, 'zap', { teclado: 'tel', ex: '21 99999-9999', dica: 'vale para todos os links', muda: () => { s(); muda(); } }), d); s(); l._s = s; }
    if (l.para === 'insta') ex.append(campo('Seu Instagram', D, 'insta', { cru: 1, dica: 'vale para todos os links', muda })); if (l.para === 'site') { const d = el('p', { className: 'dica erro' }), s = () => { d.hidden = !!site(l.url); d.textContent = 'Cole o endereço completo, como www.seusite.com.br'; }; ex.append(campo('Endereço', l, 'url', { teclado: 'url', cru: 1, max: 400, ex: 'Cole aqui', muda: () => { s(); muda(); } }), d); s(); } };
  sel.onchange = () => { l.para = sel.value; pinta(); muda(); guarda(); }; pinta(); cx.append(el('label', { className: 'c' }, 'Quando a pessoa tocar, abre', sel), ex); return cx;
}
const FT0 = { capa: '../img/abre-cel.webp', frase: '../img/branco.webp', palco: '../img/palco.webp', fim: '../img/vermelho.webp' }, ftSrc = k => D.fotos[k] || (window.FOTOS0 || FT0)[k];
function foto(k, foco) {
  const im = el('img', { src: ftSrc(k), alt: 'Foto atual' }), i = el('input', { type: 'file', accept: 'image/*', ariaLabel: 'Trocar a foto' });
  i.onchange = async () => { const a = i.files[0]; if (!a) return; try { const b = await createImageBitmap(a, { imageOrientation: 'from-image' }); if (Math.min(b.width, b.height) < 900) avisa('Foto pequena: pode ficar borrada. Prefira a original, tirada da galeria.'); const s = Math.min(1, 1600 / Math.max(b.width, b.height)), c = el('canvas', { width: Math.round(b.width * s), height: Math.round(b.height * s) }); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); const antes = D.fotos[k]; D.fotos[k] = c.toDataURL('image/jpeg', .88); im.src = D.fotos[k]; guarda(() => { antes ? D.fotos[k] = antes : delete D.fotos[k]; im.src = ftSrc(k); }); if (k === 'capa') $('.perfil img').src = ftSrc('capa'); setTimeout(() => mostra(foco), 900); } catch { avisa('Não consegui abrir esta foto. Tente outra.'); } i.value = ''; };
  return el('div', { className: 'foto' }, im, el('label', { className: 'linha' }, 'Trocar a foto', i));
}
/* lista que arrasta: serve para os links e para a trajetoria */
function lista(arr, op) {
  const cx = el('div', { className: 'lista' });
  const pinta = () => cx.replaceChildren(...arr.map(cartao));
  function cartao(l) {
    const b = el('b'), s = el('span'), r = () => { b.textContent = limpo(l.titulo) || op.vazio; s.textContent = op.resumo(l); s.className = /^Falta/.test(s.textContent) ? 'falta' : ''; l._s?.(); }, ck = el('input', { type: 'checkbox', checked: l.on, ariaLabel: 'Mostrar na página' }), abre = el('button', { type: 'button', className: 'abre', ariaExpanded: String(abertoId === l.id) }, b, s), peg = el('button', { type: 'button', className: 'pega', ariaLabel: 'Arrastar para mudar a ordem. No teclado, use as setas.' }, PONTOS()), c = el('div', { className: 'carta item' + (l.on ? '' : ' apagado') }, peg, abre, el('label', { className: 'chave' }, ck, el('i')));
    r(); ck.onchange = () => { l.on = ck.checked; c.classList.toggle('apagado', !l.on); guarda(); };
    const dentro = () => el('div', { className: 'dentro' }, campo(op.t1, l, 'titulo', { max: op.m1 || 40, muda: r, foco: op.foco(l) }), campo(op.t2, l, 'texto', { area: 1, max: 220, foco: op.foco(l) }), op.link && campo('Texto do botão', l, 'botao', { max: 34, foco: op.foco(l) }), op.link && leva(l, r), el('div', { className: 'fim-carta' }, el('button', { type: 'button', className: 'linha apaga', textContent: 'Excluir', onclick: () => { const i = arr.indexOf(l); arr.splice(i, 1); pinta(); guarda(); avisa(op.sai, 'Desfazer', () => { arr.splice(i, 0, l); pinta(); guarda(); }); } }), el('button', { type: 'button', className: 'linha', textContent: 'Pronto', onclick: () => abre.click() })));
    if (abertoId === l.id) c.append(dentro());
    abre.onclick = () => { const era = abertoId === l.id; abertoId = era ? null : l.id; $$('.dentro', cx).forEach(x => x.remove()); $$('.abre', cx).forEach(x => x.setAttribute('aria-expanded', 'false')); if (!era) { c.append(dentro()); abre.setAttribute('aria-expanded', 'true'); mostra(op.foco(l)); } };
    peg.onkeydown = e => { const p = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!p) return; e.preventDefault(); const i = arr.indexOf(l), j = i + p; if (j < 0 || j >= arr.length) return; arr.splice(i, 1); arr.splice(j, 0, l); pinta(); guarda(); $$('.pega', cx)[j].focus(); };
    peg.onpointerdown = e => {
      if (e.button) return; e.preventDefault(); $$('.dentro', cx).forEach(x => x.remove()); abertoId = null; peg.setPointerCapture(e.pointerId);
      const cs = [...cx.children], de = cs.indexOf(c), al = c.offsetHeight + 12, y0 = e.clientY, s0 = scrollY; let para = de, ult = e.clientY, gira; c.classList.add('arrasta'); cs.forEach(x => x !== c && x.classList.add('desliza'));
      const move = () => { const dy = ult - y0 + scrollY - s0; c.style.transform = `translateY(${dy}px)`; para = Math.max(0, Math.min(cs.length - 1, de + Math.round(dy / al))); cs.forEach((x, i) => { if (x !== c) x.style.transform = i > de && i <= para ? `translateY(${-al}px)` : i < de && i >= para ? `translateY(${al}px)` : ''; }); };
      const anda = () => { const v = ult < 110 ? -9 : ult > innerHeight - 90 ? 9 : 0; if (v) { scrollBy(0, v); move(); } gira = requestAnimationFrame(anda); }; gira = requestAnimationFrame(anda);
      peg.onpointermove = m => { ult = m.clientY; move(); }; peg.onpointerup = peg.onpointercancel = () => { cancelAnimationFrame(gira); peg.onpointermove = peg.onpointerup = peg.onpointercancel = null; if (para !== de) { arr.splice(de, 1); arr.splice(para, 0, l); } pinta(); if (para !== de) guarda(); };
    };
    return c;
  }
  pinta(); cx.refaz = pinta; return cx;
}
const simples = (nome, desc, corpo, foco) => { const s = el('span', { textContent: desc() }), abre = el('button', { type: 'button', className: 'abre', ariaExpanded: 'false' }, el('b', { textContent: nome }), s), c = el('div', { className: 'carta item simples' }, abre, el('span', { className: 'seta' }, SETA())); abre.onclick = () => { const d = $(':scope>.dentro', c); if (d) { d.remove(); s.textContent = desc(); } else { c.append(el('div', { className: 'dentro' }, ...corpo())); mostra(foco); } abre.setAttribute('aria-expanded', String(!d)); }; return c; };

function monta() {
  const pf = el('button', { type: 'button', className: 'perfil', ariaExpanded: 'false' }, el('img', { src: ftSrc('capa'), alt: '' }), el('div', {}, el('b', { textContent: 'Rejane Bandeira' }), el('span', { textContent: 'Foto, frase e botão da abertura' }))), pc = el('div', { className: 'carta' }, pf);
  pf.onclick = () => { const d = $('.dentro', pc); if (d) d.remove(); else { pc.append(el('div', { className: 'dentro' }, foto('capa', '.abre'), campo('Frase', D.capa, 'frase', { area: 1, max: 110, foco: '.abre' }), campo('Texto do botão', D.capa, 'botao', { max: 34, foco: '.abre' }), leva(D.capa, () => {}))); mostra('.abre'); } pf.setAttribute('aria-expanded', String(!d)); };
  const links = lista(D.links, { t1: 'Título', t2: 'Texto que aparece ao abrir', link: 1, vazio: 'Link sem título', resumo, sai: 'Link excluído.', foco: l => `.escolhe li[data-id="${l.id}"]` });
  const marcos = () => { const L = lista(D.traj.marcos, { t1: 'Ano ou conquista', t2: 'O que aconteceu', m1: 22, vazio: 'Sem título', resumo: m => limpo(m.texto), sai: 'Conquista excluída.', foco: () => '.traj' }); return el('div', { className: 'sub' }, el('button', { type: 'button', className: 'ouro mais', textContent: '+ Adicionar conquista', onclick: () => { const m = { id: novoId(), on: true, titulo: '', texto: '' }; D.traj.marcos.push(m); abertoId = m.id; L.refaz(); $$('.item', L).pop().querySelector('.dentro input').focus(); } }), L); };
  const novo = () => { const l = { id: novoId(), on: true, titulo: '', texto: '', botao: 'Falar comigo', para: zap(D.zap) ? 'zap' : 'insta', url: '' }; D.links.unshift(l); abertoId = l.id; links.refaz(); $('.dentro input', links).focus(); guarda(); };
  $('#mesa').replaceChildren(pc, el('div', { className: 'sec' }, el('h2', { textContent: 'Seus links' }), el('span', { className: 'nota', textContent: 'Arraste para mudar a ordem' })), el('button', { type: 'button', className: 'ouro mais', textContent: '+ Adicionar link', onclick: novo }), links,
    el('details', { className: 'outras' }, el('summary', {}, el('div', {}, el('b', { textContent: 'Outras partes da página' }), el('span', { textContent: 'Frase, trajetória, palco e final' })), SETA()),
      simples('Frase de destaque', () => limpo(D.frase.texto), () => [foto('frase', '.frase img'), campo('Frase', D.frase, 'texto', { area: 1, max: 110, foco: '.frase' })], '.frase'),
      simples('Trajetória', () => `${D.traj.marcos.filter(m => m.on).length} conquistas`, () => [campo('Título', D.traj, 'titulo', { max: 40, dica: '(a última palavra fica dourada)', foco: '.traj' }), marcos()], '.traj'),
      simples('Palco', () => limpo(D.palco.titulo), () => [foto('palco', '.palco'), campo('Título', D.palco, 'titulo', { max: 44, foco: '.palco h2' }), campo('Texto', D.palco, 'texto', { area: 1, max: 260, foco: '.palco h2' }), campo('Texto do botão', D.palco, 'botao', { max: 34, foco: '.palco h2' }), leva(D.palco, () => {})], '.palco'),
      simples('Final da página', () => limpo(D.fim.titulo), () => [foto('fim', '.fecho'), campo('Frase', D.fim, 'titulo', { max: 70, foco: '.fecho h2' }), campo('Texto do botão', D.fim, 'botao', { max: 34, foco: '.fecho h2' }), leva(D.fim, () => {})], '.fecho'),
      simples('Título dos links', () => limpo(D.titulo), () => [campo('Título', D, 'titulo', { max: 44, foco: '.escolhe h2' })], '.escolhe h2')),
    el('p', { className: 'rodape', hidden: true }, el('button', { type: 'button', className: 'linha', textContent: 'Descartar mudanças', onclick: () => { const antes = copia(D); D = copia(PUB); abertoId = null; monta(); guarda(); avisa('Mudanças descartadas.', 'Desfazer', () => { D = antes; monta(); guarda(); }); } })));
  estado();
}
$('#publicar').onclick = () => { const ruim = D.links.find(l => l.on && (!limpo(l.titulo) || !destino(l))); if (ruim) { abertoId = ruim.id; monta(); $('.abre[aria-expanded=true]').scrollIntoView({ block: 'center' }); return avisa(`Falta completar: ${limpo(ruim.titulo) || 'link sem título'}.`); } PUB = copia(D); guarda(); avisa('Publicado! Na demonstração, vale só neste aparelho.'); };
$('#ver').onclick = () => { $('#previa').classList.add('aberta'); history.pushState({ v: 1 }, ''); }; $('#fecha').onclick = () => history.back(); addEventListener('popstate', () => $('#previa').classList.remove('aberta'));
$('#abrir').onclick = async () => {
  $('#abrir').disabled = true; BASE = window.PAGINA || await (await fetch('../index.html')).text(); ORIG = le(BASE); let g; try { g = JSON.parse(localStorage.getItem(CH)); } catch {}
  const ok = g && g.D && g.PUB && Array.isArray(g.D.links); D = ok ? g.D : copia(ORIG); PUB = ok ? g.PUB : copia(ORIG); $('#entrar').hidden = true; $('#painel').hidden = false; document.body.className = ''; scrollTo(0, 0); monta(); previa();
};
})();
