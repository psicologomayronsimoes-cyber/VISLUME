/* Vislume · cenas vivas
   Passos que se jogam com o dedo. Cada um tem html(s,a,c) e liga(r,s,a,c).
   s = passo, a = respostas guardadas, r = raiz da tela, c = apoio (relógio, som, luz, seguir).
   Regra de reforço: toda resposta acende a luz igual. Nenhuma opção brilha mais que outra. */
window.Som = (() => {
  let ac = null, liga = false; const N = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3, 784, 880];
  const nota = (f, t = 0, d = .8, v = .07, tipo = 'sine') => { if (!liga || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t; o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .015); g.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d + .05); };
  const papel = (d = .22, v = .05) => { if (!liga || !ac) return; const n = ac.sampleRate * d | 0, b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n); const o = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); o.buffer = b; f.type = 'bandpass'; f.frequency.value = 2400; g.gain.value = v; o.connect(f).connect(g).connect(ac.destination); o.start(); };
  const S = { chega: () => { nota(660, 0, .25, .05); nota(880, .07, .35, .05); }, envia: () => { nota(520, 0, .2, .05); nota(780, .06, .3, .05); }, papel: () => papel(), toque: () => nota(392, 0, .18, .04, 'triangle'), solta: () => { papel(.5, .07); [0, 2, 4, 5].forEach((n, i) => nota(N[n], i * .11, 1.2, .06)); }, grave: () => { nota(98, 0, .5, .09, 'triangle'); nota(104, .04, .5, .05, 'triangle'); }, fim: () => [0, 2, 4, 7].forEach((n, i) => nota(N[n], i * .05, 2.4, .05)) };
  return {
    ajusta(v) { liga = !!v; if (v) try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch { liga = false; } }, get on() { return liga; }, toca: k => S[k]?.(),
    degrau: n => { nota(N[n % 10], 0, 1.1, .07); nota(N[n % 10] * 2, 0, .6, .02, 'triangle'); }, melodia: l => l.slice(-14).forEach((n, i) => nota(N[n % 10], i * .19, 1.3, .06)),
    treme: p => { if (liga) try { navigator.vibrate?.(p); } catch {} }
  };
})();

