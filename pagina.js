(() => {
const H = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* chegada: o fio risca, a sombra sai. Nunca trava a rolagem e nunca passa de 2,4 s */
if (H.classList.contains('chega')) {
  const im = $('.abre img'), minimo = new Promise(r => setTimeout(r, 1150)), foto = im.decode ? im.decode().catch(() => {}) : Promise.resolve();
  Promise.race([Promise.all([minimo, foto]), new Promise(r => setTimeout(r, 2400))]).then(() => H.classList.remove('chega'));
}

/* uma escolha aberta por vez */
const ds = $$('details'); ds.forEach(d => d.addEventListener('toggle', () => { if (d.open) ds.forEach(o => { if (o !== d) o.open = false; }); }));

/* o Rio passa de lado enquanto a pagina desce: so deslocamento */
const rio = $('.rio'); let camadas = [], sobraRio = 0, topoRio = 0, altRio = 1;
function medeRio() { const p = $$('.pan').find(e => getComputedStyle(e).display !== 'none'); camadas = [p.children[0], p.children[1]]; sobraRio = Math.max(0, camadas[1].offsetWidth - innerWidth); topoRio = rio.getBoundingClientRect().top + scrollY; altRio = rio.offsetHeight; }
function passaRio(y) { if (y + V < topoRio || y > topoRio + altRio) return; const t = calmo ? .5 : Math.max(0, Math.min(1, ((y + V - topoRio) / (V + altRio) - .12) / .76)); camadas[1].style.transform = `translate3d(${(-sobraRio * t).toFixed(1)}px,0,0)`; camadas[0].style.transform = `translate3d(${(-sobraRio * (.09 + .82 * t)).toFixed(1)}px,0,0)`; }
new IntersectionObserver((l, o) => { if (l[0].isIntersecting) { rio.classList.add('on'); o.disconnect(); } }, { threshold: .35 }).observe(rio);

/* a frase acende palavra por palavra */
const bq = $('.frase blockquote'); bq.innerHTML = bq.textContent.trim().split(/\s+/).map(p => `<span>${p}</span>`).join(' '); const ps = $$('.frase span'); let acesas = -1;

/* o fio da trajetoria: desenhado uma vez, revelado so com deslocamento */
const fio = $('.fio'), rev = $('.revela'), den = $('.revela>div'), pt = $('.ponto'), it = $$('.fio li'); let tab = [], FH = 0, nos = [], topoFio = 0, topoBq = 0, altBq = 1, V = innerHeight;
function desenha() {
  V = innerHeight; const cel = matchMedia('(max-width:860px),(max-aspect-ratio:1/1)').matches, L = cel ? 46 : 110; FH = fio.offsetHeight; nos = it.map(l => l.offsetTop + l.querySelector('b').offsetHeight * .5);
  const X = nos.map((_, i) => i % 2 ? L * .86 : L * .14); let d = `M${L / 2} 0 C${L / 2} ${nos[0] * .6} ${X[0]} ${nos[0] * .4} ${X[0]} ${nos[0]}`;
  for (let i = 1; i < nos.length; i++) { const m = (nos[i] - nos[i - 1]) * .5; d += ` C${X[i - 1]} ${nos[i - 1] + m} ${X[i]} ${nos[i] - m} ${X[i]} ${nos[i]}`; }
  $$('.fio svg').forEach(s => { s.setAttribute('viewBox', `0 0 ${L} ${FH}`); s.style.height = FH + 'px'; s.firstElementChild.setAttribute('d', d); });
  const c = $('.fio path'), T = c.getTotalLength(), n = Math.ceil(T / 6); tab = []; for (let i = 0; i <= n; i++) { const q = c.getPointAtLength(T * i / n); tab.push([q.x, q.y]); }
  const y = scrollY; topoFio = fio.getBoundingClientRect().top + y; topoBq = bq.getBoundingClientRect().top + y; altBq = bq.offsetHeight; medeRio(); passo();
}
let aceso = -1; const foto = $('.abre picture');
function passo() {
  const y = scrollY;
  if (y < V && !calmo) foto.style.transform = `translate3d(0,${(y * .16).toFixed(1)}px,0)`;
  passaRio(y);
  const k = Math.round(Math.max(0, Math.min(1, (y + V * .82 - topoBq) / (altBq + V * .28))) * ps.length);
  if (k !== acesas) { ps.forEach((s, i) => s.classList.toggle('on', i < k)); acesas = k; }
  const fim = nos[nos.length - 1] || 0, p = calmo ? fim : Math.max(0, Math.min(fim, y + V * .62 - topoFio));
  if (topoFio < y + V * 1.3 && topoFio + FH > y - V * .3) {
    rev.style.transform = `translate3d(0,${(p - FH).toFixed(1)}px,0)`; den.style.transform = `translate3d(0,${(FH - p).toFixed(1)}px,0)`;
    let a = 0, b = tab.length - 1; while (a < b) { const m = (a + b) >> 1; tab[m][1] < p ? a = m + 1 : b = m; } pt.style.transform = `translate3d(${tab[a][0].toFixed(1)}px,${p.toFixed(1)}px,0)`;
  }
  let n = 0; while (n < nos.length && nos[n] <= p + 8) n++; if (n !== aceso) { it.forEach((l, i) => l.classList.toggle('on', i < n)); aceso = n; }
}
let ped = 0; addEventListener('scroll', () => { if (!ped) { ped = 1; requestAnimationFrame(() => { ped = 0; passo(); }); } }, { passive: true });
let W = innerWidth; addEventListener('resize', () => { if (innerWidth !== W || Math.abs(innerHeight - V) > 140) { W = innerWidth; desenha(); } });
new ResizeObserver(() => desenha()).observe(document.body);
(document.fonts ? document.fonts.ready : Promise.resolve()).then(desenha); addEventListener('load', desenha);
})();
