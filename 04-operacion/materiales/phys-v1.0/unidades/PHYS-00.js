/* Forth: kits v1.0, unidad PHYS-00 Foundations of Physics. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;

window.ART = Object.assign(window.ART || {}, {
  bookair: () => svg(300, 160, 'An open physics book shows a ball falling in an empty box with the words ignore air; next to it, a person holds an umbrella that the wind has turned inside out', `
    ${path('M14 34q34-14 68 0v104q-34-14-68 0ZM82 34q34-14 68 0v104q-34-14-68 0Z', W, 3.2)}${rect(30, 46, 40, 46, I, 2, 2)}${circ(50, 60, 7, C, 2.4)}${path('M50 71v12m-4-4l4 4 4-4', 'none', 2)}
    ${tt(50, 107, 'ignore', 12)}${tt(50, 120, 'air', 12)}${[54, 66, 78, 90, 102, 114].map(y => `<path d="M94 ${y}h44" stroke="${S}" stroke-width="4"/>`).join('')}
    ${ground(176, 296, 146)}${fig(232, 146, .86, { rot: 6, ra: [[16, -72], [24, -88]], la: [[14, -64], [24, -86]], shirt: BL })}
    ${path('M262 70L272 28', 'none', 3.4)}${path('M250 14Q272 44 296 22Q288 40 272 34Q256 34 250 14Z', RD, 2.8)}
    ${[[168, 44, 44], [160, 62, 40], [172, 84, 30]].map(([x, y, l]) => path(`M${x} ${y}q${l / 4}-8 ${l / 2} 0t${l / 2} 0`, 'none', 2.4)).join('')}`),

  modeldot: () => svg(440, 172, 'A real ball with seams, spin and wind becomes a single dot with one arrow for its weight', `
    ${pill(8, 24, 172, 128, I)}${pill(260, 24, 172, 128, I)}${tt(94, 16, 'the real ball', 14, 'm', 700)}${tt(346, 16, 'the model', 14, 'm', 700)}
    ${circ(94, 80, 34, C, 3)}${path('M94 46V114M60 80H128M70 56q22 24 0 48M118 56q-22 24 0 48', 'none', 2)}${path('M46 58a56 56 0 0 1 20-24m-10 1l11-2-1 11', 'none', 2.4)}
    ${[60, 78, 96].map(y => path(`M14 ${y}q8-6 16 0t16 0`, 'none', 2)).join('')}${tt(94, 140, 'air, spin, seams, color…', 12.5, 'm', 500)}
    ${arr(192, 84, 248, 84, C, 5)}${tt(220, 70, 'simplify', 12.5, 'm', 700)}
    ${dot(346, 56, 7)}${arr(346, 60, 346, 118, C, 4.5)}${tt(362, 96, 'weight', 13.5, 's', 700)}${tt(346, 140, 'one dot, one force', 12.5, 'm', 500)}`),

  phones3: () => svg(300, 160, 'A phone lies next to a ruler; three speech bubbles give its length as 14.6 cm, 14.7 cm and 14.72 cm', `
    ${rect(28, 92, 200, 34, F, 8, 3)}${rect(38, 97, 176, 24, SKY, 3, 1.5)}${dot(221, 109, 3, S)}
    ${rect(14, 130, 272, 24, YE, 2, 2.5)}${Array.from({ length: 19 }, (_, i) => `<path d="M${(28 + i * 13.6).toFixed(1)} 130v${i % 5 ? 6 : 12}" stroke="${F}" stroke-width="1.6"/>`).join('')}
    ${[[8, 22, 84, '14.6 cm'], [106, 8, 84, '14.7 cm'], [204, 22, 90, '14.72 cm']].map(([x, y, w, s]) => rect(x, y, w, 34, W, 10, 2.8) + path(`M${x + 26} ${y + 33}l4 14 12-14`, W, 2.8) + `<path d="M${x + 28} ${y + 32}h12" stroke="${W}" stroke-width="4"/>` + tt(x + w / 2, y + 22, s, 15, 'm', 800)).join('')}`),

  rulerzoom: () => {
    const x0 = 30, k = 340, X = v => x0 + (v - 6) * k;
    return svg(440, 172, 'A zoomed ruler: the end of an object falls between 6.3 and 6.4 centimeters, so the reading is 6.35, with the 5 estimated', `
      ${rect(-6, 22, X(6.35) + 6, 40, C, 0, 3)}${rect(-6, 66, 460, 52, I, 0, 2.5)}
      ${Array.from({ length: 11 }, (_, i) => `<path d="M${X(6 + i / 10)} 66v${i % 5 ? 14 : 24}" stroke="${F}" stroke-width="2.2"/>`).join('')}
      ${tt(X(6), 108, '6 cm', 14, 'm', 800)}${tt(X(6.5), 108, '6.5', 13)}${tt(X(7), 108, '7 cm', 14, 'm', 800)}${dash(X(6.35), 10, X(6.35), 124, C, 2.4)}
      ${tt(X(6.35) + 10, 44, 'the edge is between 6.3 and 6.4', 13, 's', 600)}
      ${tt(118, 156, '6.35 cm', 24, 'm', 800)}${tt(190, 146, '6.3 is certain.', 13, 's', 500)}${tt(190, 163, 'The last 5 is your best estimate.', 13, 's', 500)}`);
  },

  sign100: () => svg(300, 160, 'A round road sign that says maximum 100 next to a car speedometer marked in miles per hour with a question mark', `
    <path d="M72 96V156" stroke="${GR}" stroke-width="9"/>${circ(72, 62, 50, W, 3)}<circle cx="72" cy="62" r="42" fill="none" stroke="${RD}" stroke-width="11"/>${tt(72, 72, '100', 31, 'm', 800)}${tt(72, 86, 'km/h', 12, 'm', 700)}
    ${path('M148 146a68 68 0 1 1 136 0Z', F, 3)}${Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (1 - i / 6), q = r => `${(216 + r * Math.cos(a)).toFixed(1)} ${(142 - r * Math.sin(a)).toFixed(1)}`; return `<path d="M${q(60)}L${q(50)}" stroke="${I}" stroke-width="2.5"/>` + tt(216 + 39 * Math.cos(a), 145 - 39 * Math.sin(a), i * 20, 10.5, 'm', 700, I); }).join('')}
    ${tt(216, 134, '?', 26, 'm', 800, YE)}${tt(216, 60, 'mph', 14, 'm', 700)}`),

  scales3: () => {
    const row = (y, max, st, u, c) => `<path d="M60 ${y}H400" stroke="${F}" stroke-width="2.6"/>` + Array.from({ length: Math.floor(max / st) + 1 }, (_, i) => { const x = 60 + 340 * i * st / max; return `<path d="M${x} ${y - 6}v12" stroke="${F}" stroke-width="2"/>` + tt(x, y - 10, i * st, 11.5, 'm', 600); }).join('') + tt(48, y + 5, u, 13.5, 'e', 800);
    const X = 60 + 340 * 60 / 70;
    return svg(440, 172, 'Three parallel scales show that 60 miles per hour, 96.5 kilometers per hour and 26.8 meters per second are the same speed', `
      ${row(34, 70, 10, 'mph')}${row(82, 70 * 1.609, 20, 'km/h')}${row(130, 70 * .447, 5, 'm/s')}
      <path d="M${X.toFixed(1)} 8V146" stroke="${C}" stroke-width="3.5"/>${tt(420, 166, '60 mph = 96.5 km/h = 26.8 m/s', 13.5, 'e', 700)}`);
  },

  pizzas: () => {
    const p = (x, y, r) => circ(x, y, r, '#d9a05a', 3) + `<circle cx="${x}" cy="${y}" r="${r * .84}" fill="${YE}" stroke="${F}" stroke-width="1.6"/>` + (r > 40 ? [[-30, -22], [4, -38], [32, -14], [-10, 4], [-38, 14], [18, 26], [-14, 38], [42, 16]] : [[-10, -8], [11, -5], [0, 13]]).map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="6.5" fill="#a8463a" stroke="${F}" stroke-width="1.5"/>`).join('');
    return svg(300, 168, 'A small pizza, 8 inches wide, next to a large pizza, 16 inches wide', `${p(56, 92, 32)}${p(208, 72, 64)}${dim(24, 138, 88, 138)}${dim(144, 146, 272, 146)}${tt(56, 156, '8 inches', 13.5, 'm', 700)}${tt(208, 162, '16 inches', 13.5, 'm', 700)}`);
  },

  graphs3: () => {
    const g = (x, f, a, b) => axes(x, 112, 118, 98) + line(plot(f, x + 1, x + 104).map(([u, v]) => [u, 112 - v]).filter(p => p[1] > 14), C, 4) + tt(x + 58, 134, a, 14, 'm', 800) + tt(x + 58, 153, b, 13, 'm', 500);
    return svg(440, 160, 'Three graphs: a straight line through zero, a curve that gets steeper, and a curve that falls toward zero', `
      ${g(14, x => (x - 14) * .85, 'linear', 'y = k × x')}${g(160, x => (x - 160) ** 2 * .0083, 'quadratic', 'y = k × x²')}${g(306, x => 1500 / Math.max(x - 306, 1), 'inverse', 'y = k ÷ x')}`);
  },

  schoolh: () => svg(300, 160, 'A student stands on the ground and looks up at the top of a school building whose height is marked with a question mark', `
    ${ground(6, 294, 146)}${rect(150, 34, 112, 112, CR, 0, 3)}${rect(142, 26, 128, 10, F, 0, 1)}${[48, 82].map(y => [160, 186, 212, 238].map(x => rect(x, y, 16, 20, SKY, 0, 2)).join('')).join('')}${rect(194, 114, 26, 32, BR, 0, 2.4)}
    ${path('M206 26V4h22l-6 6 6 6h-22', RD, 2.4)}${dim(284, 28, 284, 145)}${tt(278, 94, '?', 24, 'e', 800, BR)}
    ${fig(48, 146, .78, { ra: [[14, -80], [14, -92]], rot: -4, shirt: BL })}`),

  triangle: () => svg(440, 178, 'A vector of 5.0 meters at 37 degrees drawn as an arrow, with a horizontal side of 4.0 meters and a vertical side of 3.0 meters', `
    ${dash(30, 146, 214, 146, F, 2.4)}${dash(214, 146, 214, 14, F, 2.4)}${arr(30, 146, 212, 12, C, 5)}${path('M202 146v-12h12', 'none', 2)}${ang(30, 146, 40, 0, 36)}${tt(82, 136, 'θ', 17, 'm', 800)}
    ${tt(106, 68, '5.0 m', 15, 'e', 800)}${tt(122, 166, 'adjacent: 4.0 m', 13.5, 'm', 600)}${tt(222, 84, 'opposite:', 13.5, 's', 600)}${tt(222, 101, '3.0 m', 13.5, 's', 600)}
    ${pill(304, 20, 130, 132, I)}${tt(369, 44, 'magnitude', 13.5, 'm', 800)}${tt(369, 62, 'how long: 5.0 m', 13, 'm', 500)}${tt(369, 96, 'direction', 13.5, 'm', 800)}${tt(369, 114, '37° above the', 13, 'm', 500)}${tt(369, 131, 'horizontal', 13, 'm', 500)}`)
});

(window.KITS ||= []).push(

/* ===================== PHYS-00.01 ===================== */
{
  code: `PHYS-00.01`, titleEs: `¿Por qué el libro de física finge que no hay aire?`,
  hook: {
    q: `Why does your physics book pretend there's no air?`, isNew: true, context: `School`, art: `bookair`,
    intro: `"Ignore air resistance." You'll read it all year. But you live in air: it moves leaves, stops parachutes and turns umbrellas inside out. So why leave it out?`,
    notice: `Drop a flat sheet of paper, then a crumpled one. Write what's different.`,
    wonder: `Write one question you have about how physics describes the world.`,
    predictQ: `Why would a scientist leave the air out?`,
    options: [`Air has no real effect on moving things`, `A simpler picture still gives good answers`, `Nobody knows how to calculate it`],
    leads: `Models, variables and fair tests`
  },
  notes: {
    subtitle: `Models and variables`,
    idea: `A physics model is a simplified picture of nature. It leaves things out on purpose, and it works only within its limits.`,
    diagram: { art: `modeldot` },
    law: { title: `A fair test has three kinds of variables`, html: tab([`Variable`, `What you do with it`], [[`independent`, `you change it`], [`dependent`, `you measure it`], [`controlled`, `you keep it the same`]]) + sm(`<b>Hypothesis:</b> If I change ___, then ___ will change, because…`.replace(/___/g, `<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>`)) },
    words: [[`model`, `simplified picture that predicts`], [`variable`, `something that can change`], [`hypothesis`, `an idea you can test`], [`limits`, `where a model stops working`]],
    example: {
      q: `A paper helicopter spins as it falls. Plan a fair test: do longer wings make it fall more slowly?`,
      steps: [`Asked for: a plan that tests only the wings.`, `I change the wing length. I measure the time to fall.`, `Rule: change one variable and control the rest.`, `Same paper, height and paper clip. Wings of 4, 6 and 8 cm; 5 drops each.`, `<b>Compare the average time for each wing length.</b>`, `Did anything else change? No. OK.`, `Limit: the result is for calm air. Wind would change it.`]
    },
    watch: `If you change two things at once, you can't know which one made the difference. <span class="tag c">E08</span> A model isn't "wrong" because it's simple. Ask if it predicts well enough. <span class="tag c">E02</span>`,
    say: [`I change ___, and I measure ___.`, `This model works well when…`]
  },
  practice: {
    subtitle: `Models and fair tests`,
    p1: { q: `You want to know if a cold tennis ball bounces as high as a warm one.`, fill: `I change: ___<br>I measure: ___<br>I keep the same: ___ and ___` },
    p2: { q: `A friend rolls a heavy toy car down a steep ramp and a light one down a flat ramp. The heavy car wins. "Heavy cars are faster!" What's wrong with this test?`, hint: `count how many things changed.` },
    p3: { q: `A small weight swings on a string. The times are for 10 full swings (example data).`, table: { head: [`String (cm)`, `Time (s)`], rows: [[`20`, `9.0`], [`40`, `12.7`], [`80`, `18.0`]] }, parts: [`a) What are the independent and the dependent variables?`, `b) Name two things to keep the same. What will happen at 160 cm?`] },
    transfer: { title: `the weather app`, q: `A weather app uses a computer model of the air. It's usually right about tomorrow and often wrong about ten days from now. Is it a bad model? Explain.` }
  },
  exit: {
    q1: { q: `What makes a physics model useful?`, opts: [`It predicts well within its limits`, `It includes every detail`, `It's never wrong`, `It's hard to understand`], because: true },
    q2: { q: `You test how the height of a ramp affects the speed of a toy car. What is the independent variable?`, opts: [`The height of the ramp`, `The speed of the car`, `The mass of the car`, `The kind of floor`] }
  },
  guide: {
    objetivo: `El alumno identifica variables independiente, dependiente y controladas, y explica qué es un modelo físico y cuáles son sus límites.`,
    antes: [`Tener dos hojas de papel iguales: una extendida y otra arrugada.`, `Preguntar qué experimentos ha hecho en la escuela.`, `Tener a la mano un ejemplo de problema de su libro que diga «ignore air resistance».`],
    demo: `Suelta la hoja extendida y la arrugada al mismo tiempo. Pregunta para cuál sirve mejor «no hay aire».`,
    errores: [[`«Un modelo simple está mal.»`, `"Is a map wrong because it doesn't show every tree?"`], [`«Cambio varias cosas para terminar antes.»`, `"If the result changes, how will you know why?"`], [`«Una hipótesis es una adivinanza.»`, `"What's your reason? How could you test it?"`]],
    A: `Tarjetas con variables para acomodar en tres columnas: cambio, mido, dejo igual.`,
    B: `Diseñar un experimento completo con tabla de datos vacía, y proponer cuándo falla el modelo sin aire.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-00.02 en la misma hora.`,
    codes: [[`E08`, `cambiar dos variables a la vez`], [`E02`, `creer que un modelo debe incluir todo`]]
  },
  key: {
    hook: `<b>B</b>. Air does push on things, and engineers can calculate it. But for a ball that falls a few meters, air changes the result very little. The model without air is simpler and still predicts well. For a feather or a parachute, it fails: that's its limit.`,
    p1: `The temperature of the ball; the height of the bounce; for example, the drop height and the floor (or the same ball).`,
    p2: `Two things changed: the mass of the car and the slope of the ramp. You can't tell which one made it faster. Use the same ramp for both cars.`,
    p3: `a) Independent: string length. Dependent: time for 10 swings. b) The weight and how far you pull it back. The time will be longer; about 25 s if the pattern continues (4 times the length, twice the time).`,
    transfer: `Claim: it's a useful model with limits. Evidence: it predicts tomorrow well, but not ten days from now. Reasoning: a model starts from measurements that aren't perfect. Small differences grow with time, so the prediction is good only for a few days.`,
    x1: `<b>A</b>: a model leaves details out on purpose.`,
    x2: `<b>A</b>: it's the one you change. The speed is what you measure.`,
    note: `Los datos de Practice 3 son de ejemplo; coinciden con un péndulo simple, que se estudia en PHYS-08.03.`
  }
},

