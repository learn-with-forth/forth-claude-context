/* Forth: kits v1.0, unidad PHYS-03 Forces and Newton's Laws. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
/* Carrito de súper: (x, y) = piso bajo la rueda trasera. */
const cart = (x, y, full) => `<g transform="translate(${x} ${y})">${full ? [[14, -74, 16, 22, YE], [32, -82, 14, 30, RD], [48, -72, 20, 20, BL], [24, -66, 26, 18, '#6d9a6b'], [60, -64, 10, 14, C]].map(([a, b, w, h, f]) => rect(a, b, w, h, f, 2, 2.2)).join('') : ''}${path('M-14-64H4L14-22H64L76-56H7', 'none', 3.4)}${path('M4-56L14-24H63L74-54Z', full ? '#dfe5d8' : 'none', 2.4)}<path d="M9-44H71M12-33H67M24-55L28-24M40-55V-24M57-55L52-24" stroke="${F}" stroke-width="1.5"/>${path('M14-22L10-10H62', 'none', 3)}${circ(16, -5, 5, W, 2.6)}${circ(58, -5, 5, W, 2.6)}</g>`;
const push = { ra: [[14, -66], [30, -62]], la: [[12, -64], [29, -60]], ll: [[-8, -24], [-26, -4]], lr: [[10, -26], [4, -3]], rot: 10 };

