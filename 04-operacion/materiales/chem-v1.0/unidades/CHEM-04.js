/* Forth: kits v1.0, unidad CHEM-04 Electrons in Atoms. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const ob = s => s.split('|').map(x => `<span class="ob">${x || '&nbsp;'}</span>`).join('');   // cajas de orbitales: ob('↑↓|↑|')

window.ART = Object.assign(window.ART || {}, {
  sunburn: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A beach umbrella, a bottle of sunscreen and the sun">
    <circle cx="52" cy="38" r="20" fill="#e3b04f"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<path d="M${(52 + 26 * Math.cos(a)).toFixed(1)} ${(38 + 26 * Math.sin(a)).toFixed(1)}L${(52 + 34 * Math.cos(a)).toFixed(1)} ${(38 + 34 * Math.sin(a)).toFixed(1)}" stroke="#c98f2f" stroke-width="4" stroke-linecap="round"/>`; }).join('')}
    <path d="M150 40V144" stroke="${F}" stroke-width="5" stroke-linecap="round"/><path d="M92 78A58 52 0 0 1 208 78Z" fill="${C}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M130 78A22 52 0 0 1 170 78Z" fill="${W}" stroke="${F}" stroke-width="2"/>
    <rect x="232" y="70" width="42" height="74" rx="8" fill="${W}" stroke="${F}" stroke-width="3"/><rect x="242" y="54" width="22" height="17" rx="3" fill="${F}"/>${T(253, 104, 'SPF', 'text-anchor="middle" font-weight="800"')}${T(253, 124, '50', 'text-anchor="middle" font-size="18" font-weight="800"')}
    <path d="M14 146H290" stroke="#d9c08a" stroke-width="8" stroke-linecap="round"/></svg>`,

  emspec: ({ T, F, C, S, D }) => {
    let w = 'M12 44', x = 12, L = 62;
    while (x < 424) { const h = L / 2; w += `Q${(x + h / 2).toFixed(1)} 14 ${(x + h).toFixed(1)} 44T${(x + L).toFixed(1)} 44`; x += L; L = Math.max(7, L * .8); }
    const b = [['radio', '#dfe5d8'], ['micro', '#cfd8c4'], ['infrared', '#e6c7ae'], ['visible', ''], ['UV', '#c3b3cf'], ['X-ray', '#a9b7c4'], ['gamma', '#8fa0b0']];
    const rb = ['#c0392b', '#e08e2b', '#e8c83a', '#5a9e4b', '#3f6fb5', '#6c4a9e'];
    return `<svg viewBox="0 0 440 176" role="img" aria-label="Electromagnetic spectrum from radio waves, with long wavelength and low energy, to gamma rays, with short wavelength and high energy">
      <path d="${w}" fill="none" stroke="${C}" stroke-width="2.6"/>
      ${b.map(([n, f], i) => (f ? `<rect x="${8 + i * 61}" y="76" width="59" height="34" fill="${f}"/>` : rb.map((c, j) => `<rect x="${8 + i * 61 + j * 9.85}" y="76" width="10" height="34" fill="${c}"/>`).join('')) + T(37 + i * 61, 128, n, 'text-anchor="middle" font-size="12.5"')).join('')}
      ${T(8, 152, 'long wavelength', 'font-weight="700"')}${T(8, 169, 'low frequency, low energy', 'font-weight="400"')}${T(432, 152, 'short wavelength', 'text-anchor="end" font-weight="700"')}${T(432, 169, 'high frequency, high energy', 'text-anchor="end" font-weight="400"')}</svg>`;
  },

  fireworks: ({ F, C, S }) => {
    const burst = (x, y, r, c) => Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, k = i % 2 ? .75 : 1; return `<path d="M${(x + r * .3 * Math.cos(a)).toFixed(1)} ${(y + r * .3 * Math.sin(a)).toFixed(1)}L${(x + r * k * Math.cos(a)).toFixed(1)} ${(y + r * k * Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="4" stroke-linecap="round"/><circle cx="${(x + r * (k + .12) * Math.cos(a)).toFixed(1)}" cy="${(y + r * (k + .12) * Math.sin(a)).toFixed(1)}" r="2.6" fill="${c}"/>`; }).join('');
    return `<svg viewBox="0 0 300 160" role="img" aria-label="Red, green and yellow fireworks over a skyline at night"><rect width="300" height="160" rx="8" fill="#172820"/>
      ${burst(76, 56, 38, '#d9534a')}${burst(166, 42, 30, '#6fbf73')}${burst(240, 66, 36, '#e8c83a')}
      <path d="M0 160V132H26V118H48V136H80V124H100V140H132V112H142V104H150V112H160V138H196V126H220V140H250V120H272V134H300V160Z" fill="${F}"/></svg>`;
  },

  bohr: ({ T, F, C, S }) => {
    const L = [[1, 150], [2, 92], [3, 60], [4, 42]];
    return `<svg viewBox="0 0 440 190" role="img" aria-label="Energy levels 1 to 4: an electron absorbs energy and jumps up, then falls and gives off light; hydrogen shows violet, blue-green and red lines">
      ${L.map(([n, y]) => `<path d="M46 ${y}H232" stroke="${F}" stroke-width="3"/>${T(38, y + 5, 'n = ' + n, 'text-anchor="end" font-size="12"')}`).join('')}
      <path d="M86 150V66M79 75l7-10 7 10" fill="none" stroke="${F}" stroke-width="2.6" stroke-dasharray="6 4"/>${T(94, 126, 'absorbs', 'font-weight="500"')}
      <path d="M170 60V88M163 80l7 9 7-9" fill="none" stroke="${C}" stroke-width="3.4"/><path d="M182 74q6-7 12 0t12 0 12 0 12 0" fill="none" stroke="#c0392b" stroke-width="2.6"/>${T(196, 112, 'gives off', 'text-anchor="middle" font-weight="500"')}${T(196, 127, 'a photon', 'text-anchor="middle" font-weight="500"')}
      <circle cx="86" cy="150" r="6" fill="${F}"/><circle cx="170" cy="60" r="6" fill="${C}"/>
      <rect x="262" y="46" width="170" height="54" fill="#172820"/>${[[276, '#7d5bb5'], [288, '#5a62c4'], [320, '#41a6b5'], [408, '#d9534a']].map(([x, c]) => `<rect x="${x}" y="46" width="4" height="54" fill="${c}"/>`).join('')}
      ${T(347, 36, 'hydrogen: only 4 visible lines', 'text-anchor="middle" font-size="12"')}${T(290, 118, '410  434', 'text-anchor="middle" font-size="11.5" font-weight="500" xml:space="preserve"')}${T(334, 118, '486', 'text-anchor="middle" font-size="11.5" font-weight="500"')}${T(410, 118, '656 nm', 'text-anchor="middle" font-size="11.5" font-weight="500"')}
      ${T(46, 176, 'bigger drop = more energy = shorter wavelength', 'font-weight="700"')}</svg>`;
  },

  planetary: ({ T, F, C, S }) => `<svg viewBox="0 0 300 160" role="img" aria-label="The planet-style drawing of an atom with a question mark over it">
    ${[0, 60, 120].map(a => `<ellipse cx="150" cy="80" rx="112" ry="34" fill="none" stroke="${F}" stroke-width="3" transform="rotate(${a / 3 - 20} 150 80)"/>`).join('')}
    <circle cx="150" cy="80" r="12" fill="${C}" stroke="${F}" stroke-width="2.5"/><circle cx="46" cy="96" r="7" fill="${F}"/><circle cx="250" cy="60" r="7" fill="${F}"/><circle cx="222" cy="122" r="7" fill="${F}"/>
    <circle cx="256" cy="26" r="18" fill="${C}"/>${T(256, 34, '?', 'text-anchor="middle" font-size="24" font-weight="800" fill="#172820"')}</svg>`,

  orbitals: ({ T, F, C, S }) => {
    const lobe = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0C-22-14-18-46 0-46S22-14 0 0Z" fill="${C}" fill-opacity=".75" stroke="${F}" stroke-width="2"/></g>`;
    const lab = (x, a, b) => T(x, 124, a, 'text-anchor="middle" font-size="15" font-weight="800"') + T(x, 142, b, 'text-anchor="middle" font-weight="400"');
    return `<svg viewBox="0 0 420 150" role="img" aria-label="Shapes of orbitals: s is a sphere, p is a dumbbell, d is usually a four-leaf clover">
      <circle cx="70" cy="58" r="38" fill="${C}" fill-opacity=".75" stroke="${F}" stroke-width="2"/><circle cx="70" cy="58" r="4" fill="${F}"/>${lab(70, 's', 'sphere, 1 orbital')}
      ${lobe(210, 58, 0)}${lobe(210, 58, 180)}<circle cx="210" cy="58" r="4" fill="${F}"/>${lab(210, 'p', 'dumbbell, 3 orbitals')}
      ${[45, 135, 225, 315].map(a => lobe(350, 58, a)).join('')}<circle cx="350" cy="58" r="4" fill="${F}"/>${lab(350, 'd', 'clover, 5 orbitals')}</svg>`;
  },

  seats: ({ T, F, C, S, W }) => {
    const row = (y, n, lab, full) => { const w = n * 26, x0 = 160 - w / 2; return Array.from({ length: n }, (_, i) => `<rect x="${x0 + i * 26}" y="${y}" width="21" height="17" rx="5" fill="${i < full ? C : W}" stroke="${F}" stroke-width="2"/>`).join('') + T(18, y + 14, lab, 'font-weight="800" font-size="14"'); };
    return `<svg viewBox="0 0 300 160" role="img" aria-label="Concert seats in rows of 2, 2, 6, 2 and 6; the front rows are taken">
      <rect x="84" y="138" width="152" height="16" rx="4" fill="${F}"/>${T(160, 151, 'STAGE', 'text-anchor="middle" font-size="12" fill="#EDF0E7"')}
      ${row(112, 2, 'row 1', 2)}${row(86, 2, 'row 2', 2)}${row(60, 6, 'row 3', 1)}${row(34, 2, 'row 4', 0)}${row(8, 6, 'row 5', 0)}</svg>`;
  },

  blocks: ({ T, F, C, S, D }) => {
    const c = (col, r, f) => `<rect x="${8 + col * 22}" y="${8 + r * 19}" width="20.5" height="17.5" fill="${f}"/>`;
    let g = '';
    for (let r = 0; r < 7; r++) for (let k = 0; k < 18; k++) {
      if (r === 0 && k > 0 && k < 17) continue; if ((r === 1 || r === 2) && k > 1 && k < 12) continue;
      g += c(k, r, k < 2 || (r === 0 && k === 17) ? C : k < 12 ? S : '#4d7362');
    }
    for (let r = 0; r < 2; r++) for (let k = 0; k < 14; k++) g += `<rect x="${74 + k * 22}" y="${150 + r * 19}" width="20.5" height="17.5" fill="#d9c08a"/>`;
    const l = (x, y, s, f) => T(x, y, s, `text-anchor="middle" font-size="16" font-weight="800" fill="${f}"`);
    return `<svg viewBox="0 0 412 192" role="img" aria-label="Periodic table divided into the s, p, d and f blocks">${g}${l(29, 94, 's', D)}${l(162, 104, 'd', D)}${l(338, 94, 'p', '#EDF0E7')}${l(228, 174, 'f', D)}
      ${T(58, 24, 'row number = energy level', 'font-weight="500"')}${T(58, 40, '(d: row − 1, f: row − 2)', 'font-weight="400"')}</svg>`;
  },

  magnet: ({ T, F, C, S, W, D }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A horseshoe magnet with an iron nail and a penny below it">
    <path d="M100 74V44a50 50 0 0 1 100 0V74H172V46a22 22 0 0 0-44 0V74Z" fill="${C}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M100 60H128V74H100ZM172 60H200V74H172Z" fill="${W}" stroke="${F}" stroke-width="3"/>
    <path d="M34 118H112L126 123L112 128H34Z" fill="#8d9a94" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/><rect x="26" y="110" width="9" height="26" rx="2" fill="#8d9a94" stroke="${F}" stroke-width="2.5"/>${T(76, 154, 'iron nail', 'text-anchor="middle"')}
    <circle cx="224" cy="118" r="22" fill="#b8703f" stroke="${F}" stroke-width="2.5"/><circle cx="224" cy="118" r="16" fill="none" stroke="${F}" stroke-width="1.4"/>${T(224, 124, '1¢', 'text-anchor="middle" font-size="16" font-weight="800"')}${T(224, 157, 'penny', 'text-anchor="middle"')}</svg>`,

  balloons: ({ T, F, C, S, W, D }) => {
    const b = (x, f, s, n) => `<path d="M${x} 96c-14 18 12 26-2 50" fill="none" stroke="${F}" stroke-width="2"/><ellipse cx="${x}" cy="52" rx="36" ry="43" fill="${f}" stroke="${F}" stroke-width="3"/><path d="M${x - 6} 102l6-8 6 8z" fill="${f}" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/>${T(x, 58, s, `text-anchor="middle" font-size="26" font-weight="800" fill="${D}"`)}${T(x + 46, 100, n)}`;
    return `<svg viewBox="0 0 325 160" role="img" aria-label="Two balloons, one with helium and one with hydrogen">${b(66, S, 'He', 'helium')}${b(202, C, 'H₂', 'hydrogen')}</svg>`;
  },

  lewis: ({ T, F, C, S, W }) => {
    const P = [[0, -21], [21, 0], [0, 21], [-21, 0]];
    const cell = (i, s, v, g) => {
      const x = 56 + (i % 4) * 108, y = 34 + (i > 3 ? 92 : 0); let d = '';
      for (let k = 0; k < 4; k++) { const n = v > 4 + k ? 2 : v > k ? 1 : 0, [dx, dy] = P[k]; for (let j = 0; j < n; j++) { const o = n === 2 ? (j ? 5 : -5) : 0; d += `<circle cx="${x + dx + (dx ? 0 : o)}" cy="${y + dy + (dx ? o : 0)}" r="3.2" fill="${C}"/>`; } }
      return T(x, y + 7, s, 'text-anchor="middle" font-size="20" font-weight="800"') + d + T(x, y + 42, `group ${g}: ${v}`, 'text-anchor="middle" font-size="13.5" font-weight="500"');
    };
    return `<svg viewBox="0 0 436 176" role="img" aria-label="Lewis symbols for period 2: lithium 1 dot, beryllium 2, boron 3, carbon 4, nitrogen 5, oxygen 6, fluorine 7, neon 8">
      ${[['Li', 1, '1'], ['Be', 2, '2'], ['B', 3, '13'], ['C', 4, '14'], ['N', 5, '15'], ['O', 6, '16'], ['F', 7, '17'], ['Ne', 8, '18']].map((e, i) => cell(i, ...e)).join('')}</svg>`;
  }
});

(window.KITS ||= []).push(

/* ===================== CHEM-04.01 ===================== */
{
  code: `CHEM-04.01`, titleEs: `La luz invisible que quema la piel`,
  hook: {
    q: `Why can light you can't see give you a sunburn?`, isNew: true, context: `Health`, art: `sunburn`,
    intro: `A bright lamp at home never burns your skin. But on a cloudy day at the beach, you can still get a sunburn from ultraviolet (UV) light, which your eyes can't see.`,
    notice: `Read the label on a bottle of sunscreen. Write two things it says about light or rays.`,
    wonder: `Write one question you have about light you can't see.`,
    predictQ: `Why does UV light burn skin when visible light doesn't?`,
    options: [`UV light is hotter`, `UV light is brighter`, `Each bit of UV light carries more energy`],
    leads: `Wavelength, frequency, energy`
  },
  notes: {
    subtitle: `Light and the electromagnetic spectrum`,
    idea: `All light travels at the same speed in a vacuum. The shorter the wavelength, the higher the frequency and the more energy it carries.`,
    diagram: { art: `emspec` },
    law: { title: `The wave equation`, html: `<p class="eq"><i>c</i> = <i>λ</i> × <i>ν</i></p><p style="font-size:13.5px"><b>c</b>: speed of light, 3.00 × 10⁸ m/s<br><b>λ</b> (lambda): wavelength, in <b>meters</b><br><b>ν</b> (nu): frequency, in hertz (Hz = 1/s)<br>1 nm = 1 × 10⁻⁹ m</p>` },
    words: [[`wavelength`, `distance from one crest to the next`], [`frequency`, `how many waves pass each second`], [`electromagnetic spectrum`, `all types of light, in order`], [`ultraviolet (UV)`, `light just past violet, with more energy`]],
    example: {
      q: `A radio station broadcasts at 98.5 MHz (9.85 × 10⁷ Hz). What is the wavelength of its waves?`,
      steps: [`Asked for: the wavelength, λ.`, `ν = 9.85 × 10⁷ Hz; c = 3.00 × 10⁸ m/s.`, `c = λν, so λ = c / ν.`, `λ = (3.00 × 10⁸) ÷ (9.85 × 10⁷) = 3.05 m`, `<b>3.05 m</b>`, `Radio waves are long: meters make sense.`, `Light with a higher frequency would have a shorter wavelength.`]
    },
    watch: `Longer wavelength means <b>less</b> energy, not more. <span class="tag c">E02</span> Convert nm to m before you use c = λν. <span class="tag c">E04</span>`,
    say: [`As the wavelength gets shorter, the frequency goes up.`, `UV has more energy than visible light because…`]
  },
  practice: {
    subtitle: `Wavelength, frequency, energy`,
    p1: { q: `Order by energy: microwaves, X-rays, visible light.`, fill: `Lowest: ___<br>Middle: ___<br>Highest: ___` },
    p2: { q: `A green laser pointer has a wavelength of 532 nm. What is its frequency?`, hint: `change nm to m first: 532 nm = 5.32 × 10⁻⁷ m.` },
    p3: { q: `Three kinds of light:`, tag: `Data`, table: { head: [`Light`, `Wavelength`], rows: [[`A (red)`, `700 nm`], [`B (blue)`, `450 nm`], [`C (UV)`, `300 nm`]] }, parts: [`a) Which has the highest frequency? How do you know?`, `b) Calculate the frequency of B.`] },
    transfer: { title: `the microwave door`, q: `A microwave oven's door has a metal screen with holes about 2 mm wide. The microwaves inside have a wavelength of about 12 cm. Explain how you can see your food while the microwaves stay in.` }
  },
  exit: {
    q1: { q: `When the wavelength of light gets longer, its frequency…`, opts: [`Goes up`, `Goes down`, `Stays the same`], inline: true, because: true },
    q2: { q: `Which carries the most energy?`, opts: [`Radio waves`, `Microwaves`, `Visible light`, `Gamma rays`], inline: true }
  },
  guide: {
    objetivo: `El alumno relaciona longitud de onda, frecuencia y energía, ubica las regiones del espectro y calcula con c = λν.`,
    antes: [`Repasar notación científica en la calculadora (CHEM-00.03) y nm a m.`, `Tener una cuerda o resorte para mostrar ondas largas y cortas.`, `Ver si su escuela escribe la frecuencia como ν o como f.`],
    demo: `Pide que lea la etiqueta de un bloqueador solar (o muestra la foto).`,
    errores: [[`«Más larga la onda, más energía.»`, `"Which feels like more work: shaking a rope slowly or fast?"`], [`«La luz UV viaja más rápido.»`, `"What is the speed of every kind of light in a vacuum?"`], [`«Quema porque está más caliente.»`, `"You can get a sunburn on a cold ski day. Why?"`]],
    A: `Ordenar tarjetas del espectro y usar la regla «una sube, la otra baja» antes de la ecuación.`,
    B: `Despejes con notación científica y estimar energías relativas; adelantar E = hν.`,
    codes: [[`E02`, `mayor longitud de onda = más energía`], [`E04`, `nm sin convertir a m`], [`E03`, `exponentes en la calculadora`]]
  },
  key: {
    hook: `<b>C</b>. UV light has a shorter wavelength than visible light, so each bit (photon) carries enough energy to damage molecules in skin cells. Brighter visible light only means more photons, each with too little energy.`,
    p1: `Microwaves, visible light, X-rays.`,
    p2: `ν = (3.00 × 10⁸) ÷ (5.32 × 10⁻⁷) = 5.64 × 10¹⁴ Hz.`,
    p3: `a) C: the shortest wavelength has the highest frequency. b) ν = (3.00 × 10⁸) ÷ (4.50 × 10⁻⁷) = 6.67 × 10¹⁴ Hz.`,
    transfer: `Claim: the holes let visible light through but not microwaves. Evidence: visible wavelengths are 400–700 nm, thousands of times smaller than 2 mm; microwaves are about 12 cm, much larger than the holes. Reasoning: a wave far longer than the holes is reflected by the metal screen as if it were solid.`,
    x1: `<b>B</b>, goes down: c is constant, so if λ grows, ν shrinks.`,
    x2: `<b>D</b>, gamma rays.`
  }
},

