const $ = (s, r = document) => r.querySelector(s);
const fmt = n => String(n).padStart(2, '0');
const paper = c => `<div class="meta"><span class="num">${fmt(c.n)}</span><span class="cat">${c.cat}</span></div><h2>${c.title}</h2><p>${c.text}</p><div class="q"><span>Para refletir</span>${c.q}</div>`;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

$('#lead').textContent = `${CARDS.length} cartas, ${CARDS.length} pequenos convites para viver o fim de ano no seu ritmo.`;

// Tirar carta (sorteio sem repetir até acabar o baralho)
let bag = [], busy = false;
const card = $('#card'), face = $('#face'), btn = $('#draw');
const next = () => { if (!bag.length) bag = shuffle(CARDS.map((_, i) => i)); return CARDS[bag.pop()]; };
function draw() {
  if (busy) return; busy = true;
  const go = () => {
    face.innerHTML = paper(next()); face.scrollTop = 0;
    card.classList.add('open'); btn.textContent = 'Tirar outra carta';
    setTimeout(() => busy = false, 700);
  };
  if (card.classList.contains('open')) { card.classList.remove('open'); setTimeout(go, 550); } else go();
}
card.addEventListener('click', () => { if (!card.classList.contains('open')) draw(); });
btn.addEventListener('click', draw);

// Galeria com filtro por categoria
const dlg = $('#dlg'), letter = $('#letter');
const cats = ['Todas', ...new Set(CARDS.map(c => c.cat))];
let active = 'Todas';
function renderGrid() {
  $('#chips').innerHTML = cats.map(c => `<button class="chip${c === active ? ' on' : ''}" data-c="${c}">${c}</button>`).join('');
  $('#grid').innerHTML = CARDS.filter(c => active === 'Todas' || c.cat === active)
    .map(c => `<button class="mini" data-n="${c.n}"><span class="num">${fmt(c.n)}</span><strong>${c.title}</strong><small>${c.cat}</small></button>`).join('');
}
$('#chips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { active = b.dataset.c; renderGrid(); } });
$('#grid').addEventListener('click', e => {
  const b = e.target.closest('.mini'); if (!b) return;
  $('#dlgBody').innerHTML = paper(CARDS.find(c => c.n == b.dataset.n)); dlg.showModal();
});
$('#openLetter').addEventListener('click', () => letter.showModal());
[dlg, letter].forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }));
renderGrid();