window.ART = Object.assign(window.ART || {}, {
  chairsit: () => svg(300, 160, 'A person sits on a chair and reads a book', `
    ${ground(40, 260, 148)}${path('M124 56V146M124 102H172V146', 'none', 6, BR)}${path('M124 56V146M124 102H172V146', 'none', 1.5)}${rect(120, 96, 58, 9, C, 2, 2.6)}${rect(118, 50, 9, 48, C, 2, 2.6)}
    ${fig(146, 140, 1, { ll: [[26, -42], [28, -4]], lr: [[24, -46], [38, -6]], ra: [[16, -58], [34, -62]], la: [[14, -56], [32, -60]], shirt: BL })}
    ${path('M172 72l16-6 16 8-14 8Z', W, 2.6)}${path('M188 66l-2 16', 'none', 1.6)}${tt(222, 60, '?', 28, 'm', 800, BR)}`),

  forces5: () => {
    const c = (x, y, g, a, b) => `<g transform="translate(${x} ${y})">${pill(0, 0, 140, 80, I)}${g}${tt(94, 34, a, 13.5, 'm', 800)}${tt(94, 52, b, 12.5, 'm', 500)}</g>`;
    return svg(440, 172, 'Five forces: normal, friction and tension by contact; gravity and magnetic force at a distance', `
      ${c(4, 0, rect(12, 34, 30, 22, C, 2, 2.4) + `<path d="M6 57h44" stroke="${F}" stroke-width="3"/>` + arr(27, 34, 27, 8, F, 3), 'normal', 'surface pushes')}
      ${c(150, 0, rect(14, 34, 30, 22, C, 2, 2.4) + `<path d="M6 57h46" stroke="${F}" stroke-width="3"/>` + arr(24, 66, 4, 66, F, 3), 'friction', 'surface rubs')}
      ${c(296, 0, `<path d="M28 6V36" stroke="${F}" stroke-width="3"/>` + rect(14, 36, 28, 24, C, 2, 2.4) + arr(44, 34, 44, 10, F, 3), 'tension', 'rope pulls')}
      ${c(76, 88, circ(27, 22, 9, RD, 2.4) + arr(27, 32, 27, 62, F, 3) + `<path d="M6 68h44" stroke="${F}" stroke-width="3"/>`, 'gravity', 'at a distance')}
      ${c(224, 88, path('M8 20h14v8h-6v20h6v8H8Z', RD, 2.2) + rect(40, 28, 10, 20, GR, 1, 2.2) + arr(38, 38, 24, 38, F, 2.6), 'magnetic', 'at a distance')}`);
  },

  bigjet: () => svg(300, 160, 'A passenger jet in the sky above the clouds with a question mark under it', `
    ${[[40, 128, 1], [150, 142, 1.2], [246, 124, .9]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-34 10a12 12 0 0 1 6-22 18 18 0 0 1 34-4 13 13 0 0 1 20 26Z" fill="${W}" stroke="${F}" stroke-width="2.4" stroke-linejoin="round"/></g>`).join('')}
    ${jet(146, 58, 1.35)}${tt(212, 112, '?', 26, 'm', 800, BR)}`),

  fbdbox: () => svg(440, 176, 'A person pulls a box to the right with a rope; next to it, the free-body diagram shows normal force up, weight down, tension to the right and friction to the left', `
    ${ground(6, 206, 140)}${rect(24, 92, 62, 47, C, 3, 3)}<path d="M86 116L150 100" stroke="${F}" stroke-width="3.4"/>${fig(166, 139, .82, { la: [[-12, -62], [-20, -50]], ra: [[-10, -64], [-20, -52]], ll: [[-10, -24], [-16, -3]], lr: [[10, -26], [20, -4]], rot: 9, shirt: BL })}
    ${tt(104, 166, 'the situation', 13, 'm', 600)}${tt(330, 170, 'the free-body diagram', 13, 'm', 600)}
    ${dot(330, 82, 8, C)}${arr(330, 74, 330, 24, F, 4)}${arr(330, 90, 330, 140, F, 4)}${arr(338, 82, 414, 82, F, 4)}${arr(322, 82, 288, 82, F, 4)}
    ${tt(340, 32, 'normal, 50 N', 13, 's', 700)}${tt(340, 138, 'weight, 50 N', 13, 's', 700)}${tt(436, 72, 'pull, 30 N', 13, 'e', 700)}${tt(280, 72, 'friction,', 13, 'e', 700)}${tt(280, 89, '12 N', 13, 'e', 700)}`),

  fbd3: () => {
    const g = (x, n, u, d, l, r) => rect(x - 13, 47, 26, 26, C, 2, 2.4) + tt(x, 65, n, 14, 'm', 800) + (u ? arr(x, 47, x, 47 - u * 1.7, F, 3) + tt(x + 8, 18, `${u} N`, 12.5, 's') : '') + (d ? arr(x, 73, x, 73 + d * 1.7, F, 3) + tt(x + 8, 104, `${d} N`, 12.5, 's') : '') + (l ? arr(x - 13, 60, x - 13 - 12 - l * 3, 60, F, 3) + tt(x - 18, 52, `${l} N`, 12.5, 'e') : '') + (r ? arr(x + 13, 60, x + 13 + 12 + r * 3, 60, F, 3) + tt(x + 18, 52, `${r} N`, 12.5, 's') : '');
    return svg(520, 116, 'Three boxes: A has 20 newtons up and down, 2 left and 6 right; B has 12 up and 20 down; C has 20 up and down and 5 left and right', `${g(80, 'A', 20, 20, 2, 6)}${g(255, 'B', 12, 20, 0, 0)}${g(430, 'C', 20, 20, 5, 5)}`);
  },

  busbrake: () => svg(300, 160, 'Inside a bus, three standing passengers lean toward the front; the driver is braking', `
    ${rect(8, 14, 284, 118, SKY, 14, 3.5)}${rect(8, 104, 284, 28, YE, 6, 3)}${[24, 88, 152].map(x => rect(x, 26, 52, 40, W, 6, 2.2)).join('')}${rect(222, 24, 62, 58, W, 6, 2.2)}
    <path d="M16 22H214" stroke="${F}" stroke-width="3"/>${[[58, BL], [122, RD], [186, C]].map(([x, c]) => `<path d="M${x} 22V38" stroke="${F}" stroke-width="2.4"/>` + fig(x - 16, 112, .8, { rot: 16, ra: [[-2, -88], [-8, -104]], la: [[14, -60], [24, -50]], shirt: c })).join('')}
    ${circ(62, 136, 15, D, 2)}${circ(62, 136, 6, S, 1)}${circ(236, 136, 15, D, 2)}${circ(236, 136, 6, S, 1)}${rect(276, 112, 16, 10, RD, 2, 2)}${tt(250, 100, 'front', 13, 'm', 700)}`),

  firstlaw: () => svg(440, 172, 'Two cases with zero net force: a lamp at rest and a puck that slides at constant velocity over ice', `
    ${pill(4, 4, 150, 164, I)}<path d="M40 14H118" stroke="${F}" stroke-width="4"/><path d="M79 14V56" stroke="${F}" stroke-width="2.6"/>${path('M58 78q4-22 21-22t21 22Z', YE, 2.6)}${arr(108, 74, 108, 38, F, 3.2)}${arr(108, 78, 108, 114, F, 3.2)}${tt(79, 136, 'at rest', 14, 'm', 800)}${tt(79, 155, 'stays at rest', 13, 'm', 500)}
    ${pill(164, 4, 272, 164, I)}<rect x="174" y="82" width="252" height="16" fill="${SKY}"/><path d="M174 82H426" stroke="${F}" stroke-width="2.6"/>${[196, 252, 308].map(x => rect(x - 14, 68, 28, 13, GR, 3, 2)).join('')}${rect(350, 68, 28, 13, F, 3, 2)}${arr(364, 50, 414, 50, C, 4)}${tt(360, 55, 'v', 15, 'e', 800, BR)}
    ${tt(224, 56, 'one photo each second', 12.5, 's', 500).replace('x="224"', 'x="180"')}${tt(300, 120, 'no friction, no net force', 13, 'm', 600)}${tt(300, 140, 'moving', 14, 'm', 800)}${tt(300, 158, 'keeps the same velocity', 13, 'm', 500)}`),

  cartfull: () => svg(300, 160, 'A person pushes hard on a shopping cart full of groceries', `
    ${ground(20, 284, 146)}${cart(140, 146, 1)}${fig(98, 146, .92, { ...push, rot: 16, shirt: C })}`),

  carts3: () => {
    const b = (x, y, m2) => block(x, y, 40, 26, 'm') + (m2 ? block(x, y - 28, 40, 26, 'm') : '') + `<path d="M${x - 6} ${y + 28}h52" stroke="${F}" stroke-width="2.6"/>`;
    return svg(440, 176, 'Three blocks: force F on mass m gives acceleration a; twice the force gives twice the acceleration; twice the mass gives half the acceleration', `
      ${b(100, 14)}${arr(46, 27, 98, 27, F, 4)}${tt(42, 32, 'F', 16, 'e', 800)}${arr(158, 27, 210, 27, C, 4)}${tt(220, 32, 'a', 16, 's', 800, BR)}
      ${b(100, 66)}${arr(16, 79, 98, 79, F, 4)}${tt(12, 70, '2F', 16, 's', 800)}${arr(158, 79, 262, 79, C, 4)}${tt(272, 84, '2a: twice the force', 13.5, 's', 700, BR)}
      ${b(100, 142, 1)}${arr(46, 142, 98, 142, F, 4)}${tt(42, 147, 'F', 16, 'e', 800)}${arr(158, 142, 184, 142, C, 4)}${tt(194, 147, '½ a: twice the mass', 13.5, 's', 700, BR)}${tt(272, 32, 'start here', 13.5, 's', 500)}`);
  },

  walker: () => svg(300, 160, 'A person walks along a sidewalk; a question mark is near the back foot', `
    ${ground(16, 284, 138)}${fig(146, 138, 1.18, { ll: [[-12, -26], [-26, -5]], lr: [[14, -28], [18, -4]], la: [[14, -60], [22, -46]], ra: [[-14, -60], [-22, -46]], rot: 4, shirt: RD })}
    ${tt(96, 122, '?', 26, 'm', 800, BR)}${path('M196 40h46m-12-9l12 9-12 9', 'none', 4)}`),

  stepground: () => svg(440, 176, 'A shoe pushes the ground backward and the ground pushes the shoe forward with the same force', `
    ${ground(20, 250, 126)}${path('M96 60l-10 32q-4 14 6 22l74 10q14 0 12-12-2-8-14-10-26-4-34-24l-4-18Z', RD, 3.2)}${path('M88 112l78 12', 'none', 5, W)}${path('M90 118l76 7', 'none', 3)}
    ${arr(120, 142, 44, 142, F, 5)}${arr(150, 96, 238, 96, C, 5)}${tt(82, 166, 'foot pushes ground', 13, 'm', 700)}${tt(220, 82, 'ground pushes foot', 13, 'm', 700, BR)}
    ${pill(290, 22, 146, 132, I)}${tt(363, 46, 'a pair is', 13.5, 'm', 800)}${tt(363, 70, 'same size', 13, 'm', 500)}${tt(363, 90, 'opposite directions', 13, 'm', 500)}${tt(363, 110, 'on two objects', 13, 'm', 500)}${tt(363, 130, 'at the same time', 13, 'm', 500)}`),

  liftscale: () => svg(300, 160, 'A person stands on a scale inside an elevator that starts to go down; the scale shows a question mark', `
    <path d="M150 0V22" stroke="${F}" stroke-width="4"/>${rect(92, 20, 116, 132, CR, 4, 4)}<path d="M150 20V152" stroke="${S}" stroke-width="2"/>${rect(118, 134, 64, 14, W, 3, 3)}${tt(150, 146, '?', 13, 'm', 800)}${fig(150, 134, .96, { shirt: BL })}
    ${arr(244, 50, 244, 116, C, 6)}${tt(244, 40, 'starts to', 13, 'm', 700)}${tt(244, 136, 'go down', 13, 'm', 700)}${rect(36, 56, 30, 54, W, 6, 2.6)}${path('M44 72h14l-7-10Z', S, 1.6)}${path('M44 90h14l-7 10Z', YE, 1.6)}`),

  elev3: () => {
    const e = (x, n, t1, t2, a) => rect(x, 8, 78, 104, CR, 3, 3) + rect(x + 14, 100, 50, 10, W, 2, 2.2) + fig(x + 39, 100, .56, { shirt: BL }) + arr(x + 12, 98, x + 12, 98 - n, C, 4) + arr(x + 66, 48, x + 66, 94, F, 4) + (a ? arr(x + 92, a > 0 ? 78 : 42, x + 92, a > 0 ? 42 : 78, BR, 4) + tt(x + 100, 65, 'a', 14, 's', 800, BR) : '') + tt(x + 39, 134, t1, 13, 'm', 700) + tt(x + 39, 153, t2, 13, 'm', 500);
    return svg(440, 182, 'Three elevators: at constant velocity the normal force equals the weight; accelerating up it is bigger; accelerating down it is smaller', `
      ${e(20, 46, 'constant velocity', 'scale = weight', 0)}${e(168, 72, 'accelerates up', 'scale reads more', 1)}${e(316, 24, 'accelerates down', 'scale reads less', -1)}
      ${tt(140, 176, 'normal force', 13, 'e', 700, BR)}${tt(156, 176, 'and', 13, 's', 500)}${tt(190, 176, 'weight (always the same)', 13, 's', 700)}`);
  },

  couch: () => svg(300, 160, 'A person pushes a big couch across a floor', `
    ${ground(10, 292, 144)}${path('M150 78q0-14 14-14h92q14 0 14 14v30H150Z', '#6d9a6b', 3.2)}${rect(136, 92, 22, 46, '#6d9a6b', 8, 3)}${rect(262, 92, 22, 46, '#6d9a6b', 8, 3)}${rect(156, 104, 108, 24, '#8fb48c', 6, 3)}<path d="M210 66V126" stroke="${F}" stroke-width="2.2"/>${rect(150, 136, 8, 8, F, 0, 1)}${rect(262, 136, 8, 8, F, 0, 1)}
    ${fig(92, 144, .98, { ...push, rot: 20, ra: [[18, -64], [36, -66]], la: [[16, -60], [35, -62]], shirt: YE })}`),

  fricgraph: () => svg(440, 176, 'Graph of friction against how hard you push: it grows with your push up to a maximum, and then it drops to a smaller, constant value', `
    ${axes(40, 140, 372, 130, 'your push', 'friction')}${line([[41, 139], [180, 40]], F, 4.5)}${line([[180, 40], [188, 76], [396, 76]], C, 4.5)}${dash(180, 40, 180, 140, GR, 1.6)}
    ${dot(180, 40, 6, F)}${tt(190, 32, 'maximum: it starts to slide', 13, 's', 700)}${tt(92, 131, 'static: at rest', 13, 's', 600)}${tt(300, 98, 'kinetic: sliding', 13, 'm', 600, BR)}${tt(110, 166, 'friction = your push', 12.5, 'm', 500)}${tt(300, 116, 'smaller, almost constant', 12.5, 'm', 500)}`),

  wheelramp: () => svg(300, 160, 'A door with three steps in front and a long ramp beside it; a person in a wheelchair is about to go up', `
    ${rect(222, 26, 74, 76, CR, 0, 3)}${rect(244, 44, 30, 58, BR, 0, 2.6)}${dot(268, 76, 2.6, YE)}<path d="M206 102H298V146H206Z" fill="${GR}" stroke="${F}" stroke-width="3"/>
    <path d="M232 146V131H246V116H262V102H298V146Z" fill="${W}" stroke="${F}" stroke-width="2.6" stroke-linejoin="round"/>${path('M12 146L206 102V146Z', S, 3)}${path('M12 146L206 102V146Z', 'none', 3)}<path d="M50 112L206 76M206 76V102M128 94V118M52 112V136" stroke="${F}" stroke-width="3" fill="none"/>
    ${ground(2, 298, 147)}<g transform="translate(-4 -4) rotate(-12 60 140)">${circ(50, 120, 15, 'none', 3.4)}${circ(74, 129, 6, 'none', 3)}${path('M32 82V104H58L66 124H78', 'none', 3.6)}<circle cx="46" cy="64" r="9" fill="${SK}" stroke="${F}" stroke-width="2.6"/><path d="M36 63a10 10 0 0 1 20 0q-10-5-20 0Z" fill="${F}"/>${path('M45 78V98', 'none', 17)}${path('M45 78V98', 'none', 12, BL)}${path('M46 100H64L70 120', 'none', 8)}${limb('M46 82L58 94L52 108', 5)}</g>`),

  incline: () => {
    const a = 28 * Math.PI / 180, X = d => 40 + d * Math.cos(a), Y = d => 156 - d * Math.sin(a), cx = X(150) - 14 * Math.sin(a), cy = Y(150) - 14 * Math.cos(a), L = 78;
    return svg(440, 178, 'A block on a ramp: its weight splits into a part along the ramp, m g sine theta, and a part into the ramp, m g cosine theta; the normal force balances the second one', `
      <path d="M40 156H280V${Y(272).toFixed(1)}Z" fill="${SS}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>${ang(40, 156, 46, 0, 28)}${tt(98, 148, 'θ', 15, 'm', 800)}
      <g transform="translate(${X(150).toFixed(1)} ${Y(150).toFixed(1)}) rotate(-28)">${rect(-22, -28, 44, 28, C, 2, 3)}</g>
      ${arr(cx, cy, cx, cy + L, F, 4)}${arr(cx, cy, cx - L * Math.sin(a) * Math.cos(a), cy + L * Math.sin(a) * Math.sin(a), RD, 4.2)}${arr(cx, cy, cx + L * Math.cos(a) * Math.sin(a), cy + L * Math.cos(a) * Math.cos(a), BL, 4.2)}${arr(cx, cy, cx - L * .88 * Math.sin(a), cy - L * .88 * Math.cos(a), GR, 4)}
      ${tt(cx - 8, cy + L - 4, 'mg', 14, 'e', 800)}${tt(cx - 40, cy - 34, 'normal', 13, 'e', 700)}
      ${rect(300, 40, 14, 14, RD, 2, 1.6)}${tt(322, 52, 'along the ramp:', 13, 's', 600)}${tt(322, 70, 'mg sin θ', 15.5, 's', 800)}${rect(300, 92, 14, 14, BL, 2, 1.6)}${tt(322, 104, 'into the ramp:', 13, 's', 600)}${tt(322, 122, 'mg cos θ', 15.5, 's', 800)}`);
  },

  tugwar: () => {
    const p = (x, d, c) => `<g transform="translate(${x} 146) scale(${d} 1)">${fig(0, 0, .84, { rot: 22, ra: [[-4, -58], [-18, -54]], la: [[-6, -54], [-24, -50]], ll: [[-14, -22], [-24, -2]], lr: [[6, -24], [-8, -2]], shirt: c })}</g>`;
    return svg(300, 160, 'Two teams of two people pull on the two ends of a rope', `${ground(4, 296, 146)}<path d="M4 99H296" stroke="${F}" stroke-width="8"/><path d="M4 99H296" stroke="${YE}" stroke-width="4"/>${p(38, -1, RD)}${p(90, -1, RD)}${p(210, 1, BL)}${p(262, 1, BL)}${path('M143 99h14l-3 22-4-5-4 5Z', RD, 2.2)}${tt(150, 40, '?', 28, 'm', 800, BR)}`);
  },

  atwood: () => svg(440, 182, 'A rope over a pulley joins a 3 kilogram block that goes up and a 5 kilogram block that goes down; the tension is the same on both sides', `
    <path d="M60 8H172" stroke="${F}" stroke-width="5"/><path d="M116 8V34" stroke="${F}" stroke-width="4"/>${circ(116, 44, 24, SS, 3.4)}${dot(116, 44, 4)}<path d="M92 44V112M140 44V92" stroke="${F}" stroke-width="3"/>
    ${block(72, 112, 40, 30, '3 kg', S, 13)}${block(116, 92, 48, 40, '5 kg', C)}${arr(60, 140, 60, 104, C, 4)}${arr(180, 96, 180, 134, C, 4)}${tt(48, 126, 'a', 15, 'e', 800, BR)}${tt(190, 120, 'a', 15, 's', 800, BR)}${tt(84, 82, 'T', 15, 'e', 800)}${tt(150, 78, 'T', 15, 's', 800)}
    ${pill(232, 14, 202, 152, I)}${tt(333, 38, '1. Whole system', 13.5, 'm', 800)}${tt(333, 58, '(5 − 3) × 9.8 = (5 + 3) × a', 13, 'm', 500)}${tt(333, 78, 'a = 2.5 m/s²', 14, 'm', 700, BR)}${tt(333, 110, '2. One block', 13.5, 'm', 800)}${tt(333, 130, 'T − 3 × 9.8 = 3 × 2.45', 13, 'm', 500)}${tt(333, 150, 'T = 37 N', 14, 'm', 700, BR)}`)
});

(window.KITS ||= []).push(

/* ===================== PHYS-03.01 ===================== */
{
  code: `PHYS-03.01`, titleEs: `Cuando te sientas, ¿la silla te empuja?`,
  hook: {
    q: `When you sit on a chair, is the chair pushing you?`, isNew: true, context: `Everyday`, art: `chairsit`,
    intro: `You sit down, and nothing moves. You push down on the chair, that's clear. But a chair has no muscles, no motor and no plans. Could it really push you?`,
    notice: `Press your palm on a table. Look at your skin. What do you see?`,
    wonder: `Write one question you have about pushes and pulls.`,
    predictQ: `While you sit still, the chair…`,
    options: [`can't push: it's not alive`, `pushes only when you sit down hard`, `pushes you up the whole time`],
    leads: `Forces and interactions`
  },
  notes: {
    subtitle: `Pushes and pulls`,
    idea: `A force is a push or a pull between two objects. If you can't name the object that makes it, it isn't a force.`,
    diagram: { art: `forces5` },
    law: { title: `Two families of forces`, html: tab([`By contact`, `At a distance`], [[`normal force`, `gravity (weight)`], [`friction, air resistance`, `electric force`], [`tension`, `magnetic force`]]) + sm(`Unit: <b>newton, N</b>. 1 N = 1 kg·m/s², about the weight of a small apple.`) },
    words: [[`force`, `a push or a pull, a vector`], [`normal force`, `push of a surface, at 90° to it`], [`tension`, `pull of a rope or cord`], [`interaction`, `two objects act on each other`]],
    example: {
      q: `A lamp hangs from the ceiling by a cord. Name every force on the lamp, and the object that makes it.`,
      steps: [`Asked for: the forces <b>on the lamp</b>.`, `The lamp touches only the cord. It's near the Earth.`, `First look for contact, then for forces at a distance.`, `Contact: the cord pulls it up. At a distance: the Earth pulls it down.`, `<b>Tension from the cord, up. Gravity from the Earth, down.</b>`, `Each force has its own "other object". OK.`, `The ceiling pulls the cord, not the lamp: it doesn't count.`]
    },
    watch: `Motion isn't a force: a thrown ball doesn't carry "the force of the throw". <span class="tag c">E02</span> For each force, say "the force of ___ on ___". If you can't, cross it out. <span class="tag c">E08</span>`,
    say: [`The ___ pushes / pulls the ___.`, `This force acts by contact / at a distance.`]
  },
  practice: {
    subtitle: `Who pushes whom?`,
    p1: { q: `A book rests on a table. Name the two forces on the book.`, fill: `The ___ pulls it ___<br>The ___ pushes it ___<br>By contact: the ___ force` },
    p2: { q: `A soccer ball is flying toward the goal. A friend says: "The force of the kick is still pushing it." Which forces really act on the ball?`, hint: `what is touching the ball now?` },
    p3: { q: `Name the forces on each object and what makes them.`, table: { head: [`Object`, hw(`By contact`, 260), hw(`At a distance`, 200)], rows: [[`A skydiver with an open parachute`, ``, ``], [`A magnet that holds a note on the fridge`, ``, ``], [`A sled pulled by a rope over snow`, ``, ``]] }, parts: [] },
    transfer: { title: `a train that floats`, q: `Some trains have powerful magnets and travel about 1 to 10 cm above their track, without touching it. Is there a force holding the train up? What kind is it? Explain.` }
  },
  exit: {
    q1: { q: `Which one is a force at a distance?`, opts: [`friction`, `tension`, `gravity`, `normal force`], inline: true, because: true },
    q2: { q: `Every force needs…`, opts: [`two objects`, `something that moves`, `contact`, `a living thing`], inline: true }
  },
  guide: {
    objetivo: `El alumno describe una fuerza como interacción entre dos objetos y clasifica las fuerzas comunes en de contacto y a distancia.`,
    antes: [`Tener a la mano un imán, una liga y un libro.`, `Repasar vectores (PHYS-00.05).`, `Preguntar qué nombres usa su maestro: normal o support force, por ejemplo.`],
    demo: `Pide que presione la mesa con la palma y mire sus dedos. Pregunta quién los aplasta.`,
    errores: [[`«Una silla no puede empujar.»`, `"If it didn't push, what would happen to you?"`], [`«La fuerza de la patada va con la pelota.»`, `"What object is pushing it now?"`], [`«Sin contacto no hay fuerza.»`, `"What pulls an apple off the tree?"`]],
    A: `Completar siempre la frase «the force of ___ on ___», con objetos sobre la mesa.`,
    B: `Fuerza normal como resorte microscópico: la silla se deforma un poco y empuja.`,
    nota: `Tema de 0.5 sesión: se puede unir con el inicio de PHYS-03.02 en la misma hora.`,
    codes: [[`E02`, `creer que el movimiento es una fuerza`], [`E08`, `no nombrar el objeto que la ejerce`], [`E01`, `no conocer los nombres de las fuerzas`]]
  },
  key: {
    hook: `<b>C</b>. Gravity pulls you down all the time. If nothing pushed up, you'd fall through the chair. The seat bends a tiny bit, like a very stiff spring, and pushes back. That's the normal force.`,
    p1: `Earth, down; table, up; normal.`,
    p2: `Gravity, and the push of the air (air resistance). The foot isn't touching the ball any more, so it can't push it.`,
    p3: `Skydiver: the cords of the parachute (or the air) pull up; the Earth pulls down. Magnet: the door (or the note) pushes and rubs against it; the magnetic force of the door and gravity act at a distance. Sled: the rope pulls, and the snow pushes up and rubs; the Earth pulls down.`,
    transfer: `Claim: yes, a magnetic force holds it up. Evidence: the train has weight, but it doesn't fall, and it isn't touching the track. Reasoning: something has to push it up as hard as gravity pulls it down. Magnets can push at a distance, with no contact.`,
    x1: `<b>C</b>: the Earth pulls without touching.`,
    x2: `<b>A</b>: a force is always between two objects.`
  }
},