/* ===================== PHYS-00.02 ===================== */
{
  code: `PHYS-00.02`, titleEs: `Tres amigos miden el mismo teléfono: ¿quién tiene razón?`,
  hook: {
    q: `Three friends measure the same phone and get three different lengths. Who's right?`, isNew: true, context: `Technology`, art: `phones3`,
    intro: `They used the same ruler and the same phone. One wrote 14.6 cm, another wrote 14.7 cm, and the third one wrote 14.72 cm. Nobody made a big mistake.`,
    notice: `Measure your phone twice with a ruler. Write both numbers with their unit.`,
    wonder: `Write one question you have about measuring things.`,
    predictQ: `Who has the right answer?`,
    options: [`The one with the most digits`, `Only one of them, but we can't know who`, `All three could be right`],
    leads: `Measurement, SI units and significant figures`
  },
  notes: {
    subtitle: `Numbers with units`,
    idea: `Every measurement has a number, a unit and some uncertainty. The last digit you write is your best estimate.`,
    diagram: { art: `rulerzoom` },
    law: { title: `SI units and prefixes`, html: tab([`Quantity`, `Unit`, `Prefix`, `Means`], [[`length`, `meter, m`, `kilo, k`, `× 1,000`], [`mass`, `kilogram, kg`, `centi, c`, `÷ 100`], [`time`, `second, s`, `milli, m`, `÷ 1,000`], [`force`, `newton, N`, `micro, μ`, `÷ 10⁶`]]) },
    words: [[`uncertainty`, `how far off you could be`], [`significant figures`, `digits that carry information`], [`precise`, `results close to each other`], [`accurate`, `close to the real value`]],
    example: {
      q: `A desk is 1.20 m long and 0.455 m wide. What is the area of its top?`,
      steps: [`Asked for: area, in m².`, `1.20 m has 3 significant figures; 0.455 m also has 3.`, `Area = length × width`, `1.20 × 0.455 = 0.546`, `<b>0.546 m²</b>`, `m × m gives m². Three figures in, three figures out. OK.`, `It's about half of a square one meter on each side. Makes sense.`]
    },
    watch: `Zeros at the end of a decimal count: 1.20 m has three figures. Zeros at the start don't: 0.045 m has two. <span class="tag c">E01</span> In physics formulas, mass goes in <b>kg</b>, not in g. <span class="tag c">E04</span>`,
    say: [`I'm certain of ___, and I estimate the ___.`, `I round to ___ figures because…`]
  },
  practice: {
    subtitle: `Measuring and rounding`,
    p1: { q: `A phone has a mass of 185 g and is 14.7 cm long. Write both in SI units.`, fill: `185 g ÷ ___ = ___ kg<br>14.7 cm ÷ ___ = ___ m` },
    p2: { q: `A car travels 25.0 m in 1.9 s. Your calculator says 13.15789474 m/s. What should you write?`, hint: `look for the measurement with the fewest significant figures.` },
    p3: { q: `The table is really 1.50 m long. Each student measured it three times (example data).`, table: { head: [`Student`, `Results (m)`], rows: [[`Ana`, `1.52, 1.51, 1.52`], [`Ben`, `1.45, 1.55, 1.50`], [`Cam`, `1.40, 1.41, 1.40`]] }, parts: [`a) Who are the most precise? Whose average is the most accurate?`, `b) What could be wrong with Cam's measuring tape?`] },
    transfer: { title: `a tie at the pool`, q: `Olympic swimmers can tie at 0.01 s. Why not time them to 0.001 s? A top swimmer moves at about 2 m/s, and two lanes of the same pool can differ in length by a few centimeters.`, cols: [[`Distance in 0.001 s`, `At 2 m/s`], [`Compare`, `With the difference in the lanes`], [`Decide`, `Would 0.001 s be fair?`]] }
  },
  exit: {
    q1: { q: `How many significant figures are there in 0.0450 kg?`, opts: [`2`, `3`, `4`, `5`], inline: true, because: true },
    q2: { q: `Which one is the SI unit of mass?`, opts: [`gram`, `pound`, `newton`, `kilogram`], inline: true }
  },
  guide: {
    objetivo: `El alumno registra mediciones con unidades del SI y cifras significativas correctas, y distingue precisión de exactitud.`,
    antes: [`Pedir al alumno que tenga una regla y su teléfono.`, `Repasar prefijos y redondeo (MATH-01).`, `Preguntar qué regla de cifras significativas usa su maestro: algunas escuelas son menos estrictas.`],
    demo: `Mide tu teléfono frente a la cámara y pide al alumno que mida el suyo dos veces.`,
    errores: [[`«Más decimales es más exacto.»`, `"Can your ruler show hundredths of a millimeter?"`], [`«Escribo todo lo que da la calculadora.»`, `"Which digits come from your measurements?"`], [`«185 g entra directo en la fórmula.»`, `"What is the SI unit of mass?"`]],
    A: `Tabla de prefijos a la vista y redondeo solo al final; empezar con dos o tres cifras.`,
    B: `Incertidumbre relativa (±) y qué medición limita la precisión de un resultado.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-00.01 en la misma hora.`,
    codes: [[`E04`, `usar gramos o centímetros en una fórmula`], [`E01`, `contar mal los ceros`], [`E09`, `copiar todos los dígitos de la calculadora`]]
  },
  key: {
    hook: `<b>C</b>. A ruler marked in millimeters gives a sure reading of 14 cm and some millimeters, and the last digit is an estimate. All three results agree within that uncertainty. More digits don't make a number better if the ruler can't show them.`,
    p1: `1,000 and 0.185 kg; 100 and 0.147 m.`,
    p2: `13 m/s. 1.9 s has only two significant figures, so the answer has two.`,
    p3: `a) Ana and Cam are the most precise: their results differ by 0.01 m. Ben's average is the most accurate: 1.50 m. b) Cam always reads about 0.10 m too little. Maybe the tape doesn't start at zero, or a piece of it is missing.`,
    transfer: `Distance in 0.001 s: 2 m/s × 0.001 s = 0.002 m = 2 mm. Compare: a few centimeters is more than 10 times as much. Decide: it wouldn't be fair. The clock would measure the difference between the lanes, not between the swimmers.`,
    x1: `<b>B</b>: 4, 5 and the last 0. The zeros at the start only place the decimal point.`,
    x2: `<b>D</b>: the kilogram, not the gram.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-00.03 ===================== */
{
  code: `PHYS-00.03`, titleEs: `Cruzas a México y el letrero dice 100: ¿qué tan rápido es?`,
  hook: {
    q: `You cross into Mexico and the speed sign says 100. How fast is that in your car?`, isNew: true, context: `Travel`, art: `sign100`,
    intro: `Your car is from Texas, so its speedometer shows miles per hour. A few minutes after the border, a sign says 100. Nobody around you seems to be racing.`,
    notice: `Look at a speedometer, or a picture of one. Write which units you see on it.`,
    wonder: `Write one question you have about units in other countries.`,
    predictQ: `In miles per hour, the 100 on that sign is…`,
    options: [`about 62 mph`, `100 mph`, `about 160 mph`],
    leads: `Unit conversions`
  },
  notes: {
    subtitle: `One speed, three units`,
    idea: `To convert, multiply by a fraction that equals 1. The unit you don't want cancels, and the quantity doesn't change.`,
    diagram: { art: `scales3` },
    law: { title: `Conversions you'll use all year`, html: sm(`<b>1 mi = 1,609 m</b> · <b>1 km = 1,000 m</b> · <b>1 h = 3,600 s</b>`) + `<p style="font-size:13px;margin-top:8px"><b>Shortcuts</b></p>` + LAW(`km/h ÷ 3.6 = m/s`, 15.5) + LAW(`mph × 0.447 = m/s`, 15.5) + sm(`A bigger unit gives a smaller number: 26.8 m/s and 60 mph are the same speed.`) },
    words: [[`conversion factor`, `a fraction equal to 1`], [`cancel`, `remove from top and bottom`], [`mph`, `miles per hour`], [`speed limit`, `the fastest you're allowed to go`]],
    example: {
      q: `A car goes 60.0 mph on the highway. How fast is that in meters per second?`,
      steps: [`Asked for: speed, in m/s.`, `60.0 mi/h; 1 mi = 1,609 m; 1 h = 3,600 s.`, `Put miles on the bottom and hours on the top, so they cancel.`, `60.0 ${fr(`mi`, `h`)} × ${fr(`1,609 m`, `1 mi`)} × ${fr(`1 h`, `3,600 s`)} = 96,540 ÷ 3,600`, `<b>26.8 m/s</b>`, `The number got smaller, and m/s is a bigger unit. OK.`, `In one second, the car goes almost the length of a basketball court.`]
    },
    watch: `Never put mph or km/h in a formula with meters and seconds. <span class="tag c">E04</span> km/h <b>÷</b> 3.6, not × 3.6. <span class="tag c">E03</span> If the units don't cancel, turn the fraction upside down. <span class="tag c">E06</span>`,
    say: [`I put ___ on the bottom so it cancels.`, `The number should get bigger / smaller because…`]
  },
  practice: {
    subtitle: `Changing units`,
    p1: { q: `Change 72 km/h to m/s.`, fill: `1 km = ___ m; 1 h = ___ s<br>72 × ___ ÷ ___<br>= ___ m/s` },
    p2: { q: `A driver looks down at a phone for 2.0 s while the car goes 45 mph. How many meters does the car travel in that time?`, hint: `change mph to m/s before you multiply by the time.` },
    p3: { q: `Who wins? Put every speed in m/s.`, table: { head: [`Mover`, `Speed`], rows: [[`cheetah`, `70. mph`], [`fastest human`, `44.7 km/h`], [`fastball`, `95 mph`], [`high-speed train`, `300. km/h`]] }, parts: [`a) Convert the four speeds.`, `b) Rank them from slowest to fastest.`] },
    transfer: { title: `the jet that ran out of fuel`, q: `In 1983, a Canadian jet ran out of fuel in the air and glided to a safe landing. It needed 22,300 kg of fuel. The crew had 12,600 L and multiplied by 1.77. But 1.77 gives <b>pounds</b>, not kilograms (1 lb = 0.454 kg).`, cols: [[`What they thought`, `Liters × 1.77`], [`What they had`, `In kilograms`], [`The lesson`, `How do you avoid this?`]] }
  },
  exit: {
    q1: { q: `90 km/h is the same as…`, opts: [`324 m/s`, `90 m/s`, `25 m/s`, `40 m/s`], inline: true, because: true },
    q2: { q: `Which fraction turns miles into meters?`, opts: [fr(`1 mi`, `1,609 m`), fr(`1,609 m`, `1 mi`), fr(`3,600 s`, `1 h`), fr(`1,609 mi`, `1 m`)], inline: true }
  },
  guide: {
    objetivo: `El alumno convierte unidades con factores de conversión, en especial mph y km/h a m/s, y comprueba si el resultado es razonable.`,
    antes: [`Repasar multiplicación de fracciones y análisis dimensional (MATH-02.02).`, `Tener la foto de un velocímetro con mph y km/h.`, `Tener las dos conversiones rápidas en pantalla: ÷ 3.6 y × 0.447.`],
    demo: `Muestra el letrero y el velocímetro. Pide una respuesta rápida, sin calculadora.`,
    errores: [[`«100 es 100.»`, `"Is a kilometer longer or shorter than a mile?"`], [`«De km/h a m/s se multiplica por 3.6.»`, `"How many meters does a slow car go in one second?"`], [`«Pongo mph directo en la fórmula.»`, `"What unit does the distance come out in?"`]],
    A: `Una unidad a la vez, con las unidades tachadas a color. Velocidades conocidas: escuela, avenida, carretera.`,
    B: `Conversión en un solo renglón y conversiones con potencias, como cm² a m².`,
    codes: [[`E04`, `usar mph o km/h sin convertir`], [`E03`, `multiplicar en lugar de dividir`], [`E06`, `poner el factor al revés`]]
  },
  key: {
    hook: `<b>A</b>. In Mexico, speed signs are in kilometers per hour. A kilometer is shorter than a mile (1 mi = 1.609 km), so 100 km/h ÷ 1.609 = 62 mph: a normal highway speed.`,
    p1: `1,000 m; 3,600 s; 72 × 1,000 ÷ 3,600; 20 m/s.`,
    p2: `45 × 0.447 = 20.1 m/s; 20.1 × 2.0 = 40 m. That's about nine car lengths without looking.`,
    p3: `a) Cheetah 31 m/s; human 12.4 m/s; fastball 42 m/s; train 83.3 m/s. b) Human, cheetah, fastball, train.`,
    transfer: `What they thought: 12,600 × 1.77 = 22,300, and they read it as kilograms. What they had: 22,300 lb × 0.454 = 10,100 kg, less than half of what they needed. The lesson: write the unit next to every number and check that units cancel.`,
    x1: `<b>C</b>: 90 ÷ 3.6 = 25 m/s.`,
    x2: `<b>B</b>: miles go on the bottom so they cancel.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Es el vuelo 143 de Air Canada; nadie murió. El hook del temario (Mars Climate Orbiter) ya se usa en química, CHEM-00.04.`
  }
},

