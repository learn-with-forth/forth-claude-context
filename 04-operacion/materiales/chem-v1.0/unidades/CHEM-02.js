/* Forth: kits v1.0, unidad CHEM-02 Atomic Structure. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const nuc = (a, z, s) => `<span class="nuc"><i>${a}</i><i>${z}</i></span>${s}`;

window.ART = Object.assign(window.ART || {}, {
  wall: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A person walking toward a brick wall">
    ${[0, 1, 2, 3, 4, 5].map(r => [0, 1, 2].map(c => `<rect x="${186 + c * 34 - (r % 2) * 14}" y="${10 + r * 22}" width="32" height="20" rx="2" fill="${r % 2 ? C : '#cf9a74'}" stroke="${F}" stroke-width="1.5"/>`).join('')).join('')}
    <circle cx="70" cy="34" r="15" fill="${F}"/><path d="M70 52V98M70 98L50 138M70 98L92 136M70 64L98 78M70 64L48 84" stroke="${F}" stroke-width="9" stroke-linecap="round" fill="none"/>
    <path d="M112 72H156M148 64l9 8-9 8" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M20 146H292" stroke="${F}" stroke-width="3" stroke-linecap="round"/>${T(134, 58, '?', 'text-anchor="middle" font-size="24" font-weight="800"')}</svg>`,

  models: ({ T, F, C, S, W, I }) => {
    const e = (x, y) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${F}"/>`;
    const lab = (x, a, b) => T(x, 100, a, 'text-anchor="middle" font-size="13.5" font-weight="700"') + T(x, 117, b, 'text-anchor="middle" font-weight="400"');
    return `<svg viewBox="0 0 520 124" role="img" aria-label="Five models of the atom in order: Dalton's solid ball, Thomson's plum pudding, Rutherford's nucleus, Bohr's energy levels and the electron cloud">
      <circle cx="52" cy="44" r="30" fill="${C}"/>${lab(52, 'Dalton', 'solid ball')}
      <circle cx="156" cy="44" r="30" fill="#e6c7ae" stroke="${C}" stroke-width="2"/>${[[146, 32], [166, 34], [156, 48], [142, 54], [170, 56]].map(p => e(...p)).join('')}${lab(156, 'Thomson', 'plum pudding')}
      <circle cx="260" cy="44" r="30" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="4 4"/><circle cx="260" cy="44" r="5" fill="${C}"/>${[[240, 30], [282, 36], [252, 68]].map(p => e(...p)).join('')}${lab(260, 'Rutherford', 'tiny nucleus')}
      <circle cx="364" cy="44" r="32" fill="none" stroke="${F}" stroke-width="1.6"/><circle cx="364" cy="44" r="18" fill="none" stroke="${F}" stroke-width="1.6"/><circle cx="364" cy="44" r="5" fill="${C}"/>${e(382, 44)}${e(346, 44)}${e(364, 12)}${lab(364, 'Bohr', 'energy levels')}
      <circle cx="468" cy="44" r="34" fill="${S}" fill-opacity=".35"/><circle cx="468" cy="44" r="25" fill="${S}" fill-opacity=".6"/><circle cx="468" cy="44" r="15" fill="#93a585"/><circle cx="468" cy="44" r="4" fill="${C}"/>${lab(468, 'Today', 'electron cloud')}</svg>`;
  },

  leadgold: ({ T, F, C, S, W, D }) => {
    const tile = (x, z, s, n, f, ink) => `<rect x="${x}" y="22" width="92" height="104" rx="8" fill="${f}" stroke="${F}" stroke-width="2.5"/>${T(x + 12, 44, z, `font-size="15" fill="${ink}"`)}${T(x + 46, 88, s, `text-anchor="middle" font-size="38" font-weight="800" fill="${ink}"`)}${T(x + 46, 112, n, `text-anchor="middle" fill="${ink}"`)}`;
    return `<svg viewBox="0 0 300 150" role="img" aria-label="Periodic table tiles for lead, number 82, and gold, number 79, with a question mark between them">${tile(12, 82, 'Pb', 'lead', '#8d9a94', D)}${tile(196, 79, 'Au', 'gold', '#d6b24a', D)}
      <path d="M116 74H182M173 65l10 9-10 9" fill="none" stroke="${F}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${T(149, 58, '?', 'text-anchor="middle" font-size="26" font-weight="800"')}</svg>`;
  },

  atomparts: ({ T, F, C, S, W }) => `<svg viewBox="0 0 400 180" role="img" aria-label="A lithium atom: three protons and four neutrons in the nucleus, three electrons in the cloud around it">
    <circle cx="120" cy="90" r="82" fill="${S}" fill-opacity=".4"/><circle cx="120" cy="90" r="54" fill="${S}" fill-opacity=".5"/>
    ${[[110, 80, C], [128, 78, W], [118, 93, W], [134, 92, C], [104, 95, W], [112, 107, C], [128, 106, W]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="9" fill="${f}" stroke="${F}" stroke-width="1.6"/>`).join('')}
    ${[[62, 54], [186, 76], [98, 160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${F}"/>`).join('')}
    <path d="M192 75L236 42M143 91L236 92M136 110L236 142" stroke="${F}" stroke-width="1.4"/>
    ${T(242, 40, 'electron (−)', 'font-weight="700"')}${T(242, 56, 'in the cloud', 'font-weight="400"')}
    ${T(242, 90, 'proton (+)', 'font-weight="700"')}${T(242, 106, 'in the nucleus', 'font-weight="400"')}
    ${T(242, 140, 'neutron (0)', 'font-weight="700"')}${T(242, 156, 'in the nucleus', 'font-weight="400"')}</svg>`,

  battery: ({ T, F, C, S, W, I, D }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A phone with its back open showing a lithium-ion battery">
    <rect x="96" y="6" width="108" height="148" rx="16" fill="${F}"/><rect x="104" y="14" width="92" height="132" rx="10" fill="${D}"/>
    <rect x="112" y="20" width="26" height="26" rx="6" fill="${F}"/><circle cx="121" cy="29" r="5" fill="${S}"/><circle cx="131" cy="38" r="4" fill="${S}"/>
    <rect x="114" y="56" width="72" height="80" rx="5" fill="${I}"/><rect x="134" y="50" width="12" height="7" fill="${C}"/><rect x="154" y="50" width="12" height="7" fill="${C}"/>
    ${T(150, 94, 'Li-ion', 'text-anchor="middle" font-size="19" font-weight="800"')}${T(150, 114, 'battery', 'text-anchor="middle"')}</svg>`,

  isoion: ({ T, F, C, S, W }) => {
    const nucl = (x, n) => [[-9, -8, C], [8, -9, W], [0, 5, C], [14, 5, W], [-14, 7, W], [2, 18, C], [-10, 21, W]].slice(0, 3 + n).map(([dx, dy, f]) => `<circle cx="${x + dx}" cy="${58 + dy}" r="7.5" fill="${f}" stroke="${F}" stroke-width="1.5"/>`).join('');
    const at = (x, n, es, a, b, c) => `<circle cx="${x}" cy="62" r="50" fill="${S}" fill-opacity=".45"/>${nucl(x, n)}${es.map(([dx, dy]) => `<circle cx="${x + dx}" cy="${62 + dy}" r="4.5" fill="${F}"/>`).join('')}${T(x, 130, a, 'text-anchor="middle" font-size="14" font-weight="700"')}${T(x, 147, b, 'text-anchor="middle" font-weight="400"')}${T(x, 163, c, 'text-anchor="middle" font-weight="400"')}`;
    const E = [[-38, -18], [40, -12], [-22, 40]];
    return `<svg viewBox="0 0 420 168" role="img" aria-label="Lithium-7 atom, lithium-6 isotope with one fewer neutron, and lithium ion with one fewer electron">
      ${at(66, 4, E, 'Li-7 atom', '3 p⁺, 4 n⁰, 3 e⁻', 'neutral')}${at(210, 3, E, 'Li-6 isotope', '3 p⁺, 3 n⁰, 3 e⁻', 'one neutron fewer')}${at(354, 4, E.slice(0, 2), 'Li⁺ ion', '3 p⁺, 4 n⁰, 2 e⁻', 'one electron fewer')}</svg>`;
  },

  cltile: ({ T, F, C, S, W, D }) => `<svg viewBox="0 0 300 150" role="img" aria-label="Periodic table tile for chlorine with mass 35.45, and two chlorine atoms with masses 35 and 37">
    <rect x="16" y="14" width="108" height="122" rx="8" fill="${W}" stroke="${F}" stroke-width="2.5"/>${T(30, 38, '17', 'font-size="16"')}${T(70, 84, 'Cl', 'text-anchor="middle" font-size="42" font-weight="800"')}${T(70, 116, '35.45', 'text-anchor="middle" font-size="20" font-weight="800" fill="#8a5631"')}
    <circle cx="184" cy="64" r="30" fill="${S}" stroke="${F}" stroke-width="2.5"/>${T(184, 71, '35', 'text-anchor="middle" font-size="20" font-weight="800"')}
    <circle cx="254" cy="64" r="32" fill="${C}" stroke="${F}" stroke-width="2.5"/>${T(254, 71, '37', `text-anchor="middle" font-size="20" font-weight="800" fill="${D}"`)}
    ${T(219, 122, 'real chlorine atoms', 'text-anchor="middle"')}</svg>`,

  abund: ({ T, F, C, S, W, I, D }) => `<svg viewBox="0 0 420 168" role="img" aria-label="Out of all chlorine atoms, 75.76 percent are chlorine-35 and 24.24 percent are chlorine-37, so the average, 35.45, sits closer to 35">
    <rect x="10" y="22" width="303" height="40" fill="${F}"/><rect x="313" y="22" width="97" height="40" fill="${C}"/>
    ${T(161, 47, 'Cl-35: 75.76%', `text-anchor="middle" fill="${I}" font-size="14"`)}${T(361, 47, 'Cl-37: 24%', `text-anchor="middle" fill="${D}" font-size="13.5"`)}
    ${T(10, 14, 'All chlorine atoms', 'font-weight="500"')}
    <path d="M40 124H380M40 116V132M380 116V132M210 119V129" stroke="${F}" stroke-width="2.5"/>
    ${T(40, 150, '35', 'text-anchor="middle"')}${T(210, 150, '36', 'text-anchor="middle"')}${T(380, 150, '37', 'text-anchor="middle"')}
    <path d="M116 120l-9-16h18z" fill="${C}"/>${T(116, 96, 'average 35.45', 'text-anchor="middle" font-size="14" font-weight="800"')}</svg>`,

  vials: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 150" role="img" aria-label="Two sample vials sealed for an athlete drug test">
    ${[[80, 'A'], [170, 'B']].map(([x, l]) => `<rect x="${x}" y="40" width="56" height="96" rx="8" fill="${W}" stroke="${F}" stroke-width="3"/><path d="M${x + 2} 82H${x + 54}V128a7 7 0 0 1-7 7H${x + 9}a7 7 0 0 1-7-7z" fill="${S}"/><rect x="${x - 4}" y="18" width="64" height="24" rx="5" fill="${C}" stroke="${F}" stroke-width="2.5"/><rect x="${x + 10}" y="66" width="36" height="34" rx="3" fill="${W}" stroke="${F}" stroke-width="1.5"/>${T(x + 28, 91, l, 'text-anchor="middle" font-size="22" font-weight="800"')}`).join('')}</svg>`,

  spectrum: ({ T, F, C, S }) => `<svg viewBox="0 0 400 190" role="img" aria-label="Mass spectrum of magnesium: a tall peak at mass 24 with 79 percent, and short peaks at 25 with 10 percent and 26 with 11 percent">
    <path d="M60 14V150H380" fill="none" stroke="${F}" stroke-width="2.5"/>
    ${[0, 25, 50, 75].map(v => `<path d="M55 ${150 - v * 1.5}H60" stroke="${F}" stroke-width="2"/>${T(50, 154 - v * 1.5, v, 'text-anchor="end" font-weight="500"')}`).join('')}
    ${[[24, 79, 130], [25, 10, 220], [26, 11, 310]].map(([m, p, x], i) => `<rect x="${x - 9}" y="${150 - p * 1.5}" width="18" height="${p * 1.5}" fill="${i ? F : C}"/>${T(x, 143 - p * 1.5, p + '%', 'text-anchor="middle" font-weight="700"')}${T(x, 168, m, 'text-anchor="middle"')}`).join('')}
    ${T(220, 186, 'mass (u)', 'text-anchor="middle" font-weight="500"')}<text transform="translate(16 82) rotate(-90)" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="500" fill="${F}">abundance (%)</text></svg>`
});

(window.KITS ||= []).push(

/* ===================== CHEM-02.01 ===================== */
{
  code: `CHEM-02.01`, titleEs: `Si el átomo está casi vacío, ¿por qué no atraviesas la pared?`,
  hook: {
    q: `If atoms are mostly empty space, why can't you walk through a wall?`, isNew: true, context: `Everyday`, art: `wall`,
    intro: `Your body is made of atoms. So is the wall. And atoms are almost entirely empty space. Still, you'd rather use the door. Why?`,
    notice: `Press your palm against a wall or a desk. Write two things you feel or see.`,
    wonder: `Write one question you have about what's inside an atom.`,
    predictQ: `What stops you from passing through?`,
    options: [`The empty space is full of air`, `The electrons in your atoms and in the wall's atoms repel each other`, `Atoms are really solid balls`],
    leads: `Models of the atom, evidence`
  },
  notes: {
    subtitle: `History of the atomic model`,
    idea: `Nobody can look inside an atom directly, so scientists build models. When new evidence doesn't fit, the model changes.`,
    diagram: { art: `models` },
    law: { title: `Evidence that changed the model`, html: `<table style="margin-top:6px"><tbody><tr><td><b>Thomson, 1897</b></td><td>Cathode rays bend toward a + plate: atoms contain electrons.</td></tr><tr><td><b>Rutherford, 1911</b></td><td>A few alpha particles bounce off gold foil: a tiny, dense + nucleus.</td></tr><tr><td><b>Bohr, 1913</b></td><td>Atoms emit only certain colors: electrons have fixed energy levels.</td></tr></tbody></table>` },
    words: [[`model`, `a simplified picture that explains evidence`], [`electron`, `the tiny negative particle in atoms`], [`nucleus`, `the dense, positive center`], [`alpha particle`, `a small, fast, positive particle`], [`electron cloud`, `where electrons are likely to be`]],
    example: {
      q: `When Rutherford's team shot alpha particles at thin gold foil, most went straight through, but a tiny fraction bounced back. What do these two results say about the atom?`,
      steps: [`Asked for: what each result tells us.`, `Most: straight through. A tiny fraction: bounced back.`, `Positive repels positive; empty space stops nothing.`, `Straight through → mostly empty. Bounced → hit something small, dense and positive.`, `Atoms are mostly empty space with a tiny positive nucleus.`, `If the + charge were spread out, nothing would bounce. It fits.`, `One surprising result was enough to replace the plum pudding model.`]
    },
    watch: `Electrons don't circle the nucleus like planets. That's a useful first picture, but today's model is a cloud of likely positions. An old model isn't "stupid": it fit the evidence of its time. <span class="tag c">E02</span>`,
    say: [`This result doesn't fit the model because…`, `The evidence supports a model where…`]
  },
  practice: {
    subtitle: `Models and evidence`,
    p1: { q: `Whose model is it?`, fill: `(a) A tiny solid ball → ___<br>(b) Electrons stuck in a positive "pudding" → ___<br>(c) A small, dense nucleus → ___` },
    p2: { q: `Rutherford expected every alpha particle to pass almost straight through. Which result surprised him, and why?`, hint: `in the plum pudding model, the positive charge is spread thin.` },
    p3: { q: `A simulation shoots 10,000 alpha particles at gold foil (sample data):`, tag: `Data`, table: { head: [`Result`, `Particles`], rows: [[`Straight through`, `9,870`], [`Slightly deflected`, `128`], [`Bounced back`, `2`]] }, parts: [`a) What percent went straight through?`, `b) What do the 2 that bounced back tell you?`] },
    transfer: { title: `the mystery box`, q: `You get a sealed gift box and can't open it. How could you build a model of what's inside, and how is that like studying the atom?`, cols: [[`Tests I could do`, `Without opening it`], [`What each would tell me`, `Evidence, not guesses`], [`How it's like the atom`, `Compare with gold foil`]] }
  },
  exit: {
    q1: { q: `The gold foil experiment showed that atoms have…`, opts: [`Electrons`, `A nucleus`, `Neutrons`, `Energy levels`], inline: true, because: true },
    q2: { q: `Why did scientists replace the plum pudding model?`, opts: [`New evidence didn't fit it`, `Thomson made a math mistake`, `Scientists voted against it`, `It was too old`] }
  },
  guide: {
    objetivo: `El alumno explica qué evidencia aportó cada experimento y cómo cambió el modelo del átomo, de Dalton a la nube electrónica.`,
    antes: [`Tener una simulación o animación de la lámina de oro (PhET, «Rutherford Scattering», por ejemplo) y probarla antes.`, `Preparar los cinco modelos en la pizarra, desordenados, para que el alumno los ordene.`, `Confirmar qué nombres pide su escuela (Demócrito y Chadwick aparecen en algunos cursos).`],
    demo: `Pide que apoye la palma en la pared mientras lees la pregunta en la diapositiva.`,
    errores: [[`«Los electrones giran como planetas.»`, `"If we can only say where an electron probably is, does it have a path?"`], [`«El átomo es una bolita sólida.»`, `"Then why did most alpha particles go straight through?"`], [`«Los modelos viejos eran tontos.»`, `"What evidence did Thomson have? Did his model fit it?"`]],
    A: `Ordenar los modelos en una línea de tiempo y unir cada uno con su evidencia; una idea por experimento.`,
    B: `Argumentar con CER por qué la lámina de oro descarta el modelo de Thomson; predecir qué se vería con una lámina de aluminio, de núcleo menos positivo.`,
    codes: [[`E02`, `electrones en órbitas de planeta`], [`E07`, `leer mal los datos de la lámina de oro`]]
  },
  key: {
    hook: `<b>B</b>. When your hand gets close to the wall, the electrons in both push each other away, so you never really pass through (a quantum rule that keeps electrons from sharing the same state helps too). "Empty" doesn't mean "nothing pushes back."`,
    p1: `(a) Dalton (b) Thomson (c) Rutherford`,
    p2: `Some alpha particles bounced back. With the positive charge spread thin, nothing in the atom should be strong enough to turn them around.`,
    p3: `a) 9,870 ÷ 10,000 = 98.7%. b) They hit something tiny, dense and positive: the nucleus.`,
    transfer: `Tests: shake it, weigh it, tilt it, use a magnet. Each gives indirect evidence (sound → loose or hard; mass → how much; magnet → iron). Like the atom: nobody saw the nucleus; Rutherford inferred it from how particles bounced.`,
    x1: `<b>B</b>, a nucleus: only something small, dense and positive could bounce alpha particles back.`,
    x2: `<b>A</b>. Models change when new evidence doesn't fit.`
  }
},

