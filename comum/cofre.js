/* Vislume · cofre
   1) Guarda local: AES-GCM 256 com chave derivada da senha (PBKDF2-SHA-256, 310 mil iterações).
   2) Troca entre paciente e psicólogo: ECDH P-256 efêmero + HKDF + AES-GCM. Só abre quem tem a chave privada.
   Nada aqui usa servidor. Sem senha não há recuperação. */
window.Cofre = (() => {
  const S = globalThis.crypto && crypto.subtle, te = new TextEncoder(), td = new TextDecoder(), IT = 310000;
  const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const un = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const rnd = n => crypto.getRandomValues(new Uint8Array(n));
  const flow = async (u, C, f) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new C(f))).arrayBuffer());
  /* primeiro byte diz se está comprimido */
  const pack = async o => { const u = te.encode(JSON.stringify(o)); try { const z = await flow(u, CompressionStream, 'deflate-raw'); return cat([Uint8Array.of(1), z]); } catch { return cat([Uint8Array.of(0), u]); } };
  const unpack = async u => JSON.parse(td.decode(u[0] ? await flow(u.subarray(1), DecompressionStream, 'deflate-raw') : u.subarray(1)));
  const cat = a => { const r = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { r.set(x, i); i += x.length; } return r; };

  const derivar = async (senha, sal) => S.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: IT }, await S.importKey('raw', te.encode(senha), 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  const fechar = async (k, o) => { const iv = rnd(12); return b64(cat([iv, new Uint8Array(await S.encrypt({ name: 'AES-GCM', iv }, k, await pack(o)))])); };
  const abrir = async (k, t) => { const u = un(t); return unpack(new Uint8Array(await S.decrypt({ name: 'AES-GCM', iv: u.subarray(0, 12) }, k, u.subarray(12)))); };

  const EC = { name: 'ECDH', namedCurve: 'P-256' };
  const par = async () => { const p = await S.generateKey(EC, true, ['deriveBits']); return { pub: b64(new Uint8Array(await S.exportKey('raw', p.publicKey))), priv: await S.exportKey('jwk', p.privateKey) }; };
  const hk = async (priv, pubRaw, sal) => {
    const bits = await S.deriveBits({ name: 'ECDH', public: await S.importKey('raw', pubRaw, EC, false, []) }, priv, 256);
    return S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: sal, info: te.encode('vislume-v1') }, await S.importKey('raw', bits, 'HKDF', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  };
  const selar = async (pub, o) => { const e = await S.generateKey(EC, true, ['deriveBits']), ep = new Uint8Array(await S.exportKey('raw', e.publicKey)), iv = rnd(12), k = await hk(e.privateKey, un(pub), ep); return b64(cat([ep, iv, new Uint8Array(await S.encrypt({ name: 'AES-GCM', iv }, k, await pack(o)))])); };
  const deslacrar = async (jwk, t) => { const u = un(t), ep = u.slice(0, 65), k = await hk(await S.importKey('jwk', jwk, EC, false, ['deriveBits']), ep, ep); return unpack(new Uint8Array(await S.decrypt({ name: 'AES-GCM', iv: u.subarray(65, 77) }, k, u.subarray(77)))); };

  /* Códigos de troca. VSLC = convite aberto; VSLE = convite só para aquele paciente; VSLP = envio só para o psicólogo. */
  /* termina em ponto: assim dá para notar código cortado e ignorar o texto que vier em volta */
  const limpar = t => { t = String(t).replace(/\s+/g, ''); const m = t.match(/(VSL[CEP]\.[A-Za-z0-9_-]+)\./); if (m) return m[1]; if (/VSL[CEP]\./.test(t)) throw Error('cortado'); return ''; };
  const codigo = {
    convite: async (o, pubPac) => (pubPac ? 'VSLE.' + await selar(pubPac, o) : 'VSLC.' + b64(await pack(o))) + '.',
    lerConvite: async (t, jwk) => { t = limpar(t); if (t.startsWith('VSLC.')) return unpack(un(t.slice(5))); if (t.startsWith('VSLE.')) { if (!jwk) throw Error('outro-aparelho'); try { return await deslacrar(jwk, t.slice(5)); } catch { throw Error('outro-aparelho'); } } throw Error(t ? 'tipo' : 'vazio'); },
    envio: async (pubPsi, o) => 'VSLP.' + await selar(pubPsi, o) + '.',
    lerEnvio: async (jwk, t) => { t = limpar(t); if (!t) throw Error('vazio'); if (!t.startsWith('VSLP.')) throw Error('tipo'); try { return await deslacrar(jwk, t.slice(5)); } catch { throw Error('chave'); } }
  };

  /* Guarda: aberta (texto) ou com senha. set() grava na ordem das chamadas. */
  class Guarda {
    constructor(nome) { this.n = nome; this.k = null; this.sal = null; this.fila = Promise.resolve(); }
    ler() { try { return JSON.parse(localStorage.getItem(this.n)); } catch { return null; } }
    estado() { const r = this.ler(); return !r ? 'vazia' : r.c ? 'fechada' : 'aberta'; }
    async abrir(senha) { const r = this.ler(); if (!r) return null; if (!r.c) return r.d; const sal = un(r.s), k = await derivar(senha, sal), d = await abrir(k, r.c); this.k = k; this.sal = b64(sal); return d; }
    async comSenha(senha) { const sal = rnd(16); this.k = await derivar(senha, sal); this.sal = b64(sal); }
    semSenha() { this.k = this.sal = null; }
    set(d) { const s = JSON.stringify(d), k = this.k, sal = this.sal; return this.fila = this.fila.catch(() => {}).then(async () => { localStorage.setItem(this.n, JSON.stringify(k ? { v: 1, s: sal, c: await fechar(k, JSON.parse(s)) } : { v: 1, d: JSON.parse(s) })); }); }
    trancar() { this.k = null; }
    apagar() { return this.fila = this.fila.catch(() => {}).then(() => { localStorage.removeItem(this.n); this.semSenha(); }); }
  }
  const id = () => b64(rnd(9));
  return { ok: !!S, par, codigo, Guarda, id, limpar };
})();
