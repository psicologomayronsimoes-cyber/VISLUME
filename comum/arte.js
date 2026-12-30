/* Vislume · símbolo, ícones e figuras de papel (SVG) */
window.Arte = (() => {
  const L = {
    e: 'M90 150C95.34 113.18 67.62 78.09 35.99 65.46C31.59 104.04 58.48 141.84 90 150Z', e2: 'M78.84 133.28C80.11 112.22 65.31 92.91 47.2 84.42C47.82 109.01 60.79 127.02 78.84 133.28Z',
    d: 'M102 150C96.66 113.18 124.38 78.09 156.01 65.46C160.41 104.04 133.52 141.84 102 150Z', d2: 'M113.16 133.28C111.89 112.22 126.69 92.91 144.8 84.42C144.18 109.01 131.21 127.02 113.16 133.28Z' };
  const simbolo = (noite = true) => `<svg class="simb" viewBox="26 40 140 116" aria-hidden="true"><path d="${L.e}" fill="${noite ? '#0B7189' : '#02596C'}"/><path d="${L.e2}" fill="#78BFC0"/><path d="${L.d}" fill="${noite ? '#6A4891' : '#472F63'}"/><path d="${L.d2}" fill="#B895C2"/><circle cx="96" cy="60" r="13" fill="#F7AF2B"/></svg>`;

  /* folha vertical 100×200, usada em marcadores e espelhos */
  const folha = 'M50 0C92 44 92 156 50 200C8 156 8 44 50 0Z';

  const PELE = ['#F2D3B8', '#D9A57E', '#B47B52', '#8A5735', '#5B3623', '#8FBCC4', '#B895C2'];
  const CABELO_COR = ['#3A3052', '#5A372B', '#8A5A34', '#C98A3D', '#9AA3B0', '#6A4891', '#0B7189', '#C92F61'];
  const MANTO = [['#0B7189', '#78BFC0'], ['#6A4891', '#B895C2'], ['#143C69', '#8FBCC4'], ['#1C6B5E', '#88B2A0'], ['#A9264F', '#E79BB4'], ['#C9562A', '#F7AF2B']];
  const CABELOS = {
    curto: c => `<path d="M62 74C58 42 78 24 100 24C124 24 142 42 138 74C132 60 118 52 98 54C80 55 68 62 62 74Z" fill="${c}"/>`,
    ondulado: c => `<path d="M60 116C44 92 52 30 100 24C148 30 156 92 140 116C142 88 132 62 100 58C70 62 58 88 60 116Z" fill="${c}"/>`,
    longo: c => `<path d="M56 160C40 110 48 26 100 24C152 26 160 110 144 160C138 130 142 74 112 56C84 60 66 76 64 106C62 126 60 144 56 160Z" fill="${c}"/>`,
    crespo: c => `<g fill="${c}"><circle cx="70" cy="56" r="22"/><circle cx="100" cy="40" r="26"/><circle cx="130" cy="56" r="22"/><circle cx="60" cy="80" r="15"/><circle cx="140" cy="80" r="15"/></g>`,
    coque: c => `<circle cx="100" cy="18" r="17" fill="${c}"/><path d="M62 78C56 44 76 28 100 28C126 28 144 46 138 78C128 58 114 52 98 54C80 56 70 64 62 78Z" fill="${c}"/>`,
    raspado: c => `<path d="M64 62C68 38 84 28 100 28C118 28 132 38 136 62C122 48 78 48 64 62Z" fill="${c}" opacity=".75"/>`,
    lenco: (c, m) => `<path d="M54 130C42 84 58 24 100 22C142 24 158 84 146 130C140 96 132 62 100 56C68 62 60 96 54 130Z" fill="${m[0]}"/><path d="M54 130C52 100 66 40 118 26C84 48 68 86 64 118Z" fill="${m[1]}"/>`,
    nenhum: () => ''
  };
  const EXTRAS = {
    nenhum: () => '', oculos: () => '<g fill="none" stroke="#0B1E3B" stroke-width="3.5"><circle cx="84" cy="84" r="12"/><circle cx="116" cy="84" r="12"/><path d="M96 84h8M72 82l-8-3M128 82l8-3"/></g>',
    cachecol: m => `<path d="M66 126C84 142 118 142 134 126C142 140 136 152 120 156C96 162 70 154 62 144Z" fill="${m[1]}"/><path d="M112 152C124 168 122 190 116 204C106 196 100 174 102 156Z" fill="${m[1]}" opacity=".85"/>`,
    brincos: () => '<g fill="#F7AF2B"><circle cx="63" cy="102" r="4.5"/><circle cx="137" cy="102" r="4.5"/></g>',
    barba: (m, c) => `<path d="M66 90C68 120 84 134 100 134C116 134 132 120 134 90C126 106 114 108 100 108C86 108 74 106 66 90Z" fill="${c}"/>`
  };
  const LANTERNAS = ['#F7AF2B', '#EE6732', '#F9DDA0', '#E79BB4'];
  let n = 0;
  const figura = (o = {}, luz = true) => {
    const p = { pele: 1, cor: 0, cabelo: 'curto', manto: 0, extra: 'nenhum', luz: 0, ...o }, m = MANTO[p.manto] || MANTO[0], c = CABELO_COR[p.cor] || CABELO_COR[0], s = PELE[p.pele] || PELE[1], g = LANTERNAS[p.luz] || LANTERNAS[0], i = 'f' + (++n);
    return `<svg class="fig" viewBox="0 0 200 240" role="img" aria-label="Figura de papel"><defs><filter id="${i}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#04102A" flood-opacity=".55"/></filter><radialGradient id="${i}g"><stop offset="0" stop-color="${g}" stop-opacity=".75"/><stop offset="1" stop-color="${g}" stop-opacity="0"/></radialGradient></defs>
<g filter="url(#${i})"><path d="M18 240C20 176 58 142 100 138C142 142 180 176 182 240Z" fill="${m[0]}"/></g><g filter="url(#${i})"><path d="M30 240C40 188 70 156 100 146C92 180 88 210 92 240Z" fill="${m[1]}"/></g>
<path d="M86 112h28v28c-8 12-20 12-28 0Z" fill="${s}" filter="brightness(.82)"/><g filter="url(#${i})"><ellipse cx="100" cy="82" rx="38" ry="46" fill="${s}"/></g><path d="M100 36C80 40 66 58 64 84C64 108 80 126 98 128C84 104 84 62 100 36Z" fill="#fff" opacity=".12"/>
${p.extra === 'barba' ? EXTRAS.barba(m, c) : ''}<g filter="url(#${i})">${(CABELOS[p.cabelo] || CABELOS.curto)(c, m)}</g>${p.extra !== 'barba' ? `<g filter="url(#${i})">${(EXTRAS[p.extra] || EXTRAS.nenhum)(m, c)}</g>` : ''}
${luz ? `<circle cx="150" cy="200" r="46" fill="url(#${i}g)"/><g filter="url(#${i})"><path d="M142 178c0-12 16-12 16 0" fill="none" stroke="#0B1E3B" stroke-width="3"/><path d="M138 182h24l4 34h-32Z" fill="#12305B"/><path d="M150 186c9 9 9 19 0 26c-9-7-9-17 0-26Z" fill="${g}"/></g>` : ''}</svg>`;
  };
  const GENTE = { alex: { pele: 2, cor: 0, cabelo: 'ondulado', manto: 4 }, nara: { pele: 3, cor: 0, cabelo: 'crespo', manto: 5, extra: 'brincos' }, teo: { pele: 1, cor: 1, cabelo: 'curto', manto: 2 }, bruno: { pele: 0, cor: 2, cabelo: 'curto', manto: 5, extra: 'barba' }, irene: { pele: 1, cor: 4, cabelo: 'coque', manto: 3, extra: 'oculos' }, marta: { pele: 4, cor: 0, cabelo: 'coque', manto: 2, extra: 'brincos' }, lia: { pele: 1, cor: 1, cabelo: 'longo', manto: 1 }, cris: { pele: 1, cor: 1, cabelo: 'ondulado', manto: 4, extra: 'oculos' }, saulo: { pele: 3, cor: 0, cabelo: 'raspado', manto: 0 } };
  const I = { /* ícones de traço, 24×24 */
    mapa: 'M3 7l6-3l6 3l6-3v13l-6 3l-6-3l-6 3ZM9 4v13M15 7v13', diario: 'M6 4h10a2 2 0 0 1 2 2v14H8a2 2 0 0 1-2-2ZM6 18a2 2 0 0 1 2-2h10M10 8h5', vozes: 'M9 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7ZM3 20c0-4 3-6 6-6s6 2 6 6M16 5a3 3 0 0 1 0 6M18 14c2 1 3 3 3 6', luz: 'M12 3v2M8 8h8l2 11H6ZM12 11c2 2 2 4 0 6c-2-2-2-4 0-6M9 8a3 3 0 0 1 6 0', eu: 'M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8ZM5 20c0-4 3-6 7-6s7 2 7 6',
    volta: 'M15 5l-7 7l7 7', fecha: 'M6 6l12 12M18 6L6 18', ajuda: 'M12 21C6 16 3 13 3 9a4.5 4.5 0 0 1 9-1a4.5 4.5 0 0 1 9 1c0 4-3 7-9 12Z', trava: 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5Z', certo: 'M5 13l4 4L19 7', mais: 'M12 5v14M5 12h14', envia: 'M4 12l16-8l-6 16l-3-7Z', lixo: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', edita: 'M4 20l1-4L16 5l3 3L8 19Z', baixa: 'M12 4v11M7 11l5 5l5-5M5 20h14', chave: 'M8 15a4 4 0 1 1 3-3l9-9M16 7l3 3', olho: 'M3 12c4-6 14-6 18 0c-4 6-14 6-18 0ZM12 14a2 2 0 1 0 0-4a2 2 0 0 0 0 4Z' };
  const icone = k => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[k] || I.mapa}"/></svg>`;
  return { simbolo, folha, figura, icone, GENTE, opcoes: { pele: PELE, cor: CABELO_COR, cabelo: Object.keys(CABELOS), manto: MANTO, extra: Object.keys(EXTRAS), luz: LANTERNAS } };
})();