/* ===================== PHYS-00.04 ===================== */
{
  code: `PHYS-00.04`, titleEs: `Una pizza del doble de ancho, ¿cuánta pizza más es?`,
  hook: {
    q: `If a pizza is twice as wide, how much more pizza do you get?`, isNew: true, context: `Food & drinks`, art: `pizzas`,
    intro: `The menu has an 8-inch pizza and a 16-inch pizza with the same crust and the same thickness. The big one costs a lot more. Is it a good deal or a trick?`,
    notice: `Look at the two pizzas. Guess how many small ones would cover the big one.`,
    wonder: `Write one question you have about sizes and prices.`,
    predictQ: `The big pizza has…`,
    options: [`twice as much pizza`, `three times as much pizza`, `four times as much pizza`],
    leads: `Graphs and relationships`
  },
  notes: {
    subtitle: `Reading relationships`,
    idea: `The shape of a graph shows how two quantities are related. On a straight line, the slope tells how fast one changes with the other.`,
    diagram: { art: `graphs3` },
    law: { title: `What happens if x doubles?`, html: tab([`Relationship`, `Then y…`, `Example`], [[`linear, y = kx`, `doubles`, `pay and hours`], [`quadratic, y = kx²`, `is 4 times as big`, `area and width`], [`inverse, y = k/x`, `is cut in half`, `time and speed`]]) + sm(`<b>slope = Δy ÷ Δx</b>, always with its unit`) },
    words: [[`slope`, `how steep a line is`], [`proportional`, `both double together`], [`Δ (delta)`, `"change in": final − initial`], [`quadratic`, `depends on the square`]],
    example: {
      q: `A graph of distance (m) against time (s) is a line through (2, 10) and (6, 30). Find the slope. What does it mean?`,
      steps: [`Asked for: slope, with its unit and its meaning.`, `Two points: (2 s, 10 m) and (6 s, 30 m).`, `slope = Δy ÷ Δx`, `(30 − 10) m ÷ (6 − 2) s = 20 m ÷ 4 s`, `<b>5 m/s</b>`, `Unit: vertical axis ÷ horizontal axis = m/s. OK.`, `Meters per second is a speed: the slope is how fast it moves.`]
    },
    watch: `A slope without a unit is only half an answer. <span class="tag c">E07</span> "Both go up" doesn't mean proportional: the line has to be straight <b>and</b> go through zero. <span class="tag c">E02</span>`,
    say: [`When ___ doubles, ___ …`, `The slope means that every…`]
  },
  practice: {
    subtitle: `What does the graph say?`,
    p1: { q: `A graph of force (N) against stretch (cm) for a spring is a line through (0, 0) and (4, 20).`, fill: `Δy = ___ N; Δx = ___ cm<br>slope = ___ ÷ ___ = ___<br>unit of the slope: ___` },
    p2: { q: `A 120 km trip takes 2 h at 60 km/h. How long does it take at 30 km/h? What kind of relationship do speed and time have?`, hint: `the distance is always 120 km.` },
    p3: { q: `A ball falls from a very tall tower. There's no air in this model.`, table: { head: [`Time (s)`, `Distance (m)`], rows: [[`0`, `0`], [`1.0`, `4.9`], [`2.0`, `19.6`], [`3.0`, `44.1`]] }, parts: [`a) From 1.0 s to 2.0 s, the time doubles. What happens to the distance?`, `b) What kind of relationship is it? Predict the distance at 4.0 s.`] },
    transfer: { title: `the better deal`, q: `The 8-inch pizza costs $8 and the 16-inch pizza costs $20. They have the same thickness. Which one gives you more pizza for each dollar? (Area = πr²)` }
  },
  exit: {
    q1: { q: `The graph is a straight line through zero. When x is 3 times as big, y is…`, opts: [`9 times as big`, `one third as big`, `3 times as big`, `the same`], inline: true, because: true },
    q2: { q: `A graph has speed in m/s on the vertical axis and time in s on the horizontal axis. The unit of its slope is…`, opts: [`m`, `m/s`, `s`, `m/s²`], inline: true }
  },
  guide: {
    objetivo: `El alumno reconoce en una gráfica o tabla las relaciones lineal, cuadrática e inversa, y calcula una pendiente con sus unidades.`,
    antes: [`Repasar pendiente y plano cartesiano (MATH-04, MATH-05).`, `Tener papel cuadriculado o una graficadora en línea.`, `Dibujar aparte un cuadrado y otro del doble de lado: ayuda a ver el factor de 4.`],
    demo: `Muestra las dos pizzas. Pide que estime cuántas chicas cubren a la grande antes de calcular.`,
    errores: [[`«El doble de ancho es el doble de pizza.»`, `"Is it twice as wide in only one direction?"`], [`«Si las dos suben, son proporcionales.»`, `"Does the line go through zero?"`], [`«La pendiente es 5 y ya.»`, `"5 what?"`]],
    A: `Tablas con números enteros: duplicar x y ver qué pasa con y, antes de nombrar la relación.`,
    B: `Linealizar: graficar distancia contra t² y explicar qué representa la pendiente.`,
    codes: [[`E07`, `pendiente sin unidades o ejes al revés`], [`E02`, `creer que toda relación creciente es proporcional`], [`E03`, `restar en distinto orden en Δy y Δx`]]
  },
  key: {
    hook: `<b>C</b>. The big pizza is twice as wide and also twice as tall on the table: 2 × 2 = 4. The area depends on the square of the width, so it's a quadratic relationship.`,
    p1: `20; 4; 20 ÷ 4 = 5; N/cm.`,
    p2: `4 h. It's an inverse relationship: half the speed, twice the time.`,
    p3: `a) It becomes 4 times as big: 4 × 4.9 = 19.6 m. b) Quadratic. At 4.0 s: 16 × 4.9 = 78.4 m.`,
    transfer: `Claim: the 16-inch pizza is the better deal. Evidence: π × 4² = 50.3 in² for $8 is 6.3 in² per dollar; π × 8² = 201 in² for $20 is 10 in² per dollar. Reasoning: twice the width gives 4 times the area, but the price is only 2.5 times as high.`,
    x1: `<b>C</b>: a line through zero means that both change by the same factor.`,
    x2: `<b>D</b>: (m/s) ÷ s = m/s². That unit is for acceleration.`
  }
},

