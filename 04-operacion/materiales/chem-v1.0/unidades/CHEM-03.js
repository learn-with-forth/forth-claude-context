/* Forth: kits v1.0, unidad CHEM-03 Nuclear Chemistry. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const nuc = (a, z, s) => `<span class="nuc"><i>${a}</i><i>${z}</i></span>${s}`;

window.ART = Object.assign(window.ART || {}, {
  bananas: ({ T, F, C, S, W }) => {
    const b = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0C6 26 30 40 58 34C62 33 62 28 58 27C38 26 20 14 12 -4C10 -9 -1 -7 0 0Z" fill="#e3c04f" stroke="${F}" stroke-width="2.2" stroke-linejoin="round"/></g>`;
    return `<svg viewBox="0 0 300 160" role="img" aria-label="A truck loaded with bananas passing a radiation detector gate">
      <rect x="70" y="34" width="150" height="80" rx="4" fill="${W}" stroke="${F}" stroke-width="3"/>${b(90, 56, 0)}${b(146, 52, 6)}${b(112, 78, -4)}
      <path d="M220 60H252L268 86V114H220Z" fill="${C}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M230 68H248L258 86H230Z" fill="${W}"/>
      ${[100, 190, 246].map(x => `<circle cx="${x}" cy="118" r="14" fill="${F}"/><circle cx="${x}" cy="118" r="5" fill="${S}"/>`).join('')}
      <rect x="26" y="16" width="16" height="118" rx="3" fill="${F}"/><circle cx="34" cy="28" r="5" fill="${C}"/><path d="M50 50q8 8 0 16M56 44q14 14 0 28" fill="none" stroke="${C}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M10 134H290" stroke="${F}" stroke-width="3" stroke-linecap="round"/>${T(34, 152, 'detector', 'text-anchor="middle"')}</svg>`;
  },

  penetra: ({ T, F, C, S, W }) => {
    const ray = (y, x2, n, s, col) => `${T(6, y - 3, n, 'font-size="14" font-weight="700"')}${T(6, y + 13, s, 'font-weight="400"')}<path d="M112 ${y}H${x2}" stroke="${col}" stroke-width="4"/><path d="M${x2 - 9} ${y - 7}L${x2} ${y}L${x2 - 9} ${y + 7}" fill="none" stroke="${col}" stroke-width="4" stroke-linejoin="round"/>`;
    return `<svg viewBox="0 0 440 186" role="img" aria-label="Alpha is stopped by paper, beta by a thin sheet of aluminum, and gamma is reduced only by thick lead">
      <rect x="186" y="12" width="5" height="142" fill="${W}" stroke="${F}" stroke-width="1.6"/><rect x="272" y="12" width="13" height="142" fill="${S}" stroke="${F}" stroke-width="1.6"/><rect x="352" y="12" width="34" height="142" fill="#7c8a83" stroke="${F}" stroke-width="1.6"/>
      ${ray(36, 184, 'alpha', '⁴₂He', C)}${ray(84, 270, 'beta', 'electron', C)}${ray(132, 350, 'gamma', 'energy', C)}<path d="M354 132H428" stroke="${C}" stroke-width="2" stroke-dasharray="6 5"/>
      ${T(188, 174, 'paper', 'text-anchor="middle"')}${T(278, 174, 'aluminum', 'text-anchor="middle"')}${T(369, 174, 'thick lead', 'text-anchor="middle"')}</svg>`;
  },

  smoke: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A smoke detector on a ceiling with smoke rising toward it">
    <path d="M10 22H290" stroke="${F}" stroke-width="5" stroke-linecap="round"/>
    <path d="M86 25H214L202 62a8 8 0 0 1-8 6H106a8 8 0 0 1-8-6Z" fill="${W}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>
    ${[116, 130, 144, 158].map(x => `<rect x="${x}" y="38" width="7" height="18" rx="3" fill="${S}"/>`).join('')}<circle cx="186" cy="47" r="6" fill="${C}"/>
    ${[110, 150, 190].map((x, i) => `<path d="M${x} 146c-14-12 14-22 0-34s12-18 2-28" fill="none" stroke="${F}" stroke-width="6" stroke-linecap="round" stroke-opacity=".38"/>`).join('')}</svg>`,

  mummy: ({ T, F, C, S, W, I }) => `<svg viewBox="0 0 300 160" role="img" aria-label="An Egyptian coffin seen from the front">
    <path d="M150 8C178 8 188 26 188 46C214 56 216 78 210 96L190 150H110L90 96C84 78 86 56 112 46C112 26 122 8 150 8Z" fill="${C}" stroke="${F}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M122 42C122 10 178 10 178 42L194 90H168L163 62H137L132 90H106Z" fill="${F}"/>${[52, 64, 76].map((y, i) => `<path d="M${117 - i * 4} ${y}h${18 + i}M${165 + i * 2} ${y}h${18 + i}" stroke="#d6b24a" stroke-width="4"/>`).join("")}<path d="M124 34Q150 20 176 34" fill="none" stroke="#d6b24a" stroke-width="5"/>
    <ellipse cx="150" cy="44" rx="17" ry="21" fill="#e6c7ae"/><circle cx="143" cy="41" r="2.4" fill="${F}"/><circle cx="157" cy="41" r="2.4" fill="${F}"/><path d="M145 54h10" fill="none" stroke="${F}" stroke-width="2" stroke-linecap="round"/><rect x="146" y="64" width="8" height="16" rx="3" fill="${F}"/>
    <path d="M104 98L174 116M196 98L126 116" stroke="${F}" stroke-width="8" stroke-linecap="round"/>
    ${[128, 139].map((y, i) => `<path d="M${103 + i * 4} ${y}H${197 - i * 4}" stroke="${I}" stroke-width="4"/>`).join('')}</svg>`,

  decay: ({ T, F, C, S }) => {
    const X = n => 62 + n * 88, Y = p => 146 - p * 1.25;
    let d = ''; for (let i = 0; i <= 40; i++) d += `${i ? 'L' : 'M'}${X(i / 10).toFixed(1)} ${Y(100 * Math.pow(.5, i / 10)).toFixed(1)}`;
    return `<svg viewBox="0 0 472 196" role="img" aria-label="Decay curve of carbon-14: 100, 50, 25, 12.5 and 6.25 percent left after 0, 1, 2, 3 and 4 half-lives">
      <path d="M62 14V146H430" fill="none" stroke="${F}" stroke-width="2.5"/>
      ${[0, 1, 2, 3, 4].map(n => { const p = 100 * Math.pow(.5, n); return `<path d="M${X(n)} 146V${Y(p)}" stroke="${S}" stroke-width="9"/>`; }).join('')}
      <path d="${d}" fill="none" stroke="${C}" stroke-width="3.5"/>
      ${[0, 1, 2, 3, 4].map(n => { const p = 100 * Math.pow(.5, n); return `<circle cx="${X(n)}" cy="${Y(p)}" r="5" fill="${F}"/>${T(X(n) + 10, Y(p) - 7, p + '%', 'font-weight="700"')}${T(X(n), 164, n, 'text-anchor="middle"')}`; }).join('')}
      ${T(246, 184, 'half-lives (C-14: 5,730 years each)', 'text-anchor="middle" font-weight="500"')}<text transform="translate(40 82) rotate(-90)" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="500" fill="${F}">C-14 left</text></svg>`;
  },

  sun: ({ F, C, I }) => `<svg viewBox="0 0 300 160" role="img" aria-label="The Sun">
    ${Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, r = i % 2 ? 66 : 74; return `<path d="M${(150 + 55 * Math.cos(a)).toFixed(1)} ${(80 + 55 * Math.sin(a)).toFixed(1)}L${(150 + r * Math.cos(a)).toFixed(1)} ${(80 + r * Math.sin(a)).toFixed(1)}" stroke="${C}" stroke-width="6" stroke-linecap="round"/>`; }).join('')}
    <circle cx="150" cy="80" r="47" fill="#e3b04f"/><path d="M118 66q16-14 32 0t32 0M116 88q18-12 34 0t34 0M128 108q12-9 22 0t22 0" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/></svg>`,

  fisfus: ({ T, F, C, S, W }) => {
    const n = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="${W}" stroke="${F}" stroke-width="2"/>`;
    const nu = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${F}" stroke-width="2"/>`;
    const ar = (x, y, l) => `<path d="M${x} ${y}h${l}M${x + l - 7} ${y - 6}l7 6-7 6" fill="none" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/>`;
    return `<svg viewBox="0 0 440 196" role="img" aria-label="Fission: a neutron splits uranium-235 into two smaller nuclei and three neutrons. Fusion: two hydrogen nuclei join into helium and a neutron">
      ${T(4, 16, 'Fission: a big nucleus splits', 'font-size="14" font-weight="700"')}
      ${n(14, 58)}${ar(26, 58, 24)}${nu(90, 58, 27, C)}${T(90, 62, 'U-235', 'text-anchor="middle" font-size="12.5"')}${ar(130, 58, 40)}${nu(208, 46, 20, S)}${nu(258, 70, 18, S)}${n(296, 40)}${n(306, 60)}${n(296, 82)}${T(320, 54, '+ energy', 'font-weight="700"')}${T(320, 72, '3 neutrons', 'font-weight="400"')}
      ${T(4, 120, 'Fusion: small nuclei join', 'font-size="14" font-weight="700"')}
      ${nu(24, 160, 12, C)}${T(24, 188, 'H-2', 'text-anchor="middle" font-size="12.5"')}${T(46, 165, '+')}${nu(76, 160, 14, C)}${T(76, 190, 'H-3', 'text-anchor="middle" font-size="12.5"')}${ar(130, 160, 40)}${nu(212, 160, 17, S)}${T(212, 192, 'He-4', 'text-anchor="middle" font-size="12.5"')}${n(262, 160)}${T(320, 158, '+ energy', 'font-weight="700"')}${T(320, 176, '1 neutron', 'font-weight="400"')}</svg>`;
  }
});

(window.KITS ||= []).push(

/* ===================== CHEM-03.01 ===================== */
{
  code: `CHEM-03.01`, titleEs: `Los plátanos que activan un detector de radiación`,
  hook: {
    q: `Why can a truckload of bananas set off a radiation detector?`, isNew: true, context: `Food & drinks`, art: `bananas`,
    intro: `Ports and borders scan trucks for dangerous radioactive material. Once in a while, the alarm goes off and the driver opens the doors to find… bananas.`,
    notice: `Look at the picture or a short video of a radiation scanner. Write two things you notice.`,
    wonder: `Write one question you have about radiation.`,
    predictQ: `Where does a banana's radiation come from?`,
    options: [`Chemicals sprayed on the fruit`, `Potassium that is naturally in the banana`, `The X-ray scanner itself`],
    leads: `Alpha, beta and gamma decay`
  },
  notes: {
    subtitle: `Radioactivity and types of decay`,
    idea: `Some nuclei are unstable. They become more stable by giving off radiation: particles or energy that come out of the nucleus.`,
    diagram: { art: `penetra` },
    law: { title: `Types of decay`, html: `<table style="margin-top:6px"><thead><tr><th>Type</th><th>What comes out</th><th>Stopped by</th></tr></thead><tbody><tr><td><b>alpha, α</b></td><td>2 p⁺ + 2 n⁰ (He-4)</td><td>paper, skin</td></tr><tr><td><b>beta, β⁻</b></td><td>a fast electron</td><td>thin aluminum</td></tr><tr><td><b>positron, β⁺</b></td><td>a positive electron</td><td>thin aluminum</td></tr><tr><td><b>gamma, γ</b></td><td>energy only</td><td>thick lead</td></tr></tbody></table>` },
    words: [[`radioactive`, `has an unstable nucleus`], [`radiation`, `particles or energy given off`], [`decay`, `an unstable nucleus changing by itself`], [`penetrating power`, `how far radiation gets through matter`], [`shielding`, `material that blocks radiation`]],
    example: {
      q: `Many smoke detectors contain a speck of americium-241, which gives off alpha particles. Why is it safe to have one on the ceiling?`,
      steps: [`Asked for: why alpha radiation is safe here.`, `Alpha source, sealed, inside a plastic case, far from people.`, `Penetrating power: alpha is the easiest to stop.`, `Alpha particles stop in a few centimeters of air, or in the case.`, `The alpha particles never reach anyone.`, `A gamma source would need thick lead. This one needs only plastic.`, `Never open one: alpha is harmful if swallowed or inhaled.`]
    },
    watch: `Radiation comes from the <b>nucleus</b>. A beta particle is an electron, but it's made in the nucleus, not taken from the cloud. <span class="tag c">E02</span>`,
    say: [`It must be ___ radiation because ___ stops it.`, `Gamma needs thick shielding because it's pure energy.`]
  },
  practice: {
    subtitle: `Types of radiation`,
    p1: { q: `Name the radiation: alpha, beta or gamma.`, fill: `(a) A sheet of paper stops it → ___<br>(b) A fast electron → ___<br>(c) Energy with no mass → ___` },
    p2: { q: `Radiation from a sample goes through paper, but a thin sheet of aluminum stops it. Which type is it?`, hint: `cross out the types that paper stops.` },
    p3: { q: `A detector counts radiation behind each barrier (sample data):`, tag: `Data`, table: { head: [`Barrier`, `Counts per minute`], rows: [[`None`, `800`], [`Paper`, `796`], [`Aluminum`, `788`], [`Thick lead`, `90`]] }, parts: [`a) Which type of radiation is it? Use the data.`, `b) Why isn't the last number zero?`] },
    transfer: { title: `looking inside the body`, q: `To see how an organ is working, doctors can give a patient a tiny amount of a substance that gives off gamma rays, and detect them from outside. Why gamma and not alpha?` }
  },
  exit: {
    q1: { q: `Which type of radiation is the hardest to stop?`, opts: [`Alpha`, `Beta`, `Gamma`, `All the same`], inline: true, because: true },
    q2: { q: `An alpha particle is the same as…`, opts: [`An electron`, `A helium nucleus`, `A neutron`, `A ray of light`], inline: true }
  },
  guide: {
    objetivo: `El alumno describe las desintegraciones alfa, beta, de positrón y gamma, y compara su poder de penetración y su protección.`,
    antes: [`Tener un video corto de un contador Geiger con objetos cotidianos.`, `Repasar en el warm-up las partículas del átomo (CHEM-02.02).`, `Preguntar si su escuela incluye el positrón y la captura de electrones.`],
    demo: `Muestra la imagen del camión y cuenta la anécdota del detector en dos frases.`,
    errores: [[`«Toda radiación es peligrosa.»`, `"You get a little from the ground and from food every day. What else matters besides the type?"`], [`«La partícula beta sale de la nube.»`, `"If it came from the cloud, would the nucleus change?"`], [`«Lo irradiado se vuelve radiactivo.»`, `"After an X-ray, do you glow? Where does the radiation go?"`]],
    A: `Tabla de cuatro tipos con dibujo de barreras; muchas preguntas del tipo «¿qué la detiene?».`,
    B: `Razonar por qué cambia la penetración (carga y masa) y comparar riesgo externo e interno de una fuente alfa.`,
    codes: [[`E02`, `beta como electrón de la nube`], [`E07`, `leer mal la tabla de barreras`]]
  },
  key: {
    hook: `<b>B</b>. Bananas are rich in potassium, and about 0.01% of all natural potassium is potassium-40, which is radioactive. One banana gives off a tiny, harmless amount; a whole truckload can be enough for a very sensitive detector.`,
    p1: `(a) alpha (b) beta (c) gamma`,
    p2: `Beta. Paper would have stopped alpha, and gamma would have gone through the aluminum.`,
    p3: `a) Gamma: paper and aluminum barely change the count, and only thick lead cuts it down. b) Lead reduces gamma rays but doesn't block every one; there is also natural background radiation.`,
    transfer: `Claim: gamma rays can be detected from outside. Evidence: gamma passes through the body, while alpha stops in a tiny layer of tissue. Reasoning: alpha would never reach the detector and would leave all its energy inside the patient.`,
    x1: `<b>C</b>, gamma: pure energy, no charge and no mass.`,
    x2: `<b>B</b>, a helium nucleus (2 protons + 2 neutrons).`
  }
},

