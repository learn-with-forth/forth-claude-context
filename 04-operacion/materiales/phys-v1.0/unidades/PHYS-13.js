/* Forth: kits v1.0, unidad PHYS-13 Electrostatics. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
const GN = '#6d9a6b';
/* Carga con signo. */
const q = (x, y, s, r = 9) => circ(x, y, r, s > 0 ? RD : BL, 2.2) + `<path d="M${x - r * .5} ${y}h${r}${s > 0 ? `M${x} ${y - r * .5}v${r}` : ''}" stroke="${W}" stroke-width="${(r * .24).toFixed(1)}"/>`;

window.ART = Object.assign(window.ART || {}, {
  doorshock: () => svg(300, 160, 'A person in socks walks across a carpet and reaches for a metal doorknob; a small spark jumps', `
    <path d="M0 138H300V160H0Z" fill="${RD}"/><path d="M0 138H300" stroke="${F}" stroke-width="3"/>${Array.from({ length: 30 }, (_, i) => `<path d="M${5 + i * 10} 138v-6" stroke="${RD}" stroke-width="3"/>`).join('')}${rect(206, 8, 74, 130, BR, 0, 3.2)}${rect(218, 20, 50, 46, '#a8683c', 1, 2)}${rect(218, 82, 50, 44, '#a8683c', 1, 2)}${circ(218, 74, 9, YE, 2.8)}
    ${fig(122, 136, 1.1, { ra: [[20, -66], [54, -58]], la: [[-14, -60], [-16, -44]], ll: [[-10, -24], [-18, -3]], lr: [[12, -26], [14, -3]], shirt: BL })}${path('M184 72l8-7-2 7 9-3', 'none', 3.4, YE)}${path('M186 58l-4-9M196 54l1-10M188 84l-5 7', 'none', 2.4)}<path d="M96 133h16M128 133h16" stroke="${W}" stroke-width="7" stroke-linecap="round"/>${tt(52, 40, 'zap!', 20, 'm', 800)}`),

  charging3: () => {
    const p = (x, t, s, g) => pill(x, 4, 142, 172, I) + tt(x + 71, 24, t, 14, 'm', 800) + g + s.map((l, i) => tt(x + 71, 150 + i * 16, l, 12.5, 'm', 500)).join('');
    return svg(440, 180, 'Three ways to charge: by friction electrons move from hair to a balloon; by contact charge spreads to a neutral sphere; by induction charges in a neutral object shift without contact', `
      ${p(2, 'friction', ['electrons move', 'to the balloon'], `<ellipse cx="50" cy="76" rx="24" ry="30" fill="${CR}" stroke="${F}" stroke-width="2.6"/>${path('M50 106v18', 'none', 1.8)}${rect(94, 50, 36, 56, BR, 14, 2.6)}${[[44, 62], [58, 74], [44, 88]].map(([a, b]) => q(a, b, -1, 7)).join('')}${[[108, 66], [116, 86]].map(([a, b]) => q(a, b, 1, 7)).join('')}${arr(92, 118, 62, 118, BL, 3)}`)}
      ${p(149, 'contact', ['the charge spreads', 'when they touch'], `${rect(156, 72, 54, 13, YE, 5, 2.4)}${circ(244, 78, 30, S, 2.8)}${[162, 178, 194].map(a => q(a, 78, -1, 6.5)).join('')}${[[232, 62], [256, 66], [258, 90], [234, 96]].map(([a, b]) => q(a, b, -1, 6.5)).join('')}${arr(190, 60, 222, 50, BL, 3)}`)}
      ${p(296, 'induction', ['no contact: the', 'charges only shift'], `<ellipse cx="328" cy="76" rx="19" ry="27" fill="${CR}" stroke="${F}" stroke-width="2.6"/>${[62, 78, 94].map(b => q(328, b, -1, 6.5)).join('')}${rect(372, 38, 52, 80, W, 2, 2.8)}${[52, 78, 104].map(b => q(382, b, 1, 6) + q(412, b, -1, 6)).join('')}${arr(350, 78, 368, 78, C, 2.6)}`)}`);
  },

  combpaper: () => svg(300, 160, 'A plastic comb held above small bits of paper; some of the bits jump up to it, away from the table', `
    <path d="M10 140H290" stroke="${F}" stroke-width="5"/><g transform="translate(60 44) rotate(6)">${rect(0, 0, 168, 18, BL, 6, 3)}${Array.from({ length: 24 }, (_, i) => `<path d="M${8 + i * 6.6} 18v22" stroke="${F}" stroke-width="3.2"/>`).join('')}</g>${limb('M300 20Q262 28 232 56', 14)}
    ${[[96, 96, 20], [128, 104, -16], [158, 110, 34], [188, 112, -24], [112, 118, 50]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${rect(-6, -4, 12, 8, W, 1, 2)}</g>`).join('')}${[[70, 135, 5], [90, 136, -8], [140, 135, 10], [170, 136, -5], [214, 135, 12], [236, 136, 0]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${rect(-6, -3.5, 12, 7, W, 1, 2)}</g>`).join('')}
    ${arr(30, 128, 30, 96, C, 4)}${tt(34, 84, '?', 24, 'm', 800, BR)}${arr(262, 98, 262, 130, F, 4)}${tt(256, 90, 'gravity', 13, 'm', 700)}`),

  coulomb: () => svg(440, 178, 'Like charges repel and opposite charges attract with equal forces; a comparison with gravity shows that gravity only attracts', `
    ${q(62, 34, 1, 15)}${q(182, 34, 1, 15)}${arr(44, 34, 8, 34, F, 4)}${arr(200, 34, 236, 34, F, 4)}${tt(122, 28, 'repel', 13.5, 'm', 700)}
    ${q(62, 96, 1, 15)}${q(182, 96, -1, 15)}${arr(80, 96, 114, 96, F, 4)}${arr(164, 96, 130, 96, F, 4)}${tt(122, 82, 'attract', 13.5, 'm', 700)}${dim(62, 128, 182, 128)}${tt(122, 146, 'r', 15, 'm', 800)}${tt(122, 170, 'the two forces are always equal', 12.5, 'm', 500)}
    ${pill(252, 6, 184, 166, I)}${tt(344, 28, 'gravity', 14, 'm', 800)}${tt(344, 46, 'depends on mass', 12.5, 'm', 500)}${tt(344, 62, 'only attracts', 12.5, 'm', 500)}<path d="M266 76H422" stroke="${GR}" stroke-width="1.8"/>${tt(344, 96, 'electric force', 14, 'm', 800, BR)}${tt(344, 114, 'depends on charge', 12.5, 'm', 500)}${tt(344, 130, 'attracts or repels', 12.5, 'm', 500)}${tt(344, 146, 'far, far stronger', 12.5, 'm', 700)}${tt(344, 164, 'both: 1 ÷ r²', 13, 'm', 700)}`),

  carstorm: () => svg(300, 160, 'A car with a person inside drives through a storm while lightning strikes the roof', `
    <rect width="300" height="160" fill="#4b6470"/><path d="M0 128H300V160H0Z" fill="${GR}"/><path d="M0 128H300" stroke="${F}" stroke-width="3"/><path d="M36 40a18 18 0 0 1 8-32 30 30 0 0 1 56-6 26 26 0 0 1 52-4 28 28 0 0 1 54 2 20 20 0 0 1 24 38Z" fill="${D}" stroke="${F}" stroke-width="2.6"/>
    ${path('M168 38L148 58H162L150 84', 'none', 5.5, YE)}<g transform="translate(74 148)">${car(0, 0, 1.44, RD)}</g><circle cx="130" cy="92" r="7" fill="${SK}" stroke="${F}" stroke-width="2"/>${[[24, 66], [44, 92], [250, 60], [272, 96], [230, 96], [20, 110]].map(([x, y]) => `<path d="M${x} ${y}l-5 14" stroke="${SKY}" stroke-width="2.4"/>`).join('')}${tt(262, 44, '?', 28, 'm', 800, W)}`),

  fields2: () => {
    const rad = (x, y, s) => [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return s > 0 ? arr(x + 15 * c, y + 15 * n, x + 48 * c, y + 48 * n, F, 2.4) : arr(x + 50 * c, y + 50 * n, x + 17 * c, y + 17 * n, F, 2.4); }).join('') + q(x, y, s, 13);
    return svg(440, 180, 'Electric field lines point away from a positive charge and toward a negative charge; between two charged plates they are parallel; inside a metal box the field is zero', `
      ${rad(58, 62, 1)}${rad(174, 62, -1)}${tt(58, 132, 'out of +', 13.5, 'm', 700)}${tt(174, 132, 'into −', 13.5, 'm', 700)}
      <path d="M248 14V110" stroke="${RD}" stroke-width="7"/><path d="M322 14V110" stroke="${BL}" stroke-width="7"/>${[24, 44, 64, 84, 104].map(y => arr(254, y, 317, y, F, 2.4)).join('')}${tt(285, 132, 'uniform', 13.5, 'm', 700)}
      ${rect(354, 28, 74, 66, W, 4, 6)}${tt(391, 58, 'E = 0', 15, 'm', 800, BR)}${tt(391, 75, 'inside', 12.5, 'm', 500)}${tt(391, 132, 'metal box', 13.5, 'm', 700)}
      ${tt(220, 162, 'Lines close together: strong field. Far apart: weak field.', 13.5, 'm', 600)}`);
  },

  birdwire: () => svg(300, 160, 'Birds sit on a high power line between two towers', `
    <rect width="300" height="160" fill="${SKY}"/>${[[28, 1], [272, -1]].map(([x]) => path(`M${x - 20} 160L${x} 22L${x + 20} 160M${x - 13} 112L${x + 16} 132M${x + 13} 112L${x - 16} 132M${x - 8} 76L${x + 11} 94M${x + 8} 76L${x - 11} 94M${x - 26} 46H${x + 26}`, 'none', 3)).join('')}
    <path d="M54 46Q150 78 246 46" fill="none" stroke="${F}" stroke-width="4"/><path d="M0 26L2 46M300 26L298 46" stroke="${F}" stroke-width="2"/>${[[108, 58, 1, BL], [150, 61, -1, RD], [184, 59, 1, D]].map(([x, y, d, c]) => `<g transform="translate(${x} ${y}) scale(${d * 1.25} 1.25)">${path('M-4 0v-6M4 0v-6', 'none', 2)}${path('M-20-8Q-8-26 6-22q10 2 8 10-3 8-14 6-10 0-20-2Z', c, 2.2)}${circ(10, -24, 6.5, c, 2.2)}${path('M16-25l7 2-7 2Z', YE, 1.4)}${dot(12, -25, 1.3, W)}</g>`).join('')}${tt(150, 128, '?', 32, 'm', 800, BR)}`),

  volthill: () => svg(440, 178, 'Voltage works like height: a ball rolls down a hill because of the difference in height, and charge moves because of the difference in voltage across a battery', `
    <path d="M10 60H70Q100 62 122 100T186 138H206V150H10Z" fill="${S}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>${circ(58, 47, 12, C, 2.8)}${arr(82, 46, 118, 72, F, 3.6)}${dim(198, 62, 198, 136)}${tt(190, 98, 'h', 15, 'e', 800)}${dash(74, 60, 204, 60, GR)}${tt(106, 22, 'a difference in height', 13.5, 'm', 700)}${tt(106, 171, 'mass moves down', 13, 'm', 500)}
    <path d="M222 12V170" stroke="${GR}" stroke-width="2"/>${rect(300, 60, 74, 42, YE, 4, 3)}${rect(374, 72, 9, 18, F, 1, 1)}${tt(337, 87, '1.5 V', 15, 'm', 800)}${tt(390, 66, '+', 19, 's', 800)}${tt(288, 68, '−', 19, 'e', 800)}${path('M383 81H420V132H254V81H300', 'none', 3.4)}${q(420, 108, 1, 8)}${q(340, 132, 1, 8)}${q(254, 110, 1, 8)}${arr(404, 146, 372, 146, C, 3)}
    ${tt(337, 22, 'a difference in voltage', 13.5, 'm', 700)}${tt(337, 40, '1.5 joules for each coulomb', 12.5, 'm', 500)}${tt(337, 171, 'charge moves', 13, 'm', 500)}`),

  glovephone: () => svg(300, 160, 'A hand in a thick winter glove taps a phone screen and nothing happens; snow falls', `
    ${[[26, 24], [66, 14], [258, 20], [284, 60], [30, 70], [270, 110], [18, 130]].map(([x, y]) => `<path d="M${x - 6} ${y}h12M${x} ${y - 6}v12M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8" stroke="${W}" stroke-width="2.2"/>`).join('')}
    ${rect(70, 10, 84, 142, F, 12, 2)}${rect(78, 22, 68, 116, SKY, 3, 1.4)}${[0, 1, 2].map(r => [0, 1, 2].map(c => rect(84 + c * 20, 30 + r * 20, 15, 15, [RD, YE, GN, BL, C, W, GN, RD, YE][r * 3 + c], 3, 1.4)).join('')).join('')}
    ${path('M300 88H226Q212 72 190 76L150 86q-10 4-8 12 3 8 14 6l34-4-4 10q-8 12 4 18 10 4 18-8 10 8 22 8H300Z', RD, 3.4)}${rect(252, 80, 14, 60, W, 2, 2.6)}${tt(196, 48, '…nothing', 15, 'm', 700)}`),

  capacitor: () => svg(440, 176, 'A capacitor: two metal plates with opposite charges and an insulator between them, connected to a battery; a bigger area or a smaller gap stores more charge', `
    <path d="M96 30V146" stroke="${RD}" stroke-width="9"/><path d="M146 30V146" stroke="${BL}" stroke-width="9"/>${[44, 66, 88, 110, 132].map(y => q(84, y, 1, 7) + q(158, y, -1, 7) + arr(102, y, 140, y, F, 2)).join('')}
    ${path('M75 88H26V58M167 88H214V58', 'none', 3)}${path('M26 58V14H108M214 58V14H132', 'none', 3)}<path d="M108 4V24" stroke="${F}" stroke-width="4"/><path d="M118 9V19" stroke="${F}" stroke-width="4"/><path d="M124 4V24" stroke="${F}" stroke-width="4"/><path d="M132 9V19" stroke="${F}" stroke-width="4"/>${tt(121, 172, 'an insulator between two metal plates', 12.5, 'm', 600)}
    ${pill(250, 12, 184, 146, I)}${tt(342, 38, 'It stores more charge', 13.5, 'm', 800)}${tt(342, 55, 'for the same voltage if…', 12.5, 'm', 500)}${tt(342, 86, 'the plates are bigger', 14, 'm', 700, BR)}${tt(342, 112, 'the gap is smaller', 14, 'm', 700, BR)}${tt(342, 140, 'Q = C × V', 16, 'm', 800)}`)
});