/* ===================== PHYS-03.02 ===================== */
{
  code: `PHYS-03.02`, titleEs: `¿Por qué vuelan los aviones?`,
  hook: {
    q: `Why do airplanes fly?`, isNew: false, context: `Travel`, art: `bigjet`,
    intro: `A big passenger jet can weigh as much as 50 elephants. It has no ropes to hold it, and the air around it looks like nothing at all. Yet it stays up for hours.`,
    notice: `Put your flat hand out in front of a fan and tilt it a little. What do you feel?`,
    wonder: `Write one question you have about flying.`,
    predictQ: `What holds a plane up?`,
    options: [`Its engines push it up`, `Its wings push air down, and the air pushes back up`, `It weighs less once it's in the sky`],
    leads: `Free-body diagrams and net force`
  },
  notes: {
    subtitle: `Draw every force`,
    idea: `A free-body diagram shows one object and every force on it, as arrows. The net force is the vector sum of them all.`,
    diagram: { art: `fbdbox` },
    law: { title: `Five steps`, html: `<ol style="margin:4px 0 0;padding-left:18px;font-size:13px;display:grid;gap:3px"><li>Choose <b>one</b> object. Draw it as a dot.</li><li>Draw its weight, straight down.</li><li>What touches it? Draw one arrow for each contact force.</li><li>Label them. Longer arrow, bigger force.</li><li>Add them: ΣF<sub>x</sub> and ΣF<sub>y</sub>.</li></ol>` },
    words: [[`net force, ΣF`, `sum of all the forces`], [`Σ (sigma)`, `"add them all up"`], [`balanced`, `they add up to zero`], [`lift`, `upward push of the air`]],
    example: {
      q: `You pull a 50. N box to the right with 30. N. The friction is 12 N. Draw the diagram and find the net force.`,
      steps: [`Asked for: net force, with its direction.`, `Object: the box. Weight 50. N, pull 30. N, friction 12 N.`, `Up and down: the floor holds it, so normal = 50. N.`, `ΣF<sub>y</sub> = 50. − 50. = 0; ΣF<sub>x</sub> = 30. − 12 = 18 N`, `<b>18 N to the right</b>`, `Friction points against the motion. Four forces, four arrows. OK.`, `The box will speed up to the right.`]
    },
    watch: `Draw only forces <b>on</b> the object, not the ones it makes. <span class="tag c">E02</span> The net force isn't another arrow: it's the sum. <span class="tag c">E06</span> Don't skip the diagram, even if the problem looks easy. <span class="tag c">E08</span>`,
    say: [`The forces on the ___ are…`, `The net force points ___ because…`]
  },
  practice: {
    subtitle: `One object, all its forces`,
    p1: { q: `A plane flies level at a constant velocity. Its weight is 700,000 N, and its engines push it forward with 50,000 N. The forces are balanced.`, fill: `Lift = ___ N, up<br>Air resistance = ___ N, backward<br>Net force = ___ N` },
    p2: { q: `You push a 200 N shopping cart forward with 40 N. Friction is 15 N. Draw the free-body diagram and find the net force.`, hint: `you need four arrows.` },
    p3: { tag: `Diagrams`, q: `Three boxes and the forces on them: <div style="max-width:470px;margin:4px auto 0">${window.ART.fbd3()}</div>`, parts: [`a) Find the net force on A, B and C, with its direction.`, `b) Which one could be moving at a constant velocity? Why?`] },
    transfer: { title: `the first minute of a flight`, q: `A plane has four forces on it: lift, weight, thrust (from the engines) and drag (air resistance). Compare their sizes in each moment.`, cols: [[`On the runway`, `It speeds up, still on the ground`], [`Taking off`, `It starts to rise and speeds up`], [`Cruising`, `Level, constant velocity`]] }
  },
  exit: {
    q1: { q: `How many forces are there on a book that rests on a table?`, opts: [`one: its weight`, `two: weight and normal force`, `three: weight, normal force and net force`, `none: it isn't moving`], because: true },
    q2: { q: `A box has 5 N to the left and 8 N to the right. The net force is…`, opts: [`13 N, right`, `3 N, left`, `3 N, right`, `40 N, right`], inline: true }
  },
  guide: {
    objetivo: `El alumno dibuja diagramas de cuerpo libre con todas las fuerzas sobre un objeto y calcula la fuerza neta en cada eje.`,
    antes: [`Repasar tipos de fuerza (PHYS-03.01) y suma de vectores (PHYS-02.01).`, `Tener la pizarra compartida lista para dibujar flechas.`, `Preguntar cómo rotula su maestro las fuerzas: FN, N, Fg, W…`],
    demo: `Muestra el avión. Pide que nombre qué lo toca durante el vuelo.`,
    errores: [[`«Los motores lo empujan hacia arriba.»`, `"Which way do the engines point?"`], [`«La fuerza neta es otra flecha.»`, `"Which object makes that force?"`], [`«Si no se mueve, no hay fuerzas.»`, `"What would happen if you removed the table?"`]],
    A: `Primer paso obligatorio en cada problema: punto, peso, contactos. Sin números al principio.`,
    B: `Fuerzas en ángulo, con componentes, y objetos que se tocan entre sí.`,
    codes: [[`E08`, `saltarse el diagrama`], [`E02`, `incluir fuerzas que hace el objeto`], [`E06`, `dibujar la fuerza neta como una más`]]
  },
  key: {
    hook: `<b>B</b>. The wings are tilted and curved so that they push a lot of air downward. By Newton's third law, that air pushes the wings upward: that's lift. The engines push the plane forward, so that air keeps flowing over the wings. The weight doesn't change.`,
    p1: `700,000; 50,000; 0.`,
    p2: `Weight 200 N down, normal force 200 N up, push 40 N forward, friction 15 N backward. Net force: 25 N forward.`,
    p3: `a) A: 4 N to the right. B: 8 N down. C: zero. b) C: its forces are balanced, so its velocity doesn't change. It could also be at rest.`,
    transfer: `On the runway: thrust is bigger than drag; the normal force and the lift together balance the weight. Taking off: thrust is still bigger than drag, and to start rising, lift is a bit bigger than weight. Cruising: lift = weight and thrust = drag, so the net force is zero.`,
    x1: `<b>B</b>: the net force is the sum, not a third force.`,
    x2: `<b>C</b>: 8 − 5 = 3 N, toward the bigger one.`,
    note: `En este transfer se califica un punto por columna correcta y uno por nombrar bien las cuatro fuerzas. Durante un ascenso estable, las fuerzas vuelven a estar equilibradas; aquí solo se pide el momento en que empieza a subir.`
  }
},

