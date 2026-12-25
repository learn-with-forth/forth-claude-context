/* Forth v2.0: dibujos comunes para las animaciones. Se carga después de motor.js y antes de las unidades; todo queda en window.V2.
   (x, y) es el centro del dibujo, salvo donde se indica. p y t son avances; los tamaños van en unidades del lienzo (640 × 300). */
Object.assign(window.V2, (() => {
  const { F, C, S, I, W, SS, RD, BL, SKY, YE, BR, GR, tt, arr, path, rect, circ, dot, line, fig, ez, mx, on, at, rn, atom } = window.V2;
  /* Texto: L normal, M título, N nota. */
  const L = (x, y, s, a = 'm', w = 700, f = F, z = 22) => tt(x, y, s, z, a, w, f);
  const M = (x, y, s, z = 25, f = F) => tt(x, y, s, z, 'm', 800, f);
  const N = (x, y, s, a = 'm', f = F) => tt(x, y, s, 21, a, 600, f);
  /* Una escena por paso: cada función recibe el avance del paso (0 a 1) y el valor del control. */
  const scn = (t, v, ...fs) => { const i = Math.min(fs.length - 1, Math.max(0, Math.ceil(t - 1e-6) - 1)); return fs[i](t - i, v); };
  /* Aparece en a (y se va en b). */
  const ap = (p, a, s, b) => on(ez(p, a, a + .18) * (b ? 1 - ez(p, b, b + .12) : 1), s);
  const wob = (i, t, a) => [a * Math.sin(i * 2.4 + t * 11), a * Math.cos(i * 1.7 + t * 9)];
  const Cb = '#4c5752', Cl = '#86b06f', Na = '#a58bc0', Me = '#c3ccd0';   // carbono, cloro, sodio, metal
  const ball = (x, y, r, f, s = '', z = 21, c = W) => circ(x, y, r, f, 2.6) + (s ? tt(x, y + z * .36, s, z, 'm', 800, c) : '');
  const e = (x, y, r = 8) => circ(x, y, r, BL, 2) + path(`M${(x - r * .45).toFixed(1)} ${y.toFixed(1)}h${(r * .9).toFixed(1)}`, 'none', 2.4, W);
  /* Núcleo con p protones (+) y n neutrones. */
  const nuc = (x, y, p, n, r = 9) => Array.from({ length: p + n }, (_, i) => { const pr = Math.floor((i + 1) * p / (p + n)) > Math.floor(i * p / (p + n)), R = r * 1.12 * Math.sqrt(i + (p + n < 5 ? .6 : 0)), a = i * 2.4, X = x + R * Math.cos(a), Y = y + R * Math.sin(a); return circ(X, Y, r, pr ? C : S, 1.8) + (pr ? path(`M${(X - r * .45).toFixed(1)} ${Y.toFixed(1)}h${(r * .9).toFixed(1)}m${(-r * .45).toFixed(1)} ${(-r * .45).toFixed(1)}v${(r * .9).toFixed(1)}`, 'none', 2, W) : ''); }).join('');
  const ring = (x, y, r, c = GR, w = 2) => circ(x, y, r, 'none', w, c);
  /* Capa con n electrones que giran con a (en vueltas). */
  const shell = (x, y, r, n, a = 0, q = 7) => ring(x, y, r) + Array.from({ length: n }, (_, i) => e(x + r * Math.cos(6.283 * (i / n + a) - 1.57), y + r * Math.sin(6.283 * (i / n + a) - 1.57), q)).join('');
  /* Moléculas: lista de [dx, dy, r, color]. */
  const mol = (x, y, as, rot = 0, k = 1) => at(x, y, as.map(a => atom(...a)).join(''), rot, k);
  const H2O = (x, y, r = 0, k = 1) => mol(x, y, [[-10, 9, 7, W], [10, 9, 7, W], [0, 0, 11, RD]], r, k);
  const O2 = (x, y, r = 0, k = 1) => mol(x, y, [[-10, 0, 11, RD], [10, 0, 11, RD]], r, k);
  const H2 = (x, y, r = 0, k = 1) => mol(x, y, [[-7, 0, 8, W], [7, 0, 8, W]], r, k);
  const N2 = (x, y, r = 0, k = 1) => mol(x, y, [[-9, 0, 11, BL], [9, 0, 11, BL]], r, k);
  const CO2 = (x, y, r = 0, k = 1) => mol(x, y, [[-20, 0, 11, RD], [20, 0, 11, RD], [0, 0, 12, Cb]], r, k);
  const NH3 = (x, y, r = 0, k = 1) => mol(x, y, [[-13, 8, 7, W], [13, 8, 7, W], [0, 14, 7, W], [0, 0, 11, BL]], r, k);
  const CH4 = (x, y, r = 0, k = 1) => mol(x, y, [[-13, -9, 7, W], [13, -9, 7, W], [-10, 12, 7, W], [10, 12, 7, W], [0, 0, 12, Cb]], r, k);
  /* n partículas que rebotan en la caja (x, y, w, h desde la esquina). f = color, o función (x, y, i) que dibuja otra cosa. */
  const tri = u => { const q = ((u % 2) + 2) % 2; return q > 1 ? 2 - q : q; };
  const gas = (n, x, y, w, h, t, f = C, r = 9, sp = 1.4) => Array.from({ length: n }, (_, i) => { const X = x + r + 2 + (w - 2 * r - 4) * tri(rn(i) * 2 + t * sp * (.6 + rn(i + 50) * .8)), Y = y + r + 2 + (h - 2 * r - 4) * tri(rn(i + 90) * 2 + t * sp * (.6 + rn(i + 130) * .8)); return typeof f === 'function' ? f(X, Y, i) : circ(X, Y, r, f, 2); }).join('');
  /* Recipientes: x, y = esquina superior izquierda; lv = nivel de 0 a 1. */
  const beaker = (x, y, w, h, lv = .6, f = SKY) => (lv > 0 ? `<path d="M${x} ${y + h * (1 - lv)}H${x + w}V${y + h - 6}q0 6-6 6H${x + 6}q-6 0-6-6Z" fill="${f}"/>` : '') + path(`M${x - 6} ${y}h6V${y + h - 6}q0 6 6 6H${x + w - 6}q6 0 6-6V${y}h6`, 'none', 4);
  const piston = (x, y, w, h, lv, f = '#eef4f5') => { const Y = y + h * (1 - lv); return `<rect x="${x}" y="${Y}" width="${w}" height="${h * lv}" fill="${f}"/>` + rect(x + w / 2 - 6, y - 26, 12, Y - y + 26, S, 0, 2.4) + rect(x + 3, Y - 14, w - 6, 14, F, 3, 0) + path(`M${x} ${y - 6}V${y + h}H${x + w}V${y - 6}`, 'none', 4.5); };
  const therm = (x, y, h, p, f = RD) => rect(x - 9, y, 18, h, W, 9, 2.6) + circ(x, y + h + 6, 15, f, 2.6) + `<rect x="${x - 4}" y="${y + 6 + (h - 6) * (1 - p)}" width="8" height="${(h - 6) * p + 6}" rx="3" fill="${f}"/>`;
  const flame = (x, y, k = 1) => at(x, y, `<path d="M0 0C-26-4-22-34-4-52-2-36 8-36 10-46 24-26 22-4 0 0Z" fill="${C}" stroke="${F}" stroke-width="3"/><path d="M0-3C-11-6-8-20 1-27 10-18 10-5 0-3Z" fill="${YE}"/>`, 0, k);
  const spark = (x, y, r = 16, c = YE) => path(Array.from({ length: 8 }, (_, i) => { const a = i * .785; return `M${(x + r * .5 * Math.cos(a)).toFixed(1)} ${(y + r * .5 * Math.sin(a)).toFixed(1)}L${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`; }).join(''), 'none', 3.6, c);
  /* Rótulo con fondo; (x, y) = centro. */
  const tag = (x, y, w, s, f = F, c = I, z = 22, h = 40) => rect(x - w / 2, y - h / 2, w, h, f, 8, 0) + tt(x, y + z * .36, s, z, 'm', 800, c);
  /* Casilla de la tabla periódica; esquina superior izquierda. */
  const cell = (x, y, w, s, z = '', f = SS) => rect(x, y, w, w, f, 5, 2.4) + tt(x + w / 2, y + w / 2 + (z !== '' ? 16 : 8), s, 25, 'm', 800) + (z !== '' ? tt(x + 6, y + 21, z, 21, 's', 600) : '');
  /* Gráfica: origen (x, y), ancho, alto, nombre de cada eje. */
  const gr = (x, y, w, h, xl = '', yl = '') => arr(x, y, x + w, y, F, 2.6) + arr(x, y, x, y - h, F, 2.6) + (xl ? N(x + w, y + 27, xl, 'e') : '') + (yl ? N(x + 12, y - h + 16, yl, 's') : '');
  /* Curva de f(u), u de 0 a 1, dibujada hasta p. X, Y convierten a coordenadas. */
  const curve = (f, X, Y, p = 1, c = C, w = 6, a = 0) => { const k = Math.max(2, Math.ceil(50 * (p - a))); return p <= a ? '' : line(Array.from({ length: k + 1 }, (_, i) => { const u = a + (p - a) * i / k; return [X(u), Y(f(u))]; }), c, w); };
  /* Barra hacia arriba desde la base y; x = centro. */
  const bar = (x, y, w, h, f = C) => h < 1 ? '' : rect(x - w / 2, y - h, w, h, f, 3, 2.6);
  /* Flecha curva; b = cuánto se arquea (positivo: a la izquierda del avance). */
  const crv = (x1, y1, x2, y2, b = 40, c = C, w = 4) => { const d = Math.hypot(x2 - x1, y2 - y1), mxx = (x1 + x2) / 2 + b * (y2 - y1) / d, my = (y1 + y2) / 2 - b * (x2 - x1) / d, a = Math.atan2(y2 - my, x2 - mxx), k = 13; return path(`M${x1} ${y1}Q${mxx.toFixed(1)} ${my.toFixed(1)} ${(x2 - 9 * Math.cos(a)).toFixed(1)} ${(y2 - 9 * Math.sin(a)).toFixed(1)}`, 'none', w, c) + `<path d="M${x2} ${y2}L${(x2 - k * Math.cos(a - .5)).toFixed(1)} ${(y2 - k * Math.sin(a - .5)).toFixed(1)}L${(x2 - k * Math.cos(a + .5)).toFixed(1)} ${(y2 - k * Math.sin(a + .5)).toFixed(1)}Z" fill="${c}"/>`; };
  /* Balanza de brazos; tl de −1 (baja la izquierda) a 1. a y b se dibujan sobre cada plato. */
  const scale = (x, y, tl, a = '', b = '', w = 150) => { const d = tl * 26; return path(`M${x} ${y}V${y + 120}M${x - 44} ${y + 122}h88`, 'none', 6) + path(`M${x - w} ${y - d}L${x + w} ${y + d}`, 'none', 6) + [[-w, -d, a], [w, d, b]].map(([dx, dy, s]) => at(x + dx, y + dy, path('M0 0L-46 62H46Z', 'none', 2.4) + path('M-56 62H56', 'none', 6) + at(0, 60, s))).join('') + dot(x, y, 8); };
  const walk = (x, y, k, ph, dir = 1, shirt = C) => { const s = Math.sin(ph) * 13; return `<g transform="translate(${x.toFixed(1)} ${y}) scale(${dir * k} ${k})">${fig(0, 0, 1, { ll: [[-s * .7 + 2, -24], [-s, -3]], lr: [[s * .7 + 2, -24], [s, -3]], la: [[s * .6, -58], [s, -44]], ra: [[-s * .6, -58], [-s, -44]], shirt })}</g>`; };
  const sg = (v, d = 1) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d);
  /* Renglones de un cálculo que van apareciendo: [[texto, momento], …]; h = separación. */
  const calc = (p, x, y, rows, h = 40, z = 25) => rows.map(([s, a = 0, f = F], i) => ap(p, a, M(x, y + i * h, s, z, f))).join('');
  /* Estructuras: enlace de n líneas (acortado en r por cada extremo), par solitario hacia el ángulo a (grados, 0 = derecha, positivo hacia arriba) y red de iones. */
  const bd = (x1, y1, x2, y2, n = 1, r = 17, c = F, w = 4) => { const d = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / d, v = (y2 - y1) / d; return Array.from({ length: n }, (_, i) => { const o = (i - (n - 1) / 2) * 9; return path(`M${(x1 + u * r - v * o).toFixed(1)} ${(y1 + v * r + u * o).toFixed(1)}L${(x2 - u * r - v * o).toFixed(1)} ${(y2 - v * r + u * o).toFixed(1)}`, 'none', w, c); }).join(''); };
  const lp = (x, y, a, d = 24, c = C, r = 4.5) => { const q = a * Math.PI / 180, X = x + d * Math.cos(q), Y = y - d * Math.sin(q); return [-1, 1].map(s => dot(X + s * 7 * Math.sin(q), Y + s * 7 * Math.cos(q), r, c)).join(''); };
  const at2 = (x, y, s, z = 32, c = F) => tt(x, y + z * .36, s, z, 'm', 800, c);
  const lattice = (x, y, nx, ny, g, ra, rb, fa = C, fb = Cl, sa = '', sb = '', off = () => [0, 0]) => Array.from({ length: nx * ny }, (_, i) => { const a = i % nx, b = i / nx | 0, k = (a + b) % 2, [dx, dy] = off(a, b, i); return ball(x + a * g + dx, y + b * g + dy, k ? rb : ra, k ? fb : fa, k ? sb : sa, 21); }).join('');
  /* Atajos para escribir los pasos y las notas del maestro. */
  const st = (cap, ask, s = 4) => ({ s, cap, ask }), es = (uso, error, clave) => ({ uso, error, clave });
  return { bd, lp, at2, lattice, st, es, L, M, N, scn, ap, wob, Cb, Cl, Na, Me, ball, e, nuc, ring, shell, mol, H2O, O2, H2, N2, CO2, NH3, CH4, tri, gas, beaker, piston, therm, flame, spark, tag, cell, gr, curve, bar, crv, scale, walk, sg, calc };
})());
