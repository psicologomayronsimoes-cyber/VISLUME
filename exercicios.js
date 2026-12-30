/* Vislume · componentes de interação e os 12 exercícios.
   Cada exercício tem: html(s,a,c) desenha; ok(s,a) libera o botão; res(s,a,c) resume em pares [rótulo, texto] para o histórico. */
const U = {
  esc: t => String(t ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]),
  btn: (a, t, o = {}) => `<button type="button" data-a="${U.esc(a)}"${o.c ? ` class="${o.c}"` : ''}${o.p === undefined ? '' : ` aria-pressed="${!!o.p}"`}${o.d ? ' disabled' : ''}${o.s ? ` style="${o.s}"` : ''}>${t}</button>`,
  faixa: (rot, path, v, o = {}) => { const mx = o.max ?? 10, id = 'r-' + path.replace(/\W/g, '-'); return `<div class="reg" style="--c:${o.cor || 'var(--luz)'}"><span><label for="${id}">${U.esc(rot)}</label><output data-out="${path}">${o.rot ?? (v ?? '–') + (o.un || '')}</output></span><input type="range" id="${id}" min="0" max="${mx}" step="${o.passo || 1}" value="${v ?? 0}" style="--p:${(v ?? 0) / mx * 100}%" data-in="${path}" data-num="1" data-un="${o.un || ''}" ${o.live ? `data-live="${o.live}"` : ''}></div>`; },
  area: (rot, path, v, o = {}) => { const id = 't-' + path.replace(/\W/g, '-'); return `<label for="${id}">${U.esc(rot)}<textarea id="${id}" data-in="${path}" maxlength="${o.max || 900}" placeholder="${U.esc(o.ph || '')}" ${o.h ? `style="min-height:${o.h}px"` : ''}>${U.esc(v || '')}</textarea></label>`; },
  linha: (rot, path, v, ph = '', max = 160) => { const id = 'i-' + path.replace(/\W/g, '-'); return `<label for="${id}">${U.esc(rot)}<input type="text" id="${id}" data-in="${path}" maxlength="${max}" placeholder="${U.esc(ph)}" value="${U.esc(v || '')}"></label>`; },
  chips: (ops, sel, act, cor) => `<div class="chips">${ops.map((o, i) => U.btn(`${act}:${i}`, U.esc(o), { p: sel(i, o), s: cor ? `--c:${cor(i, o)}` : '' })).join('')}</div>`,
  frase: t => { t = String(t).trim().replace(/[.!]+$/, ''); return Object.values(VS.GENTE).some(g => t.startsWith(g[0].split(',')[0])) ? t : t[0].toLowerCase() + t.slice(1); }
};