/* ===================== PHYS-03.03 ===================== */
{
  code: `PHYS-03.03`, titleEs: `¿Por qué te vas hacia delante cuando frena el autobús?`,
  hook: {
    q: `Why do you lurch forward when a bus brakes suddenly?`, isNew: true, context: `Travel`, art: `busbrake`,
    intro: `You're standing on the bus, holding a strap. The driver hits the brakes. Everybody lurches toward the front at the same time, as if someone had pushed them from behind.`,
    notice: `Remember a bus, train or car that braked hard. What did your body do?`,
    wonder: `Write one question you have about starting and stopping.`,
    predictQ: `What throws you forward?`,
    options: [`Nothing: your body just keeps moving`, `The brakes push you forward`, `The air inside the bus pushes you`],
    leads: `Newton's first law and equilibrium`
  },
  notes: {
    subtitle: `Newton's first law`,
    idea: `If the net force is zero, the velocity doesn't change. What's at rest stays at rest, and what moves keeps moving.`,
    diagram: { art: `firstlaw` },
    law: { title: `Equilibrium`, html: LAW(`ΣF = 0 ⟺ constant velocity`, 15) + sm(`In two dimensions: ΣF<sub>x</sub> = 0 and ΣF<sub>y</sub> = 0`) + sm(`<b>Static:</b> at rest. <b>Dynamic:</b> it moves in a straight line at a constant speed.`) + sm(`<b>Inertia</b> is how much an object resists changes in its motion. More mass, more inertia.`) },
    words: [[`inertia`, `resistance to changes in motion`], [`equilibrium`, `net force equal to zero`], [`at rest`, `not moving`], [`constant velocity`, `same speed, same direction`]],
    example: {
      q: `You push a 200 N crate with 75 N, and it moves at a steady 0.50 m/s. How big is the friction?`,
      steps: [`Asked for: friction, in N.`, `Push 75 N; constant velocity of 0.50 m/s.`, `Constant velocity: equilibrium, so ΣF<sub>x</sub> = 0.`, `75 − friction = 0`, `<b>75 N, against the motion</b>`, `Not less than 75 N: then it would speed up. OK.`, `The 0.50 m/s wasn't needed: any constant velocity gives the same.`]
    },
    watch: `You don't need a force to keep something moving; you need one to <b>change</b> its motion. <span class="tag c">E02</span> "Constant velocity" tells you that the net force is zero: it's data. <span class="tag c">E05</span>`,
    say: [`The net force is zero because…`, `It keeps moving because nothing…`]
  },
  practice: {
    subtitle: `Balanced or not?`,
    p1: { q: `An 18 N lamp hangs at rest from two vertical cords. One of them pulls with 10 N.`, fill: `At rest, so ΣF = ___<br>10 + T − ___ = 0<br>T = ___ N` },
    p2: { q: `A puck slides at 12 m/s on ice with no friction. What force keeps it moving? What will its speed be 5 s later?`, hint: `read the first law again, slowly.` },
    p3: { q: `Decide for each one.`, table: { head: [`Situation`, hw(`Does its velocity change?`, 190), hw(`Is the net force zero?`, 180)], rows: [[`A car at a steady 65 mph on a straight road`, ``, ``], [`A car that turns a corner at a steady 20 mph`, ``, ``], [`A skydiver who falls at a constant speed`, ``, ``], [`A ball at the top of its flight`, ``, ``]] }, parts: [] },
    transfer: { title: `what does a seat belt do?`, q: `A car stops very quickly. The passengers were moving with it. Use Newton's first law to explain what a seat belt does.` }
  },
  exit: {
    q1: { q: `An object moves in a straight line at a constant speed. The net force on it…`, opts: [`points forward`, `is zero`, `equals its weight`, `keeps growing`], inline: true, because: true },
    q2: { q: `Which one has the most inertia?`, opts: [`a tennis ball at 50 m/s`, `a bike at 10 m/s`, `a bowling ball at rest`, `a parked truck`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica el movimiento con la primera ley de Newton y resuelve problemas de equilibrio con fuerza neta cero.`,
    antes: [`Repasar diagramas de cuerpo libre (PHYS-03.02).`, `Tener un vaso, una tarjeta y una moneda para la demostración.`, `Repasar «velocidad constante» como rapidez y dirección constantes.`],
    demo: `Pon una moneda sobre una tarjeta que tapa un vaso. Jala la tarjeta rápido: la moneda cae al vaso.`,
    errores: [[`«Algo me empuja hacia delante.»`, `"What object touches your back at that moment?"`], [`«Para seguir moviéndose hace falta fuerza.»`, `"What slows down a ball on grass? And on ice?"`], [`«Si se mueve, la fuerza neta no es cero.»`, `"Is its velocity changing?"`]],
    A: `Clasificar situaciones en «cambia» o «no cambia» la velocidad, antes de hablar de fuerzas.`,
    B: `Equilibrio con cuerdas en ángulo, con ΣFx = 0 y ΣFy = 0.`,
    codes: [[`E02`, `creer que el movimiento requiere fuerza`], [`E05`, `no ver que velocidad constante es un dato`], [`E08`, `no dibujar el diagrama`]]
  },
  key: {
    hook: `<b>A</b>. You and the bus were moving at the same velocity. The brakes slow down the bus, not you. Your body keeps going until something, like the strap or the floor, pulls you back. It isn't thrown forward: it's the bus that slows down.`,
    p1: `0; 18; 8 N.`,
    p2: `No force keeps it moving. With zero net force, its velocity doesn't change: still 12 m/s.`,
    p3: `Steady car: no; yes. Turning car: yes, its direction changes; no. Skydiver: no; yes, the air pushes up as hard as gravity pulls down. Ball at the top: yes, gravity keeps changing it; no.`,
    transfer: `Claim: the belt gives the force that stops you. Evidence: you were moving at the car's speed. Reasoning: when the car stops, your body keeps moving unless a force acts on it. The belt pulls you back with the seat, so you slow down together with the car.`,
    x1: `<b>B</b>: constant velocity means zero net force.`,
    x2: `<b>D</b>: inertia depends on mass, not on speed.`
  }
},

/* ===================== PHYS-03.04 ===================== */
{
  code: `PHYS-03.04`, titleEs: `¿Por qué cuesta tanto mover un carrito lleno?`,
  hook: {
    q: `Why is a full shopping cart so hard to get moving?`, isNew: true, context: `Everyday`, art: `cartfull`,
    intro: `At the entrance, one finger is enough to move the empty cart. Forty minutes later, it's full. You push with the same strength, and it hardly starts to roll. The wheels are the same ones.`,
    notice: `Slide an empty bottle and a full one with the same small push. What's different?`,
    wonder: `Write one question you have about pushing heavy things.`,
    predictQ: `With the same push, the full cart starts more slowly because…`,
    options: [`its wheels stick to the floor when it stops`, `it has more mass to accelerate`, `gravity pulls it backward`],
    leads: `Newton's second law`
  },
  notes: {
    subtitle: `Newton's second law`,
    idea: `A net force makes an object accelerate. More force, more acceleration. More mass, less acceleration.`,
    diagram: { art: `carts3` },
    law: { title: `F = ma`, html: LAW(`F<sub>net</sub> = m × a`) + sm(`F<sub>net</sub> in N, m in kg, a in m/s².<br>The acceleration points the same way as the net force.`) + tab([`Mass, m`, `Weight, W = mg`], [[`amount of matter (kg)`, `pull of gravity (N)`], [`the same everywhere`, `changes with g`]]) },
    words: [[`net force`, `the sum, not one single force`], [`mass`, `measured in kilograms`], [`weight`, `a force, measured in newtons`], [`1 N`, `1 kg·m/s²`]],
    example: {
      q: `You push a 25 kg cart with 40. N. The friction is 10. N. What is its acceleration?`,
      steps: [`Asked for: a, in m/s².`, `m = 25 kg; push 40. N forward; friction 10. N backward.`, `First the net force, then F<sub>net</sub> = ma.`, `F<sub>net</sub> = 40. − 10. = 30. N; a = 30. ÷ 25`, `<b>1.2 m/s², forward</b>`, `N ÷ kg = m/s². OK.`, `With an empty 10. kg cart, it would be 3.0 m/s².`]
    },
    watch: `F is the <b>net</b> force, not just your push. <span class="tag c">E06</span> Don't put the weight (N) in place of the mass (kg). <span class="tag c">E04</span> The net force points like a, not always like v. <span class="tag c">E02</span>`,
    say: [`The net force is ___, so the acceleration…`, `With twice the mass, the acceleration…`]
  },
  practice: {
    subtitle: `Force, mass, acceleration`,
    p1: { q: `A 1,200 kg car speeds up at 2.5 m/s². Find the net force on it and its weight.`, fill: `F<sub>net</sub> = ___ × ___ = ___ N<br>W = 1,200 × ___ = ___ N` },
    p2: { q: `A 60. kg skater glides at 5.0 m/s and friction stops her in 4.0 s. How big is the friction?`, hint: `find the acceleration first.` },
    p3: { q: `A 0.50 kg lab cart is pulled with different net forces (example data).`, table: { head: [`F<sub>net</sub> (N)`, `a (m/s²)`], rows: [[`0.50`, `0.98`], [`1.00`, `2.02`], [`1.50`, `2.99`], [`2.00`, `4.01`]] }, parts: [`a) What kind of relationship is it? Find the slope of a against F<sub>net</sub>.`, `b) Compare the slope with 1 ÷ m. Predict a at 2.00 N if the mass doubles.`] },
    transfer: { title: `an empty truck, a loaded truck`, q: `The brakes of a truck can make a force of up to 72,000 N. Empty, it's 12,000 kg. Loaded, it's 36,000 kg. In both cases it's moving at 25 m/s.`, cols: [[`Empty`, `Acceleration and distance to stop`], [`Loaded`, `Acceleration and distance to stop`], [`Advice`, `For a driver behind or in front of it`]] }
  },
  exit: {
    q1: { q: `The same net force acts on a mass twice as big. The acceleration is…`, opts: [`half as big`, `twice as big`, `the same`, `4 times as big`], inline: true, because: true },
    q2: { q: `On Earth, a 10. kg backpack weighs about…`, opts: [`10. N`, `98 N`, `9.8 N`, `1.0 N`], inline: true }
  },
  guide: {
    objetivo: `El alumno usa la segunda ley de Newton para hallar aceleración, fuerza o masa en una dimensión, y distingue masa de peso.`,
    antes: [`Repasar fuerza neta (PHYS-03.02) y aceleración (PHYS-01.03).`, `Tener dos botellas iguales, una llena y otra vacía.`, `Repasar despejes de F = ma.`],
    demo: `Desliza las dos botellas con el mismo empujón. Pregunta qué cambió y qué no.`,
    errores: [[`«F es lo que yo empujo.»`, `"What other forces are on the cart?"`], [`«Peso y masa son lo mismo.»`, `"On the Moon, which one changes?"`], [`«Más fuerza es más velocidad.»`, `"What does a constant net force do to the velocity?"`]],
    A: `Tres pasos fijos: diagrama, fuerza neta, F = ma. Un solo dato desconocido.`,
    B: `Combinar con las ecuaciones de movimiento y analizar la pendiente de a contra F.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E06`, `usar una sola fuerza en lugar de la neta`], [`E04`, `poner newtons donde van kilogramos`], [`E02`, `confundir masa con peso`]]
  },
  key: {
    hook: `<b>B</b>. a = F<sub>net</sub> ÷ m. The full cart has several times the mass of the empty one, so the same push gives it several times less acceleration. It also has more friction, which leaves a smaller net force.`,
    p1: `1,200 × 2.5 = 3,000 N; 9.8, 11,760 N, about 12,000 N.`,
    p2: `a = (0 − 5.0) ÷ 4.0 = −1.25 m/s²; F = 60. × (−1.25) = −75 N: 75 N, backward.`,
    p3: `a) Linear, through zero: directly proportional. Slope: about (4.01 − 0.98) ÷ 1.50 = 2.0 (m/s²)/N. b) 1 ÷ 0.50 kg = 2.0: it's the same number. With 1.00 kg, a would be about 2.0 m/s².`,
    transfer: `Empty: 72,000 ÷ 12,000 = 6.0 m/s²; 25² ÷ 12 = 52 m. Loaded: 2.0 m/s²; 25² ÷ 4.0 = 160 m, 3 times as far. Advice: never cut in front of a loaded truck. The truck driver has to leave more space and go more slowly.`,
    x1: `<b>A</b>: a = F ÷ m.`,
    x2: `<b>B</b>: 10. × 9.8 = 98 N.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. La fuerza de frenado es un valor de ejemplo; un tráiler real reparte más frenado cuando va cargado.`
  }
},