/* ===================== CHEM-04.02 ===================== */
{
  code: `CHEM-04.02`, titleEs: `¿De dónde salen los colores de los fuegos artificiales?`,
  hook: {
    q: `Why do fireworks have different colors?`, isNew: false, context: `Everyday`, art: `fireworks`,
    intro: `On the Fourth of July, the sky fills with red, green, blue and gold. They're all explosions. So where do the colors come from?`,
    notice: `Watch a short video of fireworks. Write the colors you see and one more thing you notice.`,
    wonder: `Write one question you have about the colors.`,
    predictQ: `What gives each firework its color?`,
    options: [`Colored dyes in the powder`, `Metal atoms, whose electrons give off light of specific colors`, `How hot each explosion is`],
    leads: `Emission spectra, energy levels`
  },
  notes: {
    subtitle: `Atomic emission spectra and the Bohr model`,
    idea: `Electrons can have only certain energies. When an electron drops to a lower level, the atom gives off light with exactly that energy difference.`,
    diagram: { art: `bohr` },
    law: { title: `Energy of a photon`, html: `<p class="eq"><i>E</i> = <i>h</i> × <i>ν</i></p><p style="font-size:13.5px"><b>E</b>: energy of one photon, in joules (J)<br><b>h</b>: Planck's constant, 6.626 × 10⁻³⁴ J·s<br><b>ν</b>: frequency (Hz)<br>If you know λ: <i>E</i> = <i>hc</i> / <i>λ</i></p>` },
    words: [[`energy level`, `an energy that an electron can have`], [`ground state`, `the lowest energy`], [`excited state`, `after absorbing energy`], [`photon`, `the smallest "packet" of light`], [`line spectrum`, `the colors one element gives off`]],
    example: {
      q: `Sodium streetlights glow yellow, at 589 nm. How much energy does one photon carry?`,
      steps: [`Asked for: the energy of one photon, in J.`, `λ = 589 nm = 5.89 × 10⁻⁷ m; h and c are known.`, `We have λ, not ν, so use E = hc / λ.`, `E = (6.626 × 10⁻³⁴)(3.00 × 10⁸) ÷ (5.89 × 10⁻⁷)`, `<b>3.37 × 10⁻¹⁹ J</b>`, `Visible photons are around 10⁻¹⁹ J. It fits.`, `Violet light would give a larger number: shorter wavelength.`]
    },
    watch: `Electrons <b>absorb</b> energy going up and <b>give off</b> light coming down, not the other way around. <span class="tag c">E02</span> If you need energy, c = λν alone isn't enough: use E = hν. <span class="tag c">E06</span>`,
    say: [`The electron falls from level ___ to level ___ and gives off a photon.`, `Each element has its own lines, like a fingerprint.`]
  },
  practice: {
    subtitle: `Energy levels and light`,
    p1: { q: `Complete the story of an electron.`, fill: `It absorbs energy and moves ___.<br>It falls back and gives off ___.<br>A bigger drop gives light with ___ energy.` },
    p2: { q: `Hydrogen's red line has a frequency of 4.57 × 10¹⁴ Hz. What is the energy of one photon?`, hint: `you already have the frequency: E = hν.` },
    p3: { q: `Lines seen when an unknown sample is heated (nm): 589 and 671.`, tag: `Data`, table: { head: [`Element`, `Bright lines (nm)`], rows: [[`Sodium`, `589`], [`Lithium`, `671`], [`Potassium`, `404, 766`]] }, parts: [`a) Which elements are in the sample?`, `b) Why doesn't each element give off every color?`] },
    transfer: { title: `what stars are made of`, q: `No one has ever brought back a piece of a distant star. Even so, astronomers know that stars are mostly hydrogen and helium. Explain how they can know.` }
  },
  exit: {
    q1: { q: `An atom gives off light when one of its electrons…`, opts: [`Moves to a higher level`, `Drops to a lower level`, `Leaves the nucleus`, `Stops moving`], because: true },
    q2: { q: `Each element has its own line spectrum because each one has its own…`, opts: [`Temperature`, `Set of energy levels`, `Speed of light`, `Number of neutrons`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica los espectros de emisión y los colores de la llama con niveles de energía, y calcula la energía de un fotón.`,
    antes: [`Tener un video de la prueba de llama (Li rojo, Na amarillo, Cu verde, K violeta). No hacerla en casa.`, `Repasar c = λν y notación científica (CHEM-04.01).`, `Confirmar si su curso pide cálculos o solo la explicación.`],
    demo: `Muestra un video corto de fuegos artificiales y pide que nombre los colores.`,
    errores: [[`«Al subir de nivel, emite luz.»`, `"Do you need energy to climb stairs, or do you get it?"`], [`«El electrón puede estar entre dos niveles.»`, `"Can you stand between two steps of a ladder?"`], [`«Los colores son pintura.»`, `"Why does the same metal always give the same color?"`]],
    A: `Analogía de la escalera y dibujo de flechas hacia arriba y hacia abajo; cálculo solo si el curso lo pide.`,
    B: `Cálculos con E = hc/λ, comparar saltos y explicar por qué el modelo de Bohr solo acierta con el hidrógeno.`,
    codes: [[`E06`, `usar c = λν cuando se pide energía`], [`E02`, `emite al subir`], [`E04`, `nm sin convertir`]]
  },
  key: {
    hook: `<b>B</b>. Fireworks contain metal salts: strontium gives red, barium green, sodium yellow and copper blue. The heat excites the electrons, and when they drop back they give off the colors of that metal.`,
    p1: `Up (to a higher level); light (a photon); more.`,
    p2: `E = (6.626 × 10⁻³⁴)(4.57 × 10¹⁴) = 3.03 × 10⁻¹⁹ J.`,
    p3: `a) Sodium (589) and lithium (671). No potassium: its lines are missing. b) Electrons can only jump between certain levels, so only certain energies, and colors, are possible.`,
    transfer: `Claim: their light tells us. Evidence: starlight shows the same pattern of lines as hydrogen and helium in the lab. Reasoning: every element has its own set of energy levels, so its lines work like a fingerprint, even from trillions of miles away.`,
    x1: `<b>B</b>: it loses energy, and that energy leaves as a photon.`,
    x2: `<b>B</b>, its own set of energy levels.`
  }
},

/* ===================== CHEM-04.03 ===================== */
{
  code: `CHEM-04.03`, titleEs: `Si no giran como planetas, ¿dónde están?`,
  hook: {
    q: `If electrons don't orbit like planets, where are they?`, isNew: true, context: `Everyday`, art: `planetary`,
    intro: `You've seen this drawing on T-shirts, logos and science shows: little electrons racing around the nucleus on neat tracks. It's famous. It's also wrong.`,
    notice: `Look at the drawing. Write two things it says about electrons.`,
    wonder: `Write one question you have about where electrons really are.`,
    predictQ: `Where are the electrons in an atom?`,
    options: [`On fixed circular tracks`, `Sitting still around the nucleus`, `In regions where they're likely to be found`],
    leads: `Orbitals, sublevels`
  },
  notes: {
    subtitle: `The quantum mechanical model`,
    idea: `We can't know an electron's exact path. We can only map the regions where it's likely to be found. Those regions are called orbitals.`,
    diagram: { art: `orbitals` },
    law: { title: `Levels and sublevels`, html: `<table style="margin-top:6px"><thead><tr><th>Sublevel</th><th>Orbitals</th><th>Electrons</th></tr></thead><tbody><tr><td><b>s</b></td><td>1</td><td>2</td></tr><tr><td><b>p</b></td><td>3</td><td>6</td></tr><tr><td><b>d</b></td><td>5</td><td>10</td></tr><tr><td><b>f</b></td><td>7</td><td>14</td></tr></tbody></table><p style="margin-top:4px;font-size:13px">Level <i>n</i> has <i>n</i> sublevels and room for 2<i>n</i>² electrons.</p>` },
    words: [[`orbital`, `region where an electron is likely to be; holds 2`], [`sublevel`, `a group of orbitals with one shape: s, p, d, f`], [`energy level, n`, `1, 2, 3…; higher is farther out`], [`uncertainty principle`, `you can't know exact position and motion at once`]],
    example: {
      q: `How many electrons fit in the third energy level (n = 3)?`,
      steps: [`Asked for: the maximum number of electrons in n = 3.`, `n = 3.`, `Level n has n sublevels: 3s, 3p and 3d.`, `3s: 2. 3p: 6. 3d: 10. Total: 2 + 6 + 10 = 18.`, `<b>18 electrons</b>`, `2n² = 2 × 3² = 18. Same answer.`, `There's no 3f: the f sublevel starts at n = 4.`]
    },
    watch: `An orbital is not an orbit. An orbit is a path; an orbital is a region. <span class="tag c">E02</span> A p sublevel holds 6 electrons, but one p <b>orbital</b> holds only 2. <span class="tag c">E05</span>`,
    say: [`An electron is likely to be found in…`, `Level ___ has ___ sublevels, so it can hold…`]
  },
  practice: {
    subtitle: `Orbitals and sublevels`,
    p1: { q: `Describe the 2p sublevel.`, fill: `Number of orbitals: ___<br>Maximum electrons: ___<br>Shape: ___` },
    p2: { q: `Which of these does <b>not</b> exist: 2s, 2p, 2d or 3d? Explain.`, hint: `level n has n sublevels.` },
    p3: { q: `Complete the table.`, tag: `Table`, table: { head: [`Level`, `Sublevels`, `Maximum electrons`], rows: [[`n = 1`, ``, ``], [`n = 2`, ``, ``], [`n = 3`, ``, ``], [`n = 4`, ``, ``]] }, parts: [] },
    transfer: { title: `the weather forecast`, q: `A weather app says there's a 70% chance of rain on the north side of town. How is that like an orbital?`, cols: [[`What the forecast tells you`, `And what it can't`], [`What an orbital tells you`, `And what it can't`], [`Why it's still useful`, `Even without certainty`]] }
  },
  exit: {
    q1: { q: `An orbital is…`, opts: [`The circular path of an electron`, `A region where an electron is likely to be`, `The center of the atom`, `A type of electron`], because: true },
    q2: { q: `What is the most electrons one orbital can hold?`, opts: [`1`, `2`, `6`, `8`], inline: true }
  },
  guide: {
    objetivo: `El alumno describe orbitales y subniveles, distingue orbital de órbita y calcula cuántos electrones caben en cada nivel.`,
    antes: [`Tener un visor de orbitales en 3D o imágenes de s, p y d.`, `Preguntar si su curso pide números cuánticos (honors).`, `Opcional: foto de un ventilador en movimiento para la idea de «dónde es probable que esté el aspa».`],
    demo: `Muestra el dibujo clásico del átomo y pregunta dónde lo ha visto.`,
    errores: [[`«Orbital y órbita son lo mismo.»`, `"Which one is a path, and which one is a region?"`], [`«Un orbital p tiene 6 electrones.»`, `"How many p orbitals are there? How many electrons fit in each?"`], [`«Existe el 2d.»`, `"How many sublevels does level 2 have?"`]],
    A: `Tabla de subniveles memorizada con práctica; formas s y p; sin números cuánticos.`,
    B: `Números cuánticos (n, l, mₗ, mₛ), principio de incertidumbre y por qué 2n².`,
    codes: [[`E02`, `orbital como órbita`], [`E05`, `confundir orbital y subnivel`]]
  },
  key: {
    hook: `<b>C</b>. Electrons don't follow tracks. The quantum model gives the probability of finding an electron in each region: the electron cloud.`,
    p1: `3 orbitals; 6 electrons; dumbbell.`,
    p2: `2d. Level 2 has only two sublevels, 2s and 2p; d starts at n = 3.`,
    p3: `n = 1: s; 2. n = 2: s, p; 8. n = 3: s, p, d; 18. n = 4: s, p, d, f; 32.`,
    transfer: `Forecast: gives a chance, not the exact place or minute. Orbital: gives the chance of finding the electron in a region, not its exact position or path. Useful because knowing where something is likely to happen lets you predict: take an umbrella; predict how atoms bond.`,
    x1: `<b>B</b>, a region where an electron is likely to be.`,
    x2: `<b>B</b>, 2.`
  }
},