/* ===================== CHEM-03.02 ===================== */
{
  code: `CHEM-03.02`, titleEs: `El detector de humo que cambia un elemento en otro`,
  hook: {
    q: `Is your smoke detector turning one element into another?`, isNew: true, context: `Everyday`, art: `smoke`,
    intro: `Many smoke detectors hold a tiny speck of americium, element 95. Its atoms give off alpha particles all day, every day. What's left behind after each one?`,
    notice: `Look at a smoke detector, or at a photo of its label. Write two things you notice. Don't open it.`,
    wonder: `Write one question about what happens to an atom that gives off radiation.`,
    predictQ: `After an americium atom gives off an alpha particle, it is…`,
    options: [`Still americium, just lighter`, `An atom of a different element`, `Gone: it turned into energy`],
    leads: `Balancing nuclear equations`
  },
  notes: {
    subtitle: `Balancing nuclear equations`,
    idea: `In a nuclear equation, the mass numbers add up to the same total on both sides, and so do the atomic numbers.`,
    diagram: { html: `<div class="bigeq" role="img" aria-label="Americium-241 decays into neptunium-237 and an alpha particle"><span>${nuc('241', '95', 'Am')}</span><span>→</span><span>${nuc('237', '93', 'Np')}</span><span>+</span><span>${nuc('4', '2', 'He')}</span></div><p style="text-align:center;margin-top:10px;font-size:14px"><b>Top row (mass):</b> 241 = 237 + 4<br><b>Bottom row (protons):</b> 95 = 93 + 2</p>` },
    law: { title: `What each decay does`, html: `<table style="margin-top:6px"><thead><tr><th>Decay</th><th>Particle</th><th>A</th><th>Z</th></tr></thead><tbody><tr><td><b>alpha</b></td><td>${nuc('4', '2', 'He')}</td><td>−4</td><td>−2</td></tr><tr><td><b>beta</b></td><td>${nuc('0', '−1', 'e')}</td><td>same</td><td>+1</td></tr><tr><td><b>positron</b></td><td>${nuc('0', '+1', 'e')}</td><td>same</td><td>−1</td></tr></tbody></table>` },
    words: [[`parent`, `the nucleus that decays`], [`daughter`, `the nucleus that is left`], [`transmutation`, `one element changing into another`], [`conserved`, `same total before and after`]],
    example: {
      q: `Carbon-14 decays by giving off a beta particle. Write the balanced equation.`,
      steps: [`Asked for: the full nuclear equation.`, `Parent: C-14, Z = 6. Particle: beta, ${nuc('0', '−1', 'e')}.`, `Mass numbers and atomic numbers are both conserved.`, `A: 14 − 0 = 14. Z: 6 − (−1) = 7 → element 7 is nitrogen.`, `<b>${nuc('14', '6', 'C')} → ${nuc('14', '7', 'N')} + ${nuc('0', '−1', 'e')}</b>`, `Top: 14 = 14 + 0. Bottom: 6 = 7 + (−1).`, `A neutron became a proton, so Z went up and the mass number stayed.`]
    },
    watch: `Beta decay <b>raises</b> the atomic number by 1. Don't confuse a beta particle (−1) with a positron (+1). <span class="tag c">E06</span> Find the element from Z, never from A.`,
    say: [`The atomic number went from ___ to ___, so the new element is ___.`, `Both rows add up, so the equation is balanced.`]
  },
  practice: {
    subtitle: `Nuclear equations`,
    p1: { q: `Uranium-238 (Z = 92) gives off an alpha particle.`, fill: `A: 238 − ___ = ___<br>Z: 92 − ___ = ___<br>New element: ___` },
    p2: { q: `Doctors use iodine-131 (Z = 53) to treat the thyroid. It gives off a beta particle. What nucleus is left?`, hint: `in beta decay, Z goes up by one.` },
    p3: { q: `Find the missing particle, and name the type of decay.`, tag: `Balance`, table: { head: [`Equation`, `Missing particle`, `Type of decay`], rows: [[`${nuc('210', '84', 'Po')} → ${nuc('206', '82', 'Pb')} + ?`, ``, ``], [`${nuc('40', '19', 'K')} → ${nuc('40', '20', 'Ca')} + ?`, ``, ``], [`${nuc('18', '9', 'F')} → ${nuc('18', '8', 'O')} + ?`, ``, ``]] }, parts: [] },
    transfer: { title: `the gas in the basement`, q: `Some rocks contain radium-226 (Z = 88), a solid metal. It gives off an alpha particle, and a radioactive gas can build up in basements. Explain how a solid in a rock can become a gas.` }
  },
  exit: {
    q1: { q: `In beta decay, the atomic number…`, opts: [`Goes down by 2`, `Goes down by 1`, `Goes up by 1`, `Stays the same`], inline: true, because: true },
    q2: { q: `Radium-226 (Z = 88) gives off an alpha particle. What is left?`, opts: [`Radon-222`, `Thorium-230`, `Actinium-226`, `Radium-222`], inline: true }
  },
  guide: {
    objetivo: `El alumno completa y balancea ecuaciones nucleares conservando el número de masa y el número atómico.`,
    antes: [`Tener la tabla periódica a la vista: hay que buscar el elemento por Z en cada problema.`, `Preparar los símbolos de alfa, beta y positrón como tarjetas en la pizarra.`, `Ver si su escuela escribe la partícula beta como e o como β.`],
    demo: `Muestra un detector de humo (sin abrirlo) o la foto de su etiqueta y lee la pregunta.`,
    errores: [[`«Al emitir, sigue siendo el mismo elemento.»`, `"How many protons does it have now? Which element has that number?"`], [`«Beta baja el número atómico.»`, `"What do you add to −1 to get 6?"`], [`«Se balancea como una reacción química.»`, `"Do we have the same elements on both sides here?"`]],
    A: `Resolver primero la fila de arriba y luego la de abajo, con colores; solo alfa y beta al inicio.`,
    B: `Series de desintegración: de U-238 a Pb-206, cuántas alfa y cuántas beta hacen falta (8 y 6).`,
    codes: [[`E06`, `confundir beta y positrón`], [`E03`, `resta con negativos`], [`E05`, `buscar el elemento por A en vez de Z`]]
  },
  key: {
    hook: `<b>B</b>. Losing an alpha particle takes away 2 protons, so americium (95) becomes neptunium (93), a different element.`,
    p1: `A: 238 − 4 = 234. Z: 92 − 2 = 90. Thorium-234.`,
    p2: `Xenon-131: A stays at 131 and Z = 53 + 1 = 54.`,
    p3: `Po-210: ${nuc('4', '2', 'He')}, alpha. K-40: ${nuc('0', '−1', 'e')}, beta. F-18: ${nuc('0', '+1', 'e')}, positron.`,
    transfer: `Claim: the radium became a different element, radon. Evidence: ${nuc('226', '88', 'Ra')} → ${nuc('222', '86', 'Rn')} + ${nuc('4', '2', 'He')}. Reasoning: a new number of protons means a new element with its own properties, and radon is a gas, so it can move out of the rock and into the basement.`,
    x1: `<b>C</b>, up by 1: a neutron turns into a proton.`,
    x2: `<b>A</b>, radon-222: 226 − 4 and 88 − 2.`
  }
},