/* ===================== PHYS-03.05 ===================== */
{
  code: `PHYS-03.05`, titleEs: `¿Qué te empuja hacia delante cuando caminas?`,
  hook: {
    q: `What pushes you forward when you walk?`, isNew: true, context: `Everyday`, art: `walker`,
    intro: `To speed up from rest, you need a force from something outside your body. You take a step, and off you go. So something is pushing you forward. But what?`,
    notice: `Take one slow step. Which way does your back foot push on the floor?`,
    wonder: `Write one question you have about how animals or machines move.`,
    predictQ: `The force that pushes you forward comes from…`,
    options: [`your leg muscles`, `the ground`, `your own weight`],
    leads: `Newton's third law`
  },
  notes: {
    subtitle: `Newton's third law`,
    idea: `Forces come in pairs. If A pushes B, then B pushes A just as hard, in the opposite direction, at the same time.`,
    diagram: { art: `stepground` },
    law: { title: `Pair, or balanced forces?`, html: LAW(`F<sub>A on B</sub> = −F<sub>B on A</sub>`, 15.5) + tab([`Third-law pair`, `Balanced forces`], [[`on two objects`, `on one object`], [`always equal`, `equal only if ΣF = 0`], [`never cancel`, `cancel each other`]]) },
    words: [[`action–reaction`, `the two forces of a pair`], [`pair`, `A on B and B on A`], [`system`, `the objects you decide to study`], [`recoil`, `moving back when you push`]],
    example: {
      q: `A 60. kg swimmer pushes the wall of the pool with 600 N. Name the pair and find her acceleration. Ignore the water.`,
      steps: [`Asked for: the other force, and a.`, `Swimmer pushes wall: 600 N. Mass: 60. kg.`, `Swap the names: wall pushes swimmer. Then F = ma.`, `Force on the swimmer: 600 N; a = 600 ÷ 60.`, `<b>The wall pushes her with 600 N; a = 10 m/s²</b>`, `She accelerates away from the wall. OK.`, `The wall gets the same force, but it's fixed to the Earth.`]
    },
    watch: `The two forces of a pair never cancel: they act on different objects. <span class="tag c">E02</span> Equal forces don't mean equal effects: the small mass accelerates more. <span class="tag c">E02</span> Weight and normal force are <b>not</b> a pair. <span class="tag c">E01</span>`,
    say: [`If ___ pushes ___, then ___ pushes ___.`, `The forces are equal, but the accelerations…`]
  },
  practice: {
    subtitle: `Find the other force`,
    p1: { q: `Complete the pairs.`, fill: `A hammer pushes a nail to the right. The ___ pushes the ___ to the ___<br>The Earth pulls you down. You pull the ___ ___` },
    p2: { q: `A bug hits the windshield of a truck. Which one feels the bigger force? Which one has the bigger acceleration? Explain.`, hint: `one question is about the third law, and the other one is about the second law.` },
    p3: { q: `Write the other force of each pair, and the object it acts on.`, table: { head: [`Force`, hw(`Its pair`, 260), hw(`It acts on…`, 150)], rows: [[`Your hand pushes a door.`, ``, ``], [`A leash pulls a dog back.`, ``, ``], [`The Earth pulls the Moon.`, ``, ``], [`A tire pushes the road backward.`, ``, ``]] }, parts: [] },
    transfer: { title: `the horse that took physics`, q: `A horse says: "If I pull the cart forward, the cart pulls me back just as hard. They cancel, so we'll never move. I quit." What's wrong with its argument?` }
  },
  exit: {
    q1: { q: `You push a wall with 100 N. The wall pushes you with…`, opts: [`0 N`, `less than 100 N`, `100 N`, `more than 100 N`], inline: true, because: true },
    q2: { q: `The two forces of a third-law pair act on…`, opts: [`the same object`, `two different objects`, `moving objects only`, `the heavier object`], inline: true }
  },
  guide: {
    objetivo: `El alumno identifica pares acción–reacción sobre objetos distintos y los distingue de fuerzas equilibradas sobre un mismo objeto.`,
    antes: [`Repasar «the force of ___ on ___» (PHYS-03.01).`, `Tener una silla con ruedas o una patineta para la demostración, si hay espacio seguro.`, `Repasar F = ma (PHYS-03.04).`],
    demo: `Pide que empuje la mesa sentado en una silla con ruedas. Pregunta quién se mueve y por qué.`,
    errores: [[`«Se cancelan, porque son iguales.»`, `"Are they on the same object?"`], [`«El camión le pega más fuerte al insecto.»`, `"Same force, different mass. What changes?"`], [`«Me empujan mis piernas.»`, `"What happens on ice, with the same legs?"`]],
    A: `Regla de intercambiar nombres: «A pushes B» se vuelve «B pushes A». Siempre dos objetos.`,
    B: `Sistemas: qué fuerzas son internas y cuáles externas en el caballo con la carreta.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-03.04 o PHYS-03.06 en la misma hora.`,
    codes: [[`E02`, `creer que el par se cancela`], [`E01`, `tomar peso y normal como un par`], [`E05`, `no decir sobre qué objeto actúa`]]
  },
  key: {
    hook: `<b>B</b>. Your muscles make your foot push the ground backward. The ground pushes your foot forward with the same force, by friction. That's the force that moves you. On ice there's little friction, so with the same muscles you go nowhere.`,
    p1: `nail, hammer, left; Earth, up.`,
    p2: `They feel the same force: it's a pair. The bug has much less mass, so it gets a much bigger acceleration (a = F ÷ m).`,
    p3: `The door pushes your hand (on your hand). The dog pulls the leash forward (on the leash). The Moon pulls the Earth (on the Earth). The road pushes the tire forward (on the tire).`,
    transfer: `Claim: the two forces don't cancel, because they act on different objects. Evidence: one pulls the cart, and the other pulls the horse. Reasoning: to know if the horse moves, look at the forces on the horse. The ground pushes it forward harder than the cart pulls it back, so it speeds up, and the cart goes with it.`,
    x1: `<b>C</b>: the pair is always equal.`,
    x2: `<b>B</b>: A on B, and B on A.`
  }
},