/* ===================== CHEM-04.04 ===================== */
{
  code: `CHEM-04.04`, titleEs: `Si fueras un electrón, ¿qué asiento tomarías?`,
  hook: {
    q: `If you were an electron, which seat would you take?`, isNew: true, context: `Music`, art: `seats`,
    intro: `Picture a concert hall where every fan wants to be close to the stage. People fill row 1, then row 2, and so on. Atoms fill up with electrons in a similar way.`,
    notice: `Look at the seats. Write two things you notice about the rows.`,
    wonder: `Write one question about how electrons "choose" their place.`,
    predictQ: `Which spot does the next electron take?`,
    options: [`Any empty spot, at random`, `The open spot with the lowest energy`, `The one farthest from the nucleus`],
    leads: `Aufbau, Pauli and Hund`
  },
  notes: {
    subtitle: `Electron configurations`,
    idea: `Electrons fill the lowest-energy sublevels first. An electron configuration is the atom's address list: which sublevels, and how many electrons in each.`,
    diagram: { art: `blocks` },
    law: { title: `Filling order and rules`, html: `<p style="font:700 15.5px/1.5 var(--h);color:var(--forest);margin:6px 0">1s 2s 2p 3s 3p <u>4s 3d</u> 4p 5s 4d 5p</p><p style="font-size:13.5px"><b>Aufbau:</b> lowest energy first.<br><b>Pauli:</b> 2 electrons per orbital, opposite spins.<br><b>Hund:</b> one in each orbital before pairing.</p>` },
    words: [[`electron configuration`, `list of filled sublevels, like 1s²2s²`], [`superscript`, `the number of electrons in the sublevel`], [`noble-gas shortcut`, `[Ne] or [Ar] replaces the inner electrons`]],
    example: {
      q: `Write the full and the noble-gas configuration of iron (Z = 26).`,
      steps: [`Asked for: both configurations of Fe.`, `Neutral iron has 26 electrons.`, `Fill in order: 1s, 2s, 2p, 3s, 3p, 4s, 3d.`, `1s²2s²2p⁶3s²3p⁶4s²3d⁶. The first 18 electrons are argon.`, `<b>1s²2s²2p⁶3s²3p⁶4s²3d⁶ = [Ar]4s²3d⁶</b>`, `2 + 2 + 6 + 2 + 6 + 2 + 6 = 26 electrons.`, `Iron is the 6th element of the d block in row 4: 3d⁶.`]
    },
    watch: `4s fills before 3d. <span class="tag c">E09</span> The big number is the level and the superscript is the number of electrons: in 2p⁶ there are 6 electrons, not 2. <span class="tag c">E05</span> Add up the superscripts to check.`,
    say: [`The next electron goes into ___ because it has the lowest energy.`, `The superscripts add up to ___, the atomic number.`]
  },
  practice: {
    subtitle: `Writing configurations`,
    p1: { q: `Oxygen has 8 electrons. Write how many go in each sublevel.`, fill: `1s: ___ &nbsp; 2s: ___ &nbsp; 2p: ___<br>Check: the three numbers add up to ___` },
    p2: { q: `Write the noble-gas configuration of calcium (Z = 20).`, hint: `which noble gas comes just before calcium?` },
    p3: { q: `Which neutral element is it?`, tag: `Identify`, table: { head: [`Configuration`, `Total electrons`, `Element`], rows: [[`1s²2s²2p⁶3s¹`, ``, ``], [`[Ne]3s²3p⁵`, ``, ``], [`[Ar]4s²3d¹⁰4p¹`, ``, ``]] }, parts: [] },
    transfer: { title: `two metals, one personality`, q: `Sodium (Z = 11) and potassium (Z = 19) are soft metals that react with water in almost the same way. Use their configurations to explain why.`, cols: [[`Sodium`, `Its configuration`], [`Potassium`, `Its configuration`], [`Why they act alike`, `What do they share?`]] }
  },
  exit: {
    q1: { q: `What is the electron configuration of nitrogen (Z = 7)?`, opts: [`1s²2s²2p³`, `1s²2s⁵`, `1s²2p⁵`, `1s²2s²3s³`], inline: true, because: true },
    q2: { q: `In a neutral atom, which sublevel fills right after 3p?`, opts: [`3d`, `4s`, `4p`, `3f`], inline: true }
  },
  guide: {
    objetivo: `El alumno escribe configuraciones electrónicas completas y abreviadas y las comprueba con el número atómico y la posición en la tabla.`,
    antes: [`Tema de 1.5 sesiones: configuración completa en la primera; abreviada y tabla por bloques en la segunda.`, `Tener una tabla periódica en blanco para colorear los bloques s, p, d y f.`, `Ver si su escuela escribe 4s²3d⁶ o 3d⁶4s²; las dos son correctas.`],
    demo: `Muestra el dibujo de los asientos y pregunta dónde se sentaría el siguiente.`,
    errores: [[`«Después de 3p va 3d.»`, `"Look at the periodic table: which block starts row 4?"`], [`«En 2p⁶ hay 2 electrones.»`, `"What does each number tell you?"`], [`«Puedo poner 3 en un orbital s.»`, `"How many electrons fit in one orbital?"`]],
    A: `Leer la configuración desde la tabla por bloques, hasta Z = 20; sumar siempre los superíndices.`,
    B: `Excepciones Cr y Cu, iones de metales de transición (primero sale 4s) y configuraciones hasta Z = 54.`,
    nota: `Tema de 1.5 sesiones: Practice 1–2 en la primera hora; Practice 3 y transfer en la siguiente.`,
    codes: [[`E09`, `3d antes que 4s; no sumar los superíndices`], [`E05`, `confundir nivel y número de electrones`]]
  },
  key: {
    hook: `<b>B</b>. The next electron takes the open spot with the lowest energy (the Aufbau principle). The comparison isn't perfect: 4s, in a higher level, fills before 3d.`,
    p1: `1s: 2, 2s: 2, 2p: 4. 2 + 2 + 4 = 8.`,
    p2: `[Ar]4s².`,
    p3: `11, sodium · 17, chlorine (10 + 7) · 31, gallium (18 + 13).`,
    transfer: `Na: 1s²2s²2p⁶3s¹, or [Ne]3s¹. K: 1s²2s²2p⁶3s²3p⁶4s¹, or [Ar]4s¹. Both have one electron in the outer s sublevel and lose it easily, so they react in the same way.`,
    x1: `<b>A</b>, 1s²2s²2p³: 2 + 2 + 3 = 7, and an s sublevel holds only 2.`,
    x2: `<b>B</b>, 4s.`
  }
},