/* ===================== CHEM-02.02 ===================== */
{
  code: `CHEM-02.02`, titleEs: `¿Se puede convertir plomo en oro?`,
  hook: {
    q: `Could you turn lead into gold?`, isNew: true, context: `History`, art: `leadgold`,
    intro: `For centuries, alchemists tried to turn cheap lead into gold. They heated it, mixed it and dissolved it. None of it worked. Were they wrong about the idea, or about the method?`,
    notice: `Look at the tiles for lead and gold. Write two differences.`,
    wonder: `Write one question about what makes one element different from another.`,
    predictQ: `Can lead become gold?`,
    options: [`Yes, if you melt it and mix it with the right chemicals`, `Only by changing the number of protons in its atoms`, `No, it's impossible under any conditions`],
    leads: `Protons, neutrons, electrons`
  },
  notes: {
    subtitle: `Subatomic particles`,
    idea: `The number of protons decides which element an atom is. Neutrons add mass, and electrons balance the charge.`,
    diagram: { art: `atomparts`, mh: 165, below: `A lithium atom (not to scale: the real nucleus is far smaller).` },
    law: { title: `Three particles, two numbers`, html: `<table style="margin-top:6px"><thead><tr><th></th><th>Charge</th><th>Mass (u)</th></tr></thead><tbody><tr><td><b>proton</b></td><td>+1</td><td>about 1</td></tr><tr><td><b>neutron</b></td><td>0</td><td>about 1</td></tr><tr><td><b>electron</b></td><td>−1</td><td>about 1/1836</td></tr></tbody></table><p style="margin-top:6px;font-size:13px"><b>Atomic number (Z)</b> = protons<br><b>Mass number (A)</b> = protons + neutrons</p>` },
    words: [[`atomic number, Z`, `the number of protons`], [`mass number, A`, `protons + neutrons (a whole number)`], [`neutral atom`, `same number of protons and electrons`]],
    example: {
      q: `A neutral sodium atom has atomic number 11 and mass number 23. How many protons, neutrons and electrons does it have?`,
      steps: [`Asked for: p⁺, n⁰ and e⁻.`, `Z = 11, A = 23, neutral.`, `Z = protons; A = protons + neutrons; neutral means p⁺ = e⁻.`, `Protons: 11. Neutrons: 23 − 11 = 12. Electrons: 11.`, `<b>11 p⁺, 12 n⁰, 11 e⁻</b>`, `11 + 12 = 23. Charge: +11 − 11 = 0.`, `Only Z was needed to know it's sodium.`]
    },
    watch: `The mass number counts protons and neutrons only: never add the electrons. <span class="tag c">E06</span> And don't mix it up with the decimal number on the periodic table, which is an average.`,
    say: [`It must be ___ because it has ___ protons.`, `The atom is neutral, so the charges cancel.`]
  },
  practice: {
    subtitle: `Counting particles`,
    p1: { q: `A neutral carbon atom: Z = 6, A = 12.`, fill: `Protons: ___<br>Neutrons: 12 − ___ = ___<br>Electrons: ___` },
    p2: { q: `A neutral atom has 17 protons and 18 neutrons. Which element is it, and what is its mass number?`, hint: `the number of protons is the atomic number.` },
    p3: { q: `Complete the table for these neutral atoms.`, tag: `Table`, table: { head: [`Element`, `Z`, `A`, `Protons`, `Neutrons`, `Electrons`], rows: [[`Oxygen`, `8`, `16`, ``, ``, ``], [`Phosphorus`, `15`, `31`, ``, ``, ``], [`Iron`, `26`, `56`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `an atom the size of a stadium`, q: `If the nucleus were a marble at the center of a football stadium, the electrons would be far out in the stands. Explain why almost all of the atom's mass is in the marble, even though the atom is so big.` }
  },
  exit: {
    q1: { q: `A neutral calcium atom has Z = 20 and A = 40. How many neutrons does it have?`, opts: [`20`, `40`, `60`, `0`], inline: true, because: true },
    q2: { q: `Which particle tells you what element an atom is?`, opts: [`Neutron`, `Electron`, `Proton`, `All three`], inline: true }
  },
  guide: {
    objetivo: `El alumno describe protón, neutrón y electrón (carga, masa y ubicación) y calcula cuántos hay a partir del número atómico y del número de masa.`,
    antes: [`Tener a la vista una tabla periódica como la que usa su escuela en los exámenes.`, `Opcional: PhET «Build an Atom», con una pregunta previa y una predicción.`, `Ver si su maestro escribe Z y A o usa «atomic number» y «mass number».`],
    demo: `Muestra las dos fichas (Pb y Au) y cuenta en dos frases qué buscaban los alquimistas.`,
    errores: [[`«Calentar o mezclar cambia el elemento.»`, `"What would have to change inside the atom to make it gold?"`], [`«La masa incluye los electrones.»`, `"How many electrons would you need to match one proton?"`], [`«El número decimal de la tabla es el de masa.»`, `"Can an atom have half a neutron?"`]],
    A: `Tabla guiada de partículas con cinco elementos ligeros; siempre en el orden Z, protones, electrones, neutrones.`,
    B: `Problemas al revés (dar partículas y pedir símbolo) y comparar el tamaño del núcleo y del átomo en notación científica.`,
    codes: [[`E06`, `sumar electrones al número de masa`], [`E02`, `creer que una reacción cambia el elemento`], [`E03`, `resta mal hecha al hallar neutrones`]]
  },
  key: {
    hook: `<b>B</b>. Lead has 82 protons and gold has 79. Heating or mixing never changes the nucleus. Physicists have made tiny amounts of gold from heavier elements in particle accelerators, at a cost far above the gold's value.`,
    p1: `Protons 6; neutrons 12 − 6 = 6; electrons 6.`,
    p2: `Chlorine (Z = 17); A = 17 + 18 = 35.`,
    p3: `Oxygen: 8 p⁺, 8 n⁰, 8 e⁻. Phosphorus: 15 p⁺, 16 n⁰, 15 e⁻. Iron: 26 p⁺, 30 n⁰, 26 e⁻.`,
    transfer: `Claim: the mass is in the nucleus. Evidence: protons and neutrons have a mass of about 1 u each; an electron has about 1/1836 of that. Reasoning: all the heavy particles are packed in the nucleus, while the light electrons fill the rest of the volume.`,
    x1: `<b>A</b>, 20: neutrons = 40 − 20.`,
    x2: `<b>C</b>, the proton.`
  }
},

/* ===================== CHEM-02.03 ===================== */
{
  code: `CHEM-02.03`, titleEs: `¿Qué es el «ion» de tu batería?`,
  hook: {
    q: `What is the "ion" in a lithium-ion battery?`, isNew: true, context: `Technology`, art: `battery`,
    intro: `Your phone, your laptop and electric cars all run on lithium-ion batteries. Not lithium batteries: lithium-<i>ion</i>. That little word changes everything.`,
    notice: `Look at the label of a phone or laptop battery (or the picture). Write two things it says.`,
    wonder: `Write one question you have about what moves inside a battery.`,
    predictQ: `A lithium ion is a lithium atom that…`,
    options: [`Gained an extra proton`, `Lost an electron`, `Lost a neutron`],
    leads: `Isotopes, cations and anions`
  },
  notes: {
    subtitle: `Isotopes and ions`,
    idea: `Change the neutrons and you get an isotope. Change the electrons and you get an ion. Change the protons and it's a different element.`,
    diagram: { art: `isoion` },
    law: { title: `Reading the symbol`, html: `<p class="eq" style="font-size:28px">${nuc('37', '17', 'Cl')}<sup style="font-size:17px">−</sup></p><p style="font-size:13.5px"><b>37</b>: mass number (p⁺ + n⁰) · <b>17</b>: atomic number (p⁺)<br><b>−</b>: charge = protons − electrons<br>Name of the isotope: chlorine-37 or Cl-37</p>` },
    words: [[`isotopes`, `same element, different number of neutrons`], [`ion`, `an atom with a charge`], [`cation`, `positive ion: it lost electrons`], [`anion`, `negative ion: it gained electrons`]],
    example: {
      q: `How many protons, neutrons and electrons are in ${nuc('37', '17', 'Cl')}⁻?`,
      steps: [`Asked for: p⁺, n⁰ and e⁻ of an ion.`, `A = 37, Z = 17, charge 1−.`, `Neutrons = A − Z; electrons = protons − charge.`, `Neutrons: 37 − 17 = 20. Electrons: 17 − (−1) = 18.`, `<b>17 p⁺, 20 n⁰, 18 e⁻</b>`, `+17 − 18 = −1. It matches the charge.`, `Protons stayed at 17, so it's still chlorine.`]
    },
    watch: `A positive ion <b>lost</b> electrons: it didn't gain protons. The protons never change when an ion forms. <span class="tag c">E02</span> Write the charge with the number first: 2+, not +2.`,
    say: [`They're isotopes because they have the same ___ but different ___.`, `It has a 2+ charge because it lost two electrons.`]
  },
  practice: {
    subtitle: `Isotopes and ions`,
    p1: { q: `Carbon-14 is used to date ancient objects. For a neutral C-14 atom (Z = 6):`, fill: `Protons: ___ · Electrons: ___<br>Neutrons: ___ − ___ = ___` },
    p2: { q: `Your bones contain calcium ions, ${nuc('40', '20', 'Ca')}²⁺. How many protons, neutrons and electrons does each one have?`, hint: `a positive charge means it lost electrons.` },
    p3: { q: `Three mystery particles:`, tag: `Data`, wide: true, table: { head: [`Particle`, `p⁺`, `n⁰`, `e⁻`], rows: [[`X`, `12`, `12`, `10`], [`Y`, `12`, `13`, `12`], [`Z`, `9`, `10`, `10`]] }, parts: [`a) Which two are isotopes of the same element?`, `b) Which are ions? Give each charge.`] },
    transfer: { title: `sodium in your sports drink`, q: `Sodium metal reacts violently with water. But a sports drink is mostly water, and its label lists sodium. Explain how that's possible.` }
  },
  exit: {
    q1: { q: `Carbon-12 and carbon-14 have a different number of…`, opts: [`Protons`, `Neutrons`, `Electrons`, `Charges`], inline: true, because: true },
    q2: { q: `An oxygen atom gains two electrons. It becomes…`, opts: [`An ion with a 2+ charge`, `An ion with a 2− charge`, `An isotope of oxygen`, `A different element`] }
  },
  guide: {
    objetivo: `El alumno distingue isótopos e iones, lee la notación nuclear y calcula las partículas de cualquier isótopo o ion.`,
    antes: [`Tener una tabla periódica y tres símbolos nucleares ya escritos en la pizarra.`, `Confirmar cómo escribe la carga su escuela (2+ o +2) y respetarlo.`, `Repasar CHEM-02.02 en el warm-up: Z, A y átomo neutro.`],
    demo: `Pide que busque la palabra «Li-ion» en su teléfono, cargador o laptop y lee la pregunta.`,
    errores: [[`«Un ion positivo ganó protones.»`, `"If it had one more proton, would it still be lithium?"`], [`«Un isótopo tiene carga.»`, `"Does a neutron have a charge?"`], [`«2+ significa que ganó dos electrones.»`, `"You lose two negatives. Are you more positive or more negative?"`]],
    A: `Tabla fija de protones, neutrones y electrones; primero isótopos, después iones y al final los dos juntos.`,
    B: `Símbolos incompletos para deducir el resto y especies isoelectrónicas (O²⁻, F⁻, Ne, Na⁺).`,
    codes: [[`E02`, `cambiar protones al formar un ion`], [`E03`, `error de signo al contar electrones`], [`E05`, `confundir número de masa y atómico`]]
  },
  key: {
    hook: `<b>B</b>. A lithium ion, Li⁺, is a lithium atom that lost one electron: 3 protons, 2 electrons. As the battery charges and discharges, these ions travel back and forth inside it.`,
    p1: `6 protons, 6 electrons, 14 − 6 = 8 neutrons.`,
    p2: `20 p⁺, 20 n⁰, 18 e⁻.`,
    p3: `a) X and Y: both have 12 protons (magnesium), with 12 and 13 neutrons. b) X is Mg²⁺ (12 − 10 = 2+). Z is F⁻ (9 − 10 = 1−). Y is neutral.`,
    transfer: `Claim: the drink contains sodium ions, not sodium metal. Evidence: Na⁺ has 11 protons and 10 electrons; a sodium atom has 11 electrons. Reasoning: losing that electron changes how it behaves, so Na⁺ dissolves calmly in water while the metal reacts.`,
    x1: `<b>B</b>, neutrons: 6 in C-12 and 8 in C-14.`,
    x2: `<b>B</b>: two extra negatives give a 2− charge (O²⁻).`
  }
},

/* ===================== CHEM-02.04 ===================== */
{
  code: `CHEM-02.04`, titleEs: `La masa 35.45 que ningún átomo tiene`,
  hook: {
    q: `Why is chlorine's mass 35.45 if no chlorine atom weighs that?`, isNew: true, context: `Everyday`, art: `cltile`,
    intro: `Check any periodic table: chlorine, 35.45. But if you could weigh chlorine atoms one by one, you'd find some near 35 and some near 37. Never one at 35.45.`,
    notice: `Look at the masses of five elements on a periodic table. Write two things you notice about the numbers.`,
    wonder: `Write one question you have about those decimals.`,
    predictQ: `Where does 35.45 come from?`,
    options: [`It's a measurement error`, `It's an average that counts how common each isotope is`, `Some atoms have half a neutron`],
    leads: `Weighted average of isotopes`
  },
  notes: {
    subtitle: `Average atomic mass`,
    idea: `The mass on the periodic table is a weighted average: the more common an isotope is, the more it pulls the average toward its mass.`,
    diagram: { art: `abund` },
    law: { title: `Weighted average`, html: `<p style="font:700 16px/1.4 var(--h);color:var(--forest);margin:8px 0">average = (mass₁ × fraction₁) + (mass₂ × fraction₂) + …</p><p style="font-size:13.5px">Change each percent to a fraction first: 75.76% = 0.7576. The fractions must add up to 1.</p>` },
    words: [[`atomic mass`, `the average mass of an element's atoms, in u`], [`abundance`, `the percent of atoms that are a given isotope`], [`weighted average`, `common values count more`], [`atomic mass unit, u`, `1/12 of the mass of a C-12 atom`]],
    example: {
      q: `Chlorine is 75.76% Cl-35 (34.969 u) and 24.24% Cl-37 (36.966 u). Find its average atomic mass.`,
      steps: [`Asked for: the average atomic mass of Cl.`, `34.969 u at 0.7576; 36.966 u at 0.2424.`, `Weighted average: mass × fraction, then add.`, `(34.969 × 0.7576) + (36.966 × 0.2424) = 26.49 + 8.961`, `<b>35.45 u</b>`, `It's between 35 and 37, and closer to 35, the common one.`, `A plain average would give 35.97: too high, because it ignores abundance.`]
    },
    watch: `Use 0.7576, not 75.76: forgetting this makes the answer 100 times too big. <span class="tag c">E03</span> Don't just add the masses and divide by two. <span class="tag c">E06</span>`,
    say: [`The average is closer to ___ because that isotope is more common.`, `I multiplied each mass by its fraction.`]
  },
  practice: {
    subtitle: `Weighted averages`,
    p1: { q: `Boron is 20% B-10 (10.01 u) and 80% B-11 (11.01 u).`, fill: `(10.01 × ___) + (11.01 × ___)<br>= ___ + ___ = ___ u` },
    p2: { q: `Copper has two isotopes, Cu-63 and Cu-65. Its average atomic mass is 63.55 u. Which isotope is more common? How do you know?`, hint: `which mass is the average closer to?` },
    p3: { q: `Isotopes of magnesium:`, tag: `Data`, wide: true, table: { head: [`Isotope`, `Mass (u)`, `Abundance`], rows: [[`Mg-24`, `23.99`, `79.0%`], [`Mg-25`, `24.99`, `10.0%`], [`Mg-26`, `25.98`, `11.0%`]] }, parts: [`a) Calculate the average atomic mass.`, `b) Compare it with the periodic table.`] },
    transfer: { title: `your class grade`, q: `In a class, homework counts 20% and tests count 80%. A student has 95 in homework and 80 in tests.`, cols: [[`The course grade`, `Show the math`], [`Why it isn't 87.5`, `The plain average`], [`How it's like atomic mass`, `What plays the role of abundance?`]] }
  },
  exit: {
    q1: { q: `An element is 90% atoms of 20.0 u and 10% atoms of 22.0 u. Its average atomic mass is…`, opts: [`20.2 u`, `21.0 u`, `21.8 u`, `22.2 u`], inline: true, because: true },
    q2: { q: `Atomic masses on the periodic table have decimals mainly because…`, opts: [`Atoms can have half a neutron`, `They're averages of several isotopes`, `Balances aren't very good`, `Electrons are included`] }
  },
  guide: {
    objetivo: `El alumno calcula la masa atómica promedio a partir de masas y abundancias, y predice sin calcular hacia qué isótopo se inclina.`,
    antes: [`Repasar porcentajes a fracción (MATH-04.01) en el warm-up.`, `Tener la calculadora del alumno a la mano y practicar los paréntesis.`, `Ver cuántos decimales trae la tabla periódica de su escuela.`],
    demo: `Pide que busque el cloro en la tabla periódica y lea su masa en voz alta.`,
    errores: [[`«Sumo y divido entre dos.»`, `"If 9 of 10 atoms weigh 20, should the average be right in the middle?"`], [`«Uso 75.76 en la calculadora.»`, `"Can the average be bigger than the heaviest isotope?"`], [`«Existe un átomo de 35.45.»`, `"The average family has 1.9 kids. Have you met that family?"`]],
    A: `Empezar con calificaciones o dulces antes de los átomos; estimar el resultado antes de calcular.`,
    B: `Problema inverso: dar la masa promedio y las dos masas, y despejar la abundancia con una ecuación.`,
    codes: [[`E03`, `porcentaje sin pasar a fracción`], [`E06`, `promedio simple en vez de ponderado`], [`E09`, `no estimar si el resultado es razonable`]]
  },
  key: {
    hook: `<b>B</b>. About 76% of chlorine atoms are Cl-35 and 24% are Cl-37, so the weighted average, 35.45, sits closer to 35.`,
    p1: `(10.01 × 0.20) + (11.01 × 0.80) = 2.002 + 8.808 = 10.81 u.`,
    p2: `Cu-63. The average, 63.55, is closer to 63 than to 65, so Cu-63 atoms are more common (about 69%).`,
    p3: `a) (23.99 × 0.790) + (24.99 × 0.100) + (25.98 × 0.110) = 18.95 + 2.50 + 2.86 = 24.3 u. b) It matches the periodic table (24.31, or 24.305).`,
    transfer: `Grade: (95 × 0.20) + (80 × 0.80) = 19 + 64 = 83. It isn't 87.5 because tests count four times as much as homework. The category's percent plays the role of abundance; the score plays the role of the isotope's mass.`,
    x1: `<b>A</b>, 20.2 u: (20.0 × 0.90) + (22.0 × 0.10).`,
    x2: `<b>B</b>, they're averages of several isotopes.`
  }
},

/* ===================== CHEM-02.05 ===================== */
{
  code: `CHEM-02.05`, titleEs: `Cómo se detecta el dopaje`,
  hook: {
    q: `How can a lab catch an athlete who used a banned drug?`, isNew: true, context: `Sports`, art: `vials`,
    intro: `After a race, athletes give a sample. A lab can find traces of a banned drug in it, even amounts far too small to see, smell or weigh on a balance.`,
    notice: `Look at the two sealed vials, A and B. Write two things you notice.`,
    wonder: `Write one question you have about how the lab does it.`,
    predictQ: `How can a lab identify something too small to see?`,
    options: [`With a powerful microscope`, `By turning it into ions and measuring their mass`, `By its color and smell`],
    leads: `Mass spectra, isotope abundance`
  },
  notes: {
    subtitle: `Mass spectrometry (honors)`,
    idea: `A mass spectrometer sorts ions by mass. Each peak shows one mass, and its height shows how common it is.`,
    diagram: { art: `spectrum`, below: `Mass spectrum of magnesium: three peaks, three isotopes.` },
    law: { title: `How it works`, html: `<ol class="ul" style="font-size:13.5px"><li><b>Ionize:</b> atoms lose an electron and become + ions.</li><li><b>Accelerate:</b> an electric field speeds them up.</li><li><b>Separate:</b> a magnetic field bends light ions more than heavy ones.</li><li><b>Detect:</b> count the ions of each mass.</li></ol>` },
    words: [[`mass spectrum`, `a graph of abundance against mass`], [`peak`, `a bar at one mass`], [`m/z`, `mass ÷ charge; for 1+ ions, it's just the mass`], [`relative abundance`, `how common one isotope is compared with the rest`]],
    example: {
      q: `A pure element shows two peaks: mass 10 (20%) and mass 11 (80%). Which element is it?`,
      steps: [`Asked for: the element.`, `Two isotopes: 10 u at 0.20 and 11 u at 0.80.`, `Average = sum of mass × fraction; compare with the table.`, `(10 × 0.20) + (11 × 0.80) = 2.0 + 8.8 = 10.8 u`, `<b>Boron</b> (10.81 u).`, `Closer to 11, the taller peak. It makes sense.`, `The peak masses are rounded, so the average is approximate.`]
    },
    watch: `The tallest peak is the most <b>common</b> isotope, not the heaviest. <span class="tag c">E07</span> The number of peaks tells you how many isotopes there are, not how many protons.`,
    say: [`The tallest peak at ___ means that isotope is the most common.`, `The average matches ___ on the periodic table.`]
  },
  practice: {
    subtitle: `Reading a mass spectrum`,
    p1: { q: `Use the magnesium spectrum in your notes.`, fill: `Number of isotopes: ___<br>Most common mass: ___ u<br>Its abundance: ___ %` },
    p2: { q: `An element has peaks at 63 u (69%) and 65 u (31%). Find its average mass and name it.`, hint: `turn the percents into fractions first.` },
    p3: { q: `Peaks of an unknown gas:`, tag: `Identify`, table: { head: [`Mass (u)`, `Abundance`], rows: [[`20`, `90.5%`], [`21`, `0.3%`], [`22`, `9.2%`]] }, parts: [`a) Calculate the average atomic mass.`, `b) Which element is it?`] },
    transfer: { title: `the air on Mars`, q: `A rover on Mars measured argon in the air with a mass spectrometer. Compared with Earth, Mars has less light argon (Ar-36) for each atom of heavy argon (Ar-38). What may have happened to Mars's atmosphere?` }
  },
  exit: {
    q1: { q: `In a mass spectrum, the tallest peak shows…`, opts: [`The heaviest isotope`, `The most common isotope`, `The number of protons`, `The average mass`], because: true },
    q2: { q: `A spectrum has peaks at 35 and 37, in a 3 to 1 ratio. The element is…`, opts: [`Argon`, `Chlorine`, `Potassium`, `Sulfur`], inline: true }
  },
  guide: {
    objetivo: `El alumno lee un espectro de masas: cuenta isótopos, compara abundancias, calcula la masa promedio e identifica el elemento.`,
    antes: [`Tema de honors de 0.5 sesión: planear la hora junto con CHEM-02.04.`, `Confirmar que su curso lo pide; en regular casi nunca aparece y en AP Chemistry es el tema 1.2.`, `Tener un segundo espectro (por ejemplo, zirconio) para practicar la lectura.`],
    demo: `Muestra los dos frascos y pregunta cómo encontraría el laboratorio algo que no se ve.`,
    errores: [[`«El pico más alto es el isótopo más pesado.»`, `"What does the vertical axis measure?"`], [`«Cada pico es un elemento distinto.»`, `"If the sample is pure magnesium, what can the three peaks be?"`], [`«El espectro muestra los protones.»`, `"Which axis would tell you about protons?"`]],
    A: `Solo si su curso lo exige: leer picos y ordenarlos por abundancia, sin explicar el aparato.`,
    B: `Calcular masas promedio desde el espectro y explicar por qué los iones ligeros se desvían más.`,
    nota: `Tema de 0.5 sesión, honors: los bloques se reparten con CHEM-02.04 en la misma hora.`,
    codes: [[`E07`, `leer altura como masa`], [`E03`, `porcentaje sin pasar a fracción`]]
  },
  key: {
    hook: `<b>B</b>. A mass spectrometer turns the molecules in the sample into ions and measures their masses. Each substance leaves a pattern of peaks that works like a fingerprint. Vial B is kept sealed in case the first result has to be confirmed.`,
    p1: `3 isotopes; 24 u; 79%.`,
    p2: `(63 × 0.69) + (65 × 0.31) = 43.5 + 20.2 = 63.6 u → copper (63.55).`,
    p3: `a) (20 × 0.905) + (21 × 0.003) + (22 × 0.092) = 18.10 + 0.06 + 2.02 = 20.2 u. b) Neon (20.18).`,
    transfer: `Claim: Mars lost part of its atmosphere to space. Evidence: compared with Earth, light argon is missing more than heavy argon. Reasoning: lighter atoms escape more easily, so the gas left behind has a larger share of heavy isotopes.`,
    x1: `<b>B</b>: height measures abundance.`,
    x2: `<b>B</b>, chlorine: about 75% Cl-35 and 25% Cl-37.`
  }
}
);
}