/* ===================== PHYS-03.06 ===================== */
{
  code: `PHYS-03.06`, titleEs: `¿Por qué sientes un hueco en el estómago en el elevador?`,
  hook: {
    q: `Why does your stomach drop in an elevator?`, isNew: true, context: `Everyday`, art: `liftscale`,
    intro: `You're on the tenth floor. You press L, the doors close, and for a moment you feel strangely light. A second later, everything feels normal again, even though you're still going down.`,
    notice: `Next time you ride an elevator, notice when you feel light and when you feel heavy.`,
    wonder: `Write one question you have about your weight.`,
    predictQ: `As it starts to go down, a scale under your feet would show…`,
    options: [`more than your weight`, `exactly your weight`, `less than your weight`],
    leads: `Weight, normal force and apparent weight`
  },
  notes: {
    subtitle: `What does a scale read?`,
    idea: `A scale doesn't read your weight. It reads the normal force: how hard it has to push up on you.`,
    diagram: { art: `elev3`, mh: 200 },
    law: { title: `Weight and normal force`, html: LAW(`W = m × g`) + LAW(`N = m × (g + a)`) + sm(`Up is positive: a > 0 if it accelerates up, and a < 0 if it accelerates down.`) + sm(`N = mg only on a level floor, with no vertical acceleration and no other vertical force.`) },
    words: [[`weight, W`, `pull of gravity on you`], [`normal force, N`, `push of the surface`], [`apparent weight`, `what the scale reads`], [`weightless`, `the scale reads zero`]],
    example: {
      q: `A 60. kg person stands on a scale. The elevator accelerates <b>downward</b> at 1.5 m/s². What does the scale read?`,
      steps: [`Asked for: normal force, in N.`, `m = 60. kg; a = −1.5 m/s², because up is positive.`, `ΣF = N − mg = ma, so N = m(g + a)`, `60. × (9.8 − 1.5) = 498 N`, `<b>about 500 N</b>`, `The weight is 60. × 9.8 = 588 N, and N is less. OK.`, `The person feels lighter, but gravity hasn't changed.`]
    },
    watch: `The normal force isn't always equal to the weight. <span class="tag c">E02</span> What matters is the <b>acceleration</b>, not if it's going up or down. <span class="tag c">E05</span> Pounds and kilograms: convert to newtons. <span class="tag c">E04</span>`,
    say: [`The scale reads more because…`, `The weight is ___, but the normal force is…`]
  },
  practice: {
    subtitle: `Reading the scale`,
    p1: { q: `A 50. kg student is in an elevator that accelerates <b>upward</b> at 2.0 m/s².`, fill: `W = 50. × ___ = ___ N<br>N = 50. × (9.8 + ___)<br>N = ___ N` },
    p2: { q: `A 3.0 kg book is on a table, and you press down on it with 10. N. How big is the normal force?`, hint: `three forces. They add up to zero.` },
    p3: { q: `A 70. kg person (686 N) rides from rest in an elevator:`, table: { head: [`Time (s)`, `Scale (N)`], rows: [[`0 to 2`, `826`], [`2 to 10`, `686`], [`10 to 12`, `546`]] }, parts: [`a) Find the acceleration in each part.`, `b) Is it going up or down? What happens from 2 to 10 s?`] },
    transfer: { title: `the drop ride`, q: `At an amusement park, the seats of a drop ride fall freely for 2.0 s. Imagine a 60. kg rider sitting on a scale.`, cols: [[`During the fall`, `What does the scale read? Why?`], [`After 2.0 s`, `How fast are they going?`], [`Gravity`, `Is it turned off?`]] }
  },
  exit: {
    q1: { q: `An elevator goes up at a constant velocity. The scale reads…`, opts: [`more than your weight`, `less than your weight`, `zero`, `your weight`], inline: true, because: true },
    q2: { q: `On the Moon, g = 1.6 m/s². There, a 10. kg object weighs…`, opts: [`16 N`, `98 N`, `10. N`, `1.6 N`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula peso y fuerza normal, y explica el peso aparente en un elevador con la segunda ley de Newton.`,
    antes: [`Repasar F = ma y diagramas de cuerpo libre.`, `Tener a la mano una báscula de baño, si el alumno quiere probar agachándose y levantándose.`, `Acordar que hacia arriba es positivo.`],
    demo: `Pide que cuente cuándo se siente ligero y cuándo pesado en un elevador.`,
    errores: [[`«La normal siempre es igual al peso.»`, `"If you press down on the book, does the table push more?"`], [`«Al bajar, siempre pesas menos.»`, `"How do you feel halfway down?"`], [`«En caída libre no hay gravedad.»`, `"Then why are you falling?"`]],
    A: `Dibujar dos flechas, normal y peso, y decidir cuál es más larga antes de calcular.`,
    B: `Normal con fuerzas inclinadas y peso aparente con gravedad de otros planetas.`,
    codes: [[`E02`, `suponer N = mg siempre`], [`E05`, `confundir velocidad con aceleración`], [`E03`, `signo de a`]]
  },
  key: {
    hook: `<b>C</b>. To accelerate you downward, the net force has to point down. So the floor pushes up on you with less force than your weight, and that's what you feel. Once it moves at a constant velocity, the push goes back to normal.`,
    p1: `9.8, 490; 2.0; 590 N.`,
    p2: `3.0 × 9.8 + 10. = 39 N.`,
    p3: `a) (826 − 686) ÷ 70. = +2.0 m/s²; 0; (546 − 686) ÷ 70. = −2.0 m/s². b) Up: it starts from rest and accelerates upward. From 2 to 10 s, it goes up at a constant 4.0 m/s, and then it slows down and stops.`,
    transfer: `During the fall: zero. The person and the scale fall together, so it doesn't push. After 2.0 s: 9.8 × 2.0 = 20. m/s. Gravity: it's still there, 588 N; it's the only force, and that's why they fall.`,
    x1: `<b>D</b>: no acceleration, so N = mg.`,
    x2: `<b>A</b>: 10. × 1.6 = 16 N.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Prepara el hook de los astronautas (PHYS-04.04).`
  }
},

/* ===================== PHYS-03.07 ===================== */
{
  code: `PHYS-03.07`, titleEs: `¿Por qué cuesta más arrancar el sofá que mantenerlo en movimiento?`,
  hook: {
    q: `Why is it harder to get a couch moving than to keep it moving?`, isNew: true, context: `Home`, art: `couch`,
    intro: `You push the couch. Nothing. You push harder. Still nothing. Then it suddenly gives, slides, and you almost fall over it. From there on, it's easier.`,
    notice: `Push a heavy book slowly with one finger. What do you feel just before it slides?`,
    wonder: `Write one question you have about friction.`,
    predictQ: `Once it slides, you need less force because…`,
    options: [`surfaces grip each other better at rest`, `the couch weighs less when it moves`, `your arms get used to the effort`],
    leads: `Static and kinetic friction`
  },
  notes: {
    subtitle: `Static and kinetic friction`,
    idea: `Static friction grows to match your push, up to a maximum. Once it slides, kinetic friction is smaller and almost constant.`,
    diagram: { art: `fricgraph` },
    law: { title: `Friction equations`, html: LAW(`static: f<sub>s</sub> ≤ μ<sub>s</sub>N`, 15.5) + LAW(`kinetic: f<sub>k</sub> = μ<sub>k</sub>N`, 15.5) + tab([`Surfaces`, `μ<sub>s</sub>`, `μ<sub>k</sub>`], [[`rubber on dry concrete`, `1.0`, `0.7`], [`rubber on wet concrete`, `0.7`, `0.5`], [`wood on wood`, `0.5`, `0.3`]]) },
    words: [[`static`, `the surfaces don't slide`], [`kinetic`, `the surfaces slide`], [`coefficient, μ`, `how much they grip; no unit`], [`normal force, N`, `how hard they press together`]],
    example: {
      q: `A 400. N wooden couch is on a wooden floor. How hard do you have to push to start it? And to keep it moving at a constant velocity?`,
      steps: [`Asked for: two forces, in N.`, `N = 400. N (level floor); μ<sub>s</sub> = 0.5; μ<sub>k</sub> = 0.3.`, `To start: beat the maximum f<sub>s</sub>. To keep it moving: match f<sub>k</sub>.`, `0.5 × 400. = 200 N; 0.3 × 400. = 120 N`, `<b>More than 200 N to start; 120 N to keep it moving</b>`, `Kinetic is less than static. OK.`, `If you keep pushing with 200 N, the couch speeds up.`]
    },
    watch: `μ<sub>s</sub>N is the <b>maximum</b>. If it doesn't slide, friction is just equal to your push. <span class="tag c">E02</span> Use the normal force, not always mg. <span class="tag c">E06</span> μ has no unit. <span class="tag c">E04</span>`,
    say: [`It doesn't slide because my push is less than…`, `It's sliding, so I use…`]
  },
  practice: {
    subtitle: `Stick or slide?`,
    p1: { q: `A 50. kg box slides on a level floor. μ<sub>k</sub> = 0.20.`, fill: `N = 50. × ___ = ___ N<br>f<sub>k</sub> = ___ × ___<br>f<sub>k</sub> = ___ N` },
    p2: { q: `You push a 300. N dresser with 80. N. μ<sub>s</sub> = 0.40. Does it move? How big is the friction?`, hint: `find the maximum first. Then compare.` },
    p3: { q: `A block is pulled at a constant velocity while weights are added (example data).`, table: { head: [`Normal force (N)`, `Friction (N)`], rows: [[`10.0`, `2.4`], [`20.0`, `5.1`], [`30.0`, `7.4`], [`40.0`, `10.1`]] }, parts: [`a) Estimate μ<sub>k</sub> from the data.`, `b) Predict the friction for a normal force of 60.0 N.`] },
    transfer: { title: `rain on the road`, q: `A car brakes from 15 m/s, and its tires don't skid, so the friction is static. Then the longest braking is a = μ<sub>s</sub>g. Dry: μ<sub>s</sub> = 1.0. Wet: 0.7. Icy: 0.1.`, cols: [[`Dry and wet`, `Distance to stop in each case`], [`On ice`, `Distance to stop`], [`Advice`, `What should drivers change?`]] }
  },
  exit: {
    q1: { q: `You push a box with 30 N, and it doesn't move. The friction is…`, opts: [`0 N`, `less than 30 N`, `30 N`, `more than 30 N`], inline: true, because: true },
    q2: { q: `Kinetic friction depends mostly on…`, opts: [`the speed`, `the area that touches`, `the color of the surfaces`, `the surfaces and the normal force`] }
  },
  guide: {
    objetivo: `El alumno calcula fricción estática máxima y cinética, y decide si un objeto se desliza o no.`,
    antes: [`Repasar fuerza normal (PHYS-03.06) y equilibrio (PHYS-03.03).`, `Tener un libro pesado y una liga: el estiramiento muestra la fuerza.`, `Tener la tabla de coeficientes que use su escuela: los valores cambian.`],
    demo: `Pide que jale un libro con una liga, despacio, y que mire cuánto se estira antes y después de que se deslice.`,
    errores: [[`«La fricción estática siempre es μN.»`, `"If you push with 1 N, does friction push back with 200?"`], [`«No se mueve porque la fricción es mayor.»`, `"If friction were bigger, which way would it go?"`], [`«Más área, más fricción.»`, `"Same weight, spread out. What happens to the pressure?"`]],
    A: `Decidir primero: ¿se desliza o no? Dos columnas, estática y cinética, con un dato cada una.`,
    B: `Fricción con fuerzas inclinadas, donde la normal no es mg, y distancia de frenado.`,
    codes: [[`E02`, `usar μsN aunque no se deslice`], [`E06`, `confundir μs con μk`], [`E04`, `usar kilogramos como fuerza normal`]]
  },
  key: {
    hook: `<b>A</b>. At rest, the tiny bumps of the two surfaces settle into each other and stick a little. That's static friction, and you have to beat its maximum. Once they slide, they don't have time to settle, so kinetic friction is smaller.`,
    p1: `9.8, 490; 0.20 × 490; 98 N.`,
    p2: `Maximum: 0.40 × 300. = 120 N. 80. N isn't enough, so it doesn't move. The friction is 80. N, equal to your push.`,
    p3: `a) f ÷ N is about 0.25 in every row. b) 0.25 × 60.0 = 15 N.`,
    transfer: `d = v² ÷ (2μ<sub>s</sub>g). Dry: 225 ÷ 19.6 = 11 m. Wet: 16 m. On ice: 115 m, 10 times as far as on dry road. Advice: go more slowly and leave much more space, because the car can't make a bigger force.`,
    x1: `<b>C</b>: it's at rest, so friction matches your push.`,
    x2: `<b>D</b>: f<sub>k</sub> = μ<sub>k</sub>N.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Los coeficientes son valores típicos de libro de texto y no incluyen el tiempo de reacción.`
  }
},

/* ===================== PHYS-03.08 ===================== */
{
  code: `PHYS-03.08`, titleEs: `¿Por qué es tan larga una rampa para subir tres escalones?`,
  hook: {
    q: `Why is a wheelchair ramp so long if there are only three steps?`, isNew: true, context: `Cities`, art: `wheelramp`,
    intro: `The door is only as high as your knee. The steps take up about three feet of sidewalk. But the ramp next to them is more than twenty feet long. Isn't that a waste of space?`,
    notice: `Look at a ramp near you. How many steps long is it? How high does it go?`,
    wonder: `Write one question you have about ramps or hills.`,
    predictQ: `Why not build a short, steep ramp?`,
    options: [`Gravity is stronger on short ramps`, `A long ramp takes less force to go up`, `Long ramps only look nicer`],
    leads: `Inclined planes`
  },
  notes: {
    subtitle: `Weight on a slope`,
    idea: `On a ramp, only part of the weight pulls you down the slope: mg sin θ. The rest presses you into the ramp: mg cos θ.`,
    diagram: { art: `incline`, mh: 200 },
    law: { title: `Tilt your axes with the ramp`, html: LAW(`along the ramp: mg sin θ`, 15) + LAW(`N = mg cos θ`, 15) + sm(`<b>No friction:</b> a = g sin θ`) + sm(`<b>With friction,</b> sliding down:<br>a = g sin θ − μ<sub>k</sub> g cos θ`) + sm(`The mass cancels in both.`) },
    words: [[`incline`, `a ramp or slope`], [`component`, `part of a vector`], [`parallel`, `along the ramp`], [`perpendicular`, `at 90° to the ramp`]],
    example: {
      q: `A 20. kg sled slides down an icy hill at 25°, with no friction. What is its acceleration? What force pulls it along the slope?`,
      steps: [`Asked for: a, and the force along the slope.`, `m = 20. kg; θ = 25°; no friction.`, `Along the slope: F = mg sin θ, and a = F ÷ m = g sin θ.`, `F = 20. × 9.8 × 0.423 = 83 N; a = 9.8 × 0.423`, `<b>4.1 m/s²; 83 N</b>`, `Less than 9.8 m/s²: it isn't falling straight down. OK.`, `At 0° it would be 0, and at 90° it would be 9.8 m/s².`]
    },
    watch: `sin goes <b>along</b> the ramp and cos goes <b>into</b> it. Check with θ = 0: there, nothing pulls you down the slope. <span class="tag c">E06</span> The normal force isn't mg here. <span class="tag c">E02</span> Draw the diagram first. <span class="tag c">E08</span>`,
    say: [`The part of the weight along the ramp is…`, `If the ramp is steeper, then…`]
  },
  practice: {
    subtitle: `Up and down the ramp`,
    p1: { q: `A 10. kg box is on a 30° ramp.`, fill: `W = ___ × 9.8 = ___ N<br>along: W × sin 30° = ___ N<br>into: W × ___ = ___ N` },
    p2: { q: `The same box slides down the 30° ramp at a <b>constant velocity</b>. How big is the friction? What is μ<sub>k</sub>?`, hint: `constant velocity means that the forces along the ramp are balanced.` },
    p3: { q: `The door in the hook is 0.60 m high. A person and a wheelchair weigh 800. N. Ignore friction.`, table: { head: [`Length of the ramp`, hw(`sin θ = height ÷ length`, 230), hw(`Force to go up (N)`, 200)], rows: [[`1.2 m`, ``, ``], [`3.6 m`, ``, ``], [`7.2 m`, ``, ``]] }, parts: [] },
    transfer: { title: `when does the box slide?`, q: `A dump truck slowly tilts its bed with a wooden box on it. μ<sub>s</sub> = 0.50. The box slides when mg sin θ is more than μ<sub>s</sub> mg cos θ.`, cols: [[`At 20°`, `Compare 0.342 with 0.50 × 0.940`], [`At 30°`, `Compare the two forces again`], [`The limit`, `At which angle does it start to slide?`]] }
  },
  exit: {
    q1: { q: `As a ramp gets steeper, the normal force on a box…`, opts: [`gets bigger`, `gets smaller`, `stays the same`, `is always zero`], inline: true, because: true },
    q2: { q: `A 100. N box is on a 30° ramp. The part of its weight along the ramp is…`, opts: [`50. N`, `87 N`, `100. N`, `58 N`], inline: true }
  },
  guide: {
    objetivo: `El alumno descompone el peso en un plano inclinado y resuelve problemas con y sin fricción.`,
    antes: [`Repasar componentes (PHYS-02.01), fricción (PHYS-03.07) y F = ma.`, `Tener un libro y una tabla para inclinar sobre la mesa.`, `Comprobar que la calculadora esté en grados.`],
    demo: `Inclina una tabla con un libro encima, poco a poco, y pide que diga cuándo se va a deslizar.`,
    errores: [[`«Voy a usar coseno para lo que baja.»`, `"With θ = 0, how much should pull it down the slope?"`], [`«La normal es mg.»`, `"Tilt it to 90°. Does the wall still push the box?"`], [`«Más masa, baja más rápido.»`, `"What happens to m in the equation?"`]],
    A: `Dibujar el triángulo con los ejes inclinados cada vez, y probar la fórmula en 0° y en 90°.`,
    B: `Subir con fricción, dos objetos unidos y hallar μ a partir del ángulo.`,
    nota: `Tema de 1.5 sesiones: sin fricción (Practice 1 y 3) en la primera hora; con fricción (Practice 2 y transfer) en la siguiente.`,
    codes: [[`E06`, `cambiar sen θ por cos θ`], [`E02`, `suponer N = mg`], [`E08`, `no dibujar el diagrama`]]
  },
  key: {
    hook: `<b>B</b>. To go up, you have to beat mg sin θ. A longer ramp has a smaller angle, so it takes less force. The price is a longer way. In the U.S., the rule for public ramps is at least 12 inches of ramp for each inch of height.`,
    p1: `10., 98; 49; cos 30°, 85.`,
    p2: `Friction = 49 N. μ<sub>k</sub> = 49 ÷ 85 = 0.58.`,
    p3: `1.2 m: 0.50, 400 N. 3.6 m: 0.167, 130 N. 7.2 m: 0.083, 67 N. With 6 times the length, you need 6 times less force.`,
    transfer: `At 20°: 0.342 is less than 0.470, so it doesn't slide. At 30°: 0.500 is more than 0.50 × 0.866 = 0.433, so it slides. The limit: sin θ = 0.50 cos θ, so tan θ = 0.50 and θ = 27°. The mass doesn't matter.`,
    x1: `<b>B</b>: N = mg cos θ, and the cosine gets smaller.`,
    x2: `<b>A</b>: 100. × sin 30° = 50. N.`,
    note: `En este transfer se califica un punto por columna correcta y uno por notar que la masa se cancela.`
  }
},

/* ===================== PHYS-03.09 ===================== */
{
  code: `PHYS-03.09`, titleEs: `En el juego de la cuerda, ¿a quién jala más fuerte?`,
  hook: {
    q: `In a tug-of-war, who does the rope pull harder: the winners or the losers?`, isNew: true, context: `Sports`, art: `tugwar`,
    intro: `Two teams, one rope. The red team starts to slide toward the line and loses. It seems obvious that one end of the rope was pulling much harder than the other. Or was it?`,
    notice: `Pull a string with both hands. Can you pull harder with only one of them?`,
    wonder: `Write one question you have about ropes.`,
    predictQ: `The rope is light. It pulls harder on…`,
    options: [`the winners`, `the losers`, `neither: it pulls the same on both`],
    leads: `Tension and connected objects`
  },
  notes: {
    subtitle: `Tension`,
    idea: `A light rope pulls just as hard at both ends. Objects joined by a tight rope have accelerations of the same size.`,
    diagram: { art: `atwood`, mh: 200 },
    law: { title: `Two steps`, html: sm(`<b>1. The whole system,</b> to find a. The tension is internal: leave it out.`) + LAW(`ΣF<sub>external</sub> = m<sub>total</sub> × a`, 15) + sm(`<b>2. Only one object,</b> to find T.`) + LAW(`T − m₁g = m₁a`, 15) + sm(`Two hanging masses: a = ${fr(`(m₂ − m₁)g`, `m₁ + m₂`)}`) },
    words: [[`tension, T`, `pull of a rope`], [`ideal rope`, `no mass, doesn't stretch`], [`ideal pulley`, `only changes the direction`], [`system`, `the objects taken together`]],
    example: {
      q: `Two blocks, 3.0 kg and 5.0 kg, hang from a rope over an ideal pulley. Find the acceleration and the tension.`,
      steps: [`Asked for: a and T.`, `m₁ = 3.0 kg goes up; m₂ = 5.0 kg goes down.`, `System first, then only the 3.0 kg block.`, `a = (5.0 − 3.0) × 9.8 ÷ 8.0 = 2.45; T = 3.0 × (9.8 + 2.45)`, `<b>2.5 m/s²; 37 N</b>`, `T is between the weights, 29 N and 49 N. OK.`, `With equal masses, a = 0 and T = mg.`]
    },
    watch: `The tension isn't the weight of the hanging block if it accelerates. <span class="tag c">E02</span> Don't add the pulls of both ends: 100 N at each end is a tension of 100 N. <span class="tag c">E02</span> Use one positive direction for the whole system. <span class="tag c">E03</span>`,
    say: [`I take the system as…`, `The tension is less than the weight because…`]
  },
  practice: {
    subtitle: `Ropes and systems`,
    p1: { q: `Two crates, 4.0 kg and 6.0 kg, are joined by a rope. A 50. N force pulls on the 6.0 kg one. There's no friction.`, fill: `a = 50. ÷ (___ + ___)<br>a = ___ m/s²<br>Only the 4.0 kg crate:<br>T = ___ × ___ = ___ N` },
    p2: { q: `A 2.0 kg bucket hangs from a rope. Find the tension if it's at rest, and if it accelerates upward at 1.0 m/s².`, hint: `draw the two forces on the bucket.` },
    p3: { q: `A cart on a table is joined by a string to a hanging mass. No friction.`, table: { head: [`Cart (kg)`, `Hanging (kg)`, hw(`a (m/s²)`, 160), hw(`T (N)`, 160)], rows: [[`2.0`, `0.50`, ``, ``], [`2.0`, `1.0`, ``, ``], [`4.0`, `1.0`, ``, ``]] }, parts: [] },
    transfer: { title: `the elevator's secret partner`, q: `Most elevators have a heavy block, the counterweight, at the other end of the cable. When the car goes up, the block goes down. A car with people is 1,000 kg, and its counterweight is 900 kg.`, cols: [[`Without it`, `Force to hold the car up`], [`With it`, `How much is left for the motor?`], [`Why bother?`, `What does the building save?`]] }
  },
  exit: {
    q1: { q: `Two people pull on the ends of a rope with 100 N each. The tension in the rope is…`, opts: [`0 N`, `50 N`, `200 N`, `100 N`], inline: true, because: true },
    q2: { q: `Two equal masses hang at rest over an ideal pulley. Their acceleration is…`, opts: [`9.8 m/s²`, `0 m/s²`, `4.9 m/s²`, `different for each side`], inline: true }
  },
  guide: {
    objetivo: `El alumno resuelve problemas de tensión, poleas ideales y objetos conectados: primero el sistema completo y luego un solo cuerpo.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar F = ma, diagramas de cuerpo libre y tercera ley.`, `Tener un cordón y dos objetos pequeños para la demostración.`],
    demo: `Jala un cordón con las dos manos. Pregunta si una mano puede jalar más que la otra sin mover el cordón.`,
    errores: [[`«La cuerda jala más a los que pierden.»`, `"Think of the third law at each end. What pushes the winners back?"`], [`«La tensión es el peso del bloque.»`, `"If they were equal, would the block accelerate?"`], [`«100 y 100 dan 200 N.»`, `"Tie one end to a wall. What's the tension now?"`]],
    A: `Un solo objeto colgado, en reposo y con aceleración, antes de unir dos.`,
    B: `Sistemas con fricción o con plano inclinado, y tres cuerpos en fila.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E02`, `igualar tensión con peso`], [`E03`, `signos distintos en cada cuerpo`], [`E08`, `no definir el sistema`]]
  },
  key: {
    hook: `<b>C</b>. A light rope has the same tension all along, so it pulls both teams just as hard. The difference is in the ground: the winners push it harder with their feet, so the friction on them is bigger. That's why heavy teams with good shoes win.`,
    p1: `4.0 + 6.0, 5.0; 4.0 × 5.0 = 20. N.`,
    p2: `At rest: 2.0 × 9.8 = 20. N. Accelerating up: 2.0 × (9.8 + 1.0) = 22 N.`,
    p3: `a = m<sub>hanging</sub> × g ÷ m<sub>total</sub>; T = m<sub>cart</sub> × a. 1) 0.50 × 9.8 ÷ 2.5 = 2.0 m/s²; 3.9 N. 2) 9.8 ÷ 3.0 = 3.3 m/s²; 6.5 N. 3) 9.8 ÷ 5.0 = 2.0 m/s²; 7.8 N.`,
    transfer: `Without it: 1,000 × 9.8 = 9,800 N. With it: the block pulls with 900 × 9.8 = 8,820 N, so only 980 N are left, 10 times less. Why: a smaller motor and much less electricity.`,
    x1: `<b>D</b>: each end pulls with 100 N, and that is the tension.`,
    x2: `<b>B</b>: the weights are balanced.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. El cálculo es para una velocidad constante.`
  }
}
);
}