/* ===================== CHEM-04.05 ===================== */
{
  code: `CHEM-04.05`, titleEs: `El imán que atrae un clavo pero no una moneda`,
  hook: {
    q: `Why does a magnet pick up a nail but not a penny?`, isNew: true, context: `Everyday`, art: `magnet`,
    intro: `They're both metal. But a magnet grabs an iron nail and ignores a penny, which is mostly zinc with a thin coat of copper. The reason is hidden in how their electrons pair up.`,
    notice: `Try a magnet on five metal objects at home. Write which ones stick.`,
    wonder: `Write one question you have about magnets and metals.`,
    predictQ: `Why does the magnet attract the nail?`,
    options: [`The nail is heavier than the penny`, `Iron atoms have unpaired electrons that act like tiny magnets`, `The nail has electricity in it`],
    leads: `Orbital diagrams, unpaired electrons`
  },
  notes: {
    subtitle: `Orbital diagrams`,
    idea: `An orbital diagram draws each orbital as a box and each electron as an arrow. It shows something a configuration hides: which electrons are unpaired.`,
    diagram: { html: `<div role="img" aria-label="Orbital diagram of oxygen: 1s full, 2s full, 2p with one pair and two unpaired electrons"><p style="text-align:center;font-weight:700;color:var(--forest);margin-bottom:8px">Oxygen, 1s²2s²2p⁴</p><div class="obs"><span>${ob('↑↓')} &nbsp;1s</span><span>${ob('↑↓')} &nbsp;2s</span><span>${ob('↑↓|↑|↑')} &nbsp;2p</span></div><p class="small" style="text-align:center;margin-top:10px">Two boxes have a single arrow: <b>2 unpaired electrons</b>.</p></div>` },
    law: { title: `Right and wrong`, html: `<div style="display:grid;gap:8px;margin-top:8px;font-size:13.5px"><div>${ob('↑|↑|')} &nbsp; Yes: one per box first (Hund)</div><div>${ob('↑↓||')} &nbsp; No: paired up too soon</div><div>${ob('↑↓')} &nbsp; Yes: opposite spins (Pauli)</div><div>${ob('↑↑')} &nbsp; No: same spin in one box</div></div>` },
    words: [[`spin`, `a property of electrons, drawn as ↑ or ↓`], [`paired`, `two electrons in one orbital`], [`unpaired`, `alone in its orbital`], [`paramagnetic`, `has unpaired electrons; pulled by a magnet (honors)`]],
    example: {
      q: `Iron ends in 3d⁶. Draw its 3d orbitals and count the unpaired electrons.`,
      steps: [`Asked for: the diagram and the unpaired electrons.`, `3d has 5 orbitals and 6 electrons to place.`, `Hund: one in each box first. Then pair up.`, `Five arrows up, one in each box; the sixth goes in the first box.`, `${ob('↑↓|↑|↑|↑|↑')} &nbsp; <b>4 unpaired</b>`, `2 + 1 + 1 + 1 + 1 = 6 electrons.`, `Zinc ends in 3d¹⁰: every box is full, so 0 unpaired.`]
    },
    watch: `Like people on a bus, electrons take an empty seat before sharing one. Fill all the boxes of a sublevel with ↑ before adding any ↓. <span class="tag c">E08</span> Draw the empty boxes too: 2p always has three. <span class="tag c">E09</span>`,
    say: [`There are ___ unpaired electrons because…`, `Hund's rule says each orbital gets one electron first.`]
  },
  practice: {
    subtitle: `Boxes and arrows`,
    p1: { q: `Nitrogen ends in 2p³. Draw the arrows.`, fill: `2p: ${ob('||')}<br>Unpaired electrons: ___` },
    p2: { q: `Draw the 2p boxes of fluorine (2p⁵). How many unpaired electrons does it have?`, hint: `one arrow in each box first, then go back and pair.` },
    p3: { q: `Count the unpaired electrons in each atom.`, tag: `Table`, wide: true, table: { head: [`Atom`, `Ends in`, `Unpaired`], rows: [[`Carbon`, `2p²`, ``], [`Neon`, `2p⁶`, ``], [`Manganese`, `3d⁵`, ``], [`Zinc`, `3d¹⁰`, ``]] }, parts: [`Which of these single atoms would a magnet not attract? Why?`] },
    transfer: { title: `the bus rule`, q: `On a bus, strangers usually take an empty row before sitting next to someone. How is that like Hund's rule?`, cols: [[`On the bus`, `Who sits where, and why?`], [`In the orbitals`, `Which electrons do the same?`], [`Where it breaks down`, `What does the bus not explain?`]] }
  },
  exit: {
    q1: { q: `Phosphorus ends in 3p³. How many unpaired electrons does it have?`, opts: [`0`, `1`, `2`, `3`], inline: true, because: true },
    q2: { q: `Two electrons in the same orbital must have…`, opts: [`The same spin`, `Opposite spins`, `Different charges`, `Different masses`], inline: true }
  },
  guide: {
    objetivo: `El alumno dibuja diagramas de orbitales con las reglas de Hund y Pauli y cuenta los electrones desapareados.`,
    antes: [`Tema de 0.5 sesión: planear la hora junto con la segunda parte de CHEM-04.04.`, `Demostración: un imán, un clavo de hierro y una moneda de un centavo (de 1982 en adelante, de zinc).`, `Tener cajas vacías ya dibujadas en la pizarra compartida.`],
    demo: `Acerca el imán al clavo y a la moneda frente a la cámara, sin explicar nada.`,
    errores: [[`«Lleno una caja completa antes de pasar a la otra.»`, `"On an empty bus, would you sit next to a stranger?"`], [`«Todos los metales se pegan al imán.»`, `"Try aluminum foil. What happens?"`], [`«Las flechas de una caja pueden ir iguales.»`, `"What does Pauli say about two electrons in one orbital?"`]],
    A: `Solo subniveles s y p hasta Z = 10, con las cajas ya dibujadas.`,
    B: `Subnivel 3d, paramagnetismo y por qué el hierro es un caso especial (sus átomos se alinean entre sí).`,
    nota: `Tema de 0.5 sesión: los bloques se reparten con CHEM-04.04 en la misma hora.`,
    codes: [[`E08`, `aparear antes de tiempo (Hund)`], [`E09`, `no dibujar las cajas vacías`]]
  },
  key: {
    hook: `<b>B</b>. Each iron atom has 4 unpaired electrons that act like tiny magnets, and in solid iron the atoms line up together. In zinc, every electron is paired, so the effects cancel. (Pennies made since 1982 are about 97.5% zinc.)`,
    p1: `${ob('↑|↑|↑')} 3 unpaired.`,
    p2: `${ob('↑↓|↑↓|↑')} 1 unpaired.`,
    p3: `Carbon 2 · Neon 0 · Manganese 5 · Zinc 0. A magnet wouldn't attract neon or zinc atoms: all their electrons are paired, so their spins cancel.`,
    transfer: `Bus: people spread out one per row while there are empty rows. Orbitals: electrons go one per orbital in a sublevel before pairing, because they repel each other. It breaks down because the bus doesn't explain spin, and people don't have to face opposite ways to share a row.`,
    x1: `<b>D</b>, 3: one electron in each of the three 3p orbitals.`,
    x2: `<b>B</b>, opposite spins (Pauli).`
  }
},