/* ===================== CHEM-03.03 ===================== */
{
  code: `CHEM-03.03`, titleEs: `¿Cómo se sabe la edad de una momia?`,
  hook: {
    q: `How do scientists know how old a mummy is?`, isNew: true, context: `History`, art: `mummy`,
    intro: `A museum says a mummy is about 3,000 years old. Nobody left a birth certificate. The answer is in its atoms.`,
    notice: `Look at the coffin. Write two things that could give clues about its age.`,
    wonder: `Write one question you have about dating old objects.`,
    predictQ: `Which clue can tell you the mummy's age?`,
    options: [`How dry the skin is`, `How much carbon-14 is left in it`, `How heavy it is now`],
    leads: `Half-life, radiocarbon dating`
  },
  notes: {
    subtitle: `Half-life`,
    idea: `In every half-life, half of the radioactive atoms that are left decay. The amount keeps halving, but it doesn't drop to zero after two.`,
    diagram: { art: `decay`, mh: 185 },
    law: { title: `The half-life equation`, html: `<p class="eq" style="font-size:21px"><i>N</i> = <i>N</i>₀ × (½)<sup style="font-size:14px"><i>n</i></sup></p><p style="font-size:13.5px"><b>N₀</b>: starting amount · <b>N</b>: amount left<br><b>n</b>: number of half-lives = total time ÷ half-life</p>` },
    words: [[`half-life`, `time for half of the atoms to decay`], [`decay curve`, `graph of the amount left over time`], [`radiocarbon dating`, `finding an age from the C-14 left`], [`sample`, `the piece you measure`]],
    example: {
      q: `Iodine-131 has a half-life of 8.0 days. A hospital has 80.0 mg. How much is left after 24 days?`,
      steps: [`Asked for: the mass left after 24 days.`, `N₀ = 80.0 mg, half-life = 8.0 days, time = 24 days.`, `Find n first, then halve n times.`, `n = 24 ÷ 8.0 = 3. Then 80.0 → 40.0 → 20.0 → 10.0 mg.`, `<b>10 mg</b>`, `(½)³ = 1/8, and 80.0 ÷ 8 = 10.0. Same answer.`, `The other 70 mg didn't vanish: those atoms became xenon.`]
    },
    watch: `After two half-lives, 25% is left, not zero. <span class="tag c">E02</span> Multiply by ½ each time; don't subtract the same amount. <span class="tag c">E03</span>`,
    say: [`After ___ half-lives, ___ of the sample is left.`, `First I found how many half-lives fit in the total time.`]
  },
  practice: {
    subtitle: `Half-life step by step`,
    p1: { q: `An old piece of wood had 100% of its C-14 when the tree was cut. How much is left?`, fill: `After 1 half-life: ___ %<br>After 2 half-lives: ___ %<br>After 3 half-lives: ___ %` },
    p2: { q: `A 64 g sample decays to 8 g in 30 days. What is its half-life?`, hint: `count how many times 64 has to be cut in half to get 8.` },
    p3: { q: `Activity of technetium-99m, used in medical scans:`, tag: `Data`, table: { head: [`Time (h)`, `Activity (units)`], rows: [[`0`, `200`], [`6`, `100`], [`12`, `50`], [`18`, `25`]] }, parts: [`a) What is its half-life? How do you know?`, `b) Predict the activity at 24 h.`] },
    transfer: { title: `the ancient boat`, q: `Wood from an ancient boat has 25% of the C-14 of living wood (half-life: 5,730 years). About how old is the boat? And why can't C-14 tell the age of a dinosaur bone, which is more than 65 million years old?` }
  },
  exit: {
    q1: { q: `What fraction of a sample is left after two half-lives?`, opts: [`None`, `1/8`, `1/4`, `1/2`], inline: true, because: true },
    q2: { q: `A 100 g sample has a half-life of 10 days. How much is left after 30 days?`, opts: [`70 g`, `33.3 g`, `12.5 g`, `0 g`], inline: true }
  },
  guide: {
    objetivo: `El alumno resuelve problemas de vida media con un número entero de vidas medias, lee la curva de decaimiento y explica el fechado con carbono-14.`,
    antes: [`Actividad opcional: 40 monedas; se lanzan y se retiran las que caen en «heads», varias rondas.`, `Repasar potencias de ½ en el warm-up (½, ¼, ⅛).`, `Confirmar si el curso pide la fórmula o basta con la tabla.`],
    demo: `Muestra la imagen del sarcófago y pregunta qué pista usaría un científico.`,
    errores: [[`«Tras dos vidas medias no queda nada.»`, `"Cut a pizza in half, then cut what's left in half. Is it gone?"`], [`«Cada vez se pierde la misma cantidad.»`, `"You lost 40 mg the first time. Is half of what's left still 40?"`], [`«Los átomos desaparecen.»`, `"What did the C-14 atoms turn into?"`]],
    A: `Siempre con tabla de vidas medias (tiempo, cantidad) antes de la fórmula; números que se dividen exactos.`,
    B: `Vidas medias no enteras con la fórmula y logaritmos (MATH-08.03); hallar la edad con 40% de C-14.`,
    codes: [[`E02`, `dos vidas medias = cero`], [`E03`, `restar en lugar de multiplicar por ½`], [`E07`, `leer mal la curva`]]
  },
  key: {
    hook: `<b>B</b>. Living things keep taking in carbon, including a little C-14. After death, the C-14 decays and isn't replaced. Comparing what's left with a living thing gives the age.`,
    p1: `50%, 25%, 12.5%.`,
    p2: `64 → 32 → 16 → 8 is 3 half-lives. 30 ÷ 3 = 10 days.`,
    p3: `a) 6 hours: every 6 h the activity is cut in half. b) 12.5 units.`,
    transfer: `Claim: about 11,500 years old. Evidence: 25% left means 2 half-lives; 2 × 5,730 = 11,460 years. Reasoning: C-14 halves every 5,730 years, so after about 50,000 years there is almost nothing left to measure. A dinosaur bone is more than a thousand times older than that.`,
    x1: `<b>C</b>, 1/4: half of a half.`,
    x2: `<b>C</b>, 12.5 g: 100 → 50 → 25 → 12.5.`
  }
},