const EX = {
  separar: {
    html(s, a) {
      a.d ||= {}; const n = s.itens.length, i = a.i ?? 0;
      if (i >= n) return s.baldes.map((b, k) => { const l = s.itens.filter((_, j) => a.d[j] === k); return `<div class="card"><h3>${U.esc(b)}</h3>${l.length ? `<ul class="lista">${l.map(x => `<li>${U.esc(x[0])}</li>`).join('')}</ul>` : '<p class="mini">Nada aqui desta vez.</p>'}</div>`; }).join('') + U.btn('ex:i:0', 'Rever uma por uma', { c: 'alt' });
      const [t, nota] = s.itens[i], f = a.d[i] !== undefined;
      return `<p class="mini">${i + 1} de ${n}</p><div class="card"><h3>${U.esc(t)}</h3></div><div class="pilha">${s.baldes.map((b, k) => U.btn(`ex:d:${i}:${k}`, U.esc(b), { c: 'op', p: a.d[i] === k })).join('')}</div>${f ? `<p class="nota">${U.esc(nota)}</p>${U.btn(`ex:i:${i + 1}`, i + 1 < n ? 'Próxima frase' : 'Ver como ficou', { c: 'alt' })}` : ''}`;
    },
    ok: (s, a) => (a.i ?? 0) >= s.itens.length, res: (s, a) => s.itens.map((x, i) => [x[0], s.baldes[a.d?.[i]] || '–'])
  },
  ficha: {
    html(s, a) {
      a.v ||= {}; const n = s.campos.length, i = a.i ?? 0;
      if (i >= n) { const l = s.campos.filter(c => (a.v[c[0]] || '').trim()); return `<div class="resultado"><h3>${U.esc(s.fim)}</h3>${l.length ? l.map(c => `<small>${U.esc(c[1])}</small><p style="margin-top:2px">${U.esc(a.v[c[0]])}</p>`).join('') : '<p>Você deixou em branco. Pode levar estas perguntas para a sessão.</p>'}</div>${U.btn('ex:i:0', 'Editar', { c: 'alt' })}`; }
      const [id, q, sug] = s.campos[i];
      return `<p class="mini">${i + 1} de ${n}</p>${U.area(q, 'v.' + id, a.v[id], { ph: 'Escreva do seu jeito, ou toque num exemplo' })}${U.chips(sug, (_, o) => (a.v[id] || '').includes(o), `ex:sug:${id}`)}<div style="display:flex;gap:8px">${i ? U.btn(`ex:i:${i - 1}`, 'Anterior', { c: 'alt' }) : ''}${U.btn(`ex:i:${i + 1}`, i + 1 < n ? 'Próxima' : 'Montar', { c: 'alt' })}</div>`;
    },
    ok: (s, a) => (a.i ?? 0) >= s.campos.length, res: (s, a) => s.campos.map(c => [c[1], a.v?.[c[0]]])
  },
  desfusao: {
    html(s, a, c) {
      const n = a.n ?? 0, f = U.frase(c.pens), T = [c.pens, `Estou tendo o pensamento de que ${f}.`, `Percebo que estou tendo o pensamento de que ${f}.`, `Percebo que estou tendo o pensamento de que ${f}.`];
      return `<div class="folhona n${n}">${[['8%', '10%', '#0B7189', 14], ['70%', '58%', '#143C69', -20], ['16%', '56%', '#1C6B5E', 24], ['42%', '62%', '#A9264F', -8]].map(o => `<i class="o" style="left:${o[0]};top:${o[1]};background:${o[2]};transform:rotate(${o[3]}deg)"></i>`).join('')}<div class="f n${n}">${U.esc(T[n])}</div></div>
      ${n < 3 ? U.btn(`ex:n:${n + 1}`, ['Afastar a folha', 'Afastar mais um pouco', 'Colocar junto das outras'][n], { c: 'alt' }) : `<p>A frase continua escrita. Você está vendo a folha inteira, e as outras em volta.</p><h3>O que você notou?</h3>${U.chips(this.m, (_, o) => (a.m || []).includes(o), 'ex:tog:m')}${U.btn('ex:n:0', 'Fazer de novo', { c: 'txt' })}`}`;
    },
    m: ['Continua forte', 'Ficou um pouco mais longe', 'Achei estranho', 'Não mudou nada', 'Deu alívio', 'Deu tristeza'],
    ok: (s, a) => a.n >= 3, res: (s, a, c) => [['Pensamento trabalhado', c.pens], ['O que notou', (a.m || []).join(', ')]]
  },
  pizza: {
    html(s, a) {
      const P = s.voce ? [...s.partes, s.voce] : s.partes; a.w ||= P.map((_, i) => s.voce && i == P.length - 1 ? 0 : 30);
      if (s.q0 && a.q1 === undefined) return `<p>${U.esc(s.q0)}</p>${U.faixa('Agora parece', 'q0', a.q0 ?? 50, { max: 100, passo: 5, un: '%' })}${U.btn('ex:q0', 'Guardar e dividir', { c: 'alt' })}`;
      return `<p>${U.esc(s.intro)}</p><div class="pizza">${this.svg(s, a)}</div>${P.map((p, i) => U.faixa(p, 'w.' + i, a.w[i], { max: 100, passo: 5, cor: this.cor[i], live: 'pizza', rot: this.pct(a)[i] + '%' })).join('')}${s.q0 ? `<p class="nota">No começo, você marcou ${a.q0}%. <span data-voce>Agora sua fatia está em ${this.pct(a).at(-1)}%.</span></p>` : ''}<p>${U.esc(s.fim)}</p>`;
    },
    cor: ['#78BFC0', '#5B86C9', '#B895C2', '#88B2A0', '#EE6732', '#F7AF2B', '#E0607F'],
    pct: a => { const t = a.w.reduce((x, y) => x + +y, 0) || 1; return a.w.map(x => Math.round(x / t * 100)); },
    svg(s, a) { const t = a.w.reduce((x, y) => x + +y, 0); let o = 0; if (!t) return '<svg viewBox="-104 -104 208 208"><circle r="100" fill="#143256"/></svg>'; return `<svg viewBox="-104 -104 208 208" role="img" aria-label="Gráfico das fatias">${a.w.map((w, i) => { const f = w / t; if (!f) return ''; if (f > .999) return `<circle r="100" fill="${this.cor[i]}"/>`; const A = o * 6.28318, B = (o += f) * 6.28318, m = (A + B) / 2; return `<path d="M0 0L${100 * Math.sin(A)} ${-100 * Math.cos(A)}A100 100 0 ${f > .5 ? 1 : 0} 1 ${100 * Math.sin(B)} ${-100 * Math.cos(B)}Z" fill="${this.cor[i]}" stroke="#0B1E3B" stroke-width="3"/>${f > .07 ? `<text x="${64 * Math.sin(m)}" y="${-64 * Math.cos(m) + 6}" text-anchor="middle" font-size="17" font-weight="600" fill="#0B1E3B">${Math.round(f * 100)}%</text>` : ''}`; }).join('')}</svg>`; },
    live(s, a, r) { const pc = this.pct(a); r.querySelectorAll('output').forEach((o, i) => o.textContent = pc[i] + '%'); const p = r.querySelector('.pizza'); if (p) p.innerHTML = this.svg(s, a); const v = r.querySelector('[data-voce]'); if (v) v.textContent = `Agora sua fatia está em ${this.pct(a).at(-1)}%.`; },
    ok: (s, a) => !s.q0 || a.q1 !== undefined, res(s, a) { const P = s.voce ? [...s.partes, s.voce] : s.partes, p = this.pct(a); return [...(s.q0 ? [['No começo parecia seu', a.q0 + '%']] : []), ...P.map((x, i) => [x, p[i] + '%'])]; }, semIntro: true
  },
  frase: {
    junta: (s, a) => s.partes.map((p, i) => a.p[i] == null ? '' : p[1][a.p[i]]).filter(Boolean).join(' '),
    html(s, a) { a.p ||= []; return s.partes.map((p, i) => `<h3>${U.esc(p[0])}</h3>${U.chips(p[1].map(x => x || 'Pular esta parte'), k => a.p[i] === k, `ex:peca:${i}`)}`).join('') + `<div class="resultado"><h3>Como fica</h3><p>${U.esc(a.txt || 'Toque nas peças acima para montar.')}</p></div>` + U.area('Ajuste com as suas palavras', 'txt', a.txt, { live: 1 }); },
    ok: (s, a) => !!(a.txt || '').trim(), res: (s, a) => [['Frase montada', a.txt]]
  },
  ancora: {
    html(s, a) { const n = s.passos.length, i = Math.min(a.i ?? 0, n - 1), fim = (a.i ?? 0) >= n; return `<div class="resp" aria-hidden="true"><i></i></div>${fim ? '<p style="text-align:center">Isso já é o exercício: sair, notar e voltar. Quantas vezes forem precisas.</p>' + U.btn('ex:i:0', 'Repetir', { c: 'txt' }) : `<div class="card"><p class="mini">${i + 1} de ${n}</p><p style="font-size:19px">${U.esc(s.passos[i])}</p></div>${U.btn(`ex:i:${i + 1}`, i + 1 < n ? 'Seguir' : 'Terminar', { c: 'alt' })}`}`; },
    ok: () => true, res: (s, a) => [['Exercício', (a.i ?? 0) >= s.passos.length ? 'Fez até o fim' : 'Fez uma parte']]
  },
  cadeiras: {
    html(s, a) {
      a.v ||= []; const n = s.rodadas.length, i = a.i ?? 0;
      if (i >= n) return `<div class="resultado"><h3>O que o Lume respondeu</h3>${s.rodadas.map((r, k) => `<small>${VS.MODOS[r[0]].nome}: "${U.esc(r[1])}"</small><p style="margin-top:2px">${U.esc(a.v[k] || '(em silêncio)')}</p>`).join('')}</div><p>${U.esc(s.fim)}</p>${U.btn('ex:i:0', 'Rever as cadeiras', { c: 'alt' })}`;
      const [m, fala, sug] = s.rodadas[i], M = VS.MODOS[m];
      return `<div class="retrato" style="height:210px;flex:none"><img src="img/${m}.webp" alt="${M.nome}, ${M.leigo}"></div><div class="balao" style="--c:${M.cor};min-height:0"><b>${M.nome} · ${M.leigo}</b><p>${U.esc(fala)}</p></div>${U.area('Lume responde', 'v.' + i, a.v[i], { ph: 'Com a sua voz' })}${U.chips(sug, (_, o) => a.v[i] === o, `ex:resp:${i}`)}${U.btn(`ex:i:${i + 1}`, i + 1 < n ? 'Próxima cadeira' : 'Ver a conversa', { c: 'alt' })}`;
    },
    ok: (s, a) => (a.i ?? 0) >= s.rodadas.length, res: (s, a) => s.rodadas.map((r, i) => [`${VS.MODOS[r[0]].nome}: "${r[1]}"`, a.v?.[i]])
  },
  onda: {
    html(s, a) {
      if (a.fim) return `<div class="onda">${this.svg(a.pts, 1)}<p>A sua onda</p></div><p>${this.leitura(a.pts)}</p>${U.btn('ex:refaz', 'Acompanhar outra vez', { c: 'alt' })}`;
      return `<div class="onda" id="onda" tabindex="0" role="slider" aria-label="Altura da urgência" aria-valuemin="0" aria-valuemax="10" aria-valuenow="5">${this.svg([], 0)}<p>Toque em começar. Depois mantenha o dedo aqui, na altura do que você sente.</p></div><p class="mini">Em cima é mais forte, embaixo é mais fraco. No teclado, use as setas.</p>${U.btn('onda', 'Começar', { c: 'alt' })}${U.btn('ex:pula', 'Prefiro só ler desta vez', { c: 'txt' })}`;
    },
    svg(p, fim) { const w = 300, h = 290, n = Math.max(p.length - 1, 1), X = i => fim ? i / n * w : i * 300 / 60 * (window.__ondaSeg || 1), Y = v => 262 - v * 19; const d = p.length ? 'M' + p.map((v, i) => `${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('L') : ''; return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${d ? `<path d="${d}L${X(p.length - 1).toFixed(1)} ${h}L0 ${h}Z" fill="#0B7189" opacity=".75"/><path d="${d}" fill="none" stroke="#78BFC0" stroke-width="4" vector-effect="non-scaling-stroke"/>` : '<path d="M0 180Q75 150 150 180T300 180V290H0Z" fill="#0B7189" opacity=".5"/>'}</svg>`; },
    leitura(p) { if (!p || !p.length) return 'Você escolheu não acompanhar agora. Dá para voltar quando quiser.'; const a = p[0], b = p.at(-1), m = Math.max(...p), n = Math.min(...p); return `Começou perto de ${Math.round(a)}, chegou a ${Math.round(m)} e terminou perto de ${Math.round(b)}. ${m - n < 1.5 ? 'Ficou parecida o tempo todo. Você também ficou.' : b < a - 1 ? 'Ela baixou sem você precisar obedecer a ela.' : b > a + 1 ? 'Ela ainda está alta, e você continuou aqui. Isso é o exercício.' : 'Subiu, desceu e voltou perto do começo. Você acompanhou.'}`; },
    ok: (s, a) => !!a.fim, res(s, a) { return [['A onda', a.pts?.length ? this.leitura(a.pts) : 'Não acompanhou desta vez']]; }
  },
  bussola: {
    html: (s, a) => { a.v ||= []; return `${U.chips(VS.VALORES, (_, o) => a.v.includes(o), 'ex:tog3:v')}<p class="mini">${a.v.length} de 3</p>${a.v.length ? U.area(s.q2, 't', a.t, { ph: 'Uma frase basta' }) + U.chips(s.sug, (_, o) => a.t === o, 'ex:poe:t') : ''}`; },
    ok: (s, a) => !!a.v?.length, res: (s, a) => [['Valores escolhidos', a.v.join(', ')], [s.q2, a.t]]
  },
  escada: {
    html(s, a) { a.d ||= s.sug.map((_, i) => ({ t: '', n: 20 + i * 20 })); return `${U.linha(s.porta, 'porta', a.porta, 'Ex.: pedir ajuda, voltar a dirigir, uma conversa')}${a.d.map((d, i) => `<div class="card">${U.linha('Degrau ' + (i + 1), `d.${i}.t`, d.t, s.sug[i])}${U.faixa('Desconforto esperado', `d.${i}.n`, d.n, { max: 100, passo: 5, cor: '#EE6732' })}</div>`).join('')}<p class="mini">O primeiro degrau deve parecer possível, ainda que incômodo.</p>`; },
    ok: (s, a) => !!(a.d?.[0]?.t || '').trim(), res: (s, a) => [['Porta', a.porta], ...a.d.filter(d => d.t).map((d, i) => [`Degrau ${i + 1} (${d.n}/100)`, d.t])]
  },
  continuum: {
    html(s, a) { a.v ||= s.itens.map((_, i) => 50); return `<div class="pontas"><span>${U.esc(s.esq)}</span><span>${U.esc(s.dir)}</span></div>${s.itens.map((t, i) => U.faixa(t, 'v.' + i, a.v[i], { max: 100, passo: 5, cor: ['#78BFC0', '#F7AF2B', '#B895C2', '#EE6732'][i % 4] })).join('')}<p class="nota">${U.esc(s.fim)}</p>`; },
    ok: () => true, res: (s, a) => s.itens.map((t, i) => [t, `${a.v?.[i] ?? 50} de 100`])
  },
  observador: {
    html(s, a) { a.v ||= []; return s.momentos.map((m, i) => U.linha(m[0], 'v.' + i, a.v[i], m[1])).join('') + (a.f ? `<div class="card luz">${s.fim.map(f => `<p>${U.esc(f)}</p>`).join('')}</div>` : U.btn('ex:f:1', 'Continuar a leitura', { c: 'alt' })); },
    ok: (s, a) => !!a.f, res: (s, a) => s.momentos.map((m, i) => [m[0], a.v?.[i]])
  }
};