/* ===================== PHYS-00.05 ===================== */
{
  code: `PHYS-00.05`, titleEs: `¿Cómo medir la altura de tu escuela sin subir?`,
  hook: {
    q: `How could you measure the height of your school without leaving the ground?`, isNew: true, context: `School`, art: `schoolh`,
    intro: `No ladder, no drone and no asking the principal. You stand in the parking lot and look up at the roof. People measured pyramids and mountains this way long before drones.`,
    notice: `Look at something tall near you. Do you look up more when you're close or far away?`,
    wonder: `Write one question you have about measuring things you can't reach.`,
    predictQ: `What would you need?`,
    options: [`Nothing works: someone has to climb`, `A distance on the ground and an angle`, `The weight of the building`],
    leads: `Scalars, vectors and trigonometry`
  },
  notes: {
    subtitle: `Arrows and right triangles`,
    idea: `A scalar has only a size. A vector has a size and a direction, so we draw it as an arrow.`,
    diagram: { art: `triangle` },
    law: { title: `Right triangles: SOH-CAH-TOA`, html: LAW(`sin θ = ${fr(`opposite`, `hypotenuse`)}`, 14.5) + LAW(`cos θ = ${fr(`adjacent`, `hypotenuse`)}`, 14.5) + LAW(`tan θ = ${fr(`opposite`, `adjacent`)}`, 14.5) + sm(`<b>Pythagoras:</b> a² + b² = c², where c is the hypotenuse.`) },
    words: [[`scalar`, `mass, time, speed, distance`], [`vector`, `force, velocity, displacement`], [`magnitude`, `the size of a vector`], [`hypotenuse`, `the longest side, across from 90°`]],
    example: {
      q: `You stand 20.0 m from your school. You look up 31° to see the top. Your eyes are 1.6 m above the ground. How tall is it?`,
      steps: [`Asked for: height of the building.`, `Adjacent: 20.0 m; angle: 31°; eye level: 1.6 m.`, `I know the adjacent side and want the opposite one: tan.`, `opposite = 20.0 × tan 31° = 20.0 × 0.601 = 12.0 m`, `12.0 + 1.6 = <b>13.6 m</b>`, `31° is less than 45°, so it has to be less than 20 m. OK.`, `That's like a three-story building. Makes sense.`]
    },
    watch: `Check that your calculator is in <b>degrees</b>: sin 30° must give 0.5. <span class="tag c">E03</span> "Opposite" and "adjacent" depend on which angle you use. <span class="tag c">E06</span> A vector without a direction isn't complete. <span class="tag c">E05</span>`,
    say: [`I know the ___ side and I want the ___ side, so I use…`, `This is a vector because…`]
  },
  practice: {
    subtitle: `Triangles and arrows`,
    p1: { q: `A right triangle has legs of 6.0 m and 8.0 m. θ is across from the 6.0 m side.`, fill: `c² = ___ + ___ = ___<br>c = ___ m<br>tan θ = ___ ÷ ___<br>θ = ___°` },
    p2: { q: `A skate ramp is 3.0 m long and makes an angle of 25° with the ground. How high is its top?`, hint: `the ramp is the hypotenuse. Which side do you want?` },
    p3: { q: `Scalar or vector?`, table: { head: [`Quantity`, hw(`Scalar or vector?`, 170), hw(`How do you know?`, 280)], rows: [[`30 mph north`, ``, ``], [`25 °C`, ``, ``], [`5 N down`, ``, ``], [`12 s`, ``, ``]] }, parts: [] },
    transfer: { title: `the ladder rule`, q: `A safety rule says: for every 4 ft of ladder, put its foot 1 ft away from the wall. Solve it on paper, not on a ladder.`, cols: [[`Draw it`, `Wall, floor and ladder, with 4 and 1`], [`The angle`, `Between the ladder and the floor`], [`Why this angle?`, `What if it's too flat or too steep?`]] }
  },
  exit: {
    q1: { q: `Which one is a vector?`, opts: [`mass`, `temperature`, `force`, `time`], inline: true, because: true },
    q2: { q: `The hypotenuse is 8.0 m and the angle is 30°. The opposite side is…`, opts: [`4.0 m`, `16 m`, `6.9 m`, `4.6 m`], inline: true }
  },
  guide: {
    objetivo: `El alumno distingue escalares de vectores y usa seno, coseno, tangente y Pitágoras para hallar lados y ángulos.`,
    antes: [`Pedir al alumno que tenga su calculadora y comprobar que esté en grados.`, `Repasar triángulos rectángulos (MATH-06, MATH-07).`, `Opcional: una aplicación de nivel en el teléfono, para medir ángulos.`],
    demo: `Muestra el dibujo. Pregunta qué cambia en la mirada si el alumno se aleja del edificio.`,
    errores: [[`«Hace falta subir.»`, `"What changes in your view when you step back?"`], [`«El cateto opuesto siempre es el vertical.»`, `"Opposite to which angle?"`], [`«Rapidez y velocidad son lo mismo.»`, `"Which one tells you where to go?"`]],
    A: `Marcar primero el ángulo y rotular los tres lados con O, A, H, antes de elegir la función.`,
    B: `Problemas de dos pasos (dos ángulos desde dos distancias) y ángulos con función inversa.`,
    codes: [[`E03`, `calculadora en radianes`], [`E06`, `elegir la función equivocada`], [`E05`, `no dar la dirección del vector`]]
  },
  key: {
    hook: `<b>B</b>. If you know how far away you are and how much you have to look up, you know one side and one angle of a right triangle. Trigonometry gives you the height.`,
    p1: `36 + 64 = 100; 10. m; 6.0 ÷ 8.0, θ = 37°.`,
    p2: `opposite = 3.0 × sin 25° = 1.3 m.`,
    p3: `30 mph north: vector, it has a size and a direction. 25 °C: scalar, only a size. 5 N down: vector. 12 s: scalar; time has no direction in space.`,
    transfer: `Draw it: the ladder is the hypotenuse (4) and the floor is the adjacent side (1). The angle: cos θ = 1 ÷ 4, so θ = 76° (75.5°). Why: too flat, and its foot can slip out; too steep, and it can tip backward.`,
    x1: `<b>C</b>: a force has a size and a direction.`,
    x2: `<b>A</b>: 8.0 × sin 30° = 4.0 m.`,
    note: `En este transfer se califica un punto por columna correcta y uno por el dibujo rotulado.`
  }
}
);
}