window.VIVA = (() => {
  const { esc } = U, $ = (r, q) => r.querySelector(q), $$ = (r, q) => [...r.querySelectorAll(q)], calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, lim = (v, a, b) => Math.max(a, Math.min(b, v));
  const go = (v, t, x = '') => `<button type="button" class="go" data-v="${v}"${x}>${t}</button>`, alt = (v, t) => `<button type="button" class="alt" data-v="${v}">${t}</button>`, tx = (v, t) => `<button type="button" class="txt" data-v="${v}">${t}</button>`;
  const fundo = (img, k = '') => `<div class="fundoV ${k}" style="background-image:url(img/${img}.webp)"></div>`;
  const TEM = new Set(['vime', 'eco', 'brasa', 'orvalho', 'desvio', 'torre', 'lume', 'compasso', 'nevoa', 'rajada']);

  /* ── celular de papel ── */
  const quemE = s => s.com || 'bruno', NM = k => (VS.GENTE[k] || [''])[0].split(',')[0], pares = (x, com) => x == null ? [] : typeof x === 'string' ? [[com, x]] : Array.isArray(x[0]) ? x : [x];
  const bolha = (q, t, nome) => `<div class="bl ${q === 'eu' ? 'eu' : ''}">${nome && q !== 'eu' ? `<b class="qm" style="color:${(VS.GENTE[q] || [])[1] || '#F9DDA0'}">${NM(q)}</b>` : ''}${esc(t)}</div>`;
  /* cada linha pode ser só o texto ou [quem, texto]; quem vazio é o narrador */
  const linha = (x, s) => { const [q, t] = typeof x === 'string' ? [quemE(s), x] : x; return q ? bolha(q, t, s.grupo || s.nomes) : `<p class="nt">${esc(t)}</p>`; };
  const foneH = s => `<div class="fone"><div class="cel"><div class="celtopo"><span class="hora">${s.hora}</span><span class="rost">${Arte.figura(Arte.GENTE[quemE(s)], false)}</span><div><b>${esc(s.grupo || NM(quemE(s)))}</b><small class="st">${s.grupo ? esc(s.sub || 'grupo') : 'online'}</small></div></div><div class="msgs" aria-live="polite">${(s.antes || []).map(x => linha(x, s)).join('')}</div></div><div class="verso"><span></span></div></div>`;
  const rostoH = s => `<div class="pessoa" data-q="${quemE(s)}">${Arte.figura(Arte.GENTE[quemE(s)], false)}<div class="msgs solto" aria-live="polite">${(s.antes || []).map(x => linha(x, s)).join('')}</div></div>`;
  const lugarH = s => s.so ? `${fundo(s.img)}<div class="msgs solto soV" aria-live="polite">${(s.antes || []).map(x => linha(['', x], s)).join('')}</div>` : s.rosto ? fundo(s.img) + rostoH(s) : fundo(s.img, 'turvo') + foneH(s);
  const fone = (r, c, s) => {
    const cara = s.rosto || s.so, f = $(r, cara ? '.pessoa,.soV' : '.fone'), m = $(r, '.msgs'), st = $(r, '.st'), pad = s.grupo ? s.sub || 'grupo' : 'online', desce = () => m.scrollTo({ top: 1e5, behavior: calmo ? 'auto' : 'smooth' });
    const poe = h => { m.insertAdjacentHTML('beforeend', h); if (cara) while (m.children.length > 4) m.firstElementChild.remove(); else desce(); return m.lastElementChild; };
    const vira = q => { const P = $(r, '.pessoa'); if (P && P.dataset.q !== q && Arte.GENTE[q]) { P.dataset.q = q; P.firstElementChild.outerHTML = Arte.figura(Arte.GENTE[q], false); P.firstElementChild.classList.add('chega'); } };
    (cara ? r : f).addEventListener('click', e => e.target.closest('[data-v]') || c.T.corre());
    return {
      f, poe, desce, vira,
      async dele(t, ms, q = quemE(s)) { if (cara) { vira(q); await c.T.espera(500); poe(linha([q, t], s)); Som.toca('chega'); return c.T.espera(lim(t.length * 48, 1500, 3600)); } if (st) st.textContent = s.grupo ? NM(q) + ' digitando…' : 'digitando…'; const d = poe('<div class="bl dig" aria-hidden="true"><i></i><i></i><i></i></div>'); await c.T.espera(ms || lim(t.length * 34, 700, 1900)); d.remove(); if (st) st.textContent = pad; poe(linha([q, t], s)); Som.toca('chega'); Som.treme(18); await c.T.espera(420); },
      async meu(t) { if (cara) { poe(bolha('eu', t)); Som.toca('envia'); return c.T.espera(900); } const b = poe('<div class="bl eu esc"></div>'); if (calmo) b.textContent = t; else for (let i = 1; i <= t.length; i++) { b.textContent = t.slice(0, i); if (i % 12 === 0) desce(); await c.T.espera(26); } b.classList.remove('esc'); Som.toca('envia'); await c.T.espera(500); },
      async nota(t, ms = 900) { poe(`<p class="nt">${esc(t)}</p>`); await c.T.espera(ms); }
    };
  };
  /* uma voz invade a tela; sai com um toque */
  const invade = (r, c, q, t) => new Promise(ok => {
    const M = VS.MODOS[q], lado = ['eco', 'torre', 'brasa'].includes(q) ? 'd' : 'e'; const nova = !c.S.vistos[q] && Object.keys(c.S.vistos).length < 3; c.S.vistos[q] ||= Date.now(); c.salva();
    const e = document.createElement('button'); e.type = 'button'; e.className = 'invade ' + lado; e.style.setProperty('--c', M.cor); e.innerHTML = `<img src="img/${q}-r.webp" alt=""><span class="fala"><b>${M.nome} <i>· ${M.leigo}</i></b>${esc(t)}${nova ? `<small class="dentro">${VS.dentro}</small>` : ''}<small>Toque para seguir</small></span>`; r.append(e); Som.toca('grave'); Som.treme(30); e.focus({ preventScroll: true });
    e.onclick = ev => { ev.stopPropagation(); if (e.classList.contains('vai')) return; e.classList.add('vai'); Som.toca('papel'); c.T.em(() => { e.remove(); ok(); }, calmo ? 0 : 320); };
  });

  /* ── espelho com três fitas ── */
  const CF = [['#8A2E55', '#C92F61', '#F08CAB'], ['#02596C', '#0B7189', '#78BFC0'], ['#472F63', '#6A4891', '#C6A6CF'], ['#9C5312', '#E08A2C', '#F9D29A']], YF = [315, 500, 685, 870], DF = [42, -36, 36, -34], NF = 4;
  const fita = i => { const [e, m, l] = CF[i], y = YF[i], d = DF[i]; return `<g class="fita" data-f="${i}"><g class="l"><path d="M20 ${y - d}C130 ${y - d + 30} 230 ${y - 26} 340 ${y - 20}L340 ${y + 36}C230 ${y + 32} 130 ${y - d + 94} 20 ${y - d + 62}Z" fill="${m}"/><path d="M20 ${y - d}C130 ${y - d + 30} 230 ${y - 26} 340 ${y - 20}L340 ${y - 6}C230 ${y - 10} 130 ${y - d + 48} 20 ${y - d + 17}Z" fill="${l}" opacity=".55"/></g><g class="d"><path d="M654 ${y + d}C544 ${y + d - 30} 444 ${y - 14} 336 ${y - 20}L336 ${y + 36}C444 ${y + 44} 544 ${y + d + 34} 654 ${y + d + 62}Z" fill="${e}"/><path d="M654 ${y + d}C544 ${y + d - 30} 444 ${y - 14} 336 ${y - 20}L336 ${y - 7}C444 ${y} 544 ${y + d - 15} 654 ${y + d + 16}Z" fill="${l}" opacity=".4"/></g><g class="n"><path d="M337 ${y + 8}C300 ${y - 78} 226 ${y - 66} 224 ${y - 6}C232 ${y + 46} 300 ${y + 42} 337 ${y + 8}Z" fill="${m}"/><path d="M337 ${y + 8}C374 ${y - 78} 448 ${y - 66} 450 ${y - 6}C442 ${y + 46} 374 ${y + 42} 337 ${y + 8}Z" fill="${e}"/><path d="M330 ${y + 12}C300 ${y + 60} 292 ${y + 96} 272 ${y + 122}L316 ${y + 112}C322 ${y + 80} 336 ${y + 50} 344 ${y + 16}Z" fill="${e}"/><path d="M344 ${y + 12}C374 ${y + 56} 384 ${y + 88} 408 ${y + 110}L362 ${y + 116}C356 ${y + 80} 340 ${y + 50} 332 ${y + 16}Z" fill="${m}"/><ellipse cx="337" cy="${y + 6}" rx="30" ry="34" fill="${l}"/><ellipse cx="342" cy="${y + 10}" rx="22" ry="26" fill="${m}"/></g></g>`; };
  const espelho = (soltas, fig = '') => `<div class="esp" style="--l:${soltas / NF}"><img src="img/espelho.webp" alt=""><div class="claro"></div>${fig ? `<div class="reflexo">${fig}</div>` : ''}<svg viewBox="0 0 674 1200" aria-hidden="true"><defs><filter id="sf" x="-20%" y="-60%" width="140%" height="260%"><feDropShadow dx="0" dy="9" stdDeviation="9" flood-color="#020818" flood-opacity=".75"/></filter></defs>${CF.map((_, i) => i < soltas ? '' : fita(i)).join('')}</svg></div>`;

  /* corpo de papel */
  const ZN = [['Cabeça', 100, 30], ['Mandíbula', 100, 55], ['Garganta', 100, 74], ['Ombros', 62, 93], ['Ombros', 138, 93], ['Peito', 100, 114], ['Estômago', 100, 150], ['Barriga', 100, 184], ['Mãos', 36, 200], ['Mãos', 164, 200], ['Pernas', 78, 252], ['Pernas', 122, 252]];
  const CP = 'M88 58C86 74 78 78 66 82C50 87 44 98 42 114L29 194C26 210 40 213 44 201L58 130L62 180L58 286L95 286L100 206L105 286L142 286L138 180L142 130L156 201C160 213 174 210 171 194L158 114C156 98 150 87 134 82C122 78 114 74 112 58Z';

  /* torta */
  const CT = ['#78BFC0', '#7FA3DC', '#C6A6CF', '#88B2A0', '#F7AF2B', '#2B4A70'], CV = ['#78BFC0', '#7FA3DC', '#C6A6CF', '#88B2A0', '#E98A6A', '#F7AF2B'], arco = (a, b, R) => { const p = (t, r = R) => `${(r * Math.sin(t * 6.28318)).toFixed(2)} ${(-r * Math.cos(t * 6.28318)).toFixed(2)}`; return b - a > .9995 ? `M0 ${-R}A${R} ${R} 0 1 1 -.01 ${-R}Z` : `M0 0L${p(a)}A${R} ${R} 0 ${b - a > .5 ? 1 : 0} 1 ${p(b)}Z`; };
  const volta = (e, svg) => { const b = svg.getBoundingClientRect(), t = Math.atan2(e.clientX - b.left - b.width / 2, -(e.clientY - b.top - b.height / 2)) / 6.28318; return t < 0 ? t + 1 : t; };

  /* ── cartão na frente da tela: uma instrução por vez, com o gesto desenhado ── */
  const MAO = '<path d="M-7 5C-7-5 7-5 7 5V25C9 20 18 20 19 27C21 22 30 23 31 30C33 27 41 28 41 36V50C41 64 32 72 18 72H10C0 72-6 68-11 60L-22 42C-26 35-17 30-12 36L-7 42Z" fill="#F6F1E7" stroke="#0B1E3B" stroke-width="3" stroke-linejoin="round" transform="scale(.78)"/>';
  const GX = {
    luz: `<rect x="20" y="8" width="180" height="92" rx="18" fill="#050F24"/><g class="g-vai"><circle cx="70" cy="46" r="36" fill="#F7AF2B" opacity=".28"/><circle cx="70" cy="46" r="25" fill="#F9DDA0" opacity=".5"/><g transform="translate(70 50)">${MAO}</g></g>`,
    lado: `<defs><linearGradient id="gfo">${['#6FC79A', '#F2C84B', '#C92F45'].map((c, i) => `<stop offset="${i * 50}%" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect x="22" y="22" width="176" height="18" rx="9" fill="url(#gfo)"/><g class="g-vai"><circle cx="70" cy="31" r="17" fill="#F6F1E7"/><g transform="translate(70 34)">${MAO}</g></g>`,
    fita: `<g class="g-desce"><path d="M34 34C74 46 146 22 186 34V58C146 46 74 70 34 58Z" fill="#C92F61"/><path d="M34 34C74 46 146 22 186 34V41C146 29 74 53 34 41Z" fill="#F08CAB" opacity=".6"/><g transform="translate(108 48)">${MAO}</g></g>`,
    gira: `<circle cx="96" cy="46" r="34" fill="none" stroke="#0B1E3B" stroke-width="15"/><path d="M96 12A34 34 0 0 1 130 46" fill="none" stroke="#F7AF2B" stroke-width="15"/><g class="g-gira"><circle cx="130" cy="46" r="10" fill="#F6F1E7"/></g><g class="g-segue"><g transform="translate(130 49)">${MAO}</g></g>`,
    segura: `<g class="g-pulsa"><circle cx="100" cy="46" r="40" fill="#F7AF2B" opacity=".25"/><circle cx="100" cy="46" r="26" fill="#F7AF2B" opacity=".55"/></g><g transform="translate(100 48)">${MAO}</g>`,
    cima: `<rect x="52" y="34" width="116" height="80" rx="20" fill="#6B529A"/><g class="g-sobe"><rect x="52" y="34" width="116" height="80" rx="20" fill="#3A86A0"/><g transform="translate(104 66)">${MAO}</g></g>`,
    baixa: `<circle cx="110" cy="34" r="27" fill="#F9DDA0"/><g class="g-baixa"><rect x="62" y="2" width="96" height="66" rx="16" fill="#3A86A0"/><g transform="translate(106 40)">${MAO}</g></g>`,
    carta: `<g class="g-lados"><path d="M78 14H132A10 10 0 0 1 142 24V96A10 10 0 0 1 132 106H78A10 10 0 0 1 68 96V24A10 10 0 0 1 78 14Z" fill="#E6DCC8"/><g transform="translate(104 58)">${MAO}</g></g><path d="M34 46L18 60L34 74M186 46L202 60L186 74" fill="none" stroke="#F9DDA0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`
  };
  const gesto = g => `<svg class="gst" viewBox="0 0 220 124" aria-hidden="true">${GX[g]}</svg>`;
  const recorte = (img, o) => { const w = 232, h = 150, B = w / (Math.max(.1, o.r) * 2.3), Y = B * 1200 / 674; return `<div class="alvoV" style="background-image:url(img/${img}.webp);background-size:${B | 0}px ${Y | 0}px;background-position:${-lim(o.x * B - w / 2, 0, B - w) | 0}px ${-lim(o.y * Y - h / 2, 0, Y - h) | 0}px"></div>`; };
  const cartao = (r, c, o) => new Promise(ok => {
    const e = document.createElement('div'); e.className = 'cartaoV ' + (o.k || ''); e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true');
    e.innerHTML = `<div class="cx">${o.fig || ''}${o.g ? gesto(o.g) : ''}${o.n ? `<small class="nn">${esc(o.n)}</small>` : ''}<h2 tabindex="-1">${esc(o.tit)}</h2>${o.txt ? `<p>${esc(o.txt)}</p>` : ''}${go('cartao:0', esc(o.bt || 'Entendi'))}${o.b2 ? tx('cartao:1', esc(o.b2)) : ''}</div>`;
    r.querySelector(':scope>.cartaoV')?.remove(); r.append(e); r.classList.add('temC'); $(e, 'h2').focus({ preventScroll: true });
    c.em({ cartao(i) { if (e.classList.contains('vai')) return; e.classList.add('vai'); Som.toca('papel'); c.T.em(() => { e.remove(); r.classList.remove('temC'); ok(+i); }, calmo ? 0 : 230); } });
  });

  /* régua de força: a cor conta a força (verde, amarelo, vermelho) e o número aparece sempre */
  const CORF = ['#9DB4C9', '#6FC79A', '#6FC79A', '#8FCB78', '#DDD05A', '#F2C84B', '#F5B83D', '#F2953B', '#E4603F', '#D8473F', '#C92F45'], TXF = i => i > 7 ? '#fff' : '#0B1E3B';
  const regua = (id, rot, v, min = 1, nm = [min ? 'fraco' : 'passou', 'médio', 'forte']) => `<div class="forca" data-f="${id}" data-min="${min}" role="slider" tabindex="0" aria-label="${rot}" aria-valuemin="${min}" aria-valuemax="10" aria-valuenow="${v}" aria-valuetext="${v} de 10" style="--p:${(v - min) / (10 - min)};--cf:${CORF[v]};--tf:${TXF(v)}"><div class="tri"><b>${v}</b></div><div class="ft" aria-hidden="true">${nm.map(x => `<span>${x}</span>`).join('')}</div></div>`;
  const poeRegua = (e, v) => { const m = +e.dataset.min; e.style.setProperty('--p', (v - m) / (10 - m)); e.style.setProperty('--cf', CORF[v]); e.style.setProperty('--tf', TXF(v)); e.setAttribute('aria-valuenow', v); e.setAttribute('aria-valuetext', v + ' de 10'); $(e, 'b').textContent = v; };
  const ligaRegua = (e, c, muda) => { const m = +e.dataset.min, t = $(e, '.tri'); let on = false; const v = () => +e.getAttribute('aria-valuenow'), poe = n => { n = lim(n, m, 10); if (n === v()) return; poeRegua(e, n); Som.degrau(n - 1); Som.treme(8); muda(n); }, de = ev => { const b = t.getBoundingClientRect(); poe(Math.round(m + lim((ev.clientX - b.left - 24) / (b.width - 48), 0, 1) * (10 - m))); };
    c.T.on(e, 'pointerdown', ev => { ev.preventDefault(); on = true; e.focus({ preventScroll: true }); de(ev); }); c.T.on(window, 'pointermove', ev => on && de(ev)); ['pointerup', 'pointercancel'].forEach(n => c.T.on(window, n, () => on = false)); c.T.on(e, 'keydown', ev => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[ev.key]; if (d) { ev.preventDefault(); poe(v() + d); } }); };

  const ROT = s => ({ emo: 'culpa', para: 'Mensagem para o Bruno, ainda não enviada', sim: 'Mandar', q1: 'Dá vontade de mandar isto', q: 'Mandar ou esperar?', foi: 'Você mandou. A culpa baixou na hora.', troca: 'Mandar não é errado. É uma troca.', sem: 'Ela subiu, parou e foi baixando com o tempo, sem nenhuma mensagem.', ...s.rot });

  const X = {
    /* ── abertura ── */
    abre: {
      html: s => `<div class="fundoV liso"></div>${espelho(0)}<div class="legV"><h1 tabindex="-1">${esc(s.tit)}</h1><p>${esc(s.txt)}</p></div>`,
      liga(r, s, a, c) { c.pe(`<div class="dois">${go('som:1', 'Com som')}${alt('som:0', 'Sem som')}</div>`); c.em({ som(v) { c.S.cfg.som = +v; Som.ajusta(+v); c.liga(); Som.toca('solta'); c.segue(); } }); }
    },

    /* ── lanterna: uma busca por vez, com cartão antes e depois ── */
    lanterna: {
      html: s => `<div class="quarto"><img src="img/${s.img}.webp" alt=""><canvas aria-hidden="true"></canvas>${[...s.itens, s.fim].map((o, i) => `<button type="button" class="ponto" data-v="ponto:${i}" aria-label="${esc(o.n)}" hidden></button>`).join('')}</div><button type="button" class="pilV" data-v="pista" hidden></button>`,
      liga(r, s, a, c) {
        const K = [...s.itens, s.fim], N = K.length; if (!a.v || a.v.length >= N) a.v = [];
        const Q = $(r, '.quarto'), cv = $(r, 'canvas'), g = cv.getContext('2d'), im = $(r, '.quarto img'), pil = $(r, '.pilV'), B = $$(r, '.ponto'); let W, H, iw, ih, ox, R, L = null, alvo = -1, ajuda = 0, pul = 0, perto = 0, dono = 0, toque = false, mostra = 0, ok = null, tj = 0;
        const P = o => [ox + o.x * iw, o.y * ih], mede = () => { W = Q.clientWidth; H = Q.clientHeight; const e = Math.min(Math.max(W / 674, H / 1200), W / 674 * 1.1); iw = 674 * e; ih = 1200 * e; ox = (W - iw) / 2; R = 104; const d = Math.min(2, devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); im.style.cssText = `width:${iw}px;height:${ih}px;left:${ox}px`; B.forEach((b, i) => { const [x, y] = P(K[i]); b.style.left = x + 'px'; b.style.top = y + 'px'; }); };
        const fura = (x, y, r, f = 1) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(0,0,0,${f})`); q.addColorStop(.55, `rgba(0,0,0,${f * .82})`); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
        const pinta = () => { g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(3,9,24,.95)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'destination-out'; a.v.forEach(i => { const [x, y] = P(K[i]); fura(x, y, K[i].r * iw * 1.4, .7); }); if (mostra) { const [x, y] = P(K[alvo]); fura(x, y, R * (.8 + mostra * .5), 1); } if (ajuda) { const [x, y] = P(K[alvo]); fura(x, y, 44 + pul * 20, .9); } if (L) { fura(L[0], L[1], R, 1); g.globalCompositeOperation = 'source-over'; const q = g.createRadialGradient(L[0], L[1], 0, L[0], L[1], R); q.addColorStop(0, `rgba(247,175,43,${.14 + perto * .2})`); q.addColorStop(1, 'rgba(247,175,43,0)'); g.fillStyle = q; g.beginPath(); g.arc(L[0], L[1], R, 0, 7); g.fill(); } };
        const acha = () => { if (!ok) return; const f = ok, [x, y] = P(K[alvo]), b = Q.getBoundingClientRect(); ok = null; clearTimeout(tj); ajuda = 0; pil.hidden = true; B[alvo].hidden = true; B[alvo].classList.remove('pulsa'); L = null; toque = false; c.premia({ x: b.left + x, y: b.top + y }); mostra = .01; const t0 = performance.now(), cresce = t => { mostra = lim((t - t0) / 420, .01, 1); pinta(); if (mostra < 1) requestAnimationFrame(cresce); }; calmo ? (mostra = 1, pinta()) : requestAnimationFrame(cresce); c.T.em(f, calmo ? 300 : 900); };
        const olha = (x, y) => { L = [x, y]; if (ok) { const o = K[alvo], [px, py] = P(o), d = Math.hypot(px - x, py - y); perto = lim(1 - d / (W * .7), 0, 1); const em = d < Math.max(40, o.r * iw * .72); if (em && !dono) { dono = 1; c.T.em(() => dono && acha(), 260); } else if (!em) dono = 0; } pinta(); };
        const pos = e => { const b = Q.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top - (e.pointerType === 'touch' ? 26 : 0)]; };
        c.T.on(Q, 'pointerdown', e => { if (!ok) return; toque = true; olha(...pos(e)); }); c.T.on(Q, 'pointermove', e => { if (ok && (toque || e.pointerType === 'mouse')) { toque = true; olha(...pos(e)); } }); c.T.on(window, 'resize', () => { mede(); pinta(); });
        const pista = (o, i, bt) => cartao(r, c, { fig: recorte(s.img, o), n: `${i + 1} de ${N}`, tit: o.pede, txt: o.pista, bt });
        const procura = i => new Promise(f => { alvo = i; mostra = 0; dono = 0; ajuda = 0; perto = 0; ok = f; B.forEach((b, k) => b.hidden = k !== i); pil.hidden = false; pil.innerHTML = `<b>${esc(K[i].pede)}</b><small>${esc(s.onde || 'Passe o dedo no quarto')}</small>`; pinta(); const chama = () => { if (!ok) return; ajuda = 1; B[alvo].classList.add('pulsa'); $(pil, 'small').textContent = 'Olhe onde está piscando'; }; tj = c.T.em(chama, 9000); });
        c.em({ ponto() { acha(); }, pista: () => ok && pista(K[alvo], alvo, 'Continuar procurando') });
        const anda = t => { const k = t / 1000; if (ok && !toque && !calmo) { L = [W * (.5 + .26 * Math.sin(k * 1.1)), H * (.42 + .1 * Math.sin(k * 1.9))]; pinta(); } if (ajuda) { pul = .5 + .5 * Math.sin(k * 5); pinta(); } c.T.quadro(anda); };
        mede(); pinta(); c.T.quadro(anda);
        (async () => { for (let i = a.v.length; i < N; i++) { const o = K[i]; if (i === N - 1) { Som.toca('chega'); Som.treme([40, 60, 40]); } await pista(o, i, 'Procurar'); if (calmo) L = [W / 2, H * .4]; await procura(i); await cartao(r, c, { k: 'achou', fig: recorte(s.img, o), tit: o.ach, txt: o.txt, bt: o.bt || 'Continuar' }); a.v.push(i); mostra = 0; c.salva(); pinta(); await c.T.espera(260); } c.segue(); })();
      }
    },

    /* ── conversa que chega ── */
    chat: {
      html: s => lugarH(s),
      async liga(r, s, a, c) {
        const f = fone(r, c, s), fim = () => c.pe(go('vai', s.bt)), mostra = q => VS.MODOS[q] ? 0 : 1; c.em({ vai: () => c.segue() });
        if (a.fim) { const l = s.msgs.filter(([q]) => mostra(q)); (s.rosto || s.so ? l.slice(-3) : l).forEach(x => f.poe(linha(x, s))); const u = l.filter(([q]) => VS.GENTE[q]).at(-1); if (u && s.rosto) f.vira(u[0]); return fim(); }
        await c.T.espera(500); for (const [q, t] of s.msgs) { if (VS.MODOS[q]) await invade(r, c, q, t); else if (!q) await f.nota(t, lim(t.length * 46, 1400, 3400)); else if (q === 'eu') await f.meu(t); else await f.dele(t, 0, q); } a.fim = 1; c.salva(); fim();
      }
    },

    /* ── pensamentos: parados, como mensagens para tocar ── */
    bolhas: {
      html: (s, a) => `${fundo(s.img, 'turvo')}<div class="legT"><h2 tabindex="-1">${esc(s.q)}</h2><p class="sub">Toque para marcar. Pode ser mais de um.</p></div><div class="recV">${s.ops.map((o, i) => `<button type="button" class="rec" data-v="pega:${i}" aria-pressed="${(a.s || []).includes(i)}" style="--n:${i}"><i></i>${esc(o)}</button>`).join('')}</div>`,
      liga(r, s, a, c) {
        a.s ||= []; const C = $(r, '.recV'), meu = () => (a.own || '').trim();
        const pe = () => c.pe(`${go('vai', 'Pronto', a.s.length || meu() ? '' : ' disabled')}${tx('outro', meu() ? 'Mudar o que escrevi' : 'Foi outro pensamento')}`);
        const poeMeu = () => { $(C, '.meu')?.remove(); if (meu()) C.insertAdjacentHTML('beforeend', `<button type="button" class="rec meu" data-v="outro" aria-pressed="true"><i></i>${esc(meu())}</button>`); };
        const todos = () => [...a.s.map(i => s.ops[i]), ...meu() ? [meu()] : []];
        c.em({ pega(i, b) { i = +i; const j = a.s.indexOf(i); if (j < 0) { a.s.push(i); c.premia(b); } else { a.s.splice(j, 1); Som.toca('toque'); } b.setAttribute('aria-pressed', j < 0); c.salva(); pe(); },
          outro() { c.folha(`<h2 tabindex="-1">Como ele veio?</h2><textarea id="vo" maxlength="200" aria-label="Seu pensamento" placeholder="A frase, do jeito que passou">${esc(a.own || '')}</textarea>${go('ownok', 'Guardar')}`); $(document, '#vo')?.focus(); }, ownok() { a.own = $(document, '#vo').value; c.salva(); c.fecha(); if (meu()) c.premia(); poeMeu(); pe(); },
          vai() { const l = todos(); if (l.length < 2) { a.main = 0; return c.segue(); } $(r, '.legT h2').textContent = 'Qual pesa mais?'; $(r, '.legT .sub').textContent = 'Toque em um só.'; C.classList.add('foco'); C.innerHTML = l.map((t, i) => `<button type="button" class="rec" data-v="pesa:${i}" aria-pressed="false" style="--n:${i}"><i></i>${esc(t)}</button>`).join(''); c.pe(''); }, pesa(i, b) { a.main = +i; b.setAttribute('aria-pressed', true); c.premia(b); c.T.em(() => c.segue(), 750); } });
        poeMeu(); pe();
      }
    },

    /* ── emoção no corpo: escolher, tocar no lugar e arrastar para dizer a força ── */
    corpo: {
      html: (s, a, c) => { const [m, l] = Arte.opcoes.manto[c.S.perfil.av.manto] || Arte.opcoes.manto[0]; return `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1"></h2><p class="sub gui"></p><div class="emos"></div></div><div class="corpoV"><svg viewBox="-22 0 244 294" role="img" aria-label="Corpo de papel"><defs><filter id="cp" x="-30%" y="-10%" width="160%" height="130%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#020818" flood-opacity=".6"/></filter><clipPath id="cm"><path d="M100 0H200V294H100C92 200 108 120 100 0Z"/></clipPath></defs><g filter="url(#cp)"><path d="${CP}" fill="${m}"/><ellipse cx="100" cy="36" rx="23" ry="28" fill="${m}"/></g><g clip-path="url(#cm)" opacity=".34"><path d="${CP}" fill="${l}"/><ellipse cx="100" cy="36" rx="23" ry="28" fill="${l}"/></g><g class="brasas"></g></svg></div>`; },
      liga(r, s, a, c) {
        a.e ||= []; a.c ||= []; a.p ||= []; const K = Object.keys(VS.EMOCOES), svg = $(r, 'svg'), G = $(r, '.brasas'), E = $(r, '.emos'), H = $(r, '.legT h2'), gui = $(r, '.gui'), nm = k => VS.EMOCOES[k][0], SEM = 'Não percebo no corpo'; let et = 'emo', p = null, mais = 0, ant = false, D = null;
        const nomes = q => q.l.length ? [...new Set(q.l.map(z => z[0]))] : [SEM], sinc = () => { a.e = a.p.map(q => ({ k: q.k, i: q.i, z: nomes(q) })); a.c = [...new Set(a.p.flatMap(nomes))]; if (a.c.length > 1) a.c = a.c.filter(z => z !== SEM); c.salva(); };
        const bolinha = (x, y, i, R = 15) => `<circle cx="${x}" cy="${y}" r="${R * 1.36}" fill="${CORF[i]}" opacity=".25"/><circle cx="${x}" cy="${y}" r="${R}" fill="${CORF[i]}" stroke="#0B1E3B" stroke-width="1.5"/><text x="${x}" y="${y + R * .36}" text-anchor="middle" font-size="${R * 1.05}" font-weight="700" fill="${TXF(i)}">${i}</text>`;
        const rot = (x, y, d, l, tam = 11.5) => l.map((n, j) => `<text x="${x}" y="${y + 4 + (j - (l.length - 1) / 2) * tam * 1.05}" text-anchor="${d > 0 ? 'start' : d < 0 ? 'end' : 'middle'}" font-size="${tam}" font-weight="700" fill="#F6F1E7" stroke="#0B1E3B" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke">${n}</text>`).join('');
        /* o rótulo fica do lado livre; nas mãos e nas pernas, embaixo */
        const lados = L => { let v = 1; const S = [...L].sort((m, n) => m.y - n.y); S.forEach(q => { q.d = q.x < 50 || q.x > 150 || q.y > 230 ? 0 : q.x > 105 ? 1 : q.x < 95 ? -1 : (v = -v); }); S.forEach(q => { if (q.x > 95 && q.x < 105 && q.d) { const o = S.find(o => Math.abs(o.d) && (o.x < 95 || o.x > 105) && Math.abs(o.y - q.y) < 26); if (o) q.d = o.x < 95 ? 1 : -1; } }); return S; };
        const tem = z => p.l.some(q => q[0] === z[0] && q[1] === z[1]);
        const desenha = () => {
          if (et === 'onde') { const L = lados(ZN.filter(tem).map(([n, x, y]) => ({ n, x, y }))); G.innerHTML = ZN.map(z => tem(z) ? `<circle cx="${z[1]}" cy="${z[2]}" r="16" fill="#F7AF2B" opacity=".3"/><circle cx="${z[1]}" cy="${z[2]}" r="11" fill="#F7AF2B" stroke="#0B1E3B" stroke-width="1.5"/><path d="M${z[1] - 4.6} ${z[2] + .4}l3.4 3.6l6-7.4" fill="none" stroke="#0B1E3B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` : `<circle class="lugar" cx="${z[1]}" cy="${z[2]}" r="7.5" fill="#F9DDA0" opacity=".5"/>`).join('') + L.map(q => rot(q.x + q.d * 15, q.y + (q.d ? 0 : 23), q.d, [q.n])).join(''); }
          else if (et === 'quanto') G.innerHTML = p.l.map(z => bolinha(z[1], z[2], p.i)).join('');
          else { const g = new Map(); a.p.forEach(q => q.l.forEach(z => { const k = z.join(); g.set(k, g.get(k) || { x: z[1], y: z[2], e: [] }); g.get(k).e.push(q); })); const L = lados([...g.values()]), R = L.length > 4 ? 10.5 : 13.5; let o = ''; L.forEach(q => { const m = q.e.length, w = 2 * R + 1; q.e.forEach((u, j) => o += bolinha(q.x + (j - (m - 1) / 2) * w, q.y, u.i, R)); }); G.innerHTML = o + L.map(q => rot(q.x + q.d * (q.e.length * (R + .5) + 4), q.y + (q.d ? 0 : R + 9 + (q.e.length - 1) * 5.5), q.d, q.e.map(u => nm(u.k)), 11)).join(''); }
        };
        const emos = () => { const l = mais ? K : [...s.prim, ...a.p.map(p => p.k).filter(k => !s.prim.includes(k))]; E.innerHTML = l.map(k => { const u = a.p.find(p => p.k === k); return `<button type="button" class="emo" data-v="emo:${k}" ${u ? `data-u style="--cf:${CORF[u.i]};--tf:${TXF(u.i)}"` : ''}>${nm(k)}${u ? ` <b>${u.i}</b>` : ''}</button>`; }).join('') + (mais ? '' : '<button type="button" class="emo" data-v="mais">Outras</button>'); };
        const peOnde = () => c.pe(p.l.length ? go('forca', p.l.length > 1 ? `Pronto, ${p.l.length} lugares` : 'Pronto') : tx('semc', SEM) + tx('outra', 'Escolher outra emoção'));
        const tela = e => { et = e; r.classList.toggle('mira', e !== 'emo'); E.hidden = e !== 'emo';
          if (e === 'emo') { p = null; mais = 0; emos(); H.textContent = a.p.length ? 'Sente mais alguma coisa?' : 'O que você sente?'; gui.textContent = a.p.length ? 'Toque em outra ou siga em frente.' : 'Toque em uma emoção.'; c.pe(a.p.length ? go('vai', 'É só isso') : ''); }
          if (e === 'onde') { H.textContent = nm(p.k) + ': onde você sente?'; gui.textContent = 'Toque nos lugares. Pode ser mais de um.'; peOnde(); }
          if (e === 'quanto') { H.textContent = nm(p.k) + ': qual é a força?'; gui.textContent = p.l.length > 1 ? 'Um número só, para todos os lugares.' : 'Arraste para o lado. Direita aumenta, esquerda diminui.'; c.pe(`${regua('f', 'Força: ' + nm(p.k), p.i)}<div class="dois">${alt('lugares', 'Mudar lugares')}${go('ok', 'Guardar')}</div>${ant ? tx('tira', 'Tirar esta emoção') : ''}`); ligaRegua($(document, '#pev .forca'), c, v => { p.i = v; desenha(); }); }
          r.style.setProperty('--leg', $(r, '.legT').offsetHeight + 'px'); desenha(); };
        const forca = i => { i = lim(i, 1, 10); if (i === p.i) return; p.i = i; poeRegua($(document, '#pev .forca'), i); Som.degrau(i - 1); Som.treme(8); desenha(); };
        const aviso = async () => { if (a.viu) return; a.viu = 1; c.salva(); await cartao(r, c, { g: 'lado', tit: 'Qual é a força?', txt: 'Arraste para a direita para aumentar. Para a esquerda, diminui.' }); };
        const pt = e => { const b = svg.getBoundingClientRect(), q = Math.min(b.width / 244, b.height / 294); return [(e.clientX - b.left - (b.width - 244 * q) / 2) / q - 22, (e.clientY - b.top - (b.height - 294 * q) / 2) / q]; }, zona = ([x, y]) => ZN.reduce((m, n) => Math.hypot(n[1] - x, n[2] - y) < Math.hypot(m[1] - x, m[2] - y) ? n : m);
        const abre = k => { const u = a.p.find(q => q.k === k); Som.toca('toque'); ant = !!u; p = u ? { ...u, l: [...u.l] } : { k, i: 2, l: [] }; tela(u ? 'quanto' : 'onde'); };
        c.em({ emo(k) { if (!a.p.some(q => q.k === k) && a.p.length >= 4) return c.aviso('Até quatro. Toque em uma delas para tirar.'); abre(k); }, mais() { mais = 1; emos(); r.style.setProperty('--leg', $(r, '.legT').offsetHeight + 'px'); }, outra: () => tela('emo'), forca() { tela('quanto'); aviso(); }, lugares: () => tela('onde'),
          semc() { p.l = []; tela('quanto'); aviso(); }, tira() { a.p = a.p.filter(q => q.k !== p.k); sinc(); Som.toca('papel'); tela('emo'); }, ok(b) { const j = a.p.findIndex(q => q.k === p.k); j < 0 ? a.p.push(p) : a.p[j] = p; sinc(); c.premia(b); tela('emo'); }, vai: () => c.segue() });
        c.T.on(svg, 'pointerdown', e => { e.preventDefault(); const q = pt(e); if (et === 'emo') { const u = a.p.find(o => o.l.some(z => Math.hypot(z[1] - q[0], z[2] - q[1]) < 20)); return u ? abre(u.k) : c.aviso('Toque primeiro em uma emoção'); } if (et === 'onde') { const z = zona(q), j = p.l.findIndex(o => o[0] === z[0] && o[1] === z[1]); if (j < 0) { p.l.push(z); Som.degrau(p.l.length); Som.treme(14); } else { p.l.splice(j, 1); Som.toca('toque'); } peOnde(); return desenha(); } D = { x: e.clientX, i: p.i }; });
        c.T.on(window, 'pointermove', e => { if (!D || et !== 'quanto') return; const d = e.clientX - D.x; if (Math.abs(d) > 9) D.mov = 1; if (D.mov) forca(D.i + Math.round(d / 17)); }); ['pointerup', 'pointercancel'].forEach(n => c.T.on(window, n, () => D = null));
        tela('emo');
      }
    },

    /* ── soltar uma fita do espelho ── */
    no: {
      html: (s, a, c) => `<div class="fundoV liso"></div>${espelho(s.n - 1 + (a.ok ? 1 : 0), s.fim ? Arte.figura(c.S.perfil.av) : '')}${a.ok ? '' : '<p class="pilV"><b>Arraste a fita para tirar</b></p>'}`,
      liga(r, s, a, c) {
        const E = $(r, '.esp'), F = $(r, `.fita[data-f="${s.n - 1}"]`), luzes = `<div class="cam4" role="img" aria-label="${s.n} de 4 fitas soltas">${[1, 2, 3, 4].map(i => `<i class="${i <= s.n ? 'on' : ''}"></i>`).join('')}</div>`;
        const fim = async () => { $(r, '.pilV')?.remove(); c.pe(''); if (s.fim) { r.classList.add('aceso'); await c.T.espera(a.fv ? 0 : 2400); a.fv = 1; c.salva(); } const v = await cartao(r, c, s.fim ? { k: 'achou', fig: `<div class="figC">${Arte.figura(c.S.perfil.av)}</div>`, tit: s.tit, txt: s.casos[c.kDe(s.de)] || '', bt: 'Continuar' } : { k: 'achou', fig: luzes, tit: s.tit, txt: s.txt, bt: `Ir para a cena ${s.n + 1}`, b2: 'Parar por aqui' }); if (v) { c.A.i++; c.sai(); } else c.segue(); };
        if (a.ok) { r.classList.toggle('aceso', !!s.fim); return void fim(); }
        c.em({ puxa: () => solta() }); F.classList.add('viva'); c.pe(tx('puxa', 'Tirar sem arrastar')); let x0 = null, y0 = 0, foi = false;
        const solta = () => { if (foi) return; foi = true; a.ok = 1; c.pe(''); F.style.transform = ''; F.classList.remove('viva'); F.classList.add('solta'); E.style.setProperty('--l', s.n / NF); Som.toca('solta'); Som.treme([20, 40, 60]); c.premia(F.querySelector('.n')); c.salva(); c.T.em(() => { F.remove(); if (s.fim) Som.toca('fim'); fim(); }, calmo ? 100 : 1100); };
        c.T.on(F, 'pointerdown', e => { x0 = e.clientX; y0 = e.clientY; }); c.T.on(window, 'pointermove', e => { if (x0 === null || foi) return; const d = Math.hypot(e.clientX - x0, e.clientY - y0); F.style.transform = `translate(${(e.clientX - x0) * .8}px,${(e.clientY - y0) * .8}px)`; if (d > 74) solta(); }); c.T.on(window, 'pointerup', () => { if (x0 !== null && !foi) F.style.transform = ''; x0 = null; });
      }
    },

    /* ── responder e ver aonde leva ── */
    conversa: {
      html: s => lugarH(s),
      liga(r, s, a, c) {
        a.vis ||= []; const m = $(r, '.msgs'), base = m.innerHTML, f = fone(r, c, s), op = k => s.ops.find(o => o.k === k);
        const menu = () => { r.classList.remove('jogando'); c.pe(`<div class="opsV"><h2 tabindex="-1">${esc(s.q)}</h2>${s.ops.map(o => `<button type="button" class="op" data-v="faz:${o.k}">${esc(o.bt)}${a.k === o.k ? '<small>Sua escolha</small>' : a.vis.includes(o.k) ? '<small>Você já viu este caminho</small>' : ''}</button>`).join('')}${a.k ? go('vai', 'Seguir com a minha escolha') : ''}</div>`); };
        const cena = async k => {
          const o = op(k); a.k ||= k; if (!a.vis.includes(k)) { a.vis.push(k); c.premia(); } c.salva(); c.pe(''); r.classList.add('jogando'); await c.T.espera(300);
          if (o.vira) { const F = $(r, '.fone'); F.classList.add('virado'); Som.toca('papel'); await c.T.espera(1100); for (let i = 1; i < 4; i++) { F.classList.remove('zum'); void F.offsetWidth; F.classList.add('zum'); $(F, '.verso span').textContent = i + (i > 1 ? ' chamadas perdidas' : ' chamada perdida'); Som.toca('grave'); Som.treme([60, 40, 60]); await c.T.espera(900); } }
          else { if (o.msg) await f.meu(o.msg); if (o.acao) await f.nota(o.acao, 1500); for (const [q, t] of pares(o.resp, quemE(s))) await (q ? f.dele(t, 0, q) : f.nota(t, 1500)); }
          await c.T.espera(o.vira ? 100 : 500); if (o.vira || s.rosto) { c.leg(o.agora); } else await f.nota(o.agora); c.pe(go('depois:' + k, 'Ver o que vem depois'));
        };
        const depois = async k => {
          const o = op(k), D = document.createElement('div'); D.className = 'depois'; D.innerHTML = fundo(o.img || s.img); r.append(D); Som.toca('papel'); c.leg(''); c.pe('');
          await cartao(r, c, { n: o.hora, tit: o.tit, txt: o.depois, bt: 'Continuar' }); if (o.voz && TEM.has(o.voz[0])) await invade(r, c, ...o.voz);
          const falta = a.vis.length < s.ops.length; D.insertAdjacentHTML('beforeend', `<p class="pilV"><b>${falta ? 'Quer ver outro caminho?' : 'Você viu todos os caminhos'}</b><small>Nenhum deles é o certo</small></p>`);
          c.pe(`${falta ? alt('volta', 'Voltar e ver outro caminho') : ''}${k !== a.k ? tx('troca:' + k, 'Trocar: esta é a minha escolha') : ''}${go('vai', a.vis.length > 1 ? 'Seguir com a minha escolha' : 'Seguir')}`);
        };
        c.em({ faz: k => cena(k), depois, volta() { $(r, '.depois')?.remove(); m.innerHTML = base; if (s.rosto) f.vira(quemE(s)); $(r, '.fone')?.classList.remove('virado', 'zum'); Som.toca('papel'); menu(); }, troca(k, b) { a.k = k; c.salva(); b.remove(); c.aviso('Escolha registrada'); }, vai: () => c.segue() }); menu();
      }
    },

    /* ── acender quem falou ── */
    quem: {
      html: (s, a) => `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1">${esc(s.q)}</h2><p class="sub">Toque em um ou mais.</p></div><div class="coro">${s.ops.map(k => `<button type="button" class="ator" data-v="luz:${k}" aria-pressed="${(a.s || []).includes(k)}" style="--c:${VS.MODOS[k].cor}"><img src="img/${k}-r.webp" alt=""><b>${VS.MODOS[k].nome}</b></button>`).join('')}</div><p class="eco" aria-live="polite"></p>`,
      liga(r, s, a, c) { a.s ||= []; const pe = () => c.pe(go('vai', a.s.length ? 'Pronto' : 'Nenhum destes')); c.em({ luz(k, b) { const i = a.s.indexOf(k), M = VS.MODOS[k]; if (i < 0) { a.s.push(k); c.S.vistos[k] ||= Date.now(); c.premia(b); $(r, '.eco').innerHTML = `<b style="color:${M.cor}">${M.nome}, ${M.leigo}</b><br>"${esc(M.falas[0])}"`; } else { a.s.splice(i, 1); Som.toca('toque'); $(r, '.eco').textContent = ''; } b.setAttribute('aria-pressed', i < 0); c.salva(); pe(); }, vai: () => c.segue() }); pe(); }
    },

    /* ── dividir a responsabilidade: uma pergunta por vez, a torta se corta sozinha ── */
    torta: {
      html: () => `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1"></h2><p class="sub gui"></p></div><div class="tortW"><div class="tortaV"></div><div class="ingr" aria-live="polite"></div></div>`,
      liga(r, s, a, c) {
        a.fase ||= 0; a.p ||= []; const Q = $(r, '.tortaV'), H = $(r, '.legT h2'), I = $(r, '.ingr'), gui = $(r, '.gui'), n = s.partes.length, V = s.voto, NT = V ? n : n + 1, CT = V ? CV : ['#78BFC0', '#7FA3DC', '#C6A6CF', '#88B2A0', '#F7AF2B'], nome = i => i < n ? s.partes[i] : s.voce, PESO = ['Nada', 'Um pouco', 'Bastante', 'Muito']; let on = false, svg = null, vis = [];
        const roda = (id, dentro, rot = '', num) => `<figure><svg id="${id}" viewBox="-120 -120 240 240" role="img" aria-label="${rot || 'Torta de responsabilidade'}">${dentro}</svg>${rot ? `<figcaption>${rot}<b>${num}%${V ? '' : ' seu'}</b></figcaption>` : ''}</figure>`;
        const corta = w => { const T = w.reduce((x, y) => x + (y || 0), 0); let o = 0; return `<circle r="108" fill="#12305A" stroke="rgba(189,204,222,.45)" stroke-width="3" stroke-dasharray="7 9"/>` + (T ? w.map((x, i) => { if (!x) return ''; const p = o, q = o += x / T; return `<path d="${arco(p, q, 108)}" fill="${CT[i]}" stroke="#0B1E3B" stroke-width="3"/>${i === n && q - p > .07 ? `<text x="${(66 * Math.sin((p + q) * 3.14159)).toFixed(1)}" y="${(-66 * Math.cos((p + q) * 3.14159) + 6).toFixed(1)}" text-anchor="middle" font-size="20" font-weight="700" fill="#0B1E3B">Você</text>` : ''}`; }).join('') : ''); };
        const lista = () => `<ul class="fatV">${a.p.map((x, i) => x == null ? '' : `<li class="${x ? '' : 'zero'}"><i style="background:${CT[i]}"></i>${esc(nome(i))}</li>`).join('')}</ul>`;
        const frase = v => v === 0 ? 'Nada disso é meu.' : v <= 35 ? 'Uma parte pequena é minha.' : v < 65 ? 'Mais ou menos metade é minha.' : v < 100 ? 'A maior parte é minha.' : 'É tudo responsabilidade minha.';
        const zero = () => { const v = a.q0 ?? 50; H.textContent = s.q0; gui.textContent = 'Gire o botão claro. 0% é nada, 100% é tudo.'; const m = `<circle r="104" fill="#16365E"/><path d="${arco(0, v / 100, 104)}" fill="#F7AF2B"/><circle r="66" fill="#0B1E3B"/><text y="13" text-anchor="middle" font-size="40" font-weight="700" fill="#F6F1E7">${v}%</text><circle cx="${(85 * Math.sin(v / 100 * 6.28318)).toFixed(1)}" cy="${(-85 * Math.cos(v / 100 * 6.28318)).toFixed(1)}" r="17" fill="#F6F1E7" stroke="#0B1E3B" stroke-width="4"/>`; if (svg) svg.innerHTML = m; else { Q.innerHTML = roda('tz', m); svg = $(Q, 'svg'); I.innerHTML = `<p class="fraseV"></p><label class="so">Quanto você sente que é responsabilidade sua, de 0 a 100<input type="range" min="0" max="100" step="5" value="${v}"></label>`; } $(I, '.fraseV').textContent = frase(v); };
        /* as fatias se ajeitam aos poucos quando entra um peso novo */
        const anima = w => { const de = [...vis], t0 = performance.now(), N = NT; vis = w.slice(); const S = $(Q, '#tp'); if (calmo) return S.innerHTML = corta(w); const q = t => { const k = lim((t - t0) / 420, 0, 1), e = 1 - Math.pow(1 - k, 3); if (!S.isConnected) return; S.innerHTML = corta(Array.from({ length: N }, (_, i) => (de[i] || 0) + ((w[i] || 0) - (de[i] || 0)) * e)); if (k < 1) requestAnimationFrame(q); }; requestAnimationFrame(q); };
        const pergunta = i => { H.textContent = s.perg[i]; gui.textContent = `${i + 1} de ${NT} · ${s.gq || 'Quanto isso pesou no problema?'}`; vis = a.p.slice(); if (!$(Q, '#tp')) Q.innerHTML = roda('tp', corta(vis)); I.innerHTML = lista(); c.pe(`<div class="pesos">${PESO.map((x, j) => `<button type="button" data-v="peso:${j}"><i aria-hidden="true">${[1, 2, 3].map(k => `<u class="${k <= j ? 'on' : ''}"></u>`).join('')}</i>${x}</button>`).join('')}</div>`); };
        const fimV = () => { r.classList.add('res'); const T = a.p.some(x => x), mx = Math.max(...a.p), M = s.partes.map((x, i) => i === n - 1 ? 'o que importa para você' : x[0].toLowerCase() + x.slice(1)).filter((_, i) => a.p[i] === mx), me = a.p.at(-1), jn = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' e ' + l.at(-1) : l[0]; H.textContent = T ? 'É assim que está hoje' : 'Nada pesou'; gui.textContent = ''; Q.innerHTML = roda('tp', corta(a.p)); I.innerHTML = `<p class="fraseV">${!T ? 'Dá para levar essa pergunta para a sessão.' : `${M.length > 3 ? 'Muitas coisas pesam igual.' : `Hoje pesa mais: ${esc(jn(M))}.`} ${me === mx ? M.length > 1 ? s.bem : '' : me ? s.meio : s.falta}`}</p>${lista()}`; c.pe(go('vai', 'Continuar') + tx('refaz', 'Responder de novo')); };
        const fim = () => { if (V) return fimV(); r.classList.add('res'); const v = Math.round(a.w[n]), d = v - a.q0, T = a.p.some(x => x); H.textContent = 'Olhe a diferença'; gui.textContent = ''; Q.innerHTML = `<div class="duas">${roda('t1', `<circle r="108" fill="#2B4A70"/><path d="${arco(0, a.q0 / 100, 108)}" fill="#F7AF2B"/>`, 'O que você sentia', a.q0)}${roda('t2', corta(a.p), 'Olhando tudo', v)}</div>`; I.innerHTML = `<p class="fraseV">${!T ? 'Para você, nada disso pesou. Dá para falar sobre isso na sessão.' : d < -4 ? `Parecia que ${a.q0}% era seu. Olhando tudo, a sua parte fica em ${v}%.` : d > 4 ? `Olhando tudo, a sua parte ficou maior: ${v}%. Vale conversar sobre isso na sessão.` : `A sua parte ficou perto do que você já sentia: ${v}%.`}</p>${lista()}`; c.pe(go('vai', 'Continuar') + tx('refaz', 'Responder de novo')); };
        const segue = () => { const i = a.p.length; if (i >= NT) { const T = a.p.reduce((x, y) => x + y, 0); a.w = a.p.map(x => T ? x / T * 100 : 0); a.fase = 2; a.f = 1; c.salva(); fim(); } else pergunta(i); };
        const move = e => { let v = Math.round(volta(e, svg) * 20) * 5, u = a.q0 ?? 50; if (u > 75 && v < 25) v = 100; else if (u < 25 && v > 75) v = 0; if (v !== a.q0) { a.q0 = v; Som.toca('toque'); zero(); } }; let trava = false;
        c.T.on(Q, 'pointerdown', e => { if (a.fase || !e.target.closest('svg')) return; e.preventDefault(); on = true; move(e); }); c.T.on(window, 'pointermove', e => on && move(e)); ['pointerup', 'pointercancel'].forEach(k => c.T.on(window, k, () => { if (on) c.salva(); on = false; })); c.T.on(I, 'input', e => { if (e.target.type === 'range') { a.q0 = +e.target.value; zero(); } });
        c.em({ async corta() { a.q0 ??= 50; a.fase = 1; c.premia(svg); Som.toca('papel'); c.pe(''); c.salva(); await cartao(r, c, s.av2); segue(); },
          peso(j, b) { if (trava) return; trava = true; const i = a.p.length; a.p.push(+j); c.salva(); b.classList.add('on'); c.premia(b); if (+j) Som.toca('papel'); const w = a.p.slice(); a.p.length = i; vis = a.p.slice(); a.p = w; anima(w); I.innerHTML = lista(); c.T.em(() => { trava = false; segue(); }, calmo ? 200 : 800); },
          refaz() { r.classList.remove('res'); a.p = []; a.fase = 1; a.f = 0; Q.innerHTML = ''; segue(); }, vai: () => c.segue() });
        if (V && !a.fase) a.fase = 1; if (a.fase === 2) fim(); else if (a.fase) segue(); else { zero(); c.pe(go('corta', 'É isso que eu sinto')); }
      }
    },

    /* ── montar e mandar a mensagem ── */
    mensagem: {
      html: s => fundo(s.img, 'turvo') + foneH(s),
      liga(r, s, a, c) {
        a.p ||= []; const f = fone(r, c, s), junta = () => s.partes.map((p, i) => a.p[i] == null ? '' : p[1][a.p[i]]).filter(Boolean).join(' ');
        const pe = () => c.pe(`<div class="opsV"><h2 tabindex="-1">${esc(s.q)}</h2><div class="compor"><p>${esc(a.txt || 'Sua mensagem…')}</p><button type="button" class="env" data-v="manda" aria-label="Enviar" ${(a.txt || '').trim() ? '' : 'disabled'}><svg viewBox="0 0 24 24"><path d="M4 12L20 4L14 20L11 13Z" fill="currentColor"/></svg></button></div>${s.partes.map((p, i) => `<div class="imas"><small>${esc(p[0])}</small>${p[1].map((x, j) => `<button type="button" class="ima" data-v="ima:${i}:${j}" aria-pressed="${a.p[i] === j}">${esc(x)}</button>`).join('')}</div>`).join('')}${tx('edita', 'Escrever do meu jeito')}</div>`);
        const manda = async () => { c.pe(''); r.classList.add('jogando'); await f.meu(a.txt.trim()); c.premia(); await c.T.espera(700); await f.dele(s.resp, 2600); if (s.voz) await invade(r, c, ...s.voz); a.env = 1; c.salva(); c.pe(go('vai', 'Continuar')); };
        c.em({ ima(i, j, b) { i = +i; j = +j; a.p[i] = a.p[i] === j ? null : j; a.txt = junta(); Som.toca('papel'); c.salva(); pe(); }, edita() { c.folha(`<h2 tabindex="-1">Do seu jeito</h2><textarea id="vm" maxlength="280" aria-label="Sua mensagem">${esc(a.txt || '')}</textarea>${go('edok', 'Usar esta')}`); $(document, '#vm')?.focus(); }, edok() { a.txt = $(document, '#vm').value.trim(); c.salva(); c.fecha(); pe(); }, manda, vai: () => c.segue(), refaz() { a.env = 0; r.classList.remove('jogando'); $(r, '.msgs').innerHTML = s.antes.map(x => linha(x, s)).join(''); pe(); } });
        if (a.env) { f.poe(bolha('eu', a.txt)); f.poe(linha(s.resp, s)); r.classList.add('jogando'); c.pe(go('vai', 'Continuar') + tx('refaz', 'Montar outra')); } else pe();
      }
    },

    /* ── mandar ou esperar: ver a culpa mudar de tamanho com o tempo ── */
    esperar: {
      html: s => `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1"></h2><p class="sub gui"></p></div><div class="espW"><div class="graf"><b>Tamanho da ${ROT(s).emo}</b><svg viewBox="0 0 340 190" role="img" aria-label="Gráfico: a ${ROT(s).emo} ao longo do tempo"></svg></div><div class="rascV"></div></div>`,
      liga(r, s, a, c) {
        a.i ||= 0; a.m ||= []; const O = ROT(s), N = s.rasc.length, P = [...s.rasc.map(x => [x[0], x[1]]), s.fim], H = $(r, '.legT h2'), gui = $(r, '.gui'), S = $(r, '.graf svg'), Z = $(r, '.rascV'); let sai = false, x0 = null, dx = 0;
        const X = i => 34 + i * 272 / N, Y = v => 158 - v * 13.6, ponto = (x, y, v, u) => `<circle cx="${x}" cy="${y}" r="${u ? 15 : 9}" fill="${CORF[v]}" stroke="#0B1E3B" stroke-width="2.5"/>${u ? `<circle class="on" cx="${x}" cy="${y}" r="15" fill="none" stroke="${CORF[v]}" stroke-width="3"/>` : ''}`;
        const graf = (k, corte) => { const pts = P.slice(0, k + 1).map(([, v], i) => [X(i), Y(v), v]); S.innerHTML = `<path d="M20 10V166H330" fill="none" stroke="rgba(189,204,222,.5)" stroke-width="2.5" stroke-linecap="round"/><text x="28" y="18" font-size="13" fill="#BDCCDE">muita</text><text x="28" y="160" font-size="13" fill="#BDCCDE">pouca</text>${P.map(([h], i) => `<text x="${X(i)}" y="185" text-anchor="middle" font-size="13" fill="${i === k ? '#F9DDA0' : '#BDCCDE'}" font-weight="${i === k ? 700 : 400}">${h}</text>`).join('')}<path d="M${pts.map(p => p[0] + ' ' + p[1]).join('L')}" fill="none" stroke="#F9DDA0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${corte ? `<path d="M${pts.at(-1)[0]} ${pts.at(-1)[1]}L${pts.at(-1)[0] + 24} ${Y(1)}" stroke="#F9DDA0" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"/>` : ''}${pts.map((p, i) => ponto(...p, !corte && i === k)).join('')}${corte ? ponto(pts.at(-1)[0] + 24, Y(1), 1, 1) : ''}`; };
        const vez = () => { sai = false; r.classList.remove('foi'); if (a.i >= N) return fim(); const [h, , m] = s.rasc[a.i]; H.textContent = a.i ? 'E agora?' : O.q1; gui.textContent = `São ${h.replace(':', 'h')}. ${O.q}`; graf(a.i); Z.innerHTML = `<div class="rasc"><small>${esc(O.para)}</small><p>${esc(m)}</p><span class="sim">${O.sim}</span><span class="nao">Esperar</span></div><small class="cont">${a.i + 1} de ${N}</small>`; c.pe(`<div class="dois">${alt('espera', 'Esperar')}${alt('manda', O.sim)}</div>`); };
        const fim = () => { a.fim = 1; c.salva(); graf(N); H.textContent = a.m.length ? 'E se você esperasse?' : `Você esperou, e a ${O.emo} baixou`; gui.textContent = O.sem; Z.innerHTML = `<div class="notaV"><p>${esc(s.apr)}</p><small>${esc(s.real)}</small></div>`; c.pe(go('vai', 'Continuar')); };
        const espera = () => { if (sai || a.i >= N) return; sai = true; const C = $(Z, '.rasc'); C.style.transform = ''; C.classList.add('esq'); Som.toca('papel'); c.premia(C); c.pe(''); a.i++; c.salva(); c.T.em(vez, calmo ? 60 : 620); };
        const manda = () => { if (sai || a.i >= N) return; sai = true; const i = a.i; if (!a.m.includes(i)) a.m.push(i); c.salva(); const C = $(Z, '.rasc'); c.premia(C); Som.toca('envia'); r.classList.add('foi'); graf(i, 1); H.textContent = O.foi; gui.textContent = 'E teve um preço:'; Z.innerHTML = `<div class="notaV preco"><p>${esc(s.rasc[i][3])}</p><small>${O.troca}</small></div>`; c.pe(`<div class="dois">${alt('volta', 'Ver se eu esperasse')}${alt('vai', 'Seguir assim')}</div>`); };
        c.em({ espera, manda, volta: vez, vai: () => c.segue() });
        c.T.on(Z, 'pointerdown', e => { if (!sai && e.target.closest('.rasc')) { x0 = e.clientX; dx = 0; } }); c.T.on(window, 'pointermove', e => { if (x0 === null || sai) return; dx = e.clientX - x0; const C = $(Z, '.rasc'); C.style.transition = 'none'; C.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`; C.style.setProperty('--s', lim(dx / 80, 0, 1)); C.style.setProperty('--n', lim(-dx / 80, 0, 1)); }); ['pointerup', 'pointercancel'].forEach(n => c.T.on(window, n, () => { if (x0 === null) return; x0 = null; const C = $(Z, '.rasc'); if (!C || sai) return; C.style.transition = ''; if (dx > 82) manda(); else if (dx < -82) espera(); else { C.style.transform = ''; C.style.setProperty('--s', 0); C.style.setProperty('--n', 0); } }));
        a.fim ? fim() : vez();
      }
    },

    /* ── o que a escolha deu e o que custou ── */
    pesar: {
      html: (s, a, c) => { const o = s.casos[c.kDe(s.de)] || s.casos.a; return `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1">${esc(o.nome)}</h2><p class="sub gui">Toque nas duas cartas.</p></div><div class="viraV">${[['deu', 'O que isso te deu'], ['custou', 'O que isso te custou']].map(([k, n]) => `<button type="button" class="vira ${k}" data-v="abre:${k}" aria-pressed="${!!a[k]}"><span class="fr"><b>${n}</b><small>Toque para ver</small></span><span class="ve"><small>${n}</small>${esc(o[k])}</span></button>`).join('')}</div>`; },
      liga(r, s, a, c) {
        const pe = () => { const ok = a.deu && a.custou; if (ok) $(r, '.gui').textContent = 'Não existe resposta certa.'; c.pe(ok ? `<div class="opsV"><h2 tabindex="-1">${esc(s.q)}</h2><div class="quatro">${s.ops.map((o, i) => `<button type="button" class="alt" data-v="vale:${i}" aria-pressed="${a.k === i}">${esc(o[0])}</button>`).join('')}</div></div>` : ''); };
        c.em({ abre(k, b) { if (!a[k]) { a[k] = 1; c.premia(b); Som.toca('papel'); c.salva(); } b.setAttribute('aria-pressed', true); pe(); }, async vale(i, b) { a.k = +i; b.setAttribute('aria-pressed', true); c.premia(b); c.salva(); await c.T.espera(350); await cartao(r, c, { k: 'achou', n: s.ops[i][0], tit: s.ops[i][1], txt: s.ops[i][2], bt: 'Continuar' }); c.segue(); } }); pe();
      }
    },

    /* ── a semana de quem joga: o que pesa e do que precisa ── */
    bateria: {
      html: () => `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1"></h2><p class="sub gui"></p></div><div class="batV" aria-hidden="true"><div class="bat">${'<i></i>'.repeat(6)}</div></div><div class="recV sem"></div>`,
      liga(r, s, a, c) {
        a.x ||= []; a.y ||= []; a.f ||= 0; const H = $(r, '.legT h2'), gui = $(r, '.gui'), B = $$(r, '.bat i'), Z = $(r, '.recV'), L = () => a.f ? s.precisa : s.pesa, M = () => a.f ? a.y : a.x, ox = () => (a[a.f ? 'oy' : 'ox'] || '').trim();
        const nivel = () => lim(6 - Math.min(5, a.x.length + ((a.ox || '').trim() ? 1 : 0)) + (a.f ? a.y.length + ((a.oy || '').trim() ? 1 : 0) : 0), 1, 6), bat = () => { const n = nivel(); $(r, '.bat').style.setProperty('--c', n > 4 ? '#6FC79A' : n > 2 ? '#F2C84B' : '#E4603F'); B.forEach((b, i) => b.classList.toggle('on', i < n)); };
        const pinta = () => { H.textContent = a.f ? s.q2 : s.q1; gui.textContent = a.f ? 'Escolha o que cabe nesta semana.' : 'O que já passou e o que ainda vem. Toque em cada um.'; Z.innerHTML = L().map((o, i) => `<button type="button" class="rec" data-v="poe:${i}" aria-pressed="${M().includes(i)}"><i></i>${esc(o)}</button>`).join('') + `<button type="button" class="rec" data-v="outro" aria-pressed="${!!ox()}"><i></i>${esc(ox() || 'Outra coisa')}</button>`; bat(); pe(); };
        const pe = () => c.pe(go('vai', M().length || ox() ? 'Pronto' : a.f ? 'Ainda não sei' : 'Nada pesou') + (a.f ? tx('antesB', 'Mudar o que pesou') : ''));
        c.em({ poe(i, b) { i = +i; const l = M(), j = l.indexOf(i); if (j < 0) { l.push(i); c.premia(b); Som.degrau(a.f ? 2 + l.length : 7 - l.length); } else { l.splice(j, 1); Som.toca('toque'); } b.setAttribute('aria-pressed', j < 0); bat(); c.salva(); pe(); }, outro() { c.folha(`<h2 tabindex="-1">${a.f ? 'Do que você precisa?' : 'O que mais pesou?'}</h2><textarea id="vb" maxlength="120" aria-label="Sua resposta">${esc(ox())}</textarea>${go('obok', 'Guardar')}`); $(document, '#vb')?.focus(); }, obok() { a[a.f ? 'oy' : 'ox'] = $(document, '#vb').value.trim(); c.salva(); c.fecha(); if (ox()) c.premia(); pinta(); }, antesB() { a.f = 0; pinta(); }, async vai() { if (a.f) return c.segue(); const n = a.x.length + (ox() ? 1 : 0); a.f = 1; c.salva(); c.pe(''); await cartao(r, c, { ...s.meio, tit: s.meio.tits[Math.min(n, 3)], txt: n ? s.meio.txt : s.meio.leve }); pinta(); } }); pinta();
      }
    },

    /* ── autocompaixão: dizer a um amigo e depois a si ── */
    compaixao: {
      html: (s, a, c) => `<div class="fundoV liso"></div><div class="pessoa am">${Arte.figura(Arte.GENTE[s.amigo], false)}<div class="msgs solto" aria-live="polite">${bolha('bruno', s.falas[c.kDe(s.de)] || s.falas.a)}</div></div><div class="paraMim" hidden><div class="figC g">${Arte.figura(c.S.perfil.av)}</div><p class="dita"></p><p class="sub leia">Leia devagar, em voz alta ou só em pensamento.</p></div>`,
      liga(r, s, a, c) {
        const m = $(r, '.msgs'), eu = $(r, '.paraMim'), dita = $(r, '.dita');
        const menu = () => c.pe(`<div class="opsV"><h2 tabindex="-1">${esc(s.q)}</h2>${s.ops.map((o, i) => `<button type="button" class="op" data-v="diz:${i}">${esc(o)}</button>`).join('')}${tx('minha', 'Dizer do meu jeito')}</div>`);
        const fala = async t => { a.t = t; c.salva(); c.premia(); c.pe(''); m.insertAdjacentHTML('beforeend', bolha('eu', t)); Som.toca('envia'); await c.T.espera(1100); m.insertAdjacentHTML('beforeend', bolha('bruno', s.volta)); Som.toca('chega'); await c.T.espera(1300); await cartao(r, c, s.vira); mim(); };
        const mim = () => { a.f = 1; c.salva(); $(r, '.pessoa').hidden = true; eu.hidden = false; dita.textContent = a.t; if (a.dito) { r.classList.add('dito'); return como(); } c.pe(go('digo', 'Dizer para mim')); };
        const como = () => c.pe(`<div class="opsV"><h2 tabindex="-1">${esc(s.q2)}</h2><div class="quatro">${s.como.map((o, i) => `<button type="button" class="alt" data-v="foi:${i}" aria-pressed="${a.k === i}">${esc(o[0])}</button>`).join('')}</div></div>`);
        c.em({ diz: i => fala(s.ops[+i]), minha() { c.folha(`<h2 tabindex="-1">O que você diria?</h2><textarea id="vc" maxlength="160" aria-label="O que você diria">${esc(a.t || '')}</textarea>${go('cok', 'Dizer')}`); $(document, '#vc')?.focus(); }, cok() { const t = $(document, '#vc').value.trim(); if (!t) return c.aviso('Escreva uma frase curta'); c.fecha(); fala(t); }, async digo(b) { a.dito = 1; c.salva(); r.classList.add('dito'); c.premia(b); Som.toca('fim'); Som.treme([30, 60, 90]); c.pe(''); await c.T.espera(2600); como(); }, async foi(i, b) { a.k = +i; b.setAttribute('aria-pressed', true); c.premia(b); c.salva(); await c.T.espera(350); await cartao(r, c, { k: 'achou', tit: s.como[i][1], txt: s.fecho, bt: 'Continuar' }); c.segue(); } });
        a.f ? mim() : menu();
      }
    },

    /* ── levantar as folhas ── */
    folhas: {
      html: () => `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1"></h2></div><div class="pilhaV"></div>`,
      liga(r, s, a, c) {
        a.f ||= 0; const H = $(r, '.legT h2'), Q = $(r, '.pilhaV'), L = [null, s.regras, s.crencas], val = n => { const k = a['k' + (n + 1)], l = L[n]; return k == null ? '' : k < l.length ? l[k] : k === l.length ? a['o' + (n + 1)] || '' : 'Ainda não sei'; };
        const ops = n => `<div class="fops">${[...L[n], 'Outra', 'Ainda não sei'].map((o, i) => `<button type="button" data-v="esc:${n}:${i}" aria-pressed="${a['k' + (n + 1)] === i}">${esc(o)}</button>`).join('')}</div>`;
        const pinta = () => { const f = a.f; H.textContent = ['Levante a folha', 'O que está por baixo?', 'E lá no fundo?', 'As três camadas'][f];
          Q.innerHTML = f === 3 ? `<div class="tres"><div class="cam c1"><h3>Pensamento</h3><p>${esc(c.pens)}</p></div><div class="cam c2"><h3>Regra</h3><p>${esc(val(1))}</p></div><div class="cam c3"><h3>Crença central</h3><p>${esc(val(2))}</p></div></div>` : [2, 1, 0].filter(n => n >= f).map(n => `<div class="fol f${n}${n === f ? ' topoF' : ''}" style="--d:${n - f}">${n ? `<h3>${n === 1 ? 'A regra' : 'A crença central'}</h3><p class="mini">${n === 1 ? 'Uma exigência que você segue, às vezes sem notar.' : 'Uma ideia antiga sobre você ou os outros.'}</p>${n === f ? ops(n) : ''}` : `<h3>O pensamento</h3><p class="grande">${esc(c.pens)}</p>`}</div>`).join('');
          c.pe(f === 0 ? tx('sobe', 'Levantar') : f === 3 ? go('vai', 'Continuar') + tx('refaz', 'Mudar') : ''); };
        let vai = false; const sobe = () => { if (vai || a.f > 2) return; vai = true; const F = $(Q, '.topoF'); Som.toca('papel'); F.style.transform = ''; F.classList.add('voa'); c.T.em(() => { vai = false; a.f++; c.salva(); pinta(); }, calmo ? 0 : 420); };
        c.em({ sobe() { c.premia(Q); sobe(); }, esc(n, i, b) { a['k' + (+n + 1)] = +i; if (+i === L[n].length) { c.folha(`<h2 tabindex="-1">Com as suas palavras</h2><textarea id="vf" maxlength="200" aria-label="Sua frase">${esc(a['o' + (+n + 1)] || '')}</textarea>${go('fok:' + n, 'Guardar')}`); return $(document, '#vf')?.focus(); } $$(Q, '.fops button').forEach((e, j) => e.setAttribute('aria-pressed', j === +i)); c.premia(b); c.salva(); c.T.em(sobe, 480); }, fok(n) { a['o' + (+n + 1)] = $(document, '#vf').value.trim(); c.fecha(); c.premia(); c.salva(); sobe(); }, refaz() { a.f = 1; pinta(); }, vai: () => c.segue() });
        let y0 = null; c.T.on(Q, 'pointerdown', e => { if (a.f === 0) y0 = e.clientY; }); c.T.on(window, 'pointermove', e => { if (y0 === null) return; const d = Math.min(0, e.clientY - y0), F = $(Q, '.topoF'); if (F && !vai) F.style.transform = `translateY(${d}px) rotate(${d / 30}deg)`; if (d < -80) { y0 = null; c.premia(Q); sobe(); } }); c.T.on(window, 'pointerup', () => { if (y0 !== null) { const F = $(Q, '.topoF'); if (F && !vai) F.style.transform = ''; } y0 = null; }); pinta();
      }
    },

    /* ── cartas para um lado ou para o outro ── */
    cartas: {
      html: s => `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1">${esc(s.q)}</h2></div><div class="mesa"></div>`,
      liga(r, s, a, c) {
        a.s ||= []; a.i ||= 0; const M = $(r, '.mesa'), H = $(r, '.legT h2'), n = s.ops.length; let x0 = null, dx = 0, indo = false;
        const pinta = () => { if (a.i >= n) { H.textContent = a.s.length ? 'Temas que soaram familiares' : 'Nenhum soou familiar desta vez'; M.className = 'mesa fim'; M.innerHTML = a.s.map(k => `<div class="cartinha"><b>${esc(s.curtos[s.ops.indexOf(k)])}</b><small>${esc(VS.ESQUEMAS[k].nome)}</small></div>`).join('') + '<p class="mini">São temas para conversar com o seu psicólogo. Marcar não quer dizer que você "tem" um esquema.</p>'; return c.pe(go('vai', 'Continuar') + tx('de', 'Rever as cartas')); }
          M.className = 'mesa'; M.innerHTML = [2, 1, 0].filter(d => a.i + d < n).map(d => `<div class="carta" style="--d:${d}"><p>${esc(s.curtos[a.i + d])}</p><span class="sim">Soa familiar</span><span class="nao">Não é comigo</span></div>`).join('') + `<small class="cont">${a.i + 1} de ${n}</small>`; c.pe(`<div class="dois">${alt('lado:0', 'Não é comigo')}${alt('lado:1', 'Soa familiar')}</div>`); };
        const lado = v => { if (indo || a.i >= n) return; indo = true; const C = $(M, '.carta:last-of-type'), k = s.ops[a.i]; a.s = a.s.filter(x => x !== k); if (+v) a.s.push(k); C.classList.add(+v ? 'dir' : 'esq'); C.style.transform = ''; c.premia(C); Som.toca('papel'); c.T.em(() => { indo = false; a.i++; a.n = a.i >= n && !a.s.length; c.salva(); pinta(); }, calmo ? 0 : 300); };
        c.em({ lado, de() { a.i = 0; pinta(); }, vai: () => c.segue() });
        c.T.on(M, 'pointerdown', e => { if (a.i < n) { x0 = e.clientX; dx = 0; } }); c.T.on(window, 'pointermove', e => { if (x0 === null || indo) return; dx = e.clientX - x0; const C = $(M, '.carta:last-of-type'); if (C) { C.style.transition = 'none'; C.style.transform = `translateX(${dx}px) rotate(${dx / 16}deg)`; C.style.setProperty('--s', lim(dx / 80, 0, 1)); C.style.setProperty('--n', lim(-dx / 80, 0, 1)); } }); c.T.on(window, 'pointerup', () => { if (x0 === null) return; x0 = null; const C = $(M, '.carta:last-of-type'); if (!C || indo) return; C.style.transition = ''; if (Math.abs(dx) > 78) lado(dx > 0 ? 1 : 0); else { C.style.transform = ''; C.style.setProperty('--s', 0); C.style.setProperty('--n', 0); } }); pinta();
      }
    },

    /* ── separar frases em dois ou três lados ── */
    separar: {
      html: () => `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1"></h2><p class="sub gui"></p></div><div class="mesa"></div>`,
      liga(r, s, a, c) {
        a.d ||= {}; a.i ||= 0; const M = $(r, '.mesa'), H = $(r, '.legT h2'), gui = $(r, '.gui'), n = s.itens.length, B = s.baldes, dois = B.length === 2; let x0 = null, dx = 0, indo = false;
        const fim = () => { r.classList.add('sepF'); H.textContent = 'Como ficou'; gui.textContent = ''; M.className = 'mesa fim'; M.innerHTML = B.map((b, k) => { const l = s.itens.filter((_, j) => a.d[j] === k); return `<div class="balde k${k}"><h3>${esc(b)}</h3>${l.length ? `<ul>${l.map(x => `<li>${esc(x[0])}</li>`).join('')}</ul>` : '<p class="mini">Nada aqui desta vez.</p>'}</div>`; }).join('') + `<p class="fraseV">${esc(s.fim)}</p>`; c.pe(go('vai', 'Continuar') + tx('de', 'Rever')); };
        const vez = () => { r.classList.remove('sepF'); if (a.i >= n) return fim(); H.textContent = s.q; gui.textContent = `${a.i + 1} de ${n}`; M.className = 'mesa'; M.innerHTML = [2, 1, 0].filter(d => a.i + d < n).map(d => `<div class="carta" style="--d:${d}"><p>${d ? '' : esc(s.itens[a.i][0])}</p>${dois ? `<span class="sim">${esc(B[1])}</span><span class="nao">${esc(B[0])}</span>` : ''}</div>`).join(''); c.pe(dois ? `<div class="dois">${B.map((b, k) => alt('poe:' + k, esc(b))).join('')}</div>` : `<div class="opsV tresB">${B.map((b, k) => alt('poe:' + k, esc(b))).join('')}</div>`); };
        const poe = k => { if (indo || a.i >= n) return; k = +k; indo = true; const i = a.i, C = $(M, '.carta:last-of-type'); a.d[i] = k; a.i++; c.salva(); C.style.transform = ''; C.classList.add(k === B.length - 1 ? 'dir' : 'esq'); c.premia(C); Som.toca('papel'); c.pe(''); c.T.em(() => { indo = false; M.className = 'mesa notaS'; M.innerHTML = `<div class="notaV"><small>Você escolheu: ${esc(B[k])}</small><p>${esc(s.itens[i][1])}</p></div>`; c.pe(go('prox', i + 1 < n ? 'Próxima' : 'Ver como ficou')); }, calmo ? 0 : 320); };
        c.em({ poe, prox: vez, de() { a.i = 0; vez(); }, vai: () => c.segue() });
        if (dois) { c.T.on(M, 'pointerdown', e => { if (a.i < n && !indo && $(M, '.carta')) { x0 = e.clientX; dx = 0; } }); c.T.on(window, 'pointermove', e => { if (x0 === null || indo) return; dx = e.clientX - x0; const C = $(M, '.carta:last-of-type'); if (C) { C.style.transition = 'none'; C.style.transform = `translateX(${dx}px) rotate(${dx / 16}deg)`; C.style.setProperty('--s', lim(dx / 80, 0, 1)); C.style.setProperty('--n', lim(-dx / 80, 0, 1)); } }); ['pointerup', 'pointercancel'].forEach(k => c.T.on(window, k, () => { if (x0 === null) return; x0 = null; const C = $(M, '.carta:last-of-type'); if (!C || indo) return; C.style.transition = ''; if (Math.abs(dx) > 78) poe(dx > 0 ? 1 : 0); else { C.style.transform = ''; C.style.setProperty('--s', 0); C.style.setProperty('--n', 0); } })); }
        vez();
      }
    },

    /* ── voltar a atenção para o corpo: um lugar, duas perguntas e três respirações ── */
    ancora: {
      html: () => `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1"></h2><p class="sub gui"></p></div><div class="recV ancR"></div><div class="arV" hidden><div class="ar"><i></i><b></b></div><p class="contaA"></p></div>`,
      liga(r, s, a, c) {
        a.f ||= 0; const H = $(r, '.legT h2'), gui = $(r, '.gui'), Z = $(r, '.recV'), Ar = $(r, '.arV'), lug = () => (s.lugares[a.o] || s.lugares[0]).toLowerCase(), F = [['o', s.q, 'Escolha um lugar.', s.lugares], ['t', 'Como está a temperatura aí?', '', ['Frio', 'Morno', 'Quente', 'Não sei dizer']], ['p', 'E o toque, como é?', '', ['Leve', 'Firme', 'Apertado', 'Não sei dizer']]];
        const tela = () => { if (a.f > 2) return respira(); const [k, q, g, l] = F[a.f]; H.textContent = q; gui.textContent = g || `Preste atenção só nisto: ${lug()}.`; Z.innerHTML = l.map((o, i) => `<button type="button" class="rec" data-v="pega:${i}" aria-pressed="${a[k] === i}" style="--n:${i}"><i></i>${esc(o)}</button>`).join(''); c.pe(a.f ? tx('volta', 'Escolher outro lugar') : ''); };
        const respira = async () => { Z.hidden = true; Ar.hidden = false; H.textContent = 'Três respirações, com calma'; gui.textContent = `Se a cabeça for para longe, volte para ${lug()}.`; c.pe(tx('pula', 'Pular a respiração')); const i = $(Ar, 'i'), b = $(Ar, 'b'), n = $(Ar, '.contaA'); a.r ||= 0; await c.T.espera(900); while (a.r < 3) { if (a.ok1) return; n.textContent = `${a.r + 1} de 3`; b.textContent = 'Puxe o ar'; i.className = 'enche'; Som.toca('toque'); await new Promise(ok => c.T.em(ok, 3600)); b.textContent = 'Solte devagar'; i.className = 'solta'; await new Promise(ok => c.T.em(ok, 5400)); if (a.ok1) return; a.r++; c.premia(i); c.salva(); } b.textContent = 'Pronto'; i.className = ''; fim(); };
        const fim = async () => { if (a.ok1) return; a.ok1 = 1; c.pe(''); c.salva(); await cartao(r, c, { k: 'achou', ...s.fecho }); c.segue(); };
        c.em({ pega(i, b) { const k = F[a.f][0]; a[k] = +i; b.setAttribute('aria-pressed', true); c.premia(b); c.salva(); c.T.em(() => { a.f++; c.salva(); tela(); }, 520); }, volta() { a.f = 0; tela(); }, pula: () => fim() }); a.ok1 = 0; tela();
      }
    },

    /* ── uma pergunta por tela, com respostas prontas ou as próprias palavras ── */
    perguntas: {
      html: () => `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1"></h2><p class="sub gui"></p></div><div class="recV perV"></div>`,
      liga(r, s, a, c) {
        a.v ||= {}; a.i ||= 0; const H = $(r, '.legT h2'), gui = $(r, '.gui'), Z = $(r, '.recV'), N = s.campos.length; let vai = false;
        const resumo = () => { r.classList.add('perF'); const l = s.campos.filter(k => (a.v[k[0]] || '').trim()); H.textContent = s.fim; gui.textContent = ''; Z.innerHTML = l.length ? `<div class="cartaoR">${l.map(k => `<small>${esc(k[3] || k[1])}</small><p>${esc(a.v[k[0]])}</p>`).join('')}</div>` : '<p class="fraseV">Você deixou em branco. Dá para levar estas perguntas para a sessão.</p>'; Z.scrollTop = 0; c.pe(go('vai', 'Guardar') + tx('de', 'Mudar')); };
        const tela = () => { vai = false; if (a.i >= N) return resumo(); r.classList.remove('perF'); const [id, q, sug] = s.campos[a.i], v = a.v[id] || '', meu = v && !sug.includes(v); H.textContent = q; gui.textContent = `${a.i + 1} de ${N}`; Z.innerHTML = sug.map((o, i) => `<button type="button" class="rec" data-v="pega:${i}" aria-pressed="${v === o}" style="--n:${i}"><i></i>${esc(o)}</button>`).join('') + `<button type="button" class="rec" data-v="minha" aria-pressed="${!!meu}" style="--n:${sug.length}"><i></i>${esc(meu ? v : 'Escrever com as minhas palavras')}</button>`; Z.scrollTop = 0; c.pe(`<div class="dois">${a.i ? alt('volta', 'Voltar') : '<span></span>'}${alt('pula', meu || v ? 'Seguir' : 'Pular')}</div>`); };
        const anda = () => { vai = true; c.T.em(() => { a.i++; c.salva(); tela(); }, calmo ? 80 : 560); };
        c.em({ pega(i, b) { if (vai) return; a.v[s.campos[a.i][0]] = s.campos[a.i][2][+i]; $$(Z, '.rec').forEach(e => e.setAttribute('aria-pressed', e === b)); c.premia(b); c.salva(); anda(); }, minha() { const id = s.campos[a.i][0]; c.folha(`<h2 tabindex="-1">${esc(s.campos[a.i][1])}</h2><textarea id="vp" maxlength="240" aria-label="Sua resposta">${esc(a.v[id] || '')}</textarea>${go('mok', 'Guardar')}`); $(document, '#vp')?.focus(); }, mok() { const t = $(document, '#vp').value.trim(); a.v[s.campos[a.i][0]] = t; c.salva(); c.fecha(); if (t) { c.premia(); anda(); } }, pula() { if (!vai) { a.i++; c.salva(); tela(); } }, volta() { if (!vai) { a.i--; tela(); } }, de() { a.i = 0; tela(); }, async vai() { c.premia(Z); if (s.fecho) { c.pe(''); await cartao(r, c, { k: 'achou', ...s.fecho }); } c.segue(); } });
        tela();
      }
    },

    /* ── bússola: até três valores e um gesto ── */
    bussola: {
      html: () => `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1"></h2><p class="sub gui"></p></div><div class="recV busV"></div>`,
      liga(r, s, a, c) {
        a.v ||= []; a.f ||= 0; const H = $(r, '.legT h2'), gui = $(r, '.gui'), Z = $(r, '.recV'), P = [[100, 22], [168, 140], [32, 140]];
        const rosa = () => `<svg class="rosaV" viewBox="0 0 200 200" role="img" aria-label="Bússola com ${a.v.length} de 3 luzes"><circle cx="100" cy="100" r="62" fill="#12305A" stroke="#8FBCC4" stroke-width="4"/><g class="agulha" style="--g:${[0, 0, 120, 240][a.v.length] + (a.v.length ? 0 : 200)}deg"><path d="M100 50L112 100L100 108L88 100Z" fill="#F7AF2B"/><path d="M100 150L112 100L100 92L88 100Z" fill="#6A4891"/></g>${P.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="15" fill="${a.v[i] ? '#F7AF2B' : '#1C4170'}" stroke="#F9DDA0" stroke-width="3"/>`).join('')}</svg>`;
        const chips = () => { r.classList.add('busA'); H.textContent = s.q; gui.textContent = a.v.length ? `${a.v.length} de 3` : 'Escolha até três.'; Z.innerHTML = rosa() + `<div class="valV">${VS.VALORES.map((o, i) => `<button type="button" class="emo" data-v="val:${i}" aria-pressed="${a.v.includes(o)}">${esc(o)}</button>`).join('')}</div>`; pe(); }, pe = () => c.pe(go('vai', a.v.length ? 'Pronto' : 'Escolha pelo menos um', a.v.length ? '' : ' disabled'));
        const gestoT = () => { r.classList.remove('busA'); const meu = a.t && !s.sug.includes(a.t); H.textContent = s.q2; gui.textContent = 'Você escolheu: ' + a.v.join(', ') + '.'; Z.innerHTML = s.sug.map((o, i) => `<button type="button" class="rec" data-v="pega:${i}" aria-pressed="${a.t === o}" style="--n:${i}"><i></i>${esc(o)}</button>`).join('') + `<button type="button" class="rec" data-v="minha" aria-pressed="${!!meu}" style="--n:4"><i></i>${esc(meu ? a.t : 'Escrever com as minhas palavras')}</button>`; c.pe(go('vai', a.t ? 'Guardar' : 'Ainda não sei') + tx('volta', 'Mudar o que escolhi')); };
        c.em({ val(i, b) { const o = VS.VALORES[+i], j = a.v.indexOf(o); if (j >= 0) { a.v.splice(j, 1); Som.toca('toque'); } else { if (a.v.length > 2) return c.aviso('São até três. Toque em um para tirar.'); a.v.push(o); c.premia(b); } b.setAttribute('aria-pressed', j < 0); $(Z, '.rosaV').outerHTML = rosa(); gui.textContent = a.v.length ? `${a.v.length} de 3` : 'Escolha até três.'; c.salva(); pe(); }, pega(i, b) { a.t = s.sug[+i]; $$(Z, '.rec').forEach(e => e.setAttribute('aria-pressed', e === b)); c.premia(b); c.salva(); c.pe(go('vai', 'Guardar') + tx('volta', 'Mudar o que escolhi')); }, minha() { c.folha(`<h2 tabindex="-1">${esc(s.q2)}</h2><textarea id="vv" maxlength="200" aria-label="Sua resposta">${esc(a.t || '')}</textarea>${go('mok', 'Guardar')}`); $(document, '#vv')?.focus(); }, mok() { a.t = $(document, '#vv').value.trim(); c.salva(); c.fecha(); if (a.t) c.premia(); gestoT(); }, volta() { a.f = 0; chips(); }, async vai() { if (!a.f) { a.f = 1; c.salva(); Z.scrollTop = 0; return gestoT(); } c.pe(''); if (s.fecho) await cartao(r, c, { k: 'achou', ...s.fecho }); c.segue(); } });
        a.f ? gestoT() : chips();
      }
    },

    /* ── responder às vozes, uma de cada vez ── */
    cadeiras: {
      html: () => `<div class="fundoV liso"></div><div class="cadV"><img alt=""><div class="msgs solto" aria-live="polite"></div></div>`,
      liga(r, s, a, c) {
        a.v ||= []; a.i ||= 0; const C = $(r, '.cadV'), I = $(C, 'img'), m = $(C, '.msgs'), n = s.rodadas.length;
        const vez = async () => { if (a.i >= n) return fim(); const [k, t, ops] = s.rodadas[a.i], M = VS.MODOS[k]; c.S.vistos[k] ||= Date.now(); I.src = `img/${k}-r.webp`; I.alt = M.nome; C.className = 'cadV'; void C.offsetWidth; C.classList.add('entra'); m.innerHTML = `<div class="bl"><b class="qm" style="color:${M.cor}">${M.nome}, ${M.leigo}</b>${esc(t)}</div>`; Som.toca('grave'); c.pe(`<div class="opsV"><h2 tabindex="-1">${esc(s.q)}</h2>${ops.map((o, i) => `<button type="button" class="op" data-v="diz:${i}">${esc(o)}</button>`).join('')}${tx('minha', 'Dizer do meu jeito')}</div>`); };
        const fala = async t => { a.v[a.i] = t; a.i++; c.salva(); c.pe(''); m.insertAdjacentHTML('beforeend', bolha('eu', t)); Som.toca('envia'); c.premia(m.lastElementChild); await c.T.espera(700); C.classList.add('calma'); await c.T.espera(1100); c.pe(go('prox', a.i < n ? 'Ouvir a próxima voz' : 'Continuar')); };
        const fim = async () => { c.pe(''); await cartao(r, c, { k: 'achou', fig: `<div class="figC">${Arte.figura(c.S.perfil.av)}</div>`, ...s.fecho }); c.segue(); };
        c.em({ diz: i => fala(s.rodadas[a.i][2][+i]), minha() { c.folha(`<h2 tabindex="-1">O que você diz para essa voz?</h2><textarea id="vk" maxlength="160" aria-label="Sua resposta"></textarea>${go('kok', 'Dizer')}`); $(document, '#vk')?.focus(); }, kok() { const t = $(document, '#vk').value.trim(); if (!t) return c.aviso('Escreva uma frase curta'); c.fecha(); fala(t); }, prox: vez }); vez();
      }
    },

    /* ── afastar a folha do rosto: a frase continua, e dá para ver você ── */
    desfusao: {
      html: (s, a, c) => `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1"></h2><p class="sub gui"></p></div><div class="desV"><div class="figC g">${Arte.figura(c.S.perfil.av)}</div><div class="folD"><small></small><p></p></div></div>`,
      liga(r, s, a, c) {
        a.f ||= 0; const D = $(r, '.desV'), F = $(r, '.folD'), H = $(r, '.legT h2'), gui = $(r, '.gui'), f = U.frase(c.pens), T = [['', c.pens], ['Agora leia assim:', `Estou tendo o pensamento de que ${f}.`], ['E agora assim:', `Percebi que estou tendo o pensamento de que ${f}.`]]; let k = a.f > 1 ? 1 : 0, et = -1, y0 = null, k0 = 0;
        const poe = v => { k = lim(v, 0, 1); D.style.setProperty('--k', k); const e = k < .3 ? 0 : k < .72 ? 1 : 2; if (e !== et) { if (et >= 0) { Som.toca('papel'); Som.treme(14); } et = e; $(F, 'small').textContent = T[e][0]; $(F, 'p').textContent = T[e][1]; } };
        const mede = (v, q, g, id) => { r.classList.add('medeD'); H.textContent = q; gui.textContent = g; c.pe(regua('d', q, v, 0, ['nada', 'médio', 'muito']) + go(id, 'Guardar')); ligaRegua($(document, '#pev .forca'), c, n => { a[a.f ? 'q1' : 'q0'] = n; c.salva(); }); };
        const tela = () => { if (a.f === 0) { a.q0 ??= 5; poe(0); mede(a.q0, 'Quanto essa frase parece verdade?', 'A folha está na frente do rosto. Arraste a régua.', 'ini'); } else if (a.f === 1) { r.classList.remove('medeD'); H.textContent = 'Afaste a folha do rosto'; gui.textContent = 'Arraste a folha para baixo, devagar.'; c.pe(tx('passo', 'Afastar sem arrastar')); } else { poe(1); a.q1 ??= a.q0; mede(a.q1, 'E agora, quanto ela parece verdade?', 'A frase continua escrita. Arraste a régua.', 'fim'); } };
        const longe = async () => { if (a.f !== 1) return; a.f = 2; c.premia(F); c.salva(); c.pe(''); H.textContent = 'Agora dá para ver você'; gui.textContent = 'A frase continua aí embaixo.'; await c.T.espera(1700); tela(); };
        c.em({ async ini(b) { a.f = 1; c.premia(b); c.salva(); c.pe(''); await cartao(r, c, { g: 'baixa', tit: 'Afaste a folha do rosto', txt: 'A folha é o pensamento. Arraste para baixo e leia o que muda na frase.' }); tela(); }, passo(b) { poe(k + .37); c.premia(b); if (k >= .98) longe(); }, async fim(b) { a.f = 3; c.premia(b); c.salva(); c.pe(''); const d = a.q1 - a.q0; await cartao(r, c, { k: 'achou', tit: d < 0 ? 'Ela parece um pouco menos verdade' : d > 0 ? 'Ela parece mais verdade agora' : 'Ela parece igual', txt: (d < 0 ? '' : 'Isso acontece, e não quer dizer que você fez errado. ') + s.fecho, bt: 'Continuar' }); c.segue(); } });
        c.T.on(F, 'pointerdown', e => { if (a.f !== 1) return; e.preventDefault(); y0 = e.clientY; k0 = k; D.classList.add('puxa'); }); c.T.on(window, 'pointermove', e => { if (y0 !== null) poe(k0 + (e.clientY - y0) / 210); }); ['pointerup', 'pointercancel'].forEach(n => c.T.on(window, n, () => { if (y0 === null) return; y0 = null; D.classList.remove('puxa'); if (k > .9) { poe(1); longe(); } }));
        if (a.f > 2) a.f = 2; poe(k); tela();
      }
    },

    /* ── entre o zero e o cem: um item por vez na mesma linha ── */
    continuum: {
      html: s => `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1"></h2><p class="sub gui"></p></div><div class="linV"><span class="pt a">${esc(s.dir)}</span><span class="pt b">${esc(s.esq)}</span><div class="barraV"></div><div class="marcas"></div></div>`,
      liga(r, s, a, c) {
        a.v ||= []; a.i ||= 0; const H = $(r, '.legT h2'), gui = $(r, '.gui'), L = $(r, '.linV'), M = $(r, '.marcas'), n = s.itens.length, CI = ['#78BFC0', '#F7AF2B', '#C6A6CF', '#E98A6A']; let on = false, v = 50;
        const alt_ = () => M.clientHeight, y = p => (1 - p / 100) * alt_(), marca = (i, p, vivo, ty) => `<div class="mkV${vivo ? ' atv' : ''}" style="--y:${y(p)}px;--ty:${ty ?? y(p)}px;--c:${CI[i % 4]}" ${vivo ? `role="slider" tabindex="0" aria-label="${esc(s.itens[i])}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"` : ''}><i>${vivo ? '<b>↕</b>' : ''}</i><span>${esc(s.itens[i])}</span></div>`;
        const pinta = () => { const l = a.v.slice(0, a.i).map((p, i) => ({ i, p, ty: y(p) })).sort((m, o) => m.ty - o.ty), g = 50; if (a.i >= n) { for (let q = 1; q < l.length; q++) l[q].ty = Math.max(l[q].ty, l[q - 1].ty + g); const so = l.length ? l.at(-1).ty - alt_() : 0; if (so > 0) { l.at(-1).ty -= so; for (let q = l.length - 2; q >= 0; q--) l[q].ty = Math.min(l[q].ty, l[q + 1].ty - g); } } M.innerHTML = l.map(o => marca(o.i, o.p, 0, o.ty)).join('') + (a.i < n ? marca(a.i, v, 1) : ''); };
        const vez = () => { L.classList.toggle('fimL', a.i >= n); if (a.i >= n) { H.textContent = s.fimT; gui.textContent = s.fim; c.pe(go('vai', 'Continuar') + tx('de', 'Mudar')); r.style.setProperty('--leg', $(r, '.legT').offsetHeight + 'px'); return pinta(); } v = a.v[a.i] ?? 50; H.textContent = s.itens[a.i]; gui.textContent = `${a.i + 1} de ${n} · Arraste a marca para cima ou para baixo.`; c.pe(go('ok', 'Fica aqui')); r.style.setProperty('--leg', $(r, '.legT').offsetHeight + 'px'); pinta(); };
        const de = e => { const b = M.getBoundingClientRect(), p = lim(Math.round((1 - (e.clientY - b.top) / b.height) * 20) * 5, 0, 100); if (p !== v) { v = p; Som.degrau(p / 10 | 0); const m = $(M, '.atv'); m.style.setProperty('--y', y(v) + 'px'); m.style.setProperty('--ty', y(v) + 'px'); m.setAttribute('aria-valuenow', v); } };
        c.T.on(L, 'pointerdown', e => { if (a.i < n) { e.preventDefault(); on = true; de(e); } }); c.T.on(window, 'pointermove', e => on && de(e)); ['pointerup', 'pointercancel'].forEach(k => c.T.on(window, k, () => on = false)); c.T.on(L, 'keydown', e => { const d = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5 }[e.key]; if (d && a.i < n) { e.preventDefault(); v = lim(v + d, 0, 100); pinta(); $(M, '.atv').focus(); } });
        c.em({ ok(b) { a.v[a.i] = v; a.i++; c.premia(b); c.salva(); vez(); }, de() { a.i = 0; vez(); }, vai: () => c.segue() }); c.T.on(window, 'resize', pinta); vez(); c.T.em(pinta, 60);
      }
    },

    /* ── escada: escolher uma porta, medir os degraus e pegar o primeiro ── */
    escada: {
      html: () => `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1"></h2><p class="sub gui"></p></div><div class="recV"></div><div class="escV" hidden></div>`,
      liga(r, s, a, c) {
        a.f ||= 0; const H = $(r, '.legT h2'), gui = $(r, '.gui'), Z = $(r, '.recV'), E = $(r, '.escV'), nm = s.portas.map(p => p[0]);
        const desenha = (vivo, tocar) => { const l = a.d.map((d, i) => ({ ...d, i })), T = tocar ? l.sort((m, n) => m.n - n.n || m.i - n.i) : l; E.innerHTML = [...T].reverse().map((d, j) => { const p = T.length - 1 - j, ja = tocar || d.i < vivo; return `<${tocar ? `button type="button" data-v="pri:${d.i}" aria-pressed="${a.k === d.i}"` : 'div'} class="deg${d.i === vivo && !tocar ? ' agora' : ''}" style="--p:${p};--cf:${ja ? CORF[d.n] : 'rgba(189,204,222,.18)'};--tf:${ja ? TXF(d.n) : '#BDCCDE'}">${ja ? `<b>${d.n}</b>` : ''}<span>${esc(d.t)}</span></${tocar ? 'button' : 'div'}>`; }).join(''); };
        const tela = () => {
          Z.hidden = a.f > 0; E.hidden = !a.f;
          if (!a.f) { const meu = a.porta && !nm.includes(a.porta); H.textContent = s.porta; gui.textContent = 'Escolha uma só.'; Z.innerHTML = nm.map((o, i) => `<button type="button" class="rec" data-v="pega:${i}" aria-pressed="${a.porta === o}" style="--n:${i}"><i></i>${esc(o)}</button>`).join('') + `<button type="button" class="rec" data-v="minha" aria-pressed="${!!meu}" style="--n:${nm.length}"><i></i>${esc(meu ? a.porta : 'Outra')}</button>`; return c.pe(a.d ? go('vai', 'Continuar') : tx('vai', 'Pular esta atividade')); }
          const i = a.f - 1; if (i < a.d.length) { const d = a.d[i]; H.textContent = 'Quanto isto te incomodaria?'; gui.textContent = `Degrau ${i + 1} de ${a.d.length}: ${d.t}`; desenha(i); c.pe(regua('e', d.t, d.n, 0, ['nada', 'médio', 'muito']) + go('ok', 'Guardar') + tx('muda', 'Escrever outro degrau')); return ligaRegua($(document, '#pev .forca'), c, n => { d.n = n; c.salva(); }); }
          H.textContent = 'Qual degrau cabe primeiro?'; gui.textContent = 'Toque em um. Costuma ser melhor começar pelo de baixo.'; desenha(-1, 1); c.pe(tx('de', 'Mudar a escada'));
        };
        const porta = (t, l) => { if (a.porta !== t || !a.d) { a.porta = t; a.d = l.map((x, i) => ({ t: x, n: 2 + i * 2 })); a.k = undefined; } a.f = 1; c.salva(); };
        c.em({ pega(i, b) { b.setAttribute('aria-pressed', true); c.premia(b); porta(nm[+i], s.portas[+i][1]); c.T.em(tela, 480); }, minha() { c.folha(`<h2 tabindex="-1">${esc(s.porta)}</h2><textarea id="ve" maxlength="120" aria-label="Sua resposta">${esc(nm.includes(a.porta) ? '' : a.porta || '')}</textarea>${go('eok', 'Guardar')}`); $(document, '#ve')?.focus(); }, eok() { const t = $(document, '#ve').value.trim(); if (!t) return c.aviso('Escreva em poucas palavras'); c.fecha(); c.premia(); porta(t, s.geral); tela(); },
          ok(b) { c.premia(b); a.f++; c.salva(); tela(); }, muda() { c.folha(`<h2 tabindex="-1">Que degrau seria?</h2><textarea id="vd" maxlength="120" aria-label="Seu degrau">${esc(a.d[a.f - 1].t)}</textarea>${go('dok', 'Guardar')}`); $(document, '#vd')?.focus(); }, dok() { const t = $(document, '#vd').value.trim(); if (t) a.d[a.f - 1].t = t; c.salva(); c.fecha(); tela(); }, de() { a.f = 0; tela(); }, async pri(i, b) { a.k = +i; b.setAttribute('aria-pressed', true); c.premia(b); c.salva(); c.pe(''); await c.T.espera(450); await cartao(r, c, { k: 'achou', n: s.fecho.n, tit: a.d[a.k].t, txt: s.fecho.txt, bt: 'Continuar' }); c.segue(); }, vai() { if (a.d && !a.f) { a.f = 1; return tela(); } c.segue(); } });
        if (a.f && !a.d) a.f = 0; tela();
      }
    },

    /* ── o que levar ── */
    levar: {
      html(s, a, c) { a.d ||= c.emo.map(x => x.i); return `<div class="fundoV liso"></div><div class="legT"><h2 tabindex="-1">Escolha uma para levar</h2></div><div class="mao">${s.frases.map((f, i) => `<button type="button" class="levo l${i}" data-v="leva:${i}" aria-pressed="${a.f === i}">${esc(f)}</button>`).join('')}</div><div class="rolinho">${c.emo.length ? `<h3>E agora, como está?</h3>${c.emo.map((x, i) => `<div class="rg"><b>${VS.EMOCOES[x.k][0]}</b>${regua(i, VS.EMOCOES[x.k][0], a.d[i], 0)}</div>`).join('')}<p class="mini">Não precisa ter diminuído.</p>` : ''}${s.apoio ? `<div class="apoioV"><p>${esc(s.apoio)}</p></div>` : ''}<div class="nota"><p>${esc(s.curta)}</p><details><summary>Saber mais</summary>${s.mais.map(t => `<p>${esc(t)}</p>`).join('')}</details></div></div>`; },
      liga(r, s, a, c) { $$(r, '.forca').forEach(e => ligaRegua(e, c, v => { a.d[+e.dataset.f] = v; c.salva(); })); const pe = () => c.pe(go('vai', a.f != null || (a.own || '').trim() ? 'Guardar' : 'Seguir sem carta') + tx('minha', (a.own || '').trim() ? `"${esc(a.own.trim().slice(0, 40))}"` : 'Escrever a minha')); c.em({ leva(i, b) { a.f = a.f === +i ? undefined : +i; a.own = ''; $$(r, '.levo').forEach((e, j) => e.setAttribute('aria-pressed', a.f === j)); if (a.f != null) c.premia(b); c.salva(); pe(); }, minha() { c.folha(`<h2 tabindex="-1">Sua frase</h2><textarea id="vl" maxlength="140" aria-label="Sua frase">${esc(a.own || '')}</textarea>${go('lok', 'Guardar')}`); $(document, '#vl')?.focus(); }, lok() { a.own = $(document, '#vl').value.trim(); if (a.own) { a.f = undefined; $$(r, '.levo').forEach(e => e.setAttribute('aria-pressed', false)); c.premia(); } c.salva(); c.fecha(); pe(); }, vai: () => c.segue() }); pe(); }
    }
  };

  /* relógio próprio de cada tela: tudo para quando a tela troca */
  const relogio = () => { const ts = new Set(), iv = new Set(), ls = []; let q = 0, vivo = true, solta = null; const T = {
    em(f, ms) { const t = setTimeout(() => { ts.delete(t); vivo && f(); }, ms); ts.add(t); return t; }, cada(f, ms) { const t = setInterval(() => vivo && f(), ms); iv.add(t); return t; }, quadro(f) { q = requestAnimationFrame(t => vivo && f(t)); }, para() { cancelAnimationFrame(q); },
    on(e, n, f) { e.addEventListener(n, f); ls.push([e, n, f]); }, espera: ms => new Promise(ok => { const t = T.em(() => { solta = null; ok(); }, calmo ? ms * .35 : ms); solta = () => { clearTimeout(t); ts.delete(t); solta = null; vivo && ok(); }; }), corre: () => solta?.(),
    fim() { vivo = false; ts.forEach(clearTimeout); iv.forEach(clearInterval); cancelAnimationFrame(q); ls.forEach(([e, n, f]) => e.removeEventListener(n, f)); } }; return T; };

  /* faíscas de papel que voam até a lanterna do topo */
  const faiscas = (de, ate) => { if (calmo || !ate) return; const b = ate.getBoundingClientRect(), x1 = b.left + b.width / 2, y1 = b.top + b.height / 2, F = ['#F7AF2B', '#F9DDA0', '#EE6732', '#78BFC0', '#C6A6CF']; for (let i = 0; i < 9; i++) { const e = document.createElement('i'); e.className = 'faisca'; e.style.background = F[i % 5]; document.body.append(e); const an = Math.random() * 6.28, d = 30 + Math.random() * 46, xm = de.x + Math.cos(an) * d, ym = de.y + Math.sin(an) * d; e.animate([{ transform: `translate(${de.x}px,${de.y}px) scale(.2)`, opacity: 0 }, { transform: `translate(${xm}px,${ym}px) rotate(${an * 60}deg) scale(1)`, opacity: 1, offset: .35, easing: 'cubic-bezier(.5,0,.8,.4)' }, { transform: `translate(${x1}px,${y1}px) rotate(300deg) scale(.4)`, opacity: .9 }], { duration: 820 + i * 38, easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = () => { e.remove(); if (i === 8) { ate.classList.remove('bate'); void ate.offsetWidth; ate.classList.add('bate'); } }; } };
  return { X, relogio, faiscas, cartao };
})();

/* resumo dos exercícios vivos para o registro */
{
const VELHO = Object.fromEntries(['separar', 'ancora', 'ficha', 'bussola', 'desfusao', 'escada', 'cadeiras', 'continuum'].map(k => [k, EX[k]])), vivo = (k, res, lume) => { const E = VELHO[k]; EX[k] = Object.assign(Object.create(E), { res: (s, a, c) => s.viva ? res(s, a, c) : E.res(s, a, c), lume: a => lume ? lume(a) : true }); };
vivo('separar', (s, a) => s.itens.map((x, i) => [x[0], s.baldes[a.d?.[i]] || '']));
vivo('ancora', (s, a) => [['Onde levou a atenção', s.lugares[a.o]], ['Respirações', `${a.r || 0} de 3`]]);
vivo('ficha', (s, a) => s.campos.map(c => [c[1], a.v?.[c[0]]]));
vivo('bussola', (s, a) => [['Valores escolhidos', (a.v || []).join(', ')], [s.q2, a.t]]);
vivo('desfusao', (s, a, c) => [['Pensamento trabalhado', c.pens], ['Quanto parecia verdade antes', a.f ? `${a.q0}/10` : ''], ['Quanto parecia verdade depois', a.f > 2 ? `${a.q1}/10` : '']]);
vivo('escada', (s, a) => a.d ? [['O que vem evitando', a.porta], ...a.d.map((d, i) => [`Degrau ${i + 1} (incômodo ${d.n}/10)`, d.t]), ['Por onde quer começar', a.d[a.k]?.t]] : []);
vivo('cadeiras', (s, a) => s.rodadas.map((x, i) => [`${VS.MODOS[x[0]].nome}: "${x[1]}"`, a.v?.[i]]));
vivo('continuum', (s, a) => s.itens.map((t, i) => [t, a.v?.[i] == null ? '' : `${a.v[i]} de 100`]));
}
Object.assign(EX, {
  torta: { ok: () => true, res(s, a) { const n = s.partes.length, P = ['nada', 'um pouco', 'bastante', 'muito'], l = i => `${P[a.p[i]]} (${Math.round(a.w[i])}%)`; return a.w ? [...s.voto ? [] : [['No começo sentia que era seu', a.q0 + '%']], ...s.partes.map((p, i) => [p, l(i)]), ...s.voto ? [] : [['Você', l(n)]]] : []; } },
  mensagem: { ok: () => true, res: (s, a) => [['Mensagem montada', a.txt]] },
  esperar: { ok: () => true, lume: a => a.fim && !(a.m || []).length, res(s, a) { const R = s.rot?.res || ['Diante da vontade de voltar atrás', 'Mandou', 'Seguiu com a mensagem mandada'], m = a.m || []; return [[R[0], m.length ? `${R[1]}: ` + m.map(i => `"${s.rasc[i][2]}"`).join(' ') : a.fim ? 'Esperou até o fim' : ''], ['Depois', m.length ? a.fim ? 'Voltou e viu o que acontecia se esperasse' : R[2] : '']]; } },
  pesar: { ok: () => true, res: (s, a) => [['Resposta', s.ops[a.k]?.[0]]] },
  bateria: { ok: () => true, res: (s, a) => [['O que pesa na semana', [...(a.x || []).map(i => s.pesa[i]), a.ox].filter(Boolean).join(', ')], ['Do que precisa', [...(a.y || []).map(i => s.precisa[i]), a.oy].filter(Boolean).join(', ')]] },
  compaixao: { ok: () => true, lume: a => a.dito, res: (s, a) => [['O que diria a um amigo, e disse para si', a.dito ? a.t : ''], ['O que diria a um amigo', a.dito ? '' : a.t], ['Como foi ouvir', s.como[a.k]?.[0]]] }
});
