/* Forth: kits v1.0, unidad CHEM-18 Introduction to Organic Chemistry. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const FO = '#254538', IV = '#EDF0E7', CL = '#BB8055', LT = '#e3e8dc', CR = '#f3e6db', RD = '#c9594a', OX = '#d98873', BL = '#7fa9b8', YE = '#f0c85a';
const hw = (s, n) => `<span style="display:inline-block;min-width:min(${n}px,15vw)">${s}</span>`;
const at = (x, y, r, f, s, fs = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${FO}" stroke-width="2"/>${s ? `<text x="${x}" y="${y + fs * .36}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="${fs}" fill="${FO}">${s}</text>` : ''}`;
/* enlace de n líneas entre dos puntos en horizontal o vertical */
const bond = (x1, y1, x2, y2, n = 1) => (n === 1 ? [0] : n === 2 ? [-3, 3] : [-5, 0, 5]).map(d => x1 === x2 ? `<path d="M${x1 + d} ${y1}V${y2}" stroke="${FO}" stroke-width="2.600"/>` : `<path d="M${x1} ${y1 + d}H${x2}" stroke="${FO}" stroke-width="2.600"/>`).join('');

window.ART = Object.assign(window.ART || {}, {
  threefuels: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A tank of gas for a grill, a red can of gasoline and a wax candle">
    <path d="M24 60q0-18 18-20h32q18 2 18 20v58q0 12-12 12H36q-12 0-12-12Z" fill="#dfe4e4" stroke="${F}" stroke-width="3.500"/><path d="M38 40V20h40v20" fill="none" stroke="${F}" stroke-width="5"/><rect x="50" y="24" width="16" height="16" fill="${C}" stroke="${F}" stroke-width="2.500"/><path d="M34 130v8h48v-8" fill="${S}" stroke="${F}" stroke-width="3"/><path d="M58 70q14 16 6 30-10 8-16-4-2-10 6-14 0 8 4 8 6-8 0-20Z" fill="#e9973f" stroke="${F}" stroke-width="2"/>
    <path d="M122 60l14-20h46q8 0 8 8v82q0 8-8 8h-52q-8 0-8-8Z" fill="${RD}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M126 54L108 34l8-7 20 13" fill="${YE}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M148 40V28h30v12" fill="none" stroke="${F}" stroke-width="5"/><path d="M134 76l44 46M178 76l-44 46" stroke="${F}" stroke-width="2.600"/>
    <rect x="228" y="62" width="40" height="76" rx="3" fill="#f4ead2" stroke="${F}" stroke-width="3.500"/><path d="M228 74q8 12 12 0 6 18 14 0 6 10 14-2" fill="none" stroke="${F}" stroke-width="2"/><path d="M248 62V50" stroke="${F}" stroke-width="3"/><path d="M248 18q14 16 6 30-6 6-12 0-8-14 6-30Z" fill="${YE}" stroke="${F}" stroke-width="2.500"/>
    ${T(58, 155, 'grill gas', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(156, 155, 'gasoline', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(248, 155, 'wax', 'text-anchor="middle" font-weight="700" font-size="13.5"')}</svg>`,

  carbonchains: ({ T, F, C, S, W }) => {
    const P = 68, X = 112, row = (y, a, b, f) => b.map((n, i) => bond(X + i * P + 22, y, X + (i + 1) * P - 22, y, n)).join('') + a.map((s, i) => `<rect x="${X + i * P - 22}" y="${y - 13}" width="44" height="26" rx="8" fill="${f}" stroke="${F}" stroke-width="2"/>${T(X + i * P, y + 5, s, 'text-anchor="middle" font-weight="700" font-size="13.5"')}`).join('');
    const lb = (y, a, n) => T(4, y + 5, a, 'font-weight="600" font-size="13"') + T(350, y + 5, n, 'font-weight="800" font-size="13.5"');
    return `<svg viewBox="0 0 440 194" role="img" aria-label="Four-carbon chains: butane with single bonds, 1-butene with a double bond, 1-butyne with a triple bond, and isobutane with a branch">
      ${row(20, ['CH₃', 'CH₂', 'CH₂', 'CH₃'], [1, 1, 1], LT)}${lb(20, 'alkane', 'butane')}${row(60, ['CH₂', 'CH', 'CH₂', 'CH₃'], [2, 1, 1], CR)}${lb(60, 'alkene', '1-butene')}${row(100, ['CH', 'C', 'CH₂', 'CH₃'], [3, 1, 1], '#d5e3e8')}${lb(100, 'alkyne', '1-butyne')}
      <path d="M4 122H436" stroke="${F}" stroke-width="1.200" stroke-dasharray="4 4"/>${bond(180, 153, 180, 168)}${row(142, ['CH₃', 'CH', 'CH₃'], [1, 1], LT)}<rect x="158" y="166" width="44" height="26" rx="8" fill="${LT}" stroke="${F}" stroke-width="2"/>${T(180, 184, 'CH₃', 'text-anchor="middle" font-weight="700" font-size="13.5"')}${T(4, 147, 'isomer', 'font-weight="600" font-size="13"')}${T(286, 147, 'isobutane, C₄H₁₀', 'font-weight="800" font-size="13.5"')}${T(286, 165, 'same formula as butane', 'font-weight="500" font-size="12.5"')}</svg>`;
  },

  bananacandy: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A banana and a yellow candy, both with the same smell lines">
    <path d="M30 58q8 62 74 62 22 0 30-14-40 2-62-20-16-16-20-38Z" fill="${YE}" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><path d="M52 48l-4-14-16 4-2 20Z" fill="#8a6a3a" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M46 62q10 40 64 50" fill="none" stroke="${F}" stroke-width="1.800"/><path d="M128 107l8-2 0 8-8 2Z" fill="#8a6a3a" stroke="${F}" stroke-width="2"/>
    <path d="M196 92l-22-18v40ZM262 92l22-18v40Z" fill="#f7e3a0" stroke="${F}" stroke-width="3.200" stroke-linejoin="round"/><ellipse cx="229" cy="92" rx="35" ry="25" fill="${YE}" stroke="${F}" stroke-width="3.500"/><path d="M212 72q12 20 0 40M229 67q12 25 0 50M246 72q12 20 0 40" fill="none" stroke="${W}" stroke-width="3.500"/>
    ${[[84, 62], [104, 66], [218, 54], [240, 54]].map(([x, y]) => `<path d="M${x} ${y}q-7-8 0-15t0-15" fill="none" stroke="${F}" stroke-width="2.800" stroke-linecap="round"/>`).join('')}
    ${T(82, 148, 'banana', 'text-anchor="middle" font-weight="700" font-size="14"')}${T(229, 148, 'banana candy', 'text-anchor="middle" font-weight="700" font-size="14"')}</svg>`,

  fgroups: ({ T, F, C, S, W }) => {
    const box = (x, y, a, b, body) => `<rect x="${x}" y="${y}" width="216" height="82" rx="9" fill="${LT}"/>${T(x + 10, y + 36, a, 'font-weight="800" font-size="14"')}${T(x + 10, y + 54, b, 'font-weight="600" font-size="12.5"')}${body}`;
    const n = (x, y, s) => at(x, y, 11, { R: '#c9d2cf', 'R′': '#c9d2cf', C: '#a9b5ae', O: OX, H: '#ffffff', N: BL }[s], s, 11.5);
    const line = (x, y, l) => l.map((s, i) => (i ? bond(x + (i - 1) * 33 + 11, y, x + i * 33 - 11, y) : '')).join('') + l.map((s, i) => n(x + i * 33, y, s)).join('');
    const co = (x, y) => bond(x, y - 26, x, y - 10, 2) + n(x, y - 34, 'O');
    return `<svg viewBox="0 0 440 176" role="img" aria-label="Four functional groups: alcohol R O H, carboxylic acid R C O O H, ester R C O O R prime and amine R N H 2">
      ${box(2, 2, 'alcohol', '–OH', line(118, 46, ['R', 'O', 'H']))}
      ${box(222, 2, 'carboxylic', 'acid –COOH', co(355, 60) + line(322, 60, ['R', 'C', 'O', 'H']))}
      ${box(2, 92, 'ester', '–COO–', co(119, 150) + line(86, 150, ['R', 'C', 'O', 'R′']))}
      ${box(222, 92, 'amine', '–NH₂', bond(371, 144, 371, 154) + line(338, 128, ['R', 'N', 'H']) + n(371, 160, 'H'))}</svg>`;
  },

  bottlesand: ({ T, F, C, S, W }) => `<svg viewBox="0 0 300 160" role="img" aria-label="A plastic bottle and an apple core on the ground: the bottle lasts hundreds of years and the apple core lasts weeks">
    <path d="M4 112q70-14 146-4t146-4v52H4Z" fill="#e2cfa2" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>
    <g transform="rotate(-10 96 86)"><path d="M30 66h74q14 0 24 12h14v20h-14q-10 12-24 12H30q-8 0-8-8V74q0-8 8-8Z" fill="#cfe4ea" stroke="${F}" stroke-width="3.500" stroke-linejoin="round"/><rect x="142" y="76" width="12" height="24" rx="2" fill="${RD}" stroke="${F}" stroke-width="2.800"/><path d="M52 67v42M80 67v42" stroke="${F}" stroke-width="2.200"/><path d="M52 68h28v40H52Z" fill="${S}"/><path d="M30 76h16M88 76h14" stroke="${W}" stroke-width="4" stroke-linecap="round"/></g>
    <path d="M218 66q16 8 32 0 6 6-2 12-10 12 0 26 6 8-2 12-14 6-26 0-8-4-2-12 8-14-2-26-8-6 2-12Z" fill="#f3e3b8" stroke="${F}" stroke-width="3.200" stroke-linejoin="round"/><path d="M216 68q18 10 36 0M218 112q16 8 30 0" fill="none" stroke="${RD}" stroke-width="5" stroke-linecap="round"/><path d="M234 68q-2-12 6-18" fill="none" stroke="#6b4a2c" stroke-width="4" stroke-linecap="round"/><path d="M230 88q4 5 0 10M238 88q-4 5 0 10" stroke="${F}" stroke-width="2.200" fill="none"/>
    ${T(90, 144, 'hundreds of years', 'text-anchor="middle" font-weight="800" font-size="14"')}${T(236, 144, 'weeks', 'text-anchor="middle" font-weight="800" font-size="14"')}</svg>`,

  polymerways: ({ T, F, C, S, W }) => {
    const m = (x, y, n = 2) => bond(x + 9, y, x + 23, y, n) + at(x, y, 9, '#a9b5ae', '') + at(x + 32, y, 9, '#a9b5ae', '');
    const bl = (x, y, f) => `<rect x="${x}" y="${y - 13}" width="40" height="26" rx="6" fill="${f}" stroke="${F}" stroke-width="2.200"/>`;
    const ar = (x, y) => `<path d="M${x} ${y}h26m-9-7l9 7-9 7" fill="none" stroke="${F}" stroke-width="3"/>`;
    return `<svg viewBox="0 0 440 184" role="img" aria-label="Addition: double bonds open and the monomers join. Condensation: two monomers join and a water molecule leaves">
      ${T(4, 16, 'Addition: the double bonds open', 'font-weight="800" font-size="14.5"')}${m(16, 48)}${m(74, 48)}${m(132, 48)}${ar(186, 48)}
      <path d="M222 48H432" stroke="${F}" stroke-width="2.600"/>${[0, 1, 2, 3, 4, 5].map(i => at(240 + i * 35, 48, 9, '#a9b5ae', '')).join('')}${T(90, 78, 'monomers (ethene)', 'text-anchor="middle" font-weight="500" font-size="12.5"')}${T(328, 78, 'polymer (polyethylene)', 'text-anchor="middle" font-weight="500" font-size="12.5"')}
      <path d="M4 92H436" stroke="${F}" stroke-width="1.200" stroke-dasharray="4 4"/>
      ${T(4, 114, 'Condensation: a small molecule leaves', 'font-weight="800" font-size="14.5"')}${bl(4, 146, LT)}${T(62, 151, '–OH', 'text-anchor="middle" font-weight="800" font-size="13.5" fill="#a8432f"')}${T(94, 152, '+', 'text-anchor="middle" font-weight="800" font-size="17"')}${T(120, 151, 'H–', 'text-anchor="middle" font-weight="800" font-size="13.5" fill="#a8432f"')}${bl(132, 146, CR)}${ar(186, 146)}
      ${bl(224, 146, LT)}<path d="M264 146h20" stroke="${F}" stroke-width="2.600"/>${bl(284, 146, CR)}${T(346, 152, '+', 'text-anchor="middle" font-weight="800" font-size="17"')}<rect x="362" y="132" width="52" height="28" rx="14" fill="#7fb0c2" stroke="${F}" stroke-width="2.200"/>${T(388, 151, 'H₂O', 'text-anchor="middle" font-weight="800" font-size="13.5"')}${T(90, 178, 'two monomers', 'text-anchor="middle" font-weight="500" font-size="12.5"')}${T(276, 178, 'a new link', 'text-anchor="middle" font-weight="500" font-size="12.5"')}</svg>`;
  }
});

(window.KITS ||= []).push(

/* ===================== CHEM-18.01 ===================== */
{
  code: `CHEM-18.01`, titleEs: `¿Qué tienen en común el gas del asador, la gasolina y una vela?`,
  hook: {
    q: `Grill gas, gasoline and wax are all carbon and hydrogen. Why are they so different?`, isNew: true, context: `Home`, art: `threefuels`,
    intro: `One is an invisible gas, one is a liquid, and you can hold the other one in your hand. All three burn, and all three are made of the same two elements.`,
    notice: `Find two things at home that are made from oil or natural gas. Write if they're solid, liquid or gas.`,
    wonder: `Write one question you have about fuels.`,
    predictQ: `Why is one a gas, one a liquid and one a solid?`,
    options: [`Their molecules have chains of different lengths`, `The wax has much more carbon and much less hydrogen`, `Each one is stored at a different temperature`],
    leads: `Hydrocarbons`
  },
  notes: {
    subtitle: `Chains of carbon`,
    idea: `Carbon makes four bonds, so it can form chains, branches and rings. The length and the bonds of the chain decide the name.`,
    diagram: { art: `carbonchains` },
    law: { title: `Name = prefix + ending`, html: `<p style="font-size:13px;margin-top:6px"><b>How many C?</b> 1 meth-, 2 eth-, 3 prop-, 4 but-, 5 pent-, 6 hex-, 7 hept-, 8 oct-</p><table style="margin-top:8px"><thead><tr><th>Bonds</th><th>Ending</th><th>Formula</th></tr></thead><tbody><tr><td>all single</td><td><b>-ane</b></td><td>C<sub>n</sub>H<sub>2n+2</sub></td></tr><tr><td>one double</td><td><b>-ene</b></td><td>C<sub>n</sub>H<sub>2n</sub></td></tr><tr><td>one triple</td><td><b>-yne</b></td><td>C<sub>n</sub>H<sub>2n−2</sub></td></tr></tbody></table>` },
    words: [[`hydrocarbon`, `only carbon and hydrogen`], [`alkane`, `all its bonds are single`], [`isomers`, `same formula, different structure`], [`branch`, `a group that leaves the main chain`]],
    example: {
      q: `Name CH₂=CH–CH₂–CH₂–CH₃ and write its molecular formula.`,
      steps: [`Asked for: the name and the formula.`, `5 carbons in a chain; one double bond.`, `5 C: pent-. One double bond: -ene, C<sub>n</sub>H<sub>2n</sub>.`, `Count from the end closest to the double bond: carbon 1.`, `<b>1-pentene, C₅H₁₀</b>`, `H atoms: 2 + 1 + 2 + 2 + 3 = 10 = 2 × 5. OK.`, `Pentane has 12 H: the double bond uses the place of two.`]
    },
    watch: `Every C has <b>four</b> bonds: count them. <span class="tag c">E05</span> A bent chain isn't a new isomer: the atoms must be connected in a different order. <span class="tag c">E02</span> Look for the longest chain, even if it isn't straight. <span class="tag c">E07</span>`,
    say: [`It ends in -ene because it has…`, `They're isomers because they have the same ___ but…`]
  },
  practice: {
    subtitle: `Count, name, draw`,
    p1: { q: `The gas in the tank is CH₃–CH₂–CH₃.`, fill: `Number of C: ___ Prefix: ___<br>Bonds: all single. Ending: ___<br>Name: ___ Formula: ___` },
    p2: { q: `Write the molecular formulas of hexane and 1-hexene. Which one has more hydrogen?`, hint: `use the formula for each family, with n = 6.` },
    p3: { q: `Alkanes and their boiling points:`, table: { head: [`Alkane`, `Carbons`, `Boils at (°C)`], rows: [[`methane`, `1`, `−162`], [`propane`, `3`, `−42`], [`butane`, `4`, `−1`], [`octane`, `8`, `126`]] }, parts: [`a) What pattern do you see? Explain it with the forces between molecules.`, `b) Which one is a liquid at 25 °C?`] },
    transfer: { title: `one formula, two gases`, q: `Camping stoves use a mix of two gases, and both are C₄H₁₀. One boils at −1 °C and the other one at −12 °C. Draw both with their carbons and hydrogens.`, cols: [[`Isomer 1`, `A chain with no branches`], [`Isomer 2`, `A chain with a branch`], [`Which boils at −12 °C?`, `Which is better in the cold?`]] }
  },
  exit: {
    q1: { q: `Which formula is an alkane?`, opts: [`C₄H₈`, `C₃H₆`, `C₂H₂`, `C₅H₁₂`], inline: true, because: true },
    q2: { q: `The name of CH₃–CH₃ is…`, opts: [`ethane`, `methane`, `ethene`, `propane`], inline: true }
  },
  guide: {
    objetivo: `El alumno nombra hidrocarburos sencillos, escribe su fórmula y dibuja isómeros estructurales.`,
    antes: [`Repasar enlaces y Lewis (CHEM-07.03) y fuerzas de dispersión (CHEM-08.01).`, `Tener palillos y bolitas de plastilina, o un editor de moléculas en línea.`, `Combustibles: solo en dibujo, nunca en la sesión.`],
    demo: `Muestra las tres imágenes. Pide ordenarlas de la que hierve más fácil a la más difícil.`,
    errores: [[`«Si lo doblo, es otro isómero.»`, `"Did you break any bond to bend it?"`], [`«C₄H₈ es butano.»`, `"How many H does an alkane with 4 C have?"`], [`«Este carbono tiene 5 enlaces.»`, `"Count the lines around it."`]],
    A: `Construir con plastilina hasta 4 carbonos y luego dibujar lo construido.`,
    B: `Isómeros del pentano y del hexano, y nombres con ramas (2-metil…).`,
    codes: [[`E05`, `carbono con más o menos de 4 enlaces`], [`E02`, `llamar isómero a una cadena doblada`], [`E08`, `fórmula sin contar los H`]]
  },
  key: {
    hook: `<b>A</b>. Grill gas is propane, with 3 carbons. Gasoline has molecules of about 4 to 12 carbons, and wax has 20 or more. The longer the chain, the stronger the forces between molecules, so it's harder to melt or boil.`,
    p1: `3, prop-; -ane; propane, C₃H₈.`,
    p2: `Hexane: C₆H₁₄. 1-hexene: C₆H₁₂. Hexane has two more H.`,
    p3: `a) More carbons, higher boiling point: longer molecules touch more and have stronger dispersion forces. b) Octane: it boils at 126 °C. The other three are gases.`,
    transfer: `Isomer 1: CH₃–CH₂–CH₂–CH₃ (butane). Isomer 2: CH₃–CH(CH₃)–CH₃ (isobutane, or methylpropane). Isobutane boils at −12 °C: it's more compact, so its molecules touch less and have weaker forces. It's better in the cold, because it still turns into a gas.`,
    x1: `<b>D</b>: with 5 C, 2 × 5 + 2 = 12 H.`,
    x2: `<b>A</b>: 2 carbons, single bond.`,
    note: `En este transfer se califica un punto por cada dibujo correcto y uno por explicar el punto de ebullición.`
  }
},

/* ===================== CHEM-18.02 ===================== */
{
  code: `CHEM-18.02`, titleEs: `¿Por qué un dulce huele a plátano si no tiene plátano?`,
  hook: {
    q: `How can candy smell like banana if there's no banana in it?`, isNew: true, context: `Food & drinks`, art: `bananacandy`,
    intro: `You open a yellow candy with your eyes closed, and you know at once: banana. But on the label there's sugar, color and "artificial flavor." No fruit at all.`,
    notice: `Read the label of something with a fruit flavor. Write whether it has real fruit.`,
    wonder: `Write one question you have about smells or flavors.`,
    predictQ: `Where does the smell come from?`,
    options: [`The yellow color tricks your brain`, `From a molecule that real bananas make too`, `From dried banana that isn't on the label`],
    leads: `Functional groups`
  },
  notes: {
    subtitle: `Small groups, big changes`,
    idea: `A functional group is a set of atoms that gives a molecule its behavior. The rest of the chain, R, matters less.`,
    diagram: { art: `fgroups` },
    law: { title: `How they behave`, html: `<table style="margin-top:6px"><thead><tr><th>Group</th><th>Property and example</th></tr></thead><tbody><tr><td>–OH</td><td>mixes with water: sanitizer</td></tr><tr><td>–COOH</td><td>weak acid, sour: vinegar</td></tr><tr><td>–COO–</td><td>often fruity: banana</td></tr><tr><td>–NH₂</td><td>weak base, smelly: fish</td></tr></tbody></table><p style="font-size:13px;margin-top:5px">acid + alcohol ⇌ <b>ester</b> + water</p>` },
    words: [[`functional group`, `atoms that decide the behavior`], [`R`, `the rest of the carbon chain`], [`-ol, -oic acid`, `endings of alcohols and acids`], [`artificial flavor`, `made in a lab, not taken from fruit`]],
    example: {
      q: `Old butter smells bad because of CH₃–CH₂–CH₂–COOH. What family is it, and will its solution be acidic or basic?`,
      steps: [`Asked for: the family, and acidic or basic.`, `Four carbons, and –COOH at the end.`, `Compare the end with the four groups.`, `–COOH is a carboxylic acid; it can give an H⁺.`, `<b>A carboxylic acid; its solution is acidic</b>`, `It isn't an alcohol: the OH is on a C that has =O. OK.`, `Four C: but-. Its name is butanoic acid.`]
    },
    watch: `–COOH has an OH, but it's <b>not</b> an alcohol. Look at the whole group. <span class="tag c">E07</span> The OH of an alcohol isn't the ion OH⁻: alcohols aren't bases like NaOH. <span class="tag c">E02</span>`,
    say: [`It's an ester because I see…`, `It mixes with water because its group…`]
  },
  practice: {
    subtitle: `Find the group`,
    p1: { q: `Write the family.`, fill: `CH₃–CH₂–OH: ___<br>CH₃–COOH: ___<br>CH₃–NH₂: ___` },
    p2: { q: `CH₃COOH reacts with CH₃OH and makes an ester. Which small molecule leaves? Write the ester.`, hint: `take OH from the acid and H from the alcohol.` },
    p3: { q: `Three molecules with almost the same mass:`, table: { head: [`Molecule`, `g/mol`, `Boils at (°C)`], rows: [[`CH₃CH₂CH₃`, `44`, `−42`], [`CH₃CH₂OH`, `46`, `78`], [`HCOOH`, `46`, `101`]] }, parts: [`a) Name the family of each one.`, `b) Why are the boiling points so different?`] },
    transfer: { title: `the bottle that smells like vinegar`, q: `Aspirin is an ester. A bottle that was left open in a humid bathroom now smells like vinegar. The pharmacist says to throw it away. What reaction happened? Use: ester + water ⇌ acid + alcohol.` }
  },
  exit: {
    q1: { q: `Which one is an alcohol?`, opts: [`CH₃–CH₃`, `CH₃–COOH`, `CH₃–CH₂–CH₂–OH`, `CH₃–NH₂`], inline: true, because: true },
    q2: { q: `Many fruity smells come from…`, opts: [`alkanes`, `esters`, `amines`, `salts`], inline: true }
  },
  guide: {
    objetivo: `El alumno reconoce alcoholes, ácidos carboxílicos, ésteres y aminas en una fórmula y relaciona el grupo con sus propiedades.`,
    antes: [`Repasar puentes de hidrógeno (CHEM-08.01) y ácidos débiles (CHEM-16.04).`, `Tener tarjetas con seis fórmulas para clasificar.`, `Opcional: etiqueta de un dulce de frutas, sin marca visible.`],
    demo: `Muestra el dibujo. Pregunta qué tendría que llegar a la nariz para oler a plátano.`,
    errores: [[`«COOH tiene OH, es alcohol.»`, `"What else is on that carbon?"`], [`«Artificial es otra molécula.»`, `"Can your nose tell who made the molecule?"`], [`«Con OH, es una base.»`, `"Does it release OH⁻ in water?"`]],
    A: `Encerrar con color el grupo en cada fórmula antes de nombrar la familia.`,
    B: `Predecir el éster que sale de un ácido y un alcohol dados, y nombrarlo.`,
    nota: `Tema de 0.5 sesión: se puede unir con CHEM-18.03 en la misma hora.`,
    codes: [[`E07`, `ver solo una parte del grupo`], [`E02`, `confundir –OH con OH⁻`], [`E05`, `fórmula del éster mal escrita`]]
  },
  key: {
    hook: `<b>B</b>. The smell of banana comes mostly from an ester called isoamyl acetate. A plant can make it, and so can a lab: it's the same molecule, and your nose can't tell the difference. A real banana also has many other molecules, so its smell is richer.`,
    p1: `Alcohol; carboxylic acid; amine.`,
    p2: `Water, H₂O. The ester is CH₃COOCH₃.`,
    p3: `a) Alkane, alcohol, carboxylic acid. b) Propane has only dispersion forces. The other two form hydrogen bonds with their O–H, and HCOOH forms two at a time, so it takes more energy to separate the molecules.`,
    transfer: `Claim: the ester in aspirin reacted with water from the air. Evidence: the bathroom is humid, and the smell of vinegar is acetic acid, a product. Reasoning: ester + water makes an acid and an alcohol, the reverse of how an ester forms. Part of the aspirin is gone, so the dose isn't the one on the label.`,
    x1: `<b>C</b>: it has –OH on a carbon with no =O.`,
    x2: `<b>B</b>: like the one in bananas.`,
    note: `En la aspirina, la parte «alcohol» es un –OH unido a un anillo (fenol): se simplifica a este nivel.`
  }
},

/* ===================== CHEM-18.03 ===================== */
{
  code: `CHEM-18.03`, titleEs: `¿Por qué una botella de plástico dura cientos de años?`,
  hook: {
    q: `Why does a plastic bottle last for hundreds of years?`, isNew: true, context: `Environment`, art: `bottlesand`,
    intro: `Someone leaves an apple core and an empty bottle at the beach. In a few weeks, the core is gone. Scientists estimate that the bottle could still be there when your great-great-grandchildren visit.`,
    notice: `Count the plastic things you can see from your chair. Write the number.`,
    wonder: `Write one question you have about plastic.`,
    predictQ: `Why doesn't the bottle disappear like the apple?`,
    options: [`It's too hard for anything to break it`, `Its atoms don't exist in nature`, `Almost no living thing can cut its long chains`],
    leads: `Polymers`
  },
  notes: {
    subtitle: `Very long molecules`,
    idea: `A polymer is a very long chain made of small units, the monomers. How the chains link and pack decides what it's like.`,
    diagram: { art: `polymerways` },
    law: { title: `Two ways to build it`, html: `<p style="font-size:13px;margin-top:6px"><b>Addition:</b> nothing is lost.<br>n CH₂=CH₂ → –(CH₂–CH₂)<sub>n</sub>–<br>polyethylene, PVC, polystyrene</p><p style="font-size:13px;margin-top:8px"><b>Condensation:</b> usually, water leaves at each new link.<br>nylon, polyester (PET)</p><p style="font-size:13px;margin-top:8px"><b>In nature:</b> starch, cellulose, proteins and DNA are polymers too.</p>` },
    words: [[`monomer`, `the small unit that repeats`], [`polymer`, `a chain of many monomers`], [`biopolymer`, `a polymer made by living things`], [`enzyme`, `protein that speeds up a reaction`]],
    example: {
      q: `A chain of polyethylene is made of 10,000 molecules of ethene, C₂H₄ (28.05 g/mol). What is its molar mass?`,
      steps: [`Asked for: molar mass of the chain, in g/mol.`, `n = 10,000; each C₂H₄ is 28.05 g/mol.`, `It's addition: no atoms are lost, so multiply.`, `10,000 × 28.05 g/mol`, `<b>280,500 g/mol</b>`, `10⁴ × 28 is about 2.8 × 10⁵. OK.`, `A water molecule is 18 g/mol: this chain is 15,000 times heavier.`]
    },
    watch: `The monomer has a double bond, but the chain of polyethylene has only <b>single</b> bonds. <span class="tag c">E05</span> "Polymer" doesn't mean "plastic": your hair is a polymer too. <span class="tag c">E02</span>`,
    say: [`It's condensation because ___ leaves.`, `It's harder because its chains are…`]
  },
  practice: {
    subtitle: `Link by link`,
    p1: { q: `Polyethylene is made from ethene.`, fill: `Monomer: ___<br>Does anything leave? ___<br>Type of reaction: ___` },
    p2: { q: `100 amino acids join in one chain to make a small protein. One H₂O leaves at each new link. How many H₂O leave?`, hint: `try it first with 3 amino acids. How many links?` },
    p3: { q: `Two kinds of polyethylene:`, table: { head: [`Chains`, `Density (g/cm³)`, `Softens at (°C)`], rows: [[`with many branches`, `0.92`, `about 110`], [`almost straight`, `0.96`, `about 130`]] }, parts: [`a) In which one are the chains closer together? How do you know?`, `b) Which one would you use for a bag, and which one for a milk jug?`] },
    transfer: { title: `why you can't eat paper`, q: `Potatoes have starch and paper has cellulose. Both are polymers of glucose, but the glucose units are linked in a different way. You can digest starch, but not cellulose. Explain why, and connect it with the bottle.` }
  },
  exit: {
    q1: { q: `When ethene becomes polyethylene…`, opts: [`water leaves at each link`, `the double bonds open and the units join`, `the carbon atoms disappear`, `the chains break into small pieces`], because: true },
    q2: { q: `Which one is a natural polymer?`, opts: [`salt`, `water`, `glucose`, `starch`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica cómo se forma un polímero por adición o condensación y relaciona su estructura con sus propiedades.`,
    antes: [`Repasar dobles enlaces (CHEM-18.01) y grupos funcionales (CHEM-18.02).`, `Tener clips: cada uno es un monómero, y la cadena, el polímero.`, `Buscar los números de reciclaje de dos envases.`],
    demo: `Arma una cadena de clips frente a la cámara mientras el alumno piensa su predicción.`,
    errores: [[`«Polímero es plástico.»`, `"What is your hair made of?"`], [`«100 unidades, 100 aguas.»`, `"How many links do 3 clips need?"`], [`«Queda el doble enlace.»`, `"Count four bonds on each C of the chain."`]],
    A: `Cadena de clips y dibujo de tres unidades antes de usar la notación con n.`,
    B: `Dibujar la unidad que se repite a partir del monómero, y comparar PET con polietileno.`,
    nota: `Tema de 0.5 sesión. Es el último del temario: buen momento para repasar el Error Log completo.`,
    codes: [[`E05`, `dejar el doble enlace en la cadena`], [`E08`, `contar unidades en vez de enlaces`], [`E02`, `polímero = plástico`]]
  },
  key: {
    hook: `<b>C</b>. The apple is made of polymers too, but fungi and bacteria have enzymes that cut them. Very few living things can cut the chains of a plastic. Sun and waves break the bottle into smaller and smaller pieces, microplastics, but the chains last much longer. Nobody has seen a bottle for that long: it's an estimate.`,
    p1: `Ethene (C₂H₄); no; addition.`,
    p2: `99: with 3 amino acids there are 2 links, so with 100 there are 99.`,
    p3: `a) In the straight one: it's denser, so there's more mass in the same space. b) The branched one for a bag, because it's softer. The straight one for a jug, because it's stiffer.`,
    transfer: `Claim: your body has enzymes for the links of starch, but not for those of cellulose. Evidence: both are made of glucose, and only starch gets digested. Reasoning: an enzyme works only if the link has the right shape. The same happens with the bottle: most living things don't have an enzyme that fits its links. The structure matters, not only what it's made of.`,
    x1: `<b>B</b>: it's addition, so nothing is lost.`,
    x2: `<b>D</b>: it's a chain of glucose.`,
    note: `Una botella de refresco suele ser de PET (condensación); una jarra de leche, de polietileno. Las bacterias que cortan PET existen, pero son raras y lentas.`
  }
}
);
}
