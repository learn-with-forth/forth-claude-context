/* Forth: ayudas comunes para dibujar y dar formato en los kits de física. Se carga antes de unidades/PHYS-UU.js.
   Uso, al inicio de cada unidad:  const { F, C, tt, arr, svg } = window.DIB;
   Todas devuelven texto SVG o HTML. En los ángulos y coordenadas, y crece hacia abajo (convención de SVG). */
window.DIB = (() => {
  const F = '#254538', C = '#BB8055', S = '#B9C4AD', I = '#EDF0E7', D = '#172820', W = '#FFFFFF', SS = '#E3E8DC';
  const CR = '#F3E6DB', SK = '#b98560', GR = '#8d9a94', RD = '#c9594a', BL = '#5d8fb3', SKY = '#cfe0e4', YE = '#f0c85a', BR = '#8a5631';
  const n = v => +(+v).toFixed(1);
  /* Texto: los atributos de «o» van primero (en SVG gana el primero). */
  const T = (x, y, s, o = '') => `<text x="${x}" y="${y}" ${o} font-family="Inter,sans-serif" font-size="13" font-weight="600" fill="${F}">${s}</text>`;
  /* Texto corto: x, y, texto, tamaño, ancla (m, s, e), peso, color. */
  const tt = (x, y, s, z = 13, a = 'm', w = 600, f = F) => `<text x="${n(x)}" y="${n(y)}" text-anchor="${{ m: 'middle', s: 'start', e: 'end' }[a]}" font-family="Inter,sans-serif" font-size="${z}" font-weight="${w}" fill="${f}">${s}</text>`;
  /* Subíndice de letras dentro de un SVG: sb('F', 'net', ' = 0') */
  const sb = (a, b, c = '') => `${a}<tspan dy=".25em" font-size=".72em">${b}</tspan>${c ? `<tspan dy="-.18em">${c}</tspan>` : ''}`;
  const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  /* Flecha con punta llena, para vectores. */
  const arr = (x1, y1, x2, y2, c = F, w = 3.5) => {
    const a = Math.atan2(y2 - y1, x2 - x1), L = 5 + 2.2 * w, h = 2.5 + 1.1 * w, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
    return `<path d="M${n(x1)} ${n(y1)}L${n(bx + Math.cos(a))} ${n(by + Math.sin(a))}" stroke="${c}" stroke-width="${w}" fill="none"/><path d="M${n(x2)} ${n(y2)}L${n(bx - h * Math.sin(a))} ${n(by + h * Math.cos(a))}L${n(bx + h * Math.sin(a))} ${n(by - h * Math.cos(a))}Z" fill="${c}"/>`;
  };
  /* Cota: flecha doble y delgada. */
  const dim = (x1, y1, x2, y2, c = F) => arr((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, c, 1.6) + arr((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, c, 1.6);
  const line = (p, c = F, w = 3, fill = 'none', o = '') => `<path d="M${p.map(q => `${n(q[0])} ${n(q[1])}`).join('L')}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${o}/>`;
  const dash = (x1, y1, x2, y2, c = F, w = 1.6) => `<path d="M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}" stroke="${c}" stroke-width="${w}" stroke-dasharray="5 4" fill="none"/>`;
  const path = (d, fill = 'none', w = 3, c = F, o = '') => `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${o}/>`;
  const plot = (f, x0, x1, k = 60) => Array.from({ length: k + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / k; return [x, f(x)]; });
  const rect = (x, y, w, h, fill = W, r = 4, sw = 3, c = F) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="${sw}"/>`;
  const circ = (x, y, r, fill = W, sw = 2.8, c = F) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" stroke="${c}" stroke-width="${sw}"/>`;
  const dot = (x, y, r = 4, f = F) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${f}"/>`;
  /* Ejes con origen (x, y), ancho w, alto h y sus nombres. */
  const axes = (x, y, w, h, xl = '', yl = '', z = 12.5) => arr(x, y, x + w, y, F, 2.2) + arr(x, y, x, y - h, F, 2.2) + (xl ? tt(x + w, y + 17, xl, z, 'e') : '') + (yl ? tt(x + 9, y - h + 9, yl, z, 's') : '');
  const ground = (x1, x2, y, c = F) => { let g = `<path d="M${x1} ${y}H${x2}" stroke="${c}" stroke-width="3"/>`; for (let x = x1 + 8; x < x2; x += 12) g += `<path d="M${x} ${y + 1}l-7 8" stroke="${c}" stroke-width="1.5"/>`; return g; };
  /* Persona: (x, y) = entre los pies; k = escala (mide unos 102·k). Brazos la, ra y piernas ll, lr: puntos relativos. */
  const fig = (x, y, k = 1, o = {}) => {
    const { la = [[-13, -60], [-12, -44]], ra = [[13, -60], [12, -44]], ll = [[-7, -22], [-8, -3]], lr = [[7, -22], [8, -3]], shirt = C, skin = SK, rot = 0, hip = [0, -46], sh = [0, -72], hd = [0, -92], hair = F } = o;
    const pl = p => `M${p.map(q => `${n(q[0])} ${n(q[1])}`).join('L')}`, st = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const arm = p => st(pl([sh, ...p]), F, 9.5) + st(pl([sh, ...p]), skin, 5.5);
    return `<g transform="translate(${x} ${y}) scale(${k}) rotate(${rot})">${arm(la)}${st(pl([hip, ...ll]), F, 9)}${st(pl([hip, ...lr]), F, 9)}${st(pl([sh, hip]), F, 21)}${st(pl([sh, hip]), shirt, 16)}<circle cx="${hd[0]}" cy="${hd[1]}" r="9.5" fill="${skin}" stroke="${F}" stroke-width="2.6"/><path d="M${hd[0] - 10} ${hd[1] - 1}a10 10 0 0 1 20 0q-10-5-20 0Z" fill="${hair}"/>${arm(ra)}</g>`;
  };
  /* Auto visto de lado, mirando a la derecha (dir = -1: a la izquierda). (x, y) = extremo izquierdo sobre el piso; mide 106·k. */
  const car = (x, y, k = 1, c = C, dir = 1) => `<g transform="translate(${dir > 0 ? x : x + 106 * k} ${y}) scale(${k * dir} ${k})"><path d="M3-11V-26q0-6 9-8l14-2 15-15h30l15 16q14 2 16 9V-11Z" fill="${c}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M33-36L44-46H54V-36ZM60-46H69L78-36H60Z" fill="${W}" stroke="${F}" stroke-width="2" stroke-linejoin="round"/><circle cx="25" cy="-10" r="10" fill="${D}"/><circle cx="25" cy="-10" r="4" fill="${S}"/><circle cx="81" cy="-10" r="10" fill="${D}"/><circle cx="81" cy="-10" r="4" fill="${S}"/></g>`;
  /* Avión de pasajeros visto de lado, mirando a la derecha; (x, y) = centro; mide unos 180·k de largo. */
  const jet = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${path('M-10 6L-34 34H-20L18 6Z', S, 2.8)}${path('M-86-8q-2-6 4-6h112q34 2 44 14 0 10-20 12H-60q-20-4-26-20Z', W, 3)}${path('M-84-12L-98-36H-84L-62-14Z', RD, 2.8)}${[-44, -28, -12, 4, 20].map(q => `<rect x="${q}" y="-6" width="8" height="7" rx="2" fill="${SKY}" stroke="${F}" stroke-width="1.6"/>`).join('')}${path('M52-8h12q6 4 8 7H54Z', SKY, 1.8)}</g>`;
  /* Trazo grueso con contorno: brazos, cuerdas, mangueras. */
  const limb = (d, w = 13, c = SK) => `<path d="${d}" fill="none" stroke="${F}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  /* Bloque con etiqueta centrada. */
  const block = (x, y, w, h, s = '', f = C, z = 14) => rect(x, y, w, h, f, 3, 2.8) + (s ? tt(x + w / 2, y + h / 2 + z * .36, s, z, 'm', 800) : '');
  /* Resorte entre dos puntos: m vueltas y amplitud a. */
  const spring = (x1, y1, x2, y2, m = 8, a = 8, c = F, w = 2.8) => {
    const L = Math.hypot(x2 - x1, y2 - y1), u = [(x2 - x1) / L, (y2 - y1) / L], e = Math.min(8, L * .1), p = [[x1, y1], [x1 + u[0] * e, y1 + u[1] * e]];
    for (let i = 0; i < 2 * m; i++) { const d = e + (L - 2 * e) * (i + .5) / (2 * m), s = i % 2 ? -a : a; p.push([x1 + u[0] * d - u[1] * s, y1 + u[1] * d + u[0] * s]); }
    p.push([x2 - u[0] * e, y2 - u[1] * e], [x2, y2]); return line(p, c, w);
  };
  /* Onda senoidal desde x0, largo L, eje en y, amplitud a, longitud de onda l, fase en vueltas. */
  const wave = (x0, y, L, a, l, c = C, w = 3.5, fase = 0) => line(plot(x => y - a * Math.sin(2 * Math.PI * ((x - x0) / l + fase)), x0, x0 + L, Math.max(40, Math.round(L / 2.5))), c, w);
  /* Arco de ángulo con centro (x, y), radio r, de a1 a a2 en grados (0 = derecha, positivo hacia arriba). */
  const ang = (x, y, r, a1, a2, c = C, w = 2.4) => { const q = a => [x + r * Math.cos(a * Math.PI / 180), y - r * Math.sin(a * Math.PI / 180)]; return line(Array.from({ length: 13 }, (_, i) => q(a1 + (a2 - a1) * i / 12)), c, w); };
  const pill = (x, y, w, h, f = SS) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${f}"/>`;
  /* HTML de las notas */
  const LAW = (s, z = 17) => `<p style="font:700 ${z}px/1.4 var(--h);color:var(--forest);margin:7px 0">${s}</p>`;
  const sm = (s, o = '') => `<p style="font-size:13px;margin-top:5px;${o}">${s}</p>`;
  const fr = (a, b) => `<span style="display:inline-block;vertical-align:middle;text-align:center;line-height:1.2;margin:0 2px"><span style="display:block;border-bottom:1.6px solid;padding:0 4px 1px">${a}</span><span style="display:block;padding:1px 4px 0">${b}</span></span>`;
  /* Encabezado con ancho mínimo, para columnas que llena el alumno. */
  const hw = (s, w) => `<span style="display:inline-block;min-width:min(${w}px,calc(16vw - 24px))">${s}</span>`;
  const tab = (head, rows) => `<table>${head ? `<thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, T, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, pill, LAW, sm, fr, hw, tab };
})();