/* ===================== CHEM-03.04 ===================== */
{
  code: `CHEM-03.04`, titleEs: `¿Qué mantiene encendido al Sol?`,
  hook: {
    q: `What keeps the Sun shining?`, isNew: true, context: `Space`, art: `sun`,
    intro: `The Sun has been shining for about 4.6 billion years. If it were a giant ball of burning coal, it would have gone out long ago. So what is it running on?`,
    notice: `Look at a close-up video of the Sun. Write two things you notice. Never look at the real Sun directly.`,
    wonder: `Write one question you have about where the Sun's energy comes from.`,
    predictQ: `Where does the Sun's energy come from?`,
    options: [`It burns, like a giant fire`, `Small nuclei join and release energy`, `It's still cooling down from when it formed`],
    leads: `Fission, fusion, nuclear energy`
  },
  notes: {
    subtitle: `Fission, fusion and applications`,
    idea: `Splitting very large nuclei (fission) or joining very small ones (fusion) releases far more energy than any chemical reaction.`,
    diagram: { art: `fisfus` },
    law: { title: `Compare`, html: `<table style="margin-top:6px"><thead><tr><th></th><th>Fission</th><th>Fusion</th></tr></thead><tbody><tr><td><b>Fuel</b></td><td>uranium-235</td><td>hydrogen isotopes</td></tr><tr><td><b>Where</b></td><td>nuclear power plants</td><td>the Sun and stars</td></tr><tr><td><b>Challenge</b></td><td>radioactive waste</td><td>millions of degrees</td></tr></tbody></table>` },
    words: [[`fission`, `a large nucleus splits`], [`fusion`, `small nuclei join`], [`chain reaction`, `each fission sets off more fissions`], [`E = mc²`, `a little lost mass becomes a lot of energy`]],
    example: {
      q: `Is this fission or fusion? Is it balanced? ${nuc('1', '0', 'n')} + ${nuc('235', '92', 'U')} → ${nuc('141', '56', 'Ba')} + ${nuc('92', '36', 'Kr')} + 3 ${nuc('1', '0', 'n')}`,
      steps: [`Asked for: the type, and whether it balances.`, `One large nucleus in; two medium nuclei and 3 neutrons out.`, `Large splits → fission. Both rows must add up.`, `Top: 1 + 235 = 236; 141 + 92 + 3 = 236. Bottom: 92 = 56 + 36.`, `<b>Fission, and it's balanced.</b>`, `Both totals match.`, `The 3 neutrons can each split another nucleus: a chain reaction.`]
    },
    watch: `The Sun doesn't burn. Burning is a chemical reaction with oxygen that rearranges electrons; fusion changes nuclei. <span class="tag c">E02</span> <b>Fis</b>sion = <b>fis</b>sure, a crack; <b>fus</b>ion = <b>fus</b>e together.`,
    say: [`It's fission because a large nucleus splits into smaller ones.`, `The reaction keeps going because each fission releases neutrons.`]
  },
  practice: {
    subtitle: `Fission or fusion?`,
    p1: { q: `Write fission or fusion.`, fill: `(a) The Sun → ___<br>(b) Today's nuclear power plants → ___<br>(c) Two H nuclei form He → ___` },
    p2: { q: `Each fission releases 3 neutrons, and each neutron splits one more nucleus. Step 1 has 1 fission. How many are in step 4?`, hint: `every step is three times the one before.` },
    p3: { q: `Approximate energy from 1 gram of fuel:`, tag: `Data`, table: { head: [`Fuel`, `Energy (kJ/g)`], rows: [[`Coal, burned`, `30`], [`U-235, fission`, `8 × 10⁷`], [`H-2 + H-3, fusion`, `3 × 10⁸`]] }, parts: [`a) About how many times more energy does fission give than coal?`, `b) Why don't we use fusion power plants yet?`] },
    transfer: { title: `power for a city`, q: `A city must choose between a new nuclear plant and a new coal plant. Choose one and defend it with evidence. Mention one drawback of your choice.` }
  },
  exit: {
    q1: { q: `The Sun gets its energy from…`, opts: [`Burning hydrogen with oxygen`, `Nuclear fusion`, `Nuclear fission`, `Alpha decay`], because: true },
    q2: { q: `Why can fission become a chain reaction?`, opts: [`It needs very high temperatures`, `Each fission releases neutrons that split more nuclei`, `It uses oxygen from the air`, `Uranium is a metal`] }
  },
  guide: {
    objetivo: `El alumno compara fisión y fusión, explica la reacción en cadena y describe usos, ventajas y riesgos de la química nuclear.`,
    antes: [`Tema de 0.5 sesión: planear la hora junto con CHEM-03.03.`, `Tener un video corto de fichas de dominó o ratoneras como analogía de la reacción en cadena.`, `Tratar la energía nuclear con equilibrio: ventajas y riesgos con datos, sin tomar partido.`],
    demo: `Muestra un video del Sol de cerca y pregunta con qué «combustible» funciona.`,
    errores: [[`«El Sol se quema.»`, `"Burning needs oxygen. Is there air in space?"`], [`«Fisión y fusión son lo mismo.»`, `"Which one starts with big nuclei and which with small ones?"`], [`«Una planta puede explotar como una bomba.»`, `"What do control rods do to the extra neutrons?"`]],
    A: `Tabla comparativa y tarjetas para clasificar; la ecuación solo para reconocer, no para memorizar.`,
    B: `Análisis de riesgos y beneficios con CER; uso cualitativo de E = mc² y pérdida de masa.`,
    nota: `Tema de 0.5 sesión: los bloques se reparten con CHEM-03.03 en la misma hora.`,
    codes: [[`E02`, `el Sol «se quema»`], [`E05`, `leer fission por fusion`], [`E03`, `dividir en notación científica`]]
  },
  key: {
    hook: `<b>B</b>. In the Sun's core, at about 15 million °C, hydrogen nuclei join to form helium. A little mass is lost and becomes a huge amount of energy.`,
    p1: `(a) fusion (b) fission (c) fusion`,
    p2: `1 → 3 → 9 → 27. Step 4 has 27 fissions.`,
    p3: `a) (8 × 10⁷) ÷ 30 ≈ 2.7 × 10⁶, so about 3 million times more. b) Fusion needs temperatures of millions of degrees, and it's very hard to hold the fuel and get out more energy than the whole plant uses. (Values are rounded.)`,
    transfer: `Accept either choice if it's backed by evidence. Nuclear: about 3 million times more energy per gram and almost no CO₂ while running; drawback: radioactive waste that must be stored for a very long time. Coal: simpler technology and no nuclear waste; drawback: CO₂ and air pollution.`,
    x1: `<b>B</b>, fusion: hydrogen nuclei join to form helium.`,
    x2: `<b>B</b>: the released neutrons split more nuclei.`
  }
}
);
}