(window.KITS ||= []).push(

/* ===================== PHYS-13.01 ===================== */
{
  code: `PHYS-13.01`, titleEs: `¿Por qué te da toques la perilla de la puerta en invierno?`,
  hook: {
    q: `Why do you get shocked touching a doorknob in winter?`, isNew: true, context: `Home`, art: `doorshock`,
    intro: `You walk across the carpet in your socks, reach for the metal knob, and zap! A tiny blue spark. The knob isn't connected to anything. In summer, it almost never happens.`,
    notice: `Rub a balloon or a comb on your sweater, in the dark. What do you hear or see?`,
    wonder: `Write one question you have about sparks.`,
    predictQ: `Where does the spark come from?`,
    options: [`The knob is connected to the wiring of the house`, `Your body picked up extra charge as you walked`, `Cold metal makes its own electricity`],
    leads: `Electric charge and charging`
  },
  notes: {
    subtitle: `Charge on the move`,
    idea: `Rubbing doesn't create charge. It moves electrons from one object to another, and the total stays the same.`,
    diagram: { art: `charging3`, mh: 200 },
    law: { title: `Rules of charge`, html: sm(`Like charges <b>repel</b>. Opposite charges <b>attract</b>.`) + LAW(`q = n × e`, 15.5) + sm(`e = 1.60 × 10⁻¹⁹ C, the charge of one proton. An electron has −e.`) + sm(`<b>Conductors:</b> electrons move freely (metals, salty water, you).<br><b>Insulators:</b> they don't (plastic, glass, dry air).`) + sm(`<b>Conserved:</b> what one object loses, the other one gains.`) },
    words: [[`coulomb, C`, `unit of charge (a big one)`], [`neutral`, `equal + and −`], [`induction`, `charging without touching`], [`polarized`, `its charges have shifted`]],
    example: {
      q: `You take off a sock, and it gains 5.0 × 10¹⁰ electrons. What is its charge?`,
      steps: [`Asked for: q, in coulombs, with its sign.`, `n = 5.0 × 10¹⁰ electrons; e = 1.60 × 10⁻¹⁹ C.`, `q = n × e; extra electrons make it negative.`, `5.0 × 10¹⁰ × 1.60 × 10⁻¹⁹`, `<b>−8.0 × 10⁻⁹ C</b>, or −8.0 nC`, `It gained electrons, so it's negative. OK.`, `Something else lost them, and it now has +8.0 nC.`]
    },
    watch: `Only <b>electrons</b> move when you charge a solid; protons stay in the nucleus. <span class="tag c">E02</span> Positive means it <b>lost</b> electrons. <span class="tag c">E02</span> Neutral doesn't mean "without charges". <span class="tag c">E02</span>`,
    say: [`It became negative because…`, `They attract each other because…`]
  },
  practice: {
    subtitle: `Who has the electrons?`,
    p1: { q: `You rub a balloon on your hair, and the balloon ends up with −3.0 nC.`, fill: `Electrons moved from the ___ to the ___<br>The charge of the hair: ___ nC<br>The total: ___ nC` },
    p2: { q: `The balloon, still negative, sticks to a wall that is neutral. How is that possible?`, hint: `what do the electrons in the wall do when the balloon comes near?` },
    p3: { q: `Do they attract, repel or do nothing?`, table: { head: [`Object 1`, `Object 2`, hw(`What happens?`, 200), hw(`Why?`, 240)], rows: [[`+`, `−`, ``, ``], [`−`, `−`, ``, ``], [`+`, `neutral paper`, ``, ``], [`neutral`, `neutral`, ``, ``]] }, parts: [] },
    transfer: { title: `the technician's wrist strap`, q: `People who repair computers wear a strap on their wrist, with a wire connected to the ground. They also avoid working on a carpet. Explain what the strap does and why it matters.` }
  },
  exit: {
    q1: { q: `You rub a plastic rod with wool, and the rod becomes negative. The rod…`, opts: [`lost protons`, `gained electrons`, `created new charge`, `lost electrons`], inline: true, because: true },
    q2: { q: `Charge spreads all over a metal sphere because metal is…`, opts: [`an insulator`, `a magnet`, `a conductor`, `always positive`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica cómo se cargan los objetos por fricción, contacto e inducción, con electrones que se mueven y carga que se conserva.`,
    antes: [`Tener un globo o un peine de plástico y papelitos.`, `Repasar protones y electrones.`, `Recordar que nunca se experimenta con enchufes ni con cables de la casa.`],
    demo: `Frota un globo en el cabello o en un suéter y pégalo a la pared. Pregunta si la pared estaba cargada.`,
    errores: [[`«Al frotar se crea carga.»`, `"What charge does the wool have now?"`], [`«Los protones pasan al globo.»`, `"Can protons leave their nuclei that easily?"`], [`«Algo neutro no puede ser atraído.»`, `"What can the electrons inside it do?"`]],
    A: `Dibujar + y − antes y después de frotar, contando que el total no cambie.`,
    B: `Carga por inducción con conexión a tierra, en cuatro dibujos.`,
    codes: [[`E02`, `creer que la carga se crea o que se mueven protones`], [`E03`, `signo de la carga`], [`E04`, `nC o μC sin convertir`]]
  },
  key: {
    hook: `<b>B</b>. As you walk, your socks rub on the carpet and electrons move, so your body gets charged. When your hand gets close to the metal, the charge jumps through the air: that's the spark. In winter, the air is dry, and charge stays on you longer. Humid air lets it leak away.`,
    p1: `hair, balloon; +3.0; 0.`,
    p2: `The balloon repels the electrons in the wall, and they shift a little away from the surface. The side near the balloon is left slightly positive, and it attracts the balloon. The wall is still neutral, but it's polarized.`,
    p3: `+ and −: attract; opposite. − and −: repel; alike. + and neutral paper: attract; the paper gets polarized. Neutral and neutral: nothing.`,
    transfer: `Claim: the strap keeps the technician from getting charged. Evidence: walking and rubbing move electrons, above all on a carpet. Reasoning: the wire is a conductor, so any extra charge flows to the ground instead of jumping to a chip. A spark you can hardly feel is enough to ruin a chip.`,
    x1: `<b>B</b>: electrons have negative charge.`,
    x2: `<b>C</b>: its electrons move freely and push each other away.`
  }
},

/* ===================== PHYS-13.02 ===================== */
{
  code: `PHYS-13.02`, titleEs: `¿Cómo le gana un peine de plástico a la Tierra entera?`,
  hook: {
    q: `How can a plastic comb beat the pull of the entire Earth?`, isNew: true, context: `Everyday`, art: `combpaper`,
    intro: `Comb your dry hair and hold the comb over some tiny bits of paper. They jump up to it. The whole planet is pulling them down, all 6 × 10²⁴ kilograms of it. And a comb wins.`,
    notice: `Try it with paper bits. From how far away does the comb start to lift them?`,
    wonder: `Write one question you have about invisible forces.`,
    predictQ: `How can the comb win?`,
    options: [`Electric forces are far stronger than gravity`, `The comb turned into a small magnet`, `Paper bits are so light that gravity ignores them`],
    leads: `Coulomb's law`
  },
  notes: {
    subtitle: `Coulomb's law`,
    idea: `The electric force follows the same pattern as gravity, 1 ÷ r², but it's enormously stronger, and it can attract or repel.`,
    diagram: { art: `coulomb`, mh: 200 },
    law: { title: `Coulomb's law`, html: LAW(`F = k ${fr(`q₁q₂`, `r²`)}`) + sm(`k = 8.99 × 10⁹ N·m²/C²<br>q in coulombs, r in meters.`) + sm(`Use the <b>signs</b> of the charges only to decide if they attract or repel.`) + sm(`<b>1 μC = 10⁻⁶ C &nbsp; 1 nC = 10⁻⁹ C</b>`) + sm(`Several charges: add the forces as vectors.`) },
    words: [[`microcoulomb, μC`, `a millionth of a coulomb`], [`repel`, `push away from each other`], [`inverse square`, `r × 2, F ÷ 4`], [`net force`, `vector sum of the forces`]],
    example: {
      q: `Two rubbed balloons have −0.10 μC each. Their centers are 0.10 m apart. How big is the force between them?`,
      steps: [`Asked for: F, and if they attract or repel.`, `q₁ = q₂ = 1.0 × 10⁻⁷ C; r = 0.10 m.`, `F = kq₁q₂ ÷ r²; same signs, so they repel.`, `8.99 × 10⁹ × (1.0 × 10⁻⁷)² ÷ (0.10)²`, `<b>9.0 × 10⁻³ N, repulsion</b>`, `Each one feels the same force: third law. OK.`, `That's about the weight of a gram: enough to move a balloon.`]
    },
    watch: `Change μC to C before anything else. <span class="tag c">E04</span> Square the distance. <span class="tag c">E03</span> The bigger charge doesn't push harder: both forces are equal. <span class="tag c">E02</span>`,
    say: [`If the distance doubles, the force…`, `They repel because…`]
  },
  practice: {
    subtitle: `Charges and distances`,
    p1: { q: `Two charges, +2.0 μC and +3.0 μC, are 0.30 m apart.`, fill: `q₁q₂ = ___ × 10⁻¹² C²<br>F = 8.99 × 10⁹ × ___ ÷ ___<br>F = ___ N; they ___` },
    p2: { q: `Two charges pull each other with 8.0 N. How strong is the force if you double the distance? And if, besides that, you double one of the charges?`, hint: `no calculator: use only 2, 4 and the equation.` },
    p3: { q: `The force between two charged spheres (example data):`, table: { head: [`r (cm)`, `F (mN)`], rows: [[`10.`, `36`], [`20.`, `9.0`], [`30.`, `4.0`], [`40.`, `2.3`]] }, parts: [`a) Does it follow the inverse square law? Show it with two rows.`, `b) Predict F at 60. cm.`] },
    transfer: { title: `who holds the atom together?`, q: `In a hydrogen atom, the electric force between the proton and the electron is 8.2 × 10⁻⁸ N. The gravity between them is 3.6 × 10⁻⁴⁷ N.`, cols: [[`Compare`, `How many times stronger?`], [`The atom`, `Which force holds it together?`], [`The planets`, `Then why does gravity rule in space?`]] }
  },
  exit: {
    q1: { q: `You cut the distance between two charges in half. The force becomes…`, opts: [`half as big`, `twice as big`, `4 times as big`, `one fourth as big`], inline: true, because: true },
    q2: { q: `Unlike gravity, the electric force can…`, opts: [`act at a distance`, `repel`, `get weaker with distance`, `be measured in newtons`], inline: true }
  },
  guide: {
    objetivo: `El alumno usa la ley de Coulomb, razona con el inverso del cuadrado y compara la fuerza eléctrica con la gravitatoria.`,
    antes: [`Repasar gravitación universal (PHYS-04.03) y notación científica.`, `Tener un peine de plástico y papelitos.`, `Tener la tabla de prefijos μ y n a la vista.`],
    demo: `Peina cabello seco y acerca el peine a unos papelitos. Pregunta quién está jalando hacia abajo.`,
    errores: [[`«La carga mayor empuja más fuerte.»`, `"What does the third law say about pairs?"`], [`«2 μC es 2 C.»`, `"What does μ mean?"`], [`«El peine es un imán.»`, `"Would it pick up a paper clip?"`]],
    A: `Tabla de factores: duplicar o triplicar q o r y ver qué pasa con F, sin k.`,
    B: `Tres cargas en una línea: suma con signos y punto donde la fuerza neta es cero.`,
    codes: [[`E04`, `μC sin convertir`], [`E03`, `no elevar r al cuadrado`], [`E02`, `creer que la carga mayor ejerce más fuerza`]]
  },
  key: {
    hook: `<b>A</b>. A tiny amount of charge on the comb makes a force bigger than the weight of the paper. Between two protons, the electric force is about 10³⁶ times stronger than gravity. We don't notice it all the time because most things are neutral.`,
    p1: `6.0; 6.0 × 10⁻¹², 0.090; 0.60; repel.`,
    p2: `Double the distance: 8.0 ÷ 4 = 2.0 N. Double one charge, too: 4.0 N.`,
    p3: `a) Yes: from 10 to 20 cm, r is 2 times as big, and F goes from 36 to 9.0, 4 times smaller. From 10 to 30 cm: 9 times smaller. b) 36 ÷ 36 = 1.0 mN.`,
    transfer: `Compare: 8.2 × 10⁻⁸ ÷ 3.6 × 10⁻⁴⁷ = 2.3 × 10³⁹ times. The atom: the electric force. The planets: planets and stars are almost neutral, so their electric forces cancel. Gravity only attracts, so it never cancels, and with huge masses it adds up.`,
    x1: `<b>C</b>: 1 ÷ (½)² = 4.`,
    x2: `<b>B</b>: there are two kinds of charge, but only one kind of mass.`,
    note: `En este transfer se califica un punto por columna correcta y uno por usar bien las potencias de diez.`
  }
},

/* ===================== PHYS-13.03 ===================== */
{
  code: `PHYS-13.03`, titleEs: `¿Por qué estás a salvo de un rayo dentro de un auto?`,
  hook: {
    q: `Why are you safe from lightning inside a car?`, isNew: true, context: `Weather`, art: `carstorm`,
    intro: `When there's lightning, the advice is: go into a building or a hard-topped car, and close the windows. It sounds strange. The car is made of metal, and metal conducts electricity.`,
    notice: `Look for photos of lightning hitting a car. Where does the bolt go?`,
    wonder: `Write one question you have about lightning.`,
    predictQ: `What protects you?`,
    options: [`The rubber tires, which block the lightning`, `The glass, which doesn't conduct`, `The metal body, which carries the charge around you`],
    leads: `Electric field`
  },
  notes: {
    subtitle: `Force without contact`,
    idea: `A charge fills the space around it with an electric field. The field tells what force a charge would feel at each point.`,
    diagram: { art: `fields2`, mh: 200 },
    law: { title: `Electric field`, html: LAW(`E = ${fr(`F`, `q`)} &nbsp; so &nbsp; F = qE`, 15.5) + LAW(`E = k ${fr(`Q`, `r²`)}`, 15.5) + sm(`Unit: N/C. The second one is for a single charge Q.`) + `<ul class="ul" style="font-size:13px"><li>Lines go from + to −, and they never cross.</li><li>+ charges feel a force along E; − charges, against it.</li><li>Inside a closed conductor, E = 0.</li></ul>` },
    words: [[`electric field, E`, `force for each coulomb`], [`field line`, `it shows the direction of E`], [`uniform`, `the same everywhere`], [`shielding`, `keeping a field out`]],
    example: {
      q: `A charge of +2.0 × 10⁻⁶ C feels a force of 0.050 N to the right. What is the electric field there?`,
      steps: [`Asked for: E, with its direction.`, `q = +2.0 × 10⁻⁶ C; F = 0.050 N, to the right.`, `E = F ÷ q; for a positive charge, E points like F.`, `0.050 ÷ 2.0 × 10⁻⁶`, `<b>25,000 N/C, to the right</b>`, `N ÷ C = N/C. OK.`, `A negative charge there would feel a force to the left.`]
    },
    watch: `The field is there even if there's no second charge to feel it. <span class="tag c">E02</span> Electrons move <b>against</b> E. <span class="tag c">E03</span> In E = kQ/r², Q is the charge that makes the field, not the one that feels it. <span class="tag c">E06</span>`,
    say: [`The field points ___ because…`, `The lines are closer together here, so…`]
  },
  practice: {
    subtitle: `Reading fields`,
    p1: { q: `Find the electric field 0.50 m away from a charge of +4.0 μC.`, fill: `E = 8.99 × 10⁹ × ___ ÷ (___)²<br>E = ___ N/C<br>direction: ___ the charge` },
    p2: { q: `The electric field in a region points to the right. A proton and an electron are at rest there. Which way does each one start to move? Which one accelerates more?`, hint: `the force is the same size on both. What about their masses?` },
    p3: { q: `What does each picture tell you?`, table: { head: [`You see…`, hw(`What it means`, 380)], rows: [[`lines that come out of a charge`, ``], [`lines that get closer together`, ``], [`parallel lines, all at the same distance`, ``], [`no lines at all inside a metal box`, ``]] }, parts: [] },
    transfer: { title: `no signal in the elevator`, q: `You're on a call and get into an elevator with metal walls. The doors close, and the call drops. The antenna isn't any farther away than it was before. Explain.` }
  },
  exit: {
    q1: { q: `The field lines around a positive charge point…`, opts: [`toward the charge`, `away from the charge`, `in circles around it`, `always up`], inline: true, because: true },
    q2: { q: `A 2.0 C charge is in a field of 10. N/C. The force on it is…`, opts: [`5.0 N`, `12 N`, `0.20 N`, `20. N`], inline: true }
  },
  guide: {
    objetivo: `El alumno describe y dibuja campos eléctricos con líneas, y calcula campo y fuerza sobre una carga.`,
    antes: [`Repasar la ley de Coulomb (PHYS-13.02) y el campo gravitatorio (PHYS-04.04).`, `Buscar un video de un rayo que cae sobre un auto en un laboratorio.`, `Opcional: una simulación gratuita de cargas y campos.`],
    demo: `Muestra el video del laboratorio. Pide que siga con el dedo el camino de la chispa.`,
    errores: [[`«Las llantas aíslan.»`, `"The bolt crossed a mile of air. Would a few inches of rubber stop it?"`], [`«Sin otra carga, no hay campo.»`, `"Is there gravity at a point where there's nothing?"`], [`«Las líneas son cuerdas que jalan.»`, `"What would you measure between two lines?"`]],
    A: `Dibujar flechas de fuerza sobre una carga de prueba positiva en varios puntos.`,
    B: `Campo neto de dos cargas en una línea y movimiento en un campo uniforme.`,
    codes: [[`E03`, `dirección de la fuerza en cargas negativas`], [`E06`, `confundir Q con q`], [`E02`, `creer que el campo necesita otra carga`]]
  },
  key: {
    hook: `<b>C</b>. The metal body is a conductor. The charge travels along the outside of the car and jumps to the ground, and inside the metal shell the field stays close to zero. The tires don't matter: lightning has already crossed a mile of air. That's why a convertible isn't safe.`,
    p1: `4.0 × 10⁻⁶, 0.50; 1.4 × 10⁵; away from.`,
    p2: `The proton moves to the right, and the electron, to the left. The electron accelerates much more: same force, but about 1,800 times less mass.`,
    p3: `Out of a charge: it's positive. Closer together: the field gets stronger. Parallel and evenly spaced: a uniform field. No lines: E = 0; the metal shields the inside.`,
    transfer: `Claim: the metal walls block the signal. Evidence: the call drops when the doors close, at the same distance from the antenna. Reasoning: a phone signal is a wave of electric and magnetic fields. The electrons in the metal move and cancel the field inside, so almost no signal gets in.`,
    x1: `<b>B</b>: that's how a positive test charge would move.`,
    x2: `<b>D</b>: F = qE = 2.0 × 10.`
  }
},

/* ===================== PHYS-13.04 ===================== */
{
  code: `PHYS-13.04`, titleEs: `¿Cómo se posa un pájaro en un cable de alta tensión?`,
  hook: {
    q: `How can a bird sit on a power line without getting hurt?`, isNew: true, context: `Nature`, art: `birdwire`,
    intro: `The wire carries thousands of volts and has no plastic cover. A person who touches it can die. But a dozen birds are sitting on it in a row, preening their feathers.`,
    notice: `Look at the birds on wires, from the ground. Do they ever touch two wires at once?`,
    wonder: `Write one question you have about voltage.`,
    predictQ: `Why isn't the bird shocked?`,
    options: [`Its feet are perfect insulators`, `Both of its feet are at the same voltage`, `There's no current in those wires`],
    leads: `Electric potential and potential difference`
  },
  notes: {
    subtitle: `What a volt is`,
    idea: `Voltage is energy for each unit of charge. Charge only moves if there's a <b>difference</b> in voltage between two points.`,
    diagram: { art: `volthill`, mh: 200 },
    law: { title: `Voltage`, html: LAW(`ΔV = ${fr(`energy`, `charge`)} = ${fr(`W`, `q`)}`) + LAW(`W = q × ΔV`, 15.5) + sm(`1 volt = 1 joule per coulomb (1 V = 1 J/C)`) + sm(`<b>Uniform field</b> between two plates:`) + LAW(`ΔV = E × d`, 15.5) + sm(`Voltage is always measured between <b>two</b> points.`) },
    words: [[`voltage, ΔV`, `difference in potential`], [`volt, V`, `one joule per coulomb`], [`electric potential`, `energy per charge at a point`], [`ground`, `the point we call 0 V`]],
    example: {
      q: `A 9.0 V battery pushes 2.0 C of charge through a toy. How much energy does it give to the toy?`,
      steps: [`Asked for: energy, in J.`, `ΔV = 9.0 V; q = 2.0 C.`, `9.0 V means 9.0 joules for each coulomb: W = qΔV`, `2.0 × 9.0`, `<b>18 J</b>`, `C × J/C = J. OK.`, `A 1.5 V battery would give only 3.0 J to the same charge.`]
    },
    watch: `A high voltage isn't dangerous by itself: what matters is the difference across your body, and how much charge flows. <span class="tag c">E02</span> Voltage isn't energy: it's energy <b>per coulomb</b>. <span class="tag c">E02</span> mm to m in ΔV = Ed. <span class="tag c">E04</span>`,
    say: [`12 volts means that…`, `No charge flows because both points…`]
  },
  practice: {
    subtitle: `Joules for each coulomb`,
    p1: { q: `A phone charger works at 5.0 V. While you eat, 3,000 C go through it.`, fill: `5.0 V = ___ J for each C<br>W = ___ × ___<br>W = ___ J` },
    p2: { q: `A spark jumps from your finger to a doorknob when the field in dry air gets to about 3 × 10⁶ V/m. The gap is 2 mm. What is the voltage between your finger and the knob?`, hint: `use ΔV = Ed, with d in meters.` },
    p3: { q: `Compare three batteries.`, table: { head: [`Battery`, hw(`Joules for each coulomb`, 200), hw(`Energy for 100. C (J)`, 200)], rows: [[`AA, 1.5 V`, ``, ``], [`9.0 V`, ``, ``], [`car, 12 V`, ``, ``]] }, parts: [] },
    transfer: { title: `6,000 volts or 120 volts?`, q: `The spark from a doorknob can be 6,000 V, and it only stings. An outlet is 120 V, and it can kill. In the spark, about 1 × 10⁻⁷ C moves. From an outlet, 1 C or more can keep flowing every second.`, cols: [[`The spark`, `Energy: at most q × ΔV`], [`The outlet`, `Energy for 1 C`], [`Conclusion`, `What makes a shock dangerous?`]] }
  },
  exit: {
    q1: { q: `A 12 V battery gives…`, opts: [`12 coulombs each second`, `12 joules to each coulomb`, `12 newtons of force`, `12 joules in total`], because: true },
    q2: { q: `Charge flows between two points if…`, opts: [`both are at a high voltage`, `both are made of metal`, `their voltages are different`, `they're close together`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica el voltaje como energía por unidad de carga y calcula energía, carga o diferencia de potencial.`,
    antes: [`Repasar energía potencial gravitatoria (PHYS-06.03): la altura es una buena analogía.`, `Tener dos pilas distintas para leer su voltaje. Nada de enchufes.`, `Decir claramente: nadie debe acercarse a cables eléctricos caídos ni a postes.`],
    demo: `Muestra el dibujo. Pregunta qué pasaría si el pájaro tocara dos cables al mismo tiempo.`,
    errores: [[`«El voltaje mata.»`, `"How many volts are there in a winter shock?"`], [`«Las patas del pájaro son aislantes.»`, `"Would it be safe touching two wires?"`], [`«12 V son 12 J.»`, `"For how much charge?"`]],
    A: `Analogía con una resbaladilla: altura es voltaje, y niños son carga.`,
    B: `Rapidez de una carga que cruza una diferencia de potencial, y superficies equipotenciales.`,
    codes: [[`E02`, `confundir voltaje con energía o con corriente`], [`E04`, `milímetros sin convertir`], [`E05`, `no decir entre qué dos puntos`]]
  },
  key: {
    hook: `<b>B</b>. The bird touches only one wire, so its two feet are at almost the same voltage. Without a difference, almost no charge flows through it. A person on the ground, or a ladder, connects the wire with the ground: thousands of volts of difference. Never go near a power line.`,
    p1: `5.0; 3,000 × 5.0; 15,000 J.`,
    p2: `3 × 10⁶ × 0.002 = 6,000 V.`,
    p3: `AA: 1.5; 150 J. 9.0 V: 9.0; 900 J. Car: 12; 1,200 J.`,
    transfer: `The spark: at most 1 × 10⁻⁷ × 6,000 = 6 × 10⁻⁴ J, almost nothing. The outlet: 1 × 120 = 120 J each second, as long as you touch it. Conclusion: what matters is how much charge flows through the body, and for how long, not only the voltage.`,
    x1: `<b>B</b>: a volt is a joule per coulomb.`,
    x2: `<b>C</b>: like water between two heights.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. La carga de una chispa y la que pasa por el cuerpo son órdenes de magnitud; no es una guía de seguridad.`
  }
},

/* ===================== PHYS-13.05 ===================== */
{
  code: `PHYS-13.05`, titleEs: `¿Por qué la pantalla no responde con guantes?`,
  hook: {
    q: `Why doesn't your phone's screen work with winter gloves on?`, isNew: true, context: `Technology`, art: `glovephone`,
    intro: `It's freezing, and your phone rings. You tap the green button with your glove: nothing. You press harder: nothing. You take off the glove, and one light touch is enough.`,
    notice: `Touch a screen with a finger, a knuckle, a pencil and a metal spoon. What works?`,
    wonder: `Write one question you have about touchscreens.`,
    predictQ: `Why does the glove fail?`,
    options: [`It's too soft to press hard enough`, `It keeps the heat of your finger away`, `It keeps the charge in your finger too far away`],
    leads: `Capacitors`
  },
  notes: {
    subtitle: `Storing charge and energy`,
    idea: `A capacitor is two conductors with an insulator between them. It stores charge and energy, and it can give them back very fast.`,
    diagram: { art: `capacitor`, mh: 200 },
    law: { title: `Capacitance`, html: LAW(`Q = C × V`) + LAW(`energy = ½CV²`, 15.5) + sm(`Unit of C: <b>farad, F</b>. Most are μF (10⁻⁶ F) or less.`) + sm(`<b>Bigger C:</b> bigger plates, a smaller gap, or a better insulator between them.`) + sm(`Your finger and the grid under the glass make a tiny capacitor.`) },
    words: [[`capacitor`, `device that stores charge`], [`capacitance, C`, `charge stored for each volt`], [`farad, F`, `one coulomb per volt`], [`discharge`, `let the charge out`]],
    example: {
      q: `A camera flash uses a 100. μF capacitor charged to 300. V. How much energy does it store? It empties in 0.0010 s. What is its power?`,
      steps: [`Asked for: energy, and then power.`, `C = 1.00 × 10⁻⁴ F; V = 300. V; t = 0.0010 s.`, `Energy = ½CV²; P = energy ÷ t`, `½ × 1.00 × 10⁻⁴ × 90,000 = 4.5 J; 4.5 ÷ 0.0010`, `<b>4.5 J; 4,500 W</b>`, `F × V² = J. OK.`, `A small battery can't give 4,500 W, but it can fill the capacitor slowly.`]
    },
    watch: `The two plates have opposite charges: the total is zero. What it stores is separated charge, and energy. <span class="tag c">E02</span> Square V. <span class="tag c">E03</span> μF to F. <span class="tag c">E04</span> <b>Safety:</b> never open a flash or a charger: it can stay charged.`,
    say: [`It stores more charge because the gap…`, `It gives its energy quickly, so its power…`]
  },
  practice: {
    subtitle: `Charge, voltage, energy`,
    p1: { q: `A 2.0 μF capacitor is connected to a 12 V battery.`, fill: `Q = ___ × 10⁻⁶ × ___<br>Q = ___ C<br>energy = ½ × ___ × (___)²<br>energy = ___ J` },
    p2: { q: `You charge the same capacitor with twice the voltage. What happens to its charge? And to its energy?`, hint: `in which equation is V squared?` },
    p3: { q: `The charge on a capacitor at different voltages (example data):`, table: { head: [`V (V)`, `Q (μC)`], rows: [[`2.0`, `10.`], [`4.0`, `20.`], [`6.0`, `30.`]] }, parts: [`a) What kind of relationship is it? Find the capacitance.`, `b) How much energy does it store at 6.0 V?`] },
    transfer: { title: `a machine that restarts hearts`, q: `An AED, the box on the wall of many schools and airports, gives a shock of about 150 J in 0.010 s. Its capacitor is 1.0 × 10⁻⁴ F. Its battery can only give 15 W.`, cols: [[`The shock`, `Its power, in W`], [`The capacitor`, `Its voltage, from ½CV²`], [`Why wait?`, `How long does the battery need to charge it?`]] }
  },
  exit: {
    q1: { q: `A capacitor stores energy by…`, opts: [`making new electrons`, `separating charges on two conductors`, `heating a wire`, `a chemical reaction`], because: true },
    q2: { q: `You bring the plates of a capacitor closer together. Its capacitance…`, opts: [`gets bigger`, `gets smaller`, `stays the same`, `becomes zero`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica cómo un capacitor almacena carga y energía, y calcula ambas con Q = CV y ½CV².`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar voltaje (PHYS-13.04) y potencia (PHYS-06.06).`, `No abrir cámaras, cargadores ni fuentes: pueden quedar cargados.`],
    demo: `Pide que toque la pantalla con el dedo, con una goma y con una cuchara de metal en la mano.`,
    errores: [[`«La pantalla siente la presión.»`, `"Does a very light touch work?"`], [`«El capacitor guarda electrones de más.»`, `"What's the total charge of the two plates?"`], [`«Es lo mismo que una pila.»`, `"Which one can give all its energy in a millisecond?"`]],
    A: `Solo Q = CV y comparar capacitores por tamaño de placas y separación.`,
    B: `Energía como área bajo V contra Q, y capacitancia de placas paralelas.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-13.04 en la misma hora.`,
    codes: [[`E04`, `μF sin convertir`], [`E03`, `no elevar V al cuadrado`], [`E02`, `creer que guarda carga neta`]]
  },
  key: {
    hook: `<b>C</b>. Under the glass there's a grid that holds a little charge. Your finger conducts, so when it gets close, it works like the other plate of a capacitor, and the phone notices the change. A thick glove leaves too much space between your finger and the grid. "Touch" gloves have threads that conduct.`,
    p1: `2.0, 12, 2.4 × 10⁻⁵; 2.0 × 10⁻⁶, 12; 1.4 × 10⁻⁴ J.`,
    p2: `The charge is 2 times as big (Q = CV). The energy is 4 times as big, because it depends on V².`,
    p3: `a) Directly proportional: Q ÷ V = 5.0 μF in every row. b) ½ × 5.0 × 10⁻⁶ × 6.0² = 9.0 × 10⁻⁵ J.`,
    transfer: `The shock: 150 ÷ 0.010 = 15,000 W. The capacitor: V = √(2 × 150 ÷ 1.0 × 10⁻⁴) = 1,700 V. Why wait: 150 ÷ 15 = 10. s. The battery works slowly, and the capacitor lets it all out at once.`,
    x1: `<b>B</b>: + on one plate and − on the other.`,
    x2: `<b>A</b>: a smaller gap, a bigger C.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Los datos del desfibrilador son valores típicos redondeados.`
  }
}
);
}