/* ===================== CHEM-04.06 ===================== */
{
  code: `CHEM-04.06`, titleEs: `¿Por qué los globos llevan helio y no hidrógeno?`,
  hook: {
    q: `Why do party balloons use helium instead of hydrogen?`, isNew: true, context: `Everyday`, art: `balloons`,
    intro: `Hydrogen is lighter than helium, and cheaper. It would lift a balloon even better. But nobody hands hydrogen balloons to kids at a party, and for a good reason.`,
    notice: `Find hydrogen and helium on the periodic table. Write two things you notice about where they are.`,
    wonder: `Write one question you have about why some elements react and others don't.`,
    predictQ: `Hydrogen can catch fire and helium can't, because…`,
    options: [`Helium is heavier`, `Helium's outer level is already full`, `Helium is colder`],
    leads: `Valence electrons, Lewis symbols`
  },
  notes: {
    subtitle: `Valence electrons and Lewis dot symbols`,
    idea: `Valence electrons are the ones in the outer level. They decide how an atom reacts. Lewis symbols show them as dots.`,
    diagram: { art: `lewis`, below: `Group number, then number of valence electrons.` },
    law: { title: `Find the valence electrons`, html: `<p style="font-size:13.5px;margin-top:6px"><b>Groups 1 and 2:</b> same as the group number.<br><b>Groups 13 to 18:</b> group number − 10.<br><b>Helium:</b> 2 (its level is full with 2).</p><p style="font-size:13.5px;margin-top:6px"><b>Ions:</b> metals lose their valence electrons; nonmetals gain until they have 8.</p>` },
    words: [[`valence electrons`, `electrons in the outer energy level`], [`Lewis symbol`, `element symbol with one dot per valence electron`], [`octet`, `8 electrons in the outer level: very stable`], [`noble gases`, `group 18; their outer level is already full`]],
    example: {
      q: `Draw the Lewis symbol of a sulfur atom and of its ion.`,
      steps: [`Asked for: the Lewis symbols of S and its ion.`, `Sulfur is in group 16.`, `Valence = 16 − 10 = 6. Nonmetals gain up to 8.`, `Atom: S with 6 dots. It gains 2, so the ion has 8 dots.`, `<b>S with 6 dots; [S with 8 dots]²⁻</b>`, `Gaining 2 electrons gives a 2− charge. It matches.`, `S²⁻ now has the same configuration as argon.`]
    },
    watch: `Count only the outer level: sulfur has 16 electrons but 6 valence electrons. <span class="tag c">E05</span> Place one dot on each side before pairing. Ions need brackets and a charge. <span class="tag c">E08</span>`,
    say: [`It has ___ valence electrons because it's in group ___.`, `It forms a ___ ion because it needs to lose/gain ___ electrons.`]
  },
  practice: {
    subtitle: `Valence electrons and ions`,
    p1: { q: `How many valence electrons?`, fill: `(a) Sodium, group 1 → ___<br>(b) Nitrogen, group 15 → ___<br>(c) Chlorine, group 17 → ___` },
    p2: { q: `Draw the Lewis symbol of a magnesium atom (group 2) and of its ion.`, hint: `metals lose their valence electrons. What's left in that level?` },
    p3: { q: `Complete the table.`, tag: `Table`, table: { head: [`Element`, `Group`, `Valence electrons`, `Likely ion`], rows: [[`Potassium`, `1`, ``, ``], [`Aluminum`, `13`, ``, ``], [`Oxygen`, `16`, ``, ``], [`Bromine`, `17`, ``, ``]] }, parts: [] },
    transfer: { title: `the old light bulb`, q: `Old-style light bulbs have a very hot tungsten wire inside. They're filled with argon, not air. Use valence electrons to explain why.` }
  },
  exit: {
    q1: { q: `How many dots go in the Lewis symbol of carbon (group 14)?`, opts: [`2`, `4`, `6`, `14`], inline: true, because: true },
    q2: { q: `Which ion does oxygen (group 16) usually form?`, opts: [`O⁶⁺`, `O²⁺`, `O²⁻`, `O⁶⁻`], inline: true }
  },
  guide: {
    objetivo: `El alumno encuentra los electrones de valencia según el grupo, dibuja símbolos de Lewis y predice la carga de los iones.`,
    antes: [`Tener la tabla periódica con los grupos numerados del 1 al 18 (algunas escuelas usan 1A–8A).`, `Repasar CHEM-02.03: qué es un ion y cómo se escribe su carga.`, `Hidrógeno solo en video (el Hindenburg o un globo en laboratorio), nunca en casa.`],
    demo: `Muestra los dos globos y pide que busque H y He en la tabla periódica.`,
    errores: [[`«Oxígeno tiene 8 electrones de valencia.»`, `"How many of the 8 are in the outer level?"`], [`«El helio tiene 8 puntos.»`, `"How many electrons does a helium atom have in total?"`], [`«Los metales ganan para llegar a 8.»`, `"Is it easier for sodium to lose 1 or gain 7?"`]],
    A: `Valencia por grupo con la tabla a la vista; puntos de los primeros 18 elementos.`,
    B: `Enlazar con configuraciones (ns y np), iones isoelectrónicos y anticipar fórmulas iónicas (CHEM-06).`,
    codes: [[`E05`, `contar todos los electrones y no solo los externos`], [`E08`, `ion sin corchetes o sin carga`], [`E02`, `metales que ganan electrones`]]
  },
  key: {
    hook: `<b>B</b>. Helium's only level is full with 2 electrons, so it doesn't react. Hydrogen has 1 valence electron and reacts easily: H₂ burns with the oxygen in the air. In 1937, the airship Hindenburg, filled with hydrogen, was destroyed by fire.`,
    p1: `(a) 1 (b) 5 (c) 7`,
    p2: `Mg with 2 dots; [Mg]²⁺ with no dots (it lost both).`,
    p3: `Potassium: 1, K⁺ · Aluminum: 3, Al³⁺ · Oxygen: 6, O²⁻ · Bromine: 7, Br⁻.`,
    transfer: `Claim: argon protects the hot wire. Evidence: argon is in group 18, with 8 valence electrons; air contains oxygen, with 6. Reasoning: a full outer level means argon doesn't react, while oxygen would react with the hot tungsten and burn it out.`,
    x1: `<b>B</b>, 4: 14 − 10.`,
    x2: `<b>C</b>, O²⁻: it gains 2 to reach 8.`
  }
}
);
}
