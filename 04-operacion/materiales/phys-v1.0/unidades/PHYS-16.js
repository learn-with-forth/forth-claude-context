/* Forth: kits v1.0, unidad PHYS-16 Modern Physics (opcional). Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
const GN = '#6d9a6b', VI = '#7a5fa3', OR = '#e08a3c';
const star = (x, y, r = 4, c = I) => `<path d="M${x - r} ${y}h${2 * r}M${x} ${y - r}v${2 * r}" stroke="${c}" stroke-width="1.6"/>`;
/* Fotón: onda corta con punta. */
const photon = (x1, y, x2, c) => line(plot(x => y - 6 * Math.sin((x - x1) / 3.4), x1, x2 - 12, 60), c, 2.8) + arr(x2 - 13, y, x2, y, c, 2.8);
/* Núcleo de protones y neutrones. */
const nuc = (x, y, n, r = 7) => { let s = 5; const R = r * Math.sqrt(n) * .82; return Array.from({ length: n }, (_, i) => { const a = i * 2.39996, d = R * Math.sqrt((i + .5) / n); s = (s * 7 + 3) % 11; return [x + d * Math.cos(a), y + d * Math.sin(a), i % 2]; }).map(([a, b, k]) => circ(a, b, r, k ? RD : GR, 1.8)).join(''); };
const satel = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${rect(-11, -13, 22, 26, YE, 2, 2.4, I)}${rect(-50, -9, 34, 18, BL, 1, 2, I)}${rect(16, -9, 34, 18, BL, 1, 2, I)}</g>`;

window.ART = Object.assign(window.ART || {}, {
  hotcold: () => svg(300, 160, 'The same solar panel on a hot sunny day and on a cold sunny day with snow', `
    <rect width="150" height="160" fill="#f6e3b4"/><rect x="150" width="150" height="160" fill="${SKY}"/><path d="M0 130H150V160H0Z" fill="${YE}"/><path d="M150 130H300V160H150Z" fill="${W}"/><path d="M0 130H300M150 0V160" stroke="${F}" stroke-width="2.8"/>
    ${[34, 184].map(x => circ(x, 32, 14, YE, 2.8) + [0, 60, 120, 180, 240, 300].map(a => `<path d="M${(x + 20 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(32 + 20 * Math.sin(a * Math.PI / 180)).toFixed(1)}L${(x + 27 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(32 + 27 * Math.sin(a * Math.PI / 180)).toFixed(1)}" stroke="${C}" stroke-width="3" stroke-linecap="round"/>`).join('')).join('')}
    ${[75, 225].map(x => path(`M${x} 118V136M${x - 14} 136h28`, 'none', 5) + path(`M${x - 44} 118L${x - 22} 72H${x + 50}L${x + 34} 118Z`, BL, 3) + `<path d="M${x - 33} 95H${x + 42}M${x - 18} 118L${x + 2} 72M${x + 8} 118L${x + 26} 72" stroke="${W}" stroke-width="2"/>`).join('')}${tt(106, 40, '40 °C', 18, 'm', 800)}${tt(256, 40, '−5 °C', 18, 'm', 800)}`),

  photoel: () => {
    const m = (x, c, n, ok, t, u) => rect(x + 8, 104, 122, 26, GR, 3, 3) + tt(x + 69, 122, 'metal', 13, 'm', 700, W) + (ok ? [14, 44] : [30, 62, 94]).map((d, i) => `<g transform="translate(${x + d} ${30 + i * 4}) rotate(52)">${photon(0, 0, 66, c)}</g>`).join('') + (ok ? [58, 82].map((d, i) => arr(x + d + 20, 98, x + d + 34, 62 - i * 6, F, 2.4) + circ(x + d + 36, 56 - i * 6, 7, BL, 2) + `<path d="M${x + d + 32.5} ${56 - i * 6}h7" stroke="${W}" stroke-width="2"/>`).join('') : '') + tt(x + 69, 150, t, 13.5, 'm', 800) + tt(x + 69, 168, u, 12.5, 'm', 500);
    return svg(440, 178, 'Photoelectric effect: red photons free no electrons, even in bright light; ultraviolet photons free electrons', `${m(2, RD, 3, 0, 'red light', 'no electrons at all')}${m(152, VI, 3, 1, 'ultraviolet', 'electrons come out')}
      ${pill(302, 10, 134, 146, I)}${tt(369, 36, 'one photon,', 13.5, 'm', 700)}${tt(369, 54, 'one electron', 13.5, 'm', 700)}${tt(369, 88, 'E = h × f', 16, 'm', 800, BR)}${tt(369, 116, 'brighter light:', 13, 'm', 600)}${tt(369, 134, 'more photons,', 12.5, 'm', 500)}${tt(369, 149, 'not stronger ones', 12.5, 'm', 500)}`);
  },

  stargaze: () => svg(300, 160, 'A person next to a telescope looks at a night sky full of stars', `
    <rect width="300" height="160" fill="${D}"/>${[[30, 24, 5], [70, 50, 3], [110, 18, 4], [150, 40, 6], [196, 22, 3], [232, 52, 5], [270, 26, 4], [280, 80, 3], [40, 84, 3], [210, 84, 4], [130, 70, 3]].map(([x, y, r]) => star(x, y, r, r > 4 ? YE : I)).join('')}<path d="M0 134Q90 116 180 130T300 124V160H0Z" fill="${GN}" stroke="${I}" stroke-width="2.4"/>
    <g transform="translate(152 96) rotate(-38)">${rect(-34, -9, 74, 18, W, 3, 3)}${rect(38, -12, 14, 24, RD, 2, 2.6)}${rect(-46, -5, 14, 10, GR, 1, 2)}</g>${path('M150 100L132 140M150 100L170 140M150 100V138', 'none', 4, S)}${fig(96, 142, .92, { hair: BR, ra: [[14, -68], [26, -66]], shirt: C })}${tt(256, 112, '?', 28, 'm', 800, YE)}`),

  levels: () => {
    const Y = e => 24 + (-e) * 9.4, L = [[-13.6, 'n = 1', '−13.6 eV'], [-3.4, 'n = 2', '−3.40 eV'], [-1.51, 'n = 3', '−1.51 eV'], [-.85, 'n = 4', '−0.85 eV']], ys = [142, 88, 50, 24];
    return svg(440, 178, 'Energy levels of hydrogen; electrons that drop to level 2 give off red light of 656 nanometers from level 3 and blue-green light of 486 from level 4', `
      ${L.map(([e, n, t], i) => `<path d="M50 ${ys[i]}H196" stroke="${F}" stroke-width="3.4"/>` + tt(44, ys[i] + 5, n, 13, 'e', 700) + tt(202, ys[i] + 5, t, 12.5, 's', 600)).join('')}
      ${arr(90, 52, 90, 86, RD, 3.6)}${arr(150, 26, 150, 86, '#2f8f9d', 3.6)}${circ(90, 50, 6, BL, 2)}${circ(150, 24, 6, BL, 2)}${tt(122, 172, 'energy levels of hydrogen', 12.5, 'm', 600)}
      <path d="M270 10V168" stroke="${GR}" stroke-width="2"/>${tt(354, 24, 'its bar code', 14, 'm', 800)}${[[40, 'hydrogen', [[410, VI], [434, '#5566c0'], [486, '#2f8f9d'], [656, RD]]], [102, 'sodium', [[589, YE]]]].map(([y, n, ls]) => `<rect x="284" y="${y}" width="144" height="30" fill="${D}"/>` + ls.map(([nm, c]) => `<rect x="${(284 + (nm - 390) / 290 * 144).toFixed(1)}" y="${y}" width="4.5" height="30" fill="${c}"/>`).join('') + tt(356, y + 46, n, 13, 'm', 700)).join('')}${tt(284, 172, '390 nm', 11.5, 's', 500)}${tt(428, 172, '680 nm', 11.5, 'e', 500)}`);
  },

  hotearth: () => svg(300, 160, 'A cutaway of the Earth shows a glowing hot center; a geyser shoots steam from the surface', `
    ${circ(112, 86, 68, BL, 3.4)}<path d="M112 86L112 18A68 68 0 0 1 171 120Z" fill="${C}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M112 86L112 40A46 46 0 0 1 152 109Z" fill="${OR}"/><path d="M112 86L112 62A24 24 0 0 1 133 98Z" fill="${YE}"/><path d="M112 86L112 18A68 68 0 0 1 171 120Z" fill="none" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M58 62q14-14 28-8t10 18-12 16-10 12-14-10ZM66 118q14-8 24 0t2 18-18 4Z" fill="${GN}"/>
    ${path('M206 146q10-22 22-24h12q12 2 22 24Z', BR, 3)}${path('M227 123Q229 90 216 58H252Q239 90 241 123Z', SKY, 2.8)}${path('M206 62a12 12 0 0 1-2-23 16 16 0 0 1 24-17 15 15 0 0 1 26 8 14 14 0 0 1 10 28q-4 6-12 4-8 7-16 1-8 6-15 0-8 4-15-1Z', W, 2.8)}<path d="M192 147H292" stroke="${F}" stroke-width="3"/>${tt(276, 104, '?', 28, 'm', 800, BR)}`),

  nuclear3: () => {
    const p = (x, t, g, a, b) => pill(x, 4, 142, 172, I) + tt(x + 71, 24, t, 14, 'm', 800) + g + tt(x + 71, 148, a, 12.5, 'm', 600) + tt(x + 71, 165, b, 12.5, 'm', 500);
    return svg(440, 180, 'Three nuclear processes: a nucleus decays and gives off a particle; a big nucleus splits in fission; two small nuclei join in fusion', `
      ${p(2, 'decay', nuc(46, 86, 16, 7) + arr(76, 80, 104, 66, C, 3) + nuc(118, 58, 4, 6), 'falls apart by itself', 'half-life')}
      ${p(149, 'fission', circ(162, 84, 5.5, GR, 1.8) + arr(170, 84, 182, 84, F, 2.4) + nuc(212, 84, 18, 6.5) + arr(238, 72, 254, 58, C, 2.6) + arr(238, 94, 254, 105, C, 2.6) + nuc(266, 50, 7, 5.5) + nuc(266, 114, 7, 5.5), 'a big one splits', 'power plants')}
      ${p(296, 'fusion', nuc(318, 58, 2, 7) + nuc(318, 112, 3, 7) + arr(332, 64, 350, 78, F, 2.6) + arr(334, 106, 350, 94, F, 2.6) + nuc(370, 86, 4, 7) + arr(388, 86, 420, 86, C, 3.4) + tt(404, 72, 'energy', 11.5, 'm', 700), 'small ones join', 'the Sun')}`);
  },

  gpsphone: () => svg(300, 160, 'A phone shows a map with a location pin; three satellites above send signals to it', `
    <rect width="300" height="160" fill="${D}"/>${[[20, 60], [110, 14], [200, 16], [284, 74], [60, 120], [250, 130]].map(([x, y]) => star(x, y)).join('')}${satel(56, 36, .78)}${satel(158, 28, .78)}${satel(250, 46, .78)}${[[66, 52, 134, 92], [158, 44, 152, 76], [240, 60, 176, 92]].map(([a, b, c, d]) => dash(a, b, c, d, YE, 2.6)).join('')}
    ${rect(122, 76, 66, 100, F, 9, 3, I)}${rect(128, 84, 54, 90, CR, 2, 1)}<path d="M128 112H182M150 84V160M128 140L182 122" stroke="${GR}" stroke-width="5"/>${path('M160 134q-13-16-13-24a13 13 0 0 1 26 0q0 8-13 24Z', RD, 2.6)}${circ(160, 110, 4.5, W, 1)}${tt(236, 116, '?', 30, 'm', 800, YE)}${tt(60, 92, 'tick, tock', 13.5, 'm', 700, I)}`),

  lightclock: () => svg(440, 178, 'A light clock: at rest, light goes straight up and down; if the clock moves, the light takes a longer slanted path, so each tick takes longer', `
    ${tt(56, 16, 'clock at rest', 13.5, 'm', 800)}<path d="M26 34H86M26 122H86" stroke="${F}" stroke-width="6"/>${arr(50, 118, 50, 40, OR, 3.2)}${arr(62, 38, 62, 116, OR, 3.2)}${tt(56, 146, 'one tick', 13, 'm', 600)}
    ${tt(222, 16, 'clock moving to the right', 13.5, 'm', 800)}${[[122, .35], [192, .6], [262, 1]].map(([x, o]) => `<path d="M${x} 34H${x + 60}M${x} 122H${x + 60}" stroke="${F}" stroke-width="6" opacity="${o}"/>`).join('')}${arr(152, 118, 220, 40, OR, 3.2)}${arr(224, 40, 292, 116, OR, 3.2)}${tt(222, 146, 'a longer path at the same speed c', 13, 'm', 600)}${tt(222, 168, 'so each tick takes longer', 13.5, 'm', 800, BR)}
    ${pill(338, 28, 98, 118, I)}${tt(387, 50, 'at 0.90c', 13, 'm', 700)}${tt(387, 72, '1 year for', 12.5, 'm', 500)}${tt(387, 88, 'the traveler,', 12.5, 'm', 500)}${tt(387, 112, '2.3 years', 14.5, 'm', 800, BR)}${tt(387, 130, 'for us', 12.5, 'm', 500)}`)
});

(window.KITS ||= []).push(

/* ===================== PHYS-16.01 ===================== */
{
  code: `PHYS-16.01`, titleEs: `¿Funciona mejor un panel solar en un día caluroso o en uno frío?`,
  hook: {
    q: `Does a solar panel work better on a hot sunny day or on a cold sunny day?`, isNew: true, context: `Technology`, art: `hotcold`,
    intro: `Two days with a perfectly clear sky and the same bright Sun. One is in August, at 40 °C. The other one is in January, with snow on the ground. The panel is the same. Which day wins?`,
    notice: `Find a solar panel near you: on a calculator, a sign or a roof. What is it for?`,
    wonder: `Write one question you have about sunlight.`,
    predictQ: `The panel makes more electricity…`,
    options: [`on the hot day: more heat, more energy`, `the same on both days, exactly`, `on the cold day: it uses light, not heat`],
    leads: `Photons and the photoelectric effect`
  },
  notes: {
    subtitle: `Light in packets`,
    idea: `Light arrives in packets called photons. One photon can free one electron, but only if it has enough energy.`,
    diagram: { art: `photoel`, mh: 200 },
    law: { title: `Energy of a photon`, html: LAW(`E = h × f`) + sm(`In electron volts, with λ in nanometers:`) + LAW(`E = 1,240 ÷ λ`, 15.5) + LAW(`KE<sub>max</sub> = hf − φ`, 15.5) + sm(`<b>φ</b>, the work function, is the energy it takes to pull an electron out of that metal.`) + sm(`1 eV = 1.60 × 10⁻¹⁹ J`) },
    words: [[`photon`, `one packet of light`], [`photoelectric effect`, `light frees electrons`], [`work function, φ`, `least energy to free one`], [`electron volt, eV`, `tiny unit of energy`]],
    example: {
      q: `Violet light of 400. nm hits sodium (φ = 2.28 eV). Does it free electrons? With how much kinetic energy?`,
      steps: [`Asked for: yes or no, and KE<sub>max</sub>.`, `λ = 400. nm; φ = 2.28 eV.`, `First E = 1,240 ÷ λ. Then compare it with φ.`, `E = 3.10 eV, more than 2.28; KE = 3.10 − 2.28`, `<b>Yes, with up to 0.82 eV</b>`, `KE is positive, so electrons do come out. OK.`, `Brighter violet light: more electrons, with the same energy.`]
    },
    watch: `Brighter doesn't mean stronger photons, only <b>more</b> of them. <span class="tag c">E02</span> A longer wavelength means <b>less</b> energy. <span class="tag c">E03</span> E = 1,240 ÷ λ works only with nm and eV. <span class="tag c">E04</span>`,
    say: [`Each photon has…, so it can / can't…`, `This shows that light is made of particles because…`]
  },
  practice: {
    subtitle: `Enough energy?`,
    p1: { q: `Red light of 620. nm hits sodium (φ = 2.28 eV).`, fill: `E = 1,240 ÷ ___ = ___ eV<br>Is that more than φ? ___<br>Electrons come out: ___` },
    p2: { q: `A very bright red lamp frees no electrons from sodium. A very faint violet lamp does, right away. Why was this a problem for the wave model of light?`, hint: `with a wave, more brightness means more energy. What did they expect?` },
    p3: { q: `Two metals: sodium (φ = 2.28 eV) and zinc (φ = 4.3 eV).`, table: { head: [`λ (nm)`, hw(`E (eV)`, 150), hw(`Sodium: electrons?`, 180), hw(`Zinc: electrons?`, 180)], rows: [[`620. (red)`, ``, ``, ``], [`400. (violet)`, ``, ``, ``], [`250. (UV)`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `inside a solar cell`, q: `In silicon, a photon needs at least 1.1 eV to free an electron. That electron stays inside the cell and joins the current.`, cols: [[`Longest wavelength`, `In nm. Can you see it?`], [`Radio waves`, `Why can't they charge a panel?`], [`Back to the hook`, `Why doesn't heat help?`]] }
  },
  exit: {
    q1: { q: `You make a violet light brighter. Now it has…`, opts: [`photons with more energy`, `more photons, with the same energy`, `faster photons`, `a higher frequency`], because: true },
    q2: { q: `Which one is evidence that light behaves like particles?`, opts: [`the photoelectric effect`, `refraction`, `diffraction`, `interference`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica el efecto fotoeléctrico con fotones y decide si una luz libera electrones de un metal.`,
    antes: [`Unidad opcional: confirmar que el curso del alumno la incluye.`, `Repasar E = hf y el espectro (PHYS-11.01).`, `Opcional: una simulación gratuita del efecto fotoeléctrico.`],
    demo: `Muestra los dos paneles. Pide que diga qué recibe el panel: ¿luz, calor o las dos cosas?`,
    errores: [[`«Con más brillo, el rojo sí podría.»`, `"If a coin doesn't fit the machine, do more of the same coins help?"`], [`«El panel usa el calor del Sol.»`, `"Would it work next to a hot stove, in the dark?"`], [`«Más longitud de onda es más energía.»`, `"Look at the equation. Where is λ?"`]],
    A: `Analogía de la máquina que solo acepta monedas de cierto valor; comparar E con φ.`,
    B: `Gráfica de KE contra f: pendiente h e intersección −φ.`,
    codes: [[`E02`, `confundir brillo con energía por fotón`], [`E03`, `razonar al revés con λ`], [`E04`, `mezclar joules con eV`]]
  },
  key: {
    hook: `<b>C</b>. A solar panel runs on light: each photon frees an electron. Heat doesn't help; it even gets in the way, and a hot panel gives a lower voltage. With the same sunlight, a cold panel makes about 10% more, or a bit over that.`,
    p1: `620., 2.00; no; no.`,
    p2: `If light were only a wave, a bright red lamp would give electrons enough energy sooner or later, and a faint violet one would need time. The opposite happens. Photons explain it: each electron takes one photon, and only violet photons have enough energy.`,
    p3: `620 nm: 2.00 eV; no; no. 400 nm: 3.10 eV; yes; no. 250 nm: 4.96 eV; yes; yes.`,
    transfer: `Longest wavelength: 1,240 ÷ 1.1 = 1,100 nm; it's infrared, so you can't see it. Radio waves: their photons have far less than 1.1 eV, no matter how many there are. Back to the hook: one photon frees one electron; the temperature of the air adds no photons.`,
    x1: `<b>B</b>: the color sets the energy of each photon.`,
    x2: `<b>A</b>: the other three are evidence for waves.`,
    note: `En la celda solar el electrón no sale del material (efecto fotovoltaico), pero la idea «un fotón, un electrón» es la misma. En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-16.02 ===================== */
{
  code: `PHYS-16.02`, titleEs: `¿Cómo sabemos de qué están hechas las estrellas?`,
  hook: {
    q: `How do we know what stars are made of if nobody has ever been there?`, isNew: true, context: `Space`, art: `stargaze`,
    intro: `In 1835, a philosopher wrote that we would never know what stars are made of. The nearest one, after the Sun, is 40 trillion kilometers away. Today, students find out in a lab class, with a small tube.`,
    notice: `Look at a streetlight or a neon sign through the back of an old CD. Which colors do you see?`,
    wonder: `Write one question you have about stars.`,
    predictQ: `How can we know?`,
    options: [`Each element leaves its own pattern in the star's light`, `Pieces of stars fall to Earth as meteorites`, `Stars of the same size are made of the same thing`],
    leads: `Atomic spectra`
  },
  notes: {
    subtitle: `Bar codes of light`,
    idea: `An electron in an atom can only have certain energies. When it drops from one to another, it gives off a photon of an exact color.`,
    diagram: { art: `levels`, mh: 200 },
    law: { title: `Jumps between levels`, html: LAW(`E<sub>photon</sub> = E<sub>high</sub> − E<sub>low</sub>`, 15) + LAW(`λ (nm) = 1,240 ÷ E (eV)`, 15) + sm(`<b>Emission:</b> the electron drops, a photon comes out. Bright lines.`) + sm(`<b>Absorption:</b> a photon with exactly the right energy goes in, and the electron goes up. Dark lines.`) + sm(`Same element, same lines, anywhere in the universe.`) },
    words: [[`energy level`, `an energy that's allowed`], [`ground state`, `the lowest level`], [`excited`, `in a higher level`], [`spectrum`, `light spread out by color`]],
    example: {
      q: `A hydrogen electron drops from n = 3 (−1.51 eV) to n = 2 (−3.40 eV). What color is the light?`,
      steps: [`Asked for: wavelength and color.`, `E<sub>high</sub> = −1.51 eV; E<sub>low</sub> = −3.40 eV.`, `E<sub>photon</sub> = E<sub>high</sub> − E<sub>low</sub>; λ = 1,240 ÷ E`, `−1.51 − (−3.40) = 1.89 eV; 1,240 ÷ 1.89`, `<b>656 nm: red</b>`, `The energy is positive, and 656 nm is visible. OK.`, `It's the pink-red glow in photos of space clouds.`]
    },
    watch: `The levels are negative: subtract with care. <span class="tag c">E03</span> The photon has the <b>difference</b>, not one level. <span class="tag c">E06</span> The electron stays in the atom. <span class="tag c">E02</span>`,
    say: [`The electron drops from ___ to ___, so…`, `This star has ___ because its lines…`]
  },
  practice: {
    subtitle: `Reading the lines`,
    p1: { q: `A hydrogen electron drops from n = 4 (−0.85 eV) to n = 2 (−3.40 eV).`, fill: `E = −0.85 − (___) = ___ eV<br>λ = 1,240 ÷ ___<br>λ = ___ nm` },
    p2: { q: `A hydrogen atom is in its ground state (−13.6 eV). What happens if a 10.2 eV photon hits it? And a 5.0 eV photon?`, hint: `add the energy of the photon. Does it land exactly on a level?` },
    p3: { q: `Some bright lines, in nm:`, table: { head: [`Source`, `Lines (nm)`], rows: [[`hydrogen`, `434, 486, 656`], [`helium`, `447, 502, 588, 668`], [`sodium`, `589`], [`mystery star`, `434, 447, 486, 502, 588, 656, 668`]] }, wide: true, parts: [`a) Which elements are in the star?`, `b) Which one isn't there? How do you know?`] },
    transfer: { title: `the dark lines of the Sun`, q: `If you spread sunlight into a rainbow, you see hundreds of thin dark lines. Some are exactly where hydrogen, sodium and iron have their bright lines in the lab. What are those dark lines, and what do they tell us?` }
  },
  exit: {
    q1: { q: `Each element has its own set of lines because its atoms have…`, opts: [`their own mass`, `their own energy levels`, `their own temperature`, `their own color`], inline: true, because: true },
    q2: { q: `When an electron drops to a lower level, the atom…`, opts: [`absorbs a photon`, `loses that electron`, `gets colder`, `gives off a photon`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica los espectros de emisión y absorción con niveles de energía y calcula la longitud de onda de una línea.`,
    antes: [`Unidad opcional: confirmar que el curso del alumno la incluye.`, `Repasar fotones (PHYS-16.01) y resta con negativos.`, `Tener un CD viejo para ver espectros de lámparas. Nunca apuntarlo al Sol.`],
    demo: `Muestra fotos de los espectros del hidrógeno, el helio y el neón. Pide que diga en qué se parecen a un código de barras.`,
    errores: [[`«La estrella roja es de hierro.»`, `"Does its color or its lines tell you what's in it?"`], [`«El fotón tiene la energía del nivel.»`, `"What did the electron lose in the jump?"`], [`«Cualquier fotón sube al electrón.»`, `"What if you jump half a stair?"`]],
    A: `Comparar líneas de una estrella con una lista de elementos, sin cálculos.`,
    B: `Niveles con −13.6/n² y todas las líneas posibles desde n = 4.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-16.01 en la misma hora.`,
    codes: [[`E03`, `restar mal con negativos`], [`E06`, `usar un nivel en lugar de la diferencia`], [`E02`, `confundir color con composición`]]
  },
  key: {
    hook: `<b>A</b>. Each element gives off and absorbs only certain colors, like a bar code. We spread the light of a star into a spectrum and compare its lines with those we measure in the lab. That's how helium was found in the Sun before anyone found it on Earth.`,
    p1: `−3.40, 2.55; 2.55; 486.`,
    p2: `10.2 eV: −13.6 + 10.2 = −3.4 eV, exactly n = 2, so the atom absorbs it, and the electron goes up. 5.0 eV: −8.6 eV isn't a level, so the photon passes by.`,
    p3: `a) Hydrogen and helium: all of their lines are there. b) Sodium: there's no line at 589 nm. (588 belongs to helium.)`,
    transfer: `Claim: the dark lines are colors absorbed by elements in the Sun's outer gas. Evidence: they're exactly where hydrogen, sodium and iron have their lines in the lab. Reasoning: atoms in the cooler outer gas take in photons with exactly the energy of their jumps, so those colors are missing when the light gets here. So these elements are in the Sun.`,
    x1: `<b>B</b>: different levels, different jumps.`,
    x2: `<b>D</b>: with the energy it loses.`,
    note: `El filósofo es Auguste Comte. El hook de los fuegos artificiales que sugiere el temario ya se usa en química (CHEM-04.02).`
  }
},

/* ===================== PHYS-16.03 ===================== */
{
  code: `PHYS-16.03`, titleEs: `¿Por qué sigue caliente el interior de la Tierra?`,
  hook: {
    q: `Why is the inside of the Earth still hot after 4.5 billion years?`, isNew: true, context: `Nature`, art: `hotearth`,
    intro: `A cup of coffee gets cold in half an hour. The Earth has been losing heat to space for 4.5 billion years. Yet its center is still about as hot as the surface of the Sun, and geysers keep shooting up.`,
    notice: `Look at a map of volcanoes and hot springs. Where are they?`,
    wonder: `Write one question you have about the inside of the Earth.`,
    predictQ: `What keeps making heat down there?`,
    options: [`Sunlight that soaks in through the ground`, `Atoms that fall apart and give off energy`, `Friction, because the Earth spins`],
    leads: `Nuclear physics`
  },
  notes: {
    subtitle: `Energy from the nucleus`,
    idea: `Nuclei hold enormous energy. Some fall apart by themselves; others release energy when they split or when they join.`,
    diagram: { art: `nuclear3`, mh: 200 },
    law: { title: `Three ideas`, html: LAW(`E = mc²`) + LAW(`left = start × (½)<sup>n</sup>`, 15.5) + sm(`n = time ÷ half-life`) + tab([`Decay`, `It gives off`, `Stopped by`], [[`alpha, α`, `2 p + 2 n`, `paper`], [`beta, β`, `an electron`, `aluminum`], [`gamma, γ`, `a photon`, `thick lead`]]) },
    words: [[`strong force`, `it holds the nucleus together`], [`half-life`, `time for half to decay`], [`fission`, `a big nucleus splits`], [`fusion`, `small nuclei join`]],
    example: {
      q: `A lab has 80. mg of cobalt-60, with a half-life of 5.3 years. How much is left after 15.9 years?`,
      steps: [`Asked for: mass left, in mg.`, `Start: 80. mg; half-life 5.3 y; time 15.9 y.`, `n = time ÷ half-life; cut in half n times.`, `n = 3: 80. → 40. → 20. → 10.`, `<b>10. mg</b>`, `80. × (½)³ = 80. ÷ 8 = 10. OK.`, `It doesn't reach zero: it keeps getting cut in half.`]
    },
    watch: `After two half-lives, there's a quarter left, not zero. <span class="tag c">E02</span> Fission splits; fusion joins. <span class="tag c">E01</span> Square c in E = mc². <span class="tag c">E03</span>`,
    say: [`After ___ half-lives, there's…`, `The missing mass became…`]
  },
  practice: {
    subtitle: `Halves and energy`,
    p1: { q: `Carbon-14 has a half-life of 5,730 years. An old piece of wood has ¼ of its original carbon-14.`, fill: `½ × ½ = ¼, so n = ___<br>age = ___ × ___<br>age = ___ years` },
    p2: { q: `How much energy do you get if 1.0 g of mass turns completely into energy?`, hint: `m in kilograms, and square c.` },
    p3: { q: `The activity of a sample used in hospitals (example data):`, table: { head: [`Time (h)`, `Decays per second`], rows: [[`0`, `640`], [`6`, `320`], [`12`, `160`], [`18`, `80`]] }, parts: [`a) What is its half-life?`, `b) Predict the activity at 30 h. Why is a short half-life good for the patient?`] },
    transfer: { title: `the Earth's heater`, q: `Much of the Earth's heat comes from uranium. Uranium-238 has a half-life of 4.5 billion years, and uranium-235, 0.70 billion. The Earth is 4.5 billion years old.`, cols: [[`Uranium-238`, `What fraction is left?`], [`Uranium-235`, `Half-lives so far. Is there a lot or a little left?`], [`The future`, `Will this heater get stronger or weaker?`]] }
  },
  exit: {
    q1: { q: `Protons repel each other. What keeps a nucleus together?`, opts: [`gravity`, `the strong nuclear force`, `the electrons around it`, `magnetism`], inline: true, because: true },
    q2: { q: `The energy of the Sun comes from…`, opts: [`burning gas`, `fission`, `fusion`, `radioactive decay`], inline: true }
  },
  guide: {
    objetivo: `El alumno describe la desintegración, la fisión y la fusión, y usa la vida media y E = mc².`,
    antes: [`Unidad opcional: confirmar que el curso del alumno la incluye.`, `Tener 20 monedas o dulces de dos caras para simular la vida media.`, `Si vio CHEM-03, repasar notación nuclear y conectar.`],
    demo: `Lanza 20 monedas y retira las que caigan en sol; repite. Pide que prediga cuántas quedan cada vez.`,
    errores: [[`«Después de dos vidas medias no queda nada.»`, `"What's half of a half?"`], [`«Fisión y fusión son lo mismo.»`, `"Which one starts with a big nucleus?"`], [`«Todo lo radiactivo es artificial.»`, `"Who put uranium in the rocks?"`]],
    A: `Tabla de mitades sucesivas con números que se dividen fácil.`,
    B: `Defecto de masa, energía de enlace y n no entero con logaritmos.`,
    codes: [[`E02`, `creer que en dos vidas medias se acaba`], [`E01`, `confundir fisión con fusión`], [`E03`, `no elevar c al cuadrado`]]
  },
  key: {
    hook: `<b>B</b>. Rocks have a little uranium, thorium and potassium-40. Their nuclei decay all the time, and each decay warms the rock a bit. Added up over the whole planet, that's about half of the Earth's heat. The rest is left from when it formed.`,
    p1: `2; 2 × 5,730; 11,460 (about 11,500).`,
    p2: `E = 0.0010 × (3.00 × 10⁸)² = 9.0 × 10¹³ J, enough electricity for more than 2,000 U.S. homes for a year.`,
    p3: `a) 6 hours. b) 24 h: 40; 30 h: 20 decays per second. After the test, it goes away quickly, so the patient gets less radiation.`,
    transfer: `Uranium-238: one half-life, so ½. Uranium-235: 4.5 ÷ 0.70 = 6.4 half-lives; only about 1% is left. The future: weaker and weaker, because there are fewer nuclei left to decay. But it will take billions of years more.`,
    x1: `<b>B</b>: it's stronger than the electric force, but only at tiny distances.`,
    x2: `<b>C</b>: hydrogen nuclei join to make helium.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. La muestra de Practice 3 se comporta como el tecnecio-99m (vida media de 6 h).`
  }
},

/* ===================== PHYS-16.04 ===================== */
{
  code: `PHYS-16.04`, titleEs: `¿Por qué el GPS necesita la relatividad de Einstein?`,
  hook: {
    q: `Why does GPS need Einstein's relativity to work?`, isNew: true, context: `Technology`, art: `gpsphone`,
    intro: `Your phone finds you by timing signals from satellites. A mistake of one millionth of a second is a mistake of 300 meters. So the satellites carry the best clocks ever made. But there's a problem…`,
    notice: `Open a map on your phone. How big is the circle around your blue dot?`,
    wonder: `Write one question you have about time.`,
    predictQ: `Compared with a clock on the ground, a clock on a GPS satellite runs…`,
    options: [`a tiny bit fast`, `at exactly the same rate`, `about half as fast`],
    leads: `Special relativity`
  },
  notes: {
    subtitle: `Time isn't the same for everyone`,
    idea: `The speed of light is the same for everybody. For that to be true, moving clocks have to run slow, and moving objects look shorter.`,
    diagram: { art: `lightclock`, mh: 200 },
    law: { title: `Einstein's two postulates (1905)`, html: `<ol style="margin:4px 0 0;padding-left:18px;font-size:13px;display:grid;gap:4px"><li>The laws of physics are the same for everyone who moves at a constant velocity.</li><li>In a vacuum, light moves at c for everyone.</li></ol>` + tab([`Speed`, `1 year for the traveler is…`], [[`a jet`, `1 year and 0.00001 s for us`], [`0.50c`, `1.15 years for us`], [`0.90c`, `2.3 years for us`], [`0.99c`, `7.1 years for us`]]) },
    words: [[`postulate`, `starting idea of a theory`], [`time dilation`, `moving clocks run slow`], [`length contraction`, `moving objects look shorter`], [`c`, `300,000 km/s, the speed limit`]],
    example: {
      q: `An astronaut travels at 0.90c. On Earth, 23 years go by. How many years older is she when she comes back?`,
      steps: [`Asked for: years for the traveler.`, `v = 0.90c; 23 years on Earth.`, `Table: 1 year for her is 2.3 years for us.`, `23 ÷ 2.3 = 10.`, `<b>About 10. years older</b>`, `Less time for the one who travels. OK.`, `For her, everything feels normal: her watch, her heart, her meals.`]
    },
    watch: `At everyday speeds, the effect is too small to notice. The traveler doesn't feel time go slowly. <span class="tag c">E02</span> Don't add speeds to light: it's always c. <span class="tag c">E06</span>`,
    say: [`For someone on Earth, her clock…`, `Everyone measures the same…`]
  },
  practice: {
    subtitle: `Fast clocks, slow clocks`,
    p1: { q: `A ship goes by at 0.99c. On Earth, 71 years go by.`, fill: `1 year on the ship = ___ years for us<br>on the ship: 71 ÷ ___<br>= ___ years` },
    p2: { q: `Your friend flies by at 0.90c with a clock and a meter stick that points forward. How do you see the clock and the stick? What does your friend notice about them?`, hint: `for your friend, they aren't moving.` },
    p3: { q: `What happens to a GPS clock in one day, compared with one on the ground:`, table: { head: [`Reason`, `Effect per day`], rows: [[`it moves fast (special relativity)`, `7 μs slow`], [`gravity is weaker up there (general relativity)`, `45 μs fast`]] }, parts: [`a) What is the total effect?`, `b) Light travels 300 m in 1 μs. How far does it go in that time?`] },
    transfer: { title: `particles that shouldn't be here`, q: `Cosmic rays make muons about 10 km up in the air. Muons at rest last only about 2.2 millionths of a second. Even at almost c, they should travel only about 660 m. But detectors on the ground count many of them. Explain.` }
  },
  exit: {
    q1: { q: `A ship moves toward you at half the speed of light and turns on its lights. You measure that light at…`, opts: [`1.5c`, `0.5c`, `c`, `2c`], inline: true, because: true },
    q2: { q: `Compared with yours, a clock that moves very fast past you…`, opts: [`runs slow`, `runs fast`, `stops`, `runs backward`], inline: true }
  },
  guide: {
    objetivo: `El alumno describe los postulados de la relatividad especial y explica la dilatación del tiempo y la contracción de la longitud en forma conceptual.`,
    antes: [`Unidad opcional: confirmar que el curso del alumno la incluye.`, `Repasar velocidad relativa (PHYS-02.02) y rapidez de la luz.`, `Tener el mapa del teléfono abierto, sin mostrar la dirección del alumno.`],
    demo: `Muestra el dibujo. Pregunta qué tan exacto tiene que ser un reloj para ubicar a alguien con error de 3 metros.`,
    errores: [[`«La viajera siente que el tiempo va lento.»`, `"How many heartbeats does she count per minute?"`], [`«La luz de una nave rápida va a más de c.»`, `"What does the second postulate say?"`], [`«Eso solo pasa en películas.»`, `"What would happen to your map without it?"`]],
    A: `Reloj de luz con regla y papel: medir los dos caminos y comparar.`,
    B: `Factor de Lorentz con números y diferencia entre relatividad especial y general.`,
    nota: `Tema de 0.5 sesión, conceptual: sin cálculos con la ecuación de Lorentz.`,
    codes: [[`E02`, `creer que el viajero nota el efecto`], [`E06`, `sumar velocidades de la luz`], [`E05`, `no decir desde qué punto de vista`]]
  },
  key: {
    hook: `<b>A</b>. Their speed makes the clocks run a bit slow, but the weaker gravity up there makes them run fast, and that effect is bigger. In total, they gain about 38 millionths of a second a day. Engineers correct for it; without that, positions would drift by kilometers.`,
    p1: `7.1; 7.1; 10.`,
    p2: `You see the clock run slow (2.3 times slower) and the stick look shorter. Your friend notices nothing strange: the clock ticks normally, and the stick is one meter long.`,
    p3: `a) 45 − 7 = 38 μs fast. b) 38 × 300 = 11,400 m, about 11 km.`,
    transfer: `Claim: time dilation lets muons get to the ground. Evidence: we detect many of them, although at rest they'd last long enough for only 660 m. Reasoning: they move at almost c, so for us their clocks run very slowly, and they live many times longer. In that time, they can cross the 10 km of air.`,
    x1: `<b>C</b>: it's the same for everyone.`,
    x2: `<b>A</b>: that's time dilation.`,
    note: `La corrección del GPS combina relatividad especial y general; el segundo efecto está fuera del curso y solo se menciona. Decir que la posición se movería «11 km por día» es una estimación: el error real dependería de cómo se compensaran los relojes entre sí.`
  }
}
);
}
