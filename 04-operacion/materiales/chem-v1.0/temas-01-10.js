/* Forth: contenido de los kits v1.0 de química, temas CHEM-00.01 a CHEM-01.05.
   Fuente de temas, objetivos y sesiones: 04-operacion/pedagogia/temarios/02-chemistry.md (v1.0 borrador).
   Textos del alumno en inglés; guía y clave en español (la clave da las respuestas en inglés).
   Contenido con HTML sencillo de confianza (lo escribe el equipo). «___» se dibuja como espacio para escribir. */
window.KITS = [

/* ===================== CHEM-00.01 ===================== */
{
  id: `CHEM-00-01`, code: `CHEM-00.01`, unit: `CHEM-00 · Foundations of Chemistry`, sessions: 0.5,
  title: `What is chemistry? Lab safety and the scientific method`,
  titleEs: `Prueba justa: sal o azúcar sobre el hielo`,
  objective: `I can identify variables in an experiment and explain basic lab safety rules.`,
  ngss: `Prácticas de ciencia e ingeniería (SEP)`, prereq: `MATH-01, MATH-02`,
  hook: {
    q: `Which melts ice faster: salt or sugar?`, isNew: true, context: `Everyday`, art: `ice3`,
    intro: `On icy roads in winter, trucks spread salt, not sugar. Is salt really better, or just cheaper? An experiment can tell us, but only if it's a fair test.`,
    notice: `Watch three ice cubes: one with salt, one with sugar, one with nothing. Write two things you notice.`,
    wonder: `Write one question about ice that you could test with an experiment.`,
    predictQ: `Which ice cube will melt fastest?`,
    options: [`The one with salt`, `The one with sugar`, `They all melt at the same rate`],
    leads: `Variables, fair tests, hypotheses`
  },
  notes: {
    subtitle: `The scientific method and fair tests`,
    idea: `Science answers questions with fair tests: change one thing, measure another, and keep everything else the same.`,
    diagram: { art: `ice3`, mh: 150, below: `<b>Change:</b> what's added · <b>Measure:</b> time to melt · <b>Same:</b> ice size, amount, room` },
    law: { title: `The scientific method`, html: `<div class="tree"><div><span class="tag">Observe</span>→<span class="tag">Ask</span>→<span class="tag">Hypothesize</span></div><div><span class="tag">Experiment</span>→<span class="tag">Analyze</span>→<span class="tag">Conclude</span></div></div><p style="margin-top:8px;font-size:13.5px">Hypothesis frame: <b>If</b> I change…, <b>then</b>… will happen, <b>because</b>…</p>` },
    words: [[`independent variable`, `what you change on purpose`], [`dependent variable`, `what you measure`], [`controlled variables`, `what you keep the same`], [`control`, `the trial with no change, for comparing`], [`hypothesis`, `a testable prediction`]],
    example: {
      q: `A student tests whether water temperature changes how fast a sugar cube dissolves: 100 mL of water at 20, 40 and 60 °C, the same kind of cube, stirred the same way. Identify the variables.`,
      steps: [`Asked for: independent, dependent and controlled variables.`, `Changes: temperature. Records: time to dissolve.`, `Independent = changed on purpose; dependent = measured.`, `Independent: water temperature. Dependent: dissolving time.`, `Controlled: 100 mL of water, same cube, same stirring.`, `Only one thing changes between trials: a fair test.`, `Repeat each temperature at least three times to trust the result.`]
    },
    watch: `The dependent variable is what you <b>measure</b>, not what you change. <span class="tag c">E05</span> "Salt is better" isn't testable yet; "If I add 1 g of salt, the ice melts faster than with 1 g of sugar" is.`,
    box2: { kind: `hint`, title: `Lab safety: the big five`, html: `<ul class="ul" style="font-size:13px;gap:1px"><li>Goggles on with heat or chemicals.</li><li>Never eat, drink or taste in the lab.</li><li>Tie back long hair.</li><li>Know where the eyewash and extinguisher are.</li><li>Report spills and injuries right away.</li></ul>` }
  },
  practice: {
    subtitle: `Variables and fair tests`,
    p1: { q: `Maya tests if the amount of salt changes how fast ice melts. She adds 0 g, 1 g and 2 g of salt to identical ice cubes in the same room.`, fill: `Independent variable: ___ ___<br>Dependent variable: ___ ___<br>One controlled variable: ___ ___` },
    p2: { q: `Write a testable hypothesis for Maya's experiment using "If… then… because…".`, hint: `your "if" is the variable you change; your "then" is what you'll measure.` },
    p3: { q: `Maya's results:`, tag: `Data`, table: { head: [`Salt (g)`, `Time to melt (min)`], rows: [[`0`, `24`], [`1`, `15`], [`2`, `11`], [`3`, `9`]] }, parts: [`a) Describe the pattern in one sentence.`, `b) Which trial is the control? Why is it useful?`] },
    transfer: { title: `test an ad`, q: `A company says its sports drink "makes you run faster." Design a fair test to check the claim.`, cols: [[`I would change…`, `The independent variable`], [`I would measure…`, `The dependent variable`], [`I would keep the same…`, `At least three controlled variables`]] }
  },
  exit: {
    q1: { q: `A student tests whether plant food helps beans grow taller. What is the dependent variable?`, opts: [`The amount of plant food`, `The height of the plants`, `The type of bean`, `The amount of water`], because: true },
    q2: { q: `Which is the safest way to heat a liquid in a test tube?`, opts: [`Point it at yourself to watch closely`, `Point it away from everyone and wear goggles`, `Cover the top with your thumb`, `Heat it as fast as possible`] }
  },
  guide: {
    objetivo: `El alumno identifica variables independiente, dependiente y controladas, redacta una hipótesis comprobable y explica reglas básicas de seguridad en el laboratorio.`,
    antes: [`Tema de 0.5 sesión: planear la hora junto con CHEM-00.02 (medición).`, `Demostración: tres cubos de hielo iguales en platos iguales, uno con una cucharadita de sal, otro con una de azúcar y otro sin nada; o un video corto.`, `Revisar si la escuela del alumno pide un formato propio de <i>lab report</i>.`],
    demo: `Muestra los tres platos (o el video) y pide que observe un minuto sin explicar nada.`,
    errores: [[`«La variable dependiente es la que cambio.»`, `"Which one did you choose, and which one did you have to measure?"`], [`«Una hipótesis es cualquier suposición.»`, `"How could we test that? What would we measure?"`], [`«Si sale una vez, ya está demostrado.»`, `"Would you trust one try? What if one ice cube was smaller?"`]],
    A: `Identificar variables con muchos ejemplos cotidianos antes de la práctica; Practice 1 juntos; hipótesis con el marco If… then… because….`,
    B: `Pasar pronto a la Practice 3 y al transfer; discutir repeticiones, tamaño de muestra y por qué hace falta un control (pilar 5).`,
    nota: `Tema de 0.5 sesión: los bloques se reparten con CHEM-00.02 en la misma hora.`,
    codes: [[`E05`, `confundir variable independiente y dependiente`], [`E02`, `hipótesis no comprobable`], [`E08`, `olvidar las variables controladas`]]
  },
  key: {
    hook: `<b>A</b>. In a fair test, salt melts ice faster. A gram of salt breaks into many more dissolved particles than a gram of sugar, and more dissolved particles lower the freezing point more. (Full explanation comes in CHEM-11; here the point is the fair test.)`,
    p1: `Independent: amount of salt. Dependent: time for the ice to melt (or how much melts in a set time). Controlled: ice cube size, room temperature, type of salt, plate.`,
    p2: `Model: "If I add more salt to the ice, then it will melt faster, because salt lowers the freezing point of water." Accept any testable If-then with a reason.`,
    p3: `a) More salt makes the ice melt faster, but each extra gram helps less. b) 0 g is the control: it shows how fast ice melts with nothing added, so we can compare.`,
    transfer: `Change: the drink (sports drink vs. water that looks the same). Measure: time to run the same distance. Keep the same: runners, distance, track, time of day, warm-up. Repeat with many runners; ideally they don't know which drink they had.`,
    x1: `<b>B</b>, the height of the plants: it's what the student measures.`,
    x2: `<b>B</b>. Point the test tube away from everyone and wear goggles.`,
    note: `Los datos de la Practice 3 son de ejemplo.`
  }
},

/* ===================== CHEM-00.02 ===================== */
{
  id: `CHEM-00-02`, code: `CHEM-00.02`, unit: `CHEM-00 · Foundations of Chemistry`, sessions: 1,
  title: `Measurement and SI units`,
  titleEs: `Medir bien: la cuchara de cocina contra la jeringa`,
  objective: `I can measure with the right instrument and record the correct number of digits.`,
  ngss: `Prácticas de ciencia e ingeniería (SEP)`, prereq: `MATH-01, MATH-02`,
  hook: {
    q: `Why do doctors say not to measure kids' medicine with a kitchen spoon?`, isNew: true, context: `Health`, art: `spoons`,
    intro: `Medicine bottles give the dose in milliliters (mL). Many families grab a spoon from the drawer instead. Does the tool really matter?`,
    notice: `Compare kitchen spoons and a dosing syringe (or the picture). Write two differences.`,
    wonder: `Write one question you have about measuring liquids.`,
    predictQ: `If ten families each use their own kitchen teaspoon, they will measure…`,
    options: [`Exactly the same amount`, `Different amounts: some too much, some too little`, `The same, as long as they fill it to the top`],
    leads: `Instruments, SI units, reading a scale`
  },
  notes: {
    subtitle: `Measuring and recording data`,
    idea: `Every measurement has a number and a unit. Read the scale, then estimate one more digit between the smallest marks.`,
    diagram: { art: `cylinder` },
    law: { title: `SI units you'll use`, html: `<p style="margin-top:6px;font-size:13.5px"><b>Mass:</b> kilogram (kg); in the lab, grams<br><b>Length:</b> meter (m) · <b>Time:</b> second (s)<br><b>Temperature:</b> kelvin (K); in the lab, °C<br><b>Volume:</b> 1 L = 1000 mL · 1 mL = 1 cm³</p>` },
    words: [[`meniscus`, `the curve at the top of a liquid in a tube`], [`graduated cylinder`, `a tall tube with volume marks`], [`balance`, `measures mass`], [`estimated digit`, `the last digit, judged between two marks`]],
    example: {
      q: `A thermometer has marks every 1 °C. The liquid stops between 21 °C and 22 °C, a little less than halfway. Record the temperature.`,
      steps: [`Asked for: the temperature, with the right digits.`, `Marks every 1 °C; between 21 and 22, a bit under halfway.`, `Record every certain digit plus one estimated digit.`, `Certain: 21. Estimated tenths: about 0.4.`, `<b>21.4 °C</b>`, `Marks every 1 °C → estimate tenths: one decimal place.`, `21.3 or 21.5 are also fair. "21 °C" loses information; "21.43 °C" claims more than the thermometer shows.`]
    },
    watch: `Read at eye level, at the <b>bottom</b> of the meniscus. Always write the unit: "43.6" alone means nothing. <span class="tag c">E04</span> Keep one estimated digit, no more. <span class="tag c">E09</span>`,
    box2: { kind: `hint`, title: `Pick the right tool`, html: `<p style="font-size:13.5px"><b>Liquid volume:</b> graduated cylinder<br><b>Mass:</b> balance · <b>Temperature:</b> thermometer<br><b>Beakers</b> hold and mix; their marks are only approximate.</p>` }
  },
  practice: {
    subtitle: `Reading scales and choosing instruments`,
    p1: { q: `A graduated cylinder has marks every 1 mL. The bottom of the meniscus is between 36 and 37 mL, about two tenths above 36.`, fill: `Certain digits: ___ mL · Estimated digit: ___<br>Reading: ___ mL` },
    p2: { q: `Choose the best instrument for each job: (a) 25.0 mL of water for a reaction (b) the mass of a penny (c) the temperature of ice water.`, hint: `beakers are for mixing, not for measuring.` },
    p3: { q: `Three students read the same cylinder (marks every 1 mL):`, tag: `Data`, table: { head: [`Student`, `Reading`], rows: [[`A`, `42 mL`], [`B`, `42.5 mL`], [`C`, `42.57 mL`]] }, parts: [`a) Which reading is recorded correctly?`, `b) What is wrong with the other two?`] },
    transfer: { title: `kitchen vs. lab`, q: `A cookie recipe says "250 g of flour." Your family only has measuring cups. Explain why weighing the flour is more reliable than using a cup.` }
  },
  exit: {
    q1: { q: `A ruler has marks every 0.1 cm. Which length is recorded correctly?`, opts: [`4 cm`, `4.3 cm`, `4.35 cm`, `4.352 cm`], inline: true, because: true },
    q2: { q: `Which instrument should you use to measure 15.0 mL of a liquid?`, opts: [`Beaker`, `Graduated cylinder`, `Balance`, `Test tube`], inline: true }
  },
  guide: {
    objetivo: `El alumno elige el instrumento adecuado, lee la escala con un dígito estimado y registra cada medida con su unidad SI.`,
    antes: [`Tener fotos o un video de una probeta y un termómetro con la escala visible.`, `Opcional: pedir al alumno una cuchara de cocina y una jeringa dosificadora vacía.`, `Preguntar qué probetas usa su escuela (10, 50 o 100 mL) y ajustar los ejemplos.`],
    demo: `Muestra las cucharas y la jeringa (o pide que compare las suyas) y lee la pregunta.`,
    errores: [[`«Más decimales siempre es más exacto.»`, `"Can this cylinder really tell 0.01 mL apart?"`], [`«Se lee la parte de arriba de la curva.»`, `"Where is most of the liquid? Look at the bottom of the curve."`], [`«El vaso de precipitados sirve para medir.»`, `"Why do you think the marks on a beaker are only approximate?"`]],
    A: `Muchas lecturas de escala con imágenes antes de los números; insistir en escribir la unidad (E04).`,
    B: `Comparar la precisión de instrumentos (probeta frente a bureta) y enlazar con cifras significativas (CHEM-00.03).`,
    codes: [[`E04`, `medida sin unidad`], [`E09`, `dígito estimado omitido o de más`], [`E06`, `instrumento equivocado`]]
  },
  key: {
    hook: `<b>B</b>. Kitchen spoons come in many sizes, so the dose changes from home to home. A syringe marked in mL is the right instrument: it measures the same amount every time.`,
    p1: `Certain digits: 36 mL. Estimated digit: 0.2. Reading: 36.2 mL.`,
    p2: `(a) Graduated cylinder. (b) Balance. (c) Thermometer.`,
    p3: `a) B, 42.5 mL: one estimated digit. b) A drops the estimated digit (loses information); C has two uncertain digits (claims more precision than the cylinder has).`,
    transfer: `Claim: weighing is more reliable. Evidence: flour can be packed down or fluffy, so a cup can hold very different masses; a scale measures mass directly. Reasoning: the recipe gives a mass, and the volume of a powder doesn't fix its mass.`,
    x1: `<b>C</b>, 4.35 cm: marks every 0.1 cm, so estimate the hundredths.`,
    x2: `<b>B</b>, graduated cylinder.`
  }
},

/* ===================== CHEM-00.03 ===================== */
{
  id: `CHEM-00-03`, code: `CHEM-00.03`, unit: `CHEM-00 · Foundations of Chemistry`, sessions: 1,
  title: `Significant figures and scientific notation in chemistry`,
  titleEs: `¿Copio todos los dígitos de la calculadora?`,
  objective: `I can report calculated answers with the correct significant figures.`,
  ngss: `Prácticas de ciencia e ingeniería (SEP)`, prereq: `MATH-01.01, MATH-01.02`,
  hook: {
    q: `Your calculator says 2.7058823529. Should you copy every digit?`, isNew: true, context: `Technology`, art: `calc`,
    intro: `A student measures a metal block: 46 g and 17 cm³. The calculator divides and shows ten digits. More digits look more exact… but are they true?`,
    notice: `Look at the measurements and the calculator screen. Write two things you notice.`,
    wonder: `Write one question you have about how many digits to keep.`,
    predictQ: `How should the student report the density?`,
    options: [`2.7058823529 g/cm³: copy every digit`, `2.7 g/cm³: round to match the measurements`, `3 g/cm³: always round to a whole number`],
    leads: `Significant figures, rounding rules`
  },
  notes: {
    subtitle: `Significant figures and scientific notation`,
    idea: `A calculation can't be more precise than the measurements that went into it. Significant figures show which digits were really measured.`,
    diagram: { html: `<div class="digits" aria-label="0.004050: the first three zeros are placeholders; 4, 0, 5, 0 are significant"><span class="n">0</span><span class="p">.</span><span class="n">0</span><span class="n">0</span><span class="s">4</span><span class="s">0</span><span class="s">5</span><span class="s">0</span></div><p class="small" style="text-align:center"><b style="color:#7d8f85">Dashed:</b> placeholders, not significant · <b style="color:var(--forest)">Dark:</b> 4 significant figures<br>0.004050 = 4.050 × 10⁻³</p>` },
    law: { title: `The rules`, html: `<ol class="ul" style="font-size:13.5px"><li>Nonzero digits always count.</li><li>Zeros between digits count (405).</li><li>Leading zeros never count (0.004).</li><li>Trailing zeros count only with a decimal point (4.050, 400.).</li></ol><p style="margin-top:6px;font-size:13.5px"><b>× and ÷:</b> keep the fewest sig figs.<br><b>+ and −:</b> keep the fewest decimal places.</p>` },
    words: [[`significant figures`, `the digits that carry real information ("sig figs")`], [`placeholder`, `a zero that only shows where the decimal point is`], [`scientific notation`, `a × 10ⁿ, with a between 1 and 10`], [`exact number`, `counted or defined (12 eggs, 1 m = 100 cm): unlimited sig figs`]],
    example: {
      q: `25.0 mL of water has a mass of 24.91 g. Find the density in g/mL and write it in scientific notation.`,
      steps: [`Asked for: density with the correct sig figs.`, `m = 24.91 g (4 sig figs); V = 25.0 mL (3 sig figs).`, `ρ = m / V. Division: keep the fewest sig figs, so 3.`, `24.91 ÷ 25.0 = 0.9964 → rounded to 3 sig figs: <b>0.996 g/mL</b>`, `0.996 g/mL = 9.96 × 10⁻¹ g/mL`, `Water is about 1.00 g/mL, so it makes sense. Three sig figs, as planned.`, `Count sig figs before calculating, and round only once, at the end.`]
    },
    watch: `0.0052 has only 2 sig figs: leading zeros are placeholders. Don't round in the middle of a problem. On a calculator, 3.2 × 10⁻⁴ is typed as 3.2 EE (−)4, not 3.2 × 10 EE (−)4. <span class="tag c">E09</span> <span class="tag c">E03</span>`,
    box2: { kind: `hint`, title: `Scientific notation in two moves`, html: `<p style="font-size:13.5px">Move the decimal point until one nonzero digit is in front of it.<br><b>Moved left</b> → positive exponent: 52 300 = 5.23 × 10⁴<br><b>Moved right</b> → negative exponent: 0.000 61 = 6.1 × 10⁻⁴</p>` }
  },
  practice: {
    subtitle: `Counting, rounding, scientific notation`,
    p1: { q: `How many significant figures are in each number?`, fill: `(a) 305 → ___ &nbsp; (b) 0.0070 → ___ &nbsp; (c) 4.500 × 10³ → ___` },
    p2: { q: `A student adds 12.52 g and 3.1 g of salt to a beaker. Report the total mass.`, hint: `adding? Look at decimal places, not sig figs.` },
    p3: { q: `A rock has a mass of 52.30 g and a volume of 20.0 mL.`, tag: `Calculate`, parts: [`a) Calculate its density with the correct sig figs.`, `b) Write the rock's mass in kilograms, in scientific notation.`] },
    transfer: { title: `track times`, q: `A sprinter is timed at 10.2 s with a hand stopwatch that reads to 0.1 s. A news site reports the time as "10.200 s." Is that honest? Explain.` }
  },
  exit: {
    q1: { q: `Multiply 4.2 cm × 3.15 cm. The correct answer is…`, opts: [`13.23 cm²`, `13.2 cm²`, `13 cm²`, `13.230 cm²`], inline: true, because: true },
    q2: { q: `Which number has exactly 3 significant figures?`, opts: [`0.0045`, `4500`, `0.00450`, `45.00`], inline: true }
  },
  guide: {
    objetivo: `El alumno cuenta cifras significativas, redondea resultados con la regla de cada operación y escribe en notación científica, también en su calculadora.`,
    antes: [`Pedir al alumno su calculadora (o saber el modelo) para practicar la tecla EE/EXP; en EE. UU. son comunes la TI-84 y la TI-30.`, `Repasar MATH-01.01 y 01.02 si el diagnóstico marcó dificultades.`, `Confirmar cómo trata su maestro los ceros finales sin punto (por ejemplo, 400).`],
    demo: `Muestra la pantalla con los diez dígitos y pregunta si los copiaría todos en su respuesta.`,
    errores: [[`«Más dígitos = más exacto.»`, `"Where did those extra digits come from: the balance or the calculator?"`], [`«Los ceros nunca cuentan.»`, `"Is 4.50 m the same measurement as 4.5 m?"`], [`«Redondeo en cada paso.»`, `"What happens to the final answer if you round three times?"`]],
    A: `Una regla a la vez, con datos de laboratorio; mucha práctica de conteo antes de operar.`,
    B: `Cálculos encadenados, números exactos y notación científica en la calculadora; enlazar con el error porcentual (MATH-01.03).`,
    codes: [[`E09`, `respuesta final con cifras de más`], [`E03`, `notación científica mal tecleada`], [`E06`, `regla de suma usada en una multiplicación`]]
  },
  key: {
    hook: `<b>B</b>, 2.7 g/cm³. Both measurements have 2 sig figs, so the answer can only have 2. The extra digits come from the calculator, not from the measurement. (2.7 g/cm³ matches aluminum.)`,
    p1: `(a) 3 (b) 2 (c) 4`,
    p2: `12.52 + 3.1 = 15.62 → 15.6 g (one decimal place, like 3.1).`,
    p3: `a) 52.30 ÷ 20.0 = 2.615 → 2.62 g/mL (3 sig figs, from 20.0). b) 52.30 g = 0.05230 kg = 5.230 × 10⁻² kg (keep the trailing zero: 4 sig figs).`,
    transfer: `Claim: no. Evidence: the stopwatch reads only to 0.1 s. Reasoning: adding zeros claims a precision nobody measured; the honest report is 10.2 s.`,
    x1: `<b>C</b>, 13 cm²: 4.2 has 2 sig figs, so the product keeps 2.`,
    x2: `<b>C</b>, 0.00450 (the trailing zero after the decimal counts). 0.0045 has 2; 4500 is ambiguous (2); 45.00 has 4.`
  }
},

/* ===================== CHEM-00.04 ===================== */
{
  id: `CHEM-00-04`, code: `CHEM-00.04`, unit: `CHEM-00 · Foundations of Chemistry`, sessions: 1,
  title: `Dimensional analysis`,
  titleEs: `Unidades que cuestan una nave espacial`,
  objective: `I can convert units in chemistry problems using conversion factors.`,
  ngss: `Prácticas de ciencia e ingeniería (SEP)`, prereq: `MATH-02.02`,
  hook: {
    q: `How did a units mix-up destroy a spacecraft at Mars?`, isNew: true, context: `Space`, art: `orbiter`,
    intro: `In 1999, NASA's Mars Climate Orbiter flew far too close to Mars and was lost. Nothing on board exploded. The problem was a number passed between two teams.`,
    notice: `Read the short story of the Mars Climate Orbiter (or watch the clip). Write two facts you notice.`,
    wonder: `Write one question you have about units.`,
    predictQ: `What do you think went wrong?`,
    options: [`A part of the engine broke`, `One team used English units; the other expected metric units`, `A meteor hit the spacecraft`],
    leads: `Conversion factors, unit cancellation`
  },
  notes: {
    subtitle: `Dimensional analysis`,
    idea: `A conversion factor is a fraction equal to 1. Multiply by it, cancel units like numbers, and the amount stays the same while the unit changes.`,
    diagram: { html: `<div class="chain" aria-label="12.0 fluid ounces times 29.57 milliliters per fluid ounce equals 355 milliliters"><span>12.0 <s>fl oz</s></span><span>×</span><span class="frac"><span>29.57 mL</span><span>1 <s>fl oz</s></span></span><span>=</span><span>355 mL</span></div><p class="small" style="text-align:center">A US soda can, in mL. "fl oz" is on top and on the bottom, so it cancels.<br>The factor equals 1 because 29.57 mL and 1 fl oz are the same amount.</p>` },
    law: { title: `Factors to know`, html: `<p style="margin-top:6px;font-size:13.5px">1 L = 1000 mL · 1 mL = 1 cm³<br>1 kg = 1000 g · 1 g = 1000 mg<br>kilo- = 1000 · centi- = 1/100 · milli- = 1/1000</p><p class="eq" style="font-size:20px">K = °C + 273.15</p><p style="font-size:13px">Temperature is the exception: add, don't multiply.</p>` },
    words: [[`conversion factor`, `a fraction equal to 1 that changes the unit`], [`dimensional analysis`, `solving problems by tracking units`], [`cancel`, `the same unit on top and bottom divides out`], [`kelvin (K)`, `the SI temperature unit; 0 K is the coldest possible`]],
    example: {
      q: `A soda can holds 355 mL. How many liters are in a 12-pack?`,
      steps: [`Asked for: total volume in liters.`, `12 cans (exact count); 355 mL per can; 1 L = 1000 mL.`, `Dimensional analysis: chain factors so each unit cancels.`, `12 cans × (355 mL / 1 can) × (1 L / 1000 mL) = 4.26 L`, `<b>4.26 L</b>`, `Cans and mL cancel, leaving L. Liters are bigger than mL, so the number got smaller. It makes sense.`, `The 12 is an exact count, so the answer keeps the 3 sig figs of 355 mL.`]
    },
    watch: `Put the unit you want to cancel in the <b>denominator</b>. Going to a smaller unit (L → mL) makes the number bigger. Cubed units: 1 m³ = 1 000 000 cm³, not 100 cm³. <span class="tag c">E04</span>`,
    box2: { kind: `hint`, title: `Say it like a scientist`, html: `<p class="say" style="font-size:13.5px">"I multiplied by a factor equal to one, so only the unit changed."<br>"The units cancel, which tells me the setup is right."</p>` }
  },
  practice: {
    subtitle: `Conversion factors step by step`,
    p1: { q: `Convert 2.50 kg of sugar to grams.`, fill: `2.50 kg × ( ___ g / ___ kg ) = ___ g` },
    p2: { q: `A swimming pool is at 27 °C. What is its temperature in kelvins?`, hint: `temperature isn't a ratio: add, don't multiply.` },
    p3: { q: `A runner drinks 750 mL of water per hour during a 2.5-hour race.`, tag: `Multi-step`, parts: [`a) How many liters does she drink in total?`, `b) About how many 355 mL cans is that?`] },
    transfer: { title: `the orbiter, again`, q: `A navigation team receives the number "45" from another team, with no unit. Explain why they shouldn't use it, and what habit would have saved the Mars Climate Orbiter.` }
  },
  exit: {
    q1: { q: `Which conversion factor turns mL into L?`, opts: [`1000 mL / 1 L`, `1 L / 1000 mL`, `1 mL / 1000 L`, `1000 L / 1 mL`], inline: true, because: true },
    q2: { q: `Convert 0.75 L to mL.`, opts: [`0.00075 mL`, `7.5 mL`, `75 mL`, `750 mL`], inline: true }
  },
  guide: {
    objetivo: `El alumno construye factores de conversión, encadena conversiones métricas (incluidas de volumen) y convierte entre °C y K.`,
    antes: [`Repasar MATH-02.02 si el diagnóstico marcó problemas con fracciones.`, `Tener lista la historia del Mars Climate Orbiter (un párrafo o un video corto de NASA).`, `Confirmar si la escuela exige escribir el desarrollo con unidades en cada paso (lo habitual en EE. UU.).`],
    demo: `Lee la historia del Mars Climate Orbiter con el alumno y deja la pregunta abierta.`,
    errores: [[`«Multiplico o divido según me parezca.»`, `"Which unit do you want to get rid of? Where must it go so it cancels?"`], [`«De °C a K se multiplica.»`, `"Is 0 °C 'no temperature at all'? Where does the kelvin scale start?"`], [`«1 m³ = 100 cm³.»`, `"How many 1 cm cubes fit along one edge of a 1 m cube? Along all three?"`]],
    A: `Conversiones de un paso con prefijos comunes (kilo-, centi-, mili-) y la unidad escrita en cada paso.`,
    B: `Cadenas de varios pasos, unidades al cubo y unidades combinadas (g/mL a kg/L); estimar antes de calcular.`,
    codes: [[`E04`, `factor invertido o sin unidades`], [`E02`, `multiplicar para pasar de °C a K`], [`E03`, `error de cálculo al encadenar`]]
  },
  key: {
    hook: `<b>B</b>. One team's software reported thruster data in pound-force seconds; the navigation team expected newton-seconds. Nobody converted, so the path was wrong and the orbiter came too close to Mars.`,
    p1: `2.50 kg × (1000 g / 1 kg) = 2.50 × 10³ g (2500 g).`,
    p2: `27 + 273.15 = 300.15 → 300 K (to the ones place, like 27 °C).`,
    p3: `a) 750 mL/h × 2.5 h = 1875 mL = 1.9 L (2 sig figs, from 2.5). b) 1875 mL ÷ 355 mL/can ≈ 5.3 cans.`,
    transfer: `Claim: don't use a number without a unit. Evidence: 45 lbf·s is about 200 N·s, so the same "45" can mean amounts more than four times apart. Reasoning: every value must travel with its unit, and conversions should be written with factors that cancel.`,
    x1: `<b>B</b>, 1 L / 1000 mL: mL is in the denominator, so it cancels.`,
    x2: `<b>D</b>, 750 mL.`
  }
},

/* ===================== CHEM-00.05 ===================== */
{
  id: `CHEM-00-05`, code: `CHEM-00.05`, unit: `CHEM-00 · Foundations of Chemistry`, sessions: 1,
  title: `Density`,
  titleEs: `La lata de dieta flota y la normal se hunde`,
  objective: `I can calculate density and use it to identify a substance or predict if it floats.`,
  ngss: `Prácticas de ciencia e ingeniería (SEP)`, prereq: `CHEM-00.03, CHEM-00.04, MATH-03.01`,
  hook: {
    q: `Why does a can of diet soda float while regular soda sinks?`, isNew: true, context: `Food & drinks`, art: `cans`,
    intro: `Drop a can of regular soda and a can of diet soda into a tank of water. Same size, same metal, same amount of drink. One sinks, one floats.`,
    notice: `Watch the two cans in water. Write two things you notice.`,
    wonder: `Write one question you have about floating and sinking.`,
    predictQ: `Why does the regular soda sink?`,
    options: [`It has more bubbles (gas) inside`, `It has lots of dissolved sugar: more mass in the same volume`, `Its can is made of a heavier metal`],
    leads: `ρ = m/V, floating and sinking`
  },
  notes: {
    subtitle: `Density`,
    idea: `Density is how much mass is packed into a given volume. Objects less dense than water float; denser objects sink.`,
    diagram: { art: `density`, below: `Same volume, more mass: higher density.` },
    law: { title: `The density equation`, html: `<p class="eq"><i>ρ</i> = <i>m</i> / <i>V</i></p><p style="font-size:13.5px"><b>ρ</b> (rho): density, g/mL or g/cm³<br><b>m</b>: mass (g) · <b>V</b>: volume (mL or cm³)<br>Rearranged: <i>m</i> = <i>ρ</i> × <i>V</i> · <i>V</i> = <i>m</i> / <i>ρ</i></p><p style="margin-top:6px;color:var(--forest);font-weight:600">Water ≈ 1.00 g/mL: less floats, more sinks.</p>` },
    words: [[`density`, `mass per unit of volume`], [`water displacement`, `finding an object's volume from how much the water level rises`], [`characteristic property`, `the same for any sample of a substance, so it helps identify it`], [`buoyancy`, `the upward push of a liquid`]],
    example: {
      q: `A metal key has a mass of 21.4 g. Dropped into a graduated cylinder, it raises the water from 20.0 mL to 22.5 mL. What is its density? Could it be brass (8.5 g/cm³)?`,
      steps: [`Asked for: density, then compare with brass.`, `m = 21.4 g; water 20.0 mL → 22.5 mL; brass = 8.5 g/cm³.`, `Volume by displacement: V = V<sub>final</sub> − V<sub>initial</sub>; then ρ = m / V.`, `V = 22.5 − 20.0 = 2.5 mL = 2.5 cm³; ρ = 21.4 ÷ 2.5 = 8.56 → <b>8.6 g/cm³</b>`, `8.6 g/cm³: close to brass.`, `Much denser than water, and a key sinks. It makes sense.`, `V has only 2 sig figs, so ρ does too. Brass fits, but another metal with a similar density could too.`]
    },
    watch: `Density is mass ÷ volume, never volume ÷ mass. Solve for V before plugging in numbers. <span class="tag c">E03</span> Big isn't the same as dense: a huge log floats and a small coin sinks. <span class="tag c">E02</span>`,
    box2: { kind: `hint`, title: `Say it like a scientist`, html: `<p class="say" style="font-size:13.5px">"It floats because its density is less than the density of water."<br>"Same volume, more mass, so higher density."</p>` }
  },
  practice: {
    subtitle: `Density step by step`,
    p1: { q: `A block of wood has a mass of 30.0 g and a volume of 50.0 cm³. Find its density. Will it float in water?`, fill: `ρ = m / V = ___ ÷ ___ = ___ g/cm³ → it will ___` },
    p2: { q: `Olive oil has a density of 0.92 g/mL. What is the mass of 250 mL of olive oil?`, hint: `rearrange first: m = ρ × V.` },
    p3: { q: `Identify each sample. Reference: aluminum 2.70, gold 19.3, ice 0.92 (g/cm³).`, tag: `Data`, wide: true, table: { head: [`Sample`, `Mass (g)`, `Volume (cm³)`], rows: [[`A`, `54.0`, `20.0`], [`B`, `19.3`, `1.00`], [`C`, `9.2`, `10.0`]] }, parts: [`a) Name each sample.`, `b) Which would float in water?`] },
    transfer: { title: `oil spill`, q: `When oil spills from a ship, it spreads on top of the ocean instead of sinking. Use density to explain why, and why that helps cleanup crews.` }
  },
  exit: {
    q1: { q: `A 10.0 cm³ cube has a mass of 12.0 g. In water, it will…`, opts: [`Float`, `Sink`, `Float halfway`], inline: true, because: true },
    q2: { q: `You cut a gold ring in half. The density of each piece is…`, opts: [`Half the original`, `Double the original`, `The same as the original`, `Zero`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula densidad, despeja masa o volumen, mide el volumen de un sólido por desplazamiento y usa la densidad para identificar sustancias y predecir si flotan.`,
    antes: [`Demostración: una lata normal y una de dieta en un recipiente con agua; funciona con la mayoría de las marcas, pero hay que probarla antes.`, `Tener una tabla de densidades (agua, hielo, aceite, aluminio, oro).`, `Repasar MATH-03.01 (despejar) si el diagnóstico marcó el subperfil A2.`],
    demo: `Mete las dos latas en agua (o muestra el video) y pide que observe sin explicar nada.`,
    errores: [[`«Lo pesado se hunde y lo ligero flota.»`, `"A huge log floats and a small coin sinks. Is it really about weight?"`], [`«Si corto el objeto, cambia su densidad.»`, `"Half the mass, and what happens to the volume?"`], [`«La normal se hunde porque tiene más gas.»`, `"Does adding gas make something heavier or lighter for its size?"`]],
    A: `Densidad con números redondos y la Practice 1 juntos; despeje de m y V paso a paso (E03).`,
    B: `Desplazamiento de agua, identificación de muestras, kg/m³ a g/cm³ y la lata de dieta como densidad promedio (lata + bebida + aire).`,
    codes: [[`E03`, `despejar V de ρ = m/V`], [`E02`, `«lo pesado se hunde»`], [`E04`, `g/mL frente a kg/m³`]]
  },
  key: {
    hook: `<b>B</b>. A regular soda has dozens of grams of dissolved sugar (often around 39 g per can); diet soda uses a tiny amount of sweetener. Same volume, more mass: the regular can is denser than water and sinks. The diet can, with a little gas at the top, is slightly less dense than water.`,
    p1: `30.0 ÷ 50.0 = 0.600 g/cm³ → it will float (less than 1.00).`,
    p2: `m = 0.92 g/mL × 250 mL = 230 g (2 sig figs).`,
    p3: `a) A: 54.0 ÷ 20.0 = 2.70 → aluminum. B: 19.3 ÷ 1.00 = 19.3 → gold. C: 9.2 ÷ 10.0 = 0.92 → ice. b) C, ice (0.92 < 1.00).`,
    transfer: `Claim: oil floats on seawater. Evidence: oil's density is below seawater's (crude oils are usually about 0.8–0.95 g/mL; seawater about 1.03 g/mL). Reasoning: less dense liquids stay on top; because the oil stays at the surface, crews can contain it with floating barriers (booms) and skim it off.`,
    x1: `<b>B</b>, sink: 12.0 ÷ 10.0 = 1.20 g/cm³, more than water.`,
    x2: `<b>C</b>, the same: density is a characteristic property; mass and volume are both halved.`
  }
},

/* ===================== CHEM-01.01 ===================== */
{
  id: `CHEM-01-01`, code: `CHEM-01.01`, unit: `CHEM-01 · Matter and Change`, sessions: 1,
  title: `Classifying matter`,
  titleEs: `¿El jugo «100 % puro» es puro?`,
  objective: `I can classify matter as an element, compound, or mixture using particle diagrams.`,
  ngss: `HS-PS1-3`, prereq: `CHEM-00`,
  hook: {
    q: `The label says "100% pure orange juice." Would a chemist call it pure?`, isNew: true, context: `Food & drinks`, art: `juice`,
    intro: `Ads love the word "pure." Chemists use it too, but it means something very specific. Let's see if your juice passes the chemistry test.`,
    notice: `Look at a glass of orange juice (or the picture). Write two things you can see in it.`,
    wonder: `Write one question you have about what "pure" means.`,
    predictQ: `To a chemist, orange juice is…`,
    options: [`A pure substance, since nothing was added`, `A mixture of many substances`, `An element`],
    leads: `Elements, compounds and mixtures`
  },
  notes: {
    subtitle: `Classifying matter`,
    idea: `A pure substance has only one kind of particle: an element or a compound. A mixture has two or more substances mixed together but not bonded.`,
    diagram: { art: `particles4` },
    law: { title: `The family tree of matter`, html: `<div class="tree"><div><span class="tag">Matter</span> →</div><div style="padding-left:14px"><span class="tag">Pure substance</span> → <span class="tag c">Element</span> or <span class="tag c">Compound</span></div><div style="padding-left:14px"><span class="tag">Mixture</span> → <span class="tag c">Homogeneous</span> or <span class="tag c">Heterogeneous</span></div></div><p style="margin-top:8px;font-size:13px">Quick test: can you separate it by physical means (filter, evaporate, magnet)? Then it's a mixture.</p>` },
    words: [[`element`, `only one kind of atom (O₂, Fe)`], [`compound`, `two or more elements bonded in a fixed ratio (H₂O)`], [`mixture`, `substances mixed, in any ratio, not bonded`], [`homogeneous`, `the same throughout (salt water, air)`], [`heterogeneous`, `you can see different parts (salad, pulpy juice)`]],
    example: {
      q: `Classify each one: (a) table salt, NaCl (b) salt water (c) copper wire (d) Italian dressing.`,
      steps: [`Asked for: element, compound or mixture; if mixture, which kind.`, `NaCl: two elements bonded. Salt water: salt + water. Copper: one element. Dressing: oil, vinegar, herbs; it separates.`, `One kind of particle → pure substance. Physically mixed → mixture. Uniform → homogeneous.`, `(a) compound (b) homogeneous mixture (c) element (d) heterogeneous mixture`, `Compound · homogeneous mixture · element · heterogeneous mixture`, `Each sample fits exactly one box. A single formula (NaCl, Cu) means a pure substance.`, `Salt water looks uniform, but you can get the salt back by evaporating the water, so it's a mixture.`]
    },
    watch: `Air is a mixture (mostly N₂ and O₂), not a compound. O₂ is an element even though it's a molecule: both atoms are oxygen. Uniform doesn't mean pure. <span class="tag c">E02</span>`,
    box2: { kind: `hint`, title: `Say it like a scientist`, html: `<p class="say" style="font-size:13.5px">"It's a compound because two elements are chemically bonded in a fixed ratio."<br>"It's a mixture because each substance keeps its own properties."</p>` }
  },
  practice: {
    subtitle: `Elements, compounds and mixtures`,
    p1: { q: `Classify the particles in each box.`, art: `boxes3`, fill: `A: ___ · B: ___ · C: ___` },
    p2: { q: `Is sugar water a pure substance or a mixture? Homogeneous or heterogeneous?`, hint: `could you get the sugar back by evaporating the water?` },
    p3: { q: `Classify each sample.`, tag: `Sort`, wide: true, table: { head: [`Sample`, `Element, compound or mixture?`, `If mixture: homo or hetero?`], rows: [[`Oxygen gas, O₂`, ``, ``], [`Carbon dioxide, CO₂`, ``, ``], [`Granite`, ``, ``], [`Air`, ``, ``], [`Distilled water`, ``, ``]] }, parts: [] },
    transfer: { title: `gold jewelry`, q: `A "14-karat gold" ring is about 58% gold, mixed with metals like copper and silver. Is the ring an element, a compound or a mixture? Explain.` }
  },
  exit: {
    q1: { q: `Which one is a compound?`, opts: [`O₂`, `Air`, `H₂O`, `Salt water`], inline: true, because: true },
    q2: { q: `Air is best described as…`, opts: [`An element`, `A compound`, `A homogeneous mixture`, `A heterogeneous mixture`], inline: true }
  },
  guide: {
    objetivo: `El alumno clasifica la materia como elemento, compuesto o mezcla (homogénea o heterogénea) a partir de ejemplos y de diagramas de partículas.`,
    antes: [`Tener un vaso de jugo de naranja con pulpa (o una foto) y una etiqueta «100% pure».`, `Preparar 6–8 ejemplos de la vida del alumno para clasificar (su comida, su bebida favorita).`, `Ver cómo dibuja partículas su escuela (lo habitual: círculos de colores).`],
    demo: `Muestra la etiqueta «100% pure» y el vaso; pregunta si un químico lo llamaría puro.`,
    errores: [[`«El aire es un compuesto.»`, `"Are nitrogen and oxygen bonded together in air, or just moving around together?"`], [`«O₂ es un compuesto porque tiene dos átomos.»`, `"How many different kinds of atoms are in O₂?"`], [`«Si se ve uniforme, es puro.»`, `"Salt water looks uniform. Can you get the salt back?"`]],
    A: `Muchos ejemplos cotidianos y diagramas antes de las definiciones; el árbol de clasificación a la vista.`,
    B: `Aleaciones y coloides (leche, niebla) como casos frontera; argumentación CER sobre ejemplos ambiguos.`,
    codes: [[`E02`, `aire u O₂ como compuestos`], [`E05`, `homogéneo confundido con puro`]]
  },
  key: {
    hook: `<b>B</b>. Juice is water plus sugars, acids, vitamins, pulp and more. "Pure" on a label means nothing was added; in chemistry, a pure substance has only one kind of particle.`,
    p1: `A: element (one kind of atom, not bonded). B: compound (identical units of two bonded atoms). C: mixture of two elements.`,
    p2: `A homogeneous mixture: evaporating the water gives the sugar back, and it looks the same throughout.`,
    p3: `O₂: element · CO₂: compound · Granite: heterogeneous mixture · Air: homogeneous mixture · Distilled water: compound.`,
    transfer: `Claim: a mixture (an alloy), and a homogeneous one. Evidence: it's about 58% gold plus other metals, and the proportion can change (10 k, 14 k, 18 k). Reasoning: in a compound the elements are bonded in a fixed ratio; here they're only mixed.`,
    x1: `<b>C</b>, H₂O: two elements bonded in a fixed ratio.`,
    x2: `<b>C</b>, a homogeneous mixture (mostly N₂ and O₂).`
  }
},

/* ===================== CHEM-01.02 ===================== */
{
  id: `CHEM-01-02`, code: `CHEM-01.02`, unit: `CHEM-01 · Matter and Change`, sessions: 0.5,
  title: `Physical and chemical properties`,
  titleEs: `¿Por qué hay oro dentro de tu teléfono?`,
  objective: `I can tell physical from chemical properties and intensive from extensive properties.`,
  ngss: `HS-PS1-3`, prereq: `CHEM-01.01`,
  hook: {
    q: `Why is there gold inside your phone?`, isNew: true, context: `Technology`, art: `chip`,
    intro: `Gold is expensive, yet tiny amounts are inside almost every phone, on the contacts and circuit boards. Engineers didn't choose it for its looks.`,
    notice: `Look at the close-up of a circuit board (or the picture). Write two things you notice about the gold parts.`,
    wonder: `Write one question you have about why materials are chosen.`,
    predictQ: `Why do engineers use gold for electrical contacts?`,
    options: [`It looks good to customers`, `It conducts electricity well and doesn't rust or tarnish`, `It's the cheapest metal that works`],
    leads: `Physical vs. chemical properties`
  },
  notes: {
    subtitle: `Physical and chemical properties`,
    idea: `A physical property can be observed without changing what the substance is. A chemical property describes how it can change into something new.`,
    diagram: { art: `beakers`, mh: 150, below: `<b>Mass</b> depends on the amount: extensive. <b>Boiling point</b> doesn't: intensive.` },
    law: { title: `Sort it`, html: `<table style="margin-top:6px"><thead><tr><th>Physical</th><th>Chemical</th></tr></thead><tbody><tr><td>color, density, hardness</td><td>flammability</td></tr><tr><td>melting, boiling point</td><td>reacts with acid, O₂</td></tr><tr><td>conductivity, solubility</td><td>rusts, tarnishes</td></tr></tbody></table>` },
    words: [[`physical property`, `seen without making a new substance`], [`chemical property`, `how a substance can react`], [`intensive`, `same for any amount (density, color)`], [`extensive`, `depends on the amount (mass, volume)`]],
    example: {
      q: `Copper is shiny, bends into wires, conducts electricity, melts at 1085 °C and slowly turns green in moist air. Sort these properties.`,
      steps: [`Asked for: physical or chemical, for each property.`, `Shiny, bends, conducts, melts at 1085 °C, turns green.`, `Ask: does observing it make a new substance?`, `Shiny, bends, conducts, melting point → physical. Turns green → chemical.`, `4 physical, 1 chemical.`, `Melted copper is still copper; green copper is a new compound.`, `"Can turn green" is the chemical property; turning green is the change we see.`]
    },
    watch: `Melting point is physical, even though you heat the sample. "Flammable" is chemical even when nothing is burning. Density is intensive, though mass and volume are extensive. <span class="tag c">E02</span> <span class="tag c">E05</span>`,
    box2: { kind: `hint`, title: `Two quick questions`, html: `<p style="font-size:13.5px"><b>Physical or chemical?</b> "Do I need to make a new substance to see it?"<br><b>Intensive or extensive?</b> "Would it change if I had twice as much?"</p>` }
  },
  practice: {
    subtitle: `Sorting properties`,
    p1: { q: `Physical or chemical property?`, fill: `(a) Water boils at 100 °C → ___<br>(b) Iron rusts in wet air → ___<br>(c) Sugar dissolves in water → ___` },
    p2: { q: `Intensive or extensive? (a) mass (b) color (c) density (d) volume`, hint: `ask: would it change if I had twice as much?` },
    p3: { q: `Properties of an unknown metal:`, tag: `Identify`, wide: true, table: { head: [`Property`, `Physical or chemical?`, `Intensive or extensive?`], rows: [[`Melts at 660 °C`, ``, ``], [`Mass of 27 g`, ``, ``], [`Bubbles in hydrochloric acid`, ``, ``], [`Density 2.70 g/cm³`, ``, ``]] }, parts: [`Which properties help identify the metal? Why?`] },
    transfer: { title: `firefighter gear`, q: `Firefighters' jackets are made of special fibers. Which properties would you look for in that fabric, and is each one physical or chemical?` }
  },
  exit: {
    q1: { q: `Which is a chemical property?`, opts: [`Density`, `Boiling point`, `Flammability`, `Color`], inline: true, because: true },
    q2: { q: `Which property is extensive?`, opts: [`Melting point`, `Volume`, `Density`, `Color`], inline: true }
  },
  guide: {
    objetivo: `El alumno distingue propiedades físicas y químicas, e intensivas y extensivas, y usa las intensivas para identificar sustancias.`,
    antes: [`Tema de 0.5 sesión: planear la hora junto con CHEM-01.03.`, `Tener una foto ampliada de una tarjeta de circuitos con contactos dorados.`, `Opcional: dos recipientes con distinta cantidad de agua para la idea intensiva y extensiva.`],
    demo: `Muestra la foto de la tarjeta y pregunta por qué un ingeniero pagaría por oro.`,
    errores: [[`«El punto de fusión es químico porque se calienta.»`, `"After it melts, is it still the same substance?"`], [`«La densidad cambia si tengo más cantidad.»`, `"Mass doubles and volume doubles. What happens to mass ÷ volume?"`], [`«Inflamable solo cuenta si está ardiendo.»`, `"Is paper flammable while it sits on your desk?"`]],
    A: `Clasificar tarjetas con ejemplos cotidianos; la pregunta guía «¿se vuelve otra sustancia?».`,
    B: `Identificar sustancias desconocidas con propiedades intensivas y justificar con CER.`,
    nota: `Tema de 0.5 sesión: los bloques se reparten con CHEM-01.03 en la misma hora.`,
    codes: [[`E02`, `punto de fusión como propiedad química`], [`E05`, `intensive y extensive confundidos`]]
  },
  key: {
    hook: `<b>B</b>. Gold conducts electricity very well (physical property) and barely reacts with air or water (chemical property), so the contacts keep working for years. Copper and silver conduct even better, but they tarnish.`,
    p1: `(a) physical (b) chemical (c) physical`,
    p2: `(a) extensive (b) intensive (c) intensive (d) extensive`,
    p3: `660 °C: physical, intensive · 27 g: physical, extensive · bubbles in HCl: chemical, intensive · 2.70 g/cm³: physical, intensive. The intensive ones identify it (they don't depend on the sample size): melting point 660 °C and density 2.70 g/cm³ point to aluminum.`,
    transfer: `Model: doesn't catch fire or burn easily (chemical); high melting point and low heat conductivity, so it insulates (physical); strong and flexible (physical). Accept other properties if they're sorted correctly.`,
    x1: `<b>C</b>, flammability: it describes a reaction (burning).`,
    x2: `<b>B</b>, volume: it depends on how much you have.`
  }
},

/* ===================== CHEM-01.03 ===================== */
{
  id: `CHEM-01-03`, code: `CHEM-01.03`, unit: `CHEM-01 · Matter and Change`, sessions: 0.5,
  title: `Physical and chemical changes`,
  titleEs: `¿Por qué la manzana se pone café?`,
  objective: `I can use evidence to decide whether a change is physical or chemical.`,
  ngss: `HS-PS1-3`, prereq: `CHEM-01.02`,
  hook: {
    q: `Why does fruit turn brown after being cut?`, isNew: false, context: `Food & drinks`, art: `apple`,
    intro: `Slice an apple and leave it on the counter. Within minutes, the white flesh starts turning brown. Nothing was added… or was it?`,
    notice: `Compare a fresh apple slice with one cut 30 minutes ago. Write two differences.`,
    wonder: `Write one question you have about why the color changed.`,
    predictQ: `What is turning the apple brown?`,
    options: [`It's drying out, like a raisin`, `A chemical reaction with oxygen in the air`, `Dirt from the knife`],
    leads: `Evidence of chemical change`
  },
  notes: {
    subtitle: `Physical and chemical changes`,
    idea: `In a physical change, the substance stays the same: only its size, shape or state changes. In a chemical change, new substances form, with new properties.`,
    diagram: { art: `evidence`, below: `Evidence that new substances formed. One clue isn't proof: look for more than one.` },
    law: { title: `Conservation of mass`, html: `<p style="margin-top:6px;font-size:14px"><b>Mass before = mass after</b>, in any physical or chemical change, as long as nothing gets in or out (a closed system).</p><p style="margin-top:6px;font-size:13px">A burning log seems to "lose" mass because gases escape into the air. Steel wool seems to "gain" mass because it combines with oxygen from the air.</p>` },
    words: [[`physical change`, `same substance, new form or state`], [`chemical change`, `new substances form (a chemical reaction)`], [`precipitate`, `a solid that forms when two liquids are mixed`], [`reactants · products`, `what you start with · what forms`]],
    example: {
      q: `Baking soda is mixed with vinegar in a sealed bag. The bag puffs up with gas and feels cold. Before: 152.0 g. Is it a physical or chemical change? What is the mass after?`,
      steps: [`Asked for: the type of change and the final mass.`, `Gas forms; it gets colder; the bag is sealed; 152.0 g.`, `Evidence of new substances; conservation of mass.`, `New gas + temperature change → chemical. Sealed → same mass.`, `Chemical change; <b>152.0 g</b>.`, `Nothing entered or left the bag. It fits.`, `In an open cup the scale would read less: the CO₂ gas escapes; the mass doesn't vanish.`]
    },
    watch: `Bubbles in boiling water are not a chemical change: they're still water. Dissolving sugar is physical: evaporate the water and the sugar is back. <span class="tag c">E02</span>`,
    box2: { kind: `hint`, title: `Say it like a scientist`, html: `<p class="say" style="font-size:13.5px">"It's a chemical change because a new substance formed, shown by…"<br>"The mass stayed the same because the system was closed."</p>` }
  },
  practice: {
    subtitle: `Evidence of change`,
    p1: { q: `Physical or chemical change?`, fill: `(a) Ice melting → ___<br>(b) A candle wick burning → ___<br>(c) Crushing a can → ___` },
    p2: { q: `You mix two clear liquids. The mixture turns cloudy yellow and a solid settles at the bottom. What kind of change is it? Give two pieces of evidence.`, hint: `which clue in your notes means "a solid appears in a liquid"?` },
    p3: { q: `A student burns steel wool in an open dish:`, tag: `Data`, table: { head: [`Moment`, `Mass`], rows: [[`Before burning`, `5.0 g`], [`After burning`, `5.6 g`]] }, parts: [`a) Does this break the law of conservation of mass?`, `b) Where did the extra mass come from?`] },
    transfer: { title: `guacamole`, q: `Many cooks squeeze lime juice on guacamole to keep it green longer. Use what you know about chemical changes to explain why it works.` }
  },
  exit: {
    q1: { q: `Which is evidence of a chemical change?`, opts: [`Water boiling`, `A metal bending`, `A gas forming when two substances mix`, `Sugar dissolving`], because: true },
    q2: { q: `A closed jar holds 80.0 g of reactants that react completely. The products have a mass of…`, opts: [`More than 80.0 g`, `Exactly 80.0 g`, `Less than 80.0 g`, `Zero`], inline: true }
  },
  guide: {
    objetivo: `El alumno decide con evidencia si un cambio es físico o químico y aplica la conservación de la masa en sistemas cerrados y abiertos.`,
    antes: [`Tema de 0.5 sesión: planear la hora junto con CHEM-01.02.`, `Pedir al alumno que corte una rodaja de manzana al inicio y la guarde para el final; o tener fotos de antes y después.`, `Opcional: bicarbonato y vinagre en una bolsa cerrada, con un adulto presente.`],
    demo: `Pide que corte la manzana (o muestra las fotos) y aparta una rodaja para revisarla al cerrar.`,
    errores: [[`«Las burbujas al hervir son un cambio químico.»`, `"What's inside those bubbles? Is it a new substance?"`], [`«Disolver es químico porque el azúcar desaparece.»`, `"If the water evaporates, what's left in the glass?"`], [`«Al quemar algo, la masa se destruye.»`, `"Where did the smoke and gases go?"`]],
    A: `Las cinco evidencias a la vista; muchos ejemplos cotidianos (cocina, autos, baterías).`,
    B: `Sistemas abiertos y cerrados con datos de masa; explicar con CER por qué la lana de acero gana masa.`,
    nota: `Tema de 0.5 sesión: los bloques se reparten con CHEM-01.02 en la misma hora.`,
    codes: [[`E02`, `hervir o disolver como cambios químicos`], [`E07`, `leer mal los datos de masa en sistemas abiertos`]]
  },
  key: {
    hook: `<b>B</b>. Cutting breaks open the apple's cells. An enzyme in the fruit helps some of its compounds react with oxygen from the air, making new brown substances. A new color from new substances is evidence of a chemical change. Lemon juice slows it down.`,
    p1: `(a) physical (b) chemical (c) physical`,
    p2: `Chemical change. Evidence: a precipitate (a solid forms) and a color change.`,
    p3: `a) No. b) The iron combined with oxygen from the air. The dish was open, so the oxygen's mass wasn't counted at the start. Total mass (steel wool + oxygen used) is conserved.`,
    transfer: `Claim: lime juice slows the browning reaction. Evidence: avocado browns like an apple, by a reaction with oxygen helped by an enzyme. Reasoning: the acid in lime juice slows the enzyme, so fewer brown products form; covering the bowl also helps by keeping oxygen out.`,
    x1: `<b>C</b>: a new gas forming when two substances mix.`,
    x2: `<b>B</b>, exactly 80.0 g: the jar is closed.`
  }
},

/* ===================== CHEM-01.04 ===================== */
{
  id: `CHEM-01-04`, code: `CHEM-01.04`, unit: `CHEM-01 · Matter and Change`, sessions: 1,
  title: `States of matter and phase changes`,
  titleEs: `¿Por qué revientan las palomitas?`,
  objective: `I can describe states and phase changes using the particle model.`,
  ngss: `HS-PS1-3`, prereq: `CHEM-01.01`,
  hook: {
    q: `Why does popcorn pop?`, isNew: false, context: `Food & drinks`, art: `popcorn`,
    intro: `A popcorn kernel is small and hard. Heat it, and with a loud pop it turns inside out into a fluffy snack. Where does all that force come from?`,
    notice: `Watch popcorn popping (a slow-motion video works best). Write two things you see or hear.`,
    wonder: `Write one question you have about what happens inside the kernel.`,
    predictQ: `What makes the kernel burst?`,
    options: [`Air trapped inside expands`, `Water inside turns into steam and builds pressure`, `The oil soaks in and catches fire`],
    leads: `Particle model, phase changes`
  },
  notes: {
    subtitle: `States of matter and phase changes`,
    idea: `All matter is made of particles that never stop moving. Adding energy makes them move faster and spread out; removing energy does the opposite.`,
    diagram: { art: `phases` },
    law: { title: `The particle model`, html: `<table style="margin-top:6px"><thead><tr><th></th><th>Shape</th><th>Volume</th><th>Particles</th></tr></thead><tbody><tr><td><b>Solid</b></td><td>fixed</td><td>fixed</td><td>packed, vibrate</td></tr><tr><td><b>Liquid</b></td><td>flows</td><td>fixed</td><td>close, slide</td></tr><tr><td><b>Gas</b></td><td>fills it</td><td>fills it</td><td>far apart, fast</td></tr></tbody></table>` },
    words: [[`phase change`, `a change of state; same substance`], [`melting / boiling point`, `where solid → liquid / liquid → gas`], [`sublimation`, `solid → gas directly (dry ice)`], [`deposition`, `gas → solid directly (frost)`]],
    example: {
      q: `Dry ice (solid CO₂) on a table makes a white fog and slowly disappears, without leaving any liquid. Name the phase change and describe what the particles do.`,
      steps: [`Asked for: the phase change and what the particles do.`, `Solid CO₂ disappears; no liquid appears.`, `Solid → gas directly = sublimation.`, `Particles take in energy from the room, break away and spread out as a gas.`, `<b>Sublimation</b>; it absorbs energy.`, `No liquid was ever seen. It fits.`, `The fog isn't CO₂ (invisible): it's water vapor from the air condensing in the cold.`]
    },
    watch: `During a phase change, the temperature stays the same: the energy pulls particles apart. The white "steam" you see is tiny liquid droplets. Particles don't grow when heated: they move faster. <span class="tag c">E02</span>`,
    box2: { kind: `hint`, title: `Say it like a scientist`, html: `<p class="say" style="font-size:13.5px">"When energy is added, the particles move faster and spread out, so…"<br>"It's a physical change because it's still the same substance."</p>` }
  },
  practice: {
    subtitle: `Phase changes with the particle model`,
    p1: { q: `Name each phase change.`, fill: `(a) Ice → liquid water: ___<br>(b) Water vapor → dew on grass: ___<br>(c) Frost forms on a window: ___` },
    p2: { q: `A puddle dries up on a sunny day even though it never reaches 100 °C. Explain why.`, hint: `do all the particles at the surface have the same energy?` },
    p3: { q: `A student heats ice and records the temperature:`, tag: `Data`, wide: true, table: { head: [`Time (min)`, `0`, `1`, `2`, `3`, `4`, `5`, `6`], rows: [[`T (°C)`, `−20`, `−10`, `0`, `0`, `0`, `10`, `20`]] }, parts: [`a) What is happening between minutes 2 and 4?`, `b) Why doesn't the temperature change then?`] },
    transfer: { title: `sweating`, q: `Why does sweating cool you down on a hot day? Use the particle model in your answer.` }
  },
  exit: {
    q1: { q: `Water vapor turning into dew is called…`, opts: [`Melting`, `Condensation`, `Sublimation`, `Freezing`], inline: true, because: true },
    q2: { q: `In which state are particles farthest apart and moving fastest?`, opts: [`Solid`, `Liquid`, `Gas`, `All the same`], inline: true }
  },
  guide: {
    objetivo: `El alumno describe los estados de la materia con el modelo de partículas y nombra y explica los seis cambios de fase.`,
    antes: [`Tener un video corto de palomitas reventando en cámara lenta (o hacer palomitas en el microondas con un adulto presente).`, `Hielo seco solo en video: nunca pedir al alumno que lo manipule.`, `Revisar si su escuela ve curvas de calentamiento aquí o en termoquímica (CHEM-14).`],
    demo: `Muestra el video en cámara lenta y pregunta qué hay dentro del grano.`,
    errores: [[`«Las partículas crecen al calentarse.»`, `"Do the particles get bigger, or do they move more and spread out?"`], [`«El vapor blanco de la olla es gas.»`, `"If water vapor is invisible, what is the white cloud?"`], [`«Mientras se derrite, la temperatura sigue subiendo.»`, `"Where is the energy going while the ice melts?"`]],
    A: `Diagramas de partículas y nombres de los cambios con ejemplos cotidianos (hielo, rocío, escarcha).`,
    B: `Curvas de calentamiento, energía en los cambios de fase y enlace con fuerzas intermoleculares (CHEM-08).`,
    codes: [[`E02`, `partículas que crecen; vapor visible`], [`E07`, `leer la meseta de una curva de calentamiento`]]
  },
  key: {
    hook: `<b>B</b>. Each kernel holds a little water. Heated to about 180 °C, the water turns into steam inside the hard shell; the pressure builds until the shell bursts and the soft starch puffs out. Liquid → gas is vaporization, a phase change.`,
    p1: `(a) melting (b) condensation (c) deposition`,
    p2: `Evaporation: the fastest particles at the surface escape as gas at any temperature. The sun adds energy, so more particles escape until the puddle is gone.`,
    p3: `a) The ice is melting (solid and liquid together at 0 °C). b) The energy goes into separating the particles (changing the state), not into making them move faster. Sample data.`,
    transfer: `Claim: sweat evaporating cools the skin. Evidence: sweat is mostly water, and it evaporates from your skin. Reasoning: the fastest particles leave as vapor, taking energy with them, so the particles left behind (and your skin) are cooler.`,
    x1: `<b>B</b>, condensation: gas → liquid; the particles slow down and come together.`,
    x2: `<b>C</b>, gas.`
  }
},

/* ===================== CHEM-01.05 ===================== */
{
  id: `CHEM-01-05`, code: `CHEM-01.05`, unit: `CHEM-01 · Matter and Change`, sessions: 1,
  title: `Separating mixtures`,
  titleEs: `¿Qué pluma escribió la nota?`,
  objective: `I can choose a separation method based on the properties of the mixture.`,
  ngss: `HS-PS1-3`, prereq: `CHEM-01.01, CHEM-01.02`,
  hook: {
    q: `How can a lab tell which pen wrote a mystery note?`, isNew: true, context: `Forensics`, art: `chroma`,
    intro: `Two black pens can look exactly the same on paper. But black ink is usually a mixture of several dyes, and each brand mixes them differently.`,
    notice: `Look at the two ink strips after water climbed up the paper. Write two things you notice.`,
    wonder: `Write one question you have about what's in ink.`,
    predictQ: `How could a lab tell the two black inks apart?`,
    options: [`By measuring how dark each ink looks`, `By separating the dyes in each ink and comparing them`, `They can't: black is black`],
    leads: `Separation methods and properties`
  },
  notes: {
    subtitle: `Separating mixtures`,
    idea: `In a mixture, each substance keeps its own properties. To separate them, pick a method that uses a property they don't share.`,
    diagram: { html: `<table aria-label="Separation methods"><thead><tr><th>Method</th><th>Property it uses</th><th>Example</th></tr></thead><tbody><tr><td><b>Filtration</b></td><td>particle size</td><td>sand from water</td></tr><tr><td><b>Evaporation</b></td><td>liquid boils off, solid stays</td><td>salt from salt water</td></tr><tr><td><b>Distillation</b></td><td>different boiling points</td><td>water from seawater</td></tr><tr><td><b>Chromatography</b></td><td>how strongly dyes stick to paper</td><td>dyes in ink</td></tr><tr><td><b>Magnet</b></td><td>magnetism</td><td>iron from sand</td></tr></tbody></table>` },
    law: { title: `Choose in four questions`, html: `<ol class="ul" style="font-size:13.5px"><li>Is there a solid that didn't dissolve? → <b>filter</b>.</li><li>Is one part magnetic? → <b>magnet</b>.</li><li>Is a solid dissolved? → <b>evaporate</b> (keep the solid) or <b>distill</b> (keep the liquid).</li><li>Several dissolved dyes? → <b>chromatography</b>.</li></ol>` },
    words: [[`filtrate`, `the liquid that passes through a filter`], [`residue`, `the solid left on the filter`], [`distillate`, `the liquid collected after distillation`], [`solvent`, `the liquid that does the dissolving (here, water)`]],
    example: {
      q: `How would you separate a mixture of sand, salt and iron filings?`,
      steps: [`Asked for: a plan to separate three substances.`, `Sand: doesn't dissolve, not magnetic. Salt: dissolves in water. Iron: magnetic.`, `Use a different property for each one.`, `1) Magnet pulls out the iron. 2) Add water: the salt dissolves. 3) Filter: the sand stays as residue. 4) Evaporate the filtrate: the salt is left.`, `Magnet → water → filter → evaporate.`, `Each step separates one substance using one property. Magnet first, while everything is dry.`, `Could you evaporate first? No: sand and salt would stay mixed. Plan the order before you start.`]
    },
    watch: `A filter can't remove a dissolved substance: salt water passes right through. Evaporation keeps the solid but loses the liquid; to keep the water, distill. No reaction is needed: mixtures separate by physical means. <span class="tag c">E06</span>`,
    box2: { kind: `hint`, title: `Say it like a scientist`, html: `<p class="say" style="font-size:13.5px">"I can use ___ because one substance ___ and the other doesn't."<br>"The black ink is a mixture because it separated into several dyes."</p>` }
  },
  practice: {
    subtitle: `Choosing a separation method`,
    p1: { q: `Match each mixture to a method.`, fill: `(a) Pasta and water → ___<br>(b) Iron nails and wood chips → ___<br>(c) Salt water, keeping the salt → ___` },
    p2: { q: `You need drinking water from seawater. Which method works, and why won't filtration?`, hint: `is the salt dissolved, or floating as grains?` },
    p3: { q: `Chromatography of three black inks:`, tag: `Data`, wide: true, table: { head: [`Ink`, `Dyes (distance traveled)`], rows: [[`Pen A`, `blue 6.0 cm · yellow 3.5 cm`], [`Pen B`, `blue 6.0 cm · red 2.0 cm`], [`Mystery note`, `blue 6.0 cm · red 2.0 cm`]] }, parts: [`a) Which pen wrote the note?`, `b) Which dye sticks to the paper most strongly?`] },
    transfer: { title: `recycling plant`, q: `A recycling plant receives a mix of aluminum cans, steel cans and plastic bottles. Design a way to separate them.`, cols: [[`Step 1`, `What do you separate, and how?`], [`Step 2`, `What's left, and how do you separate it?`], [`Properties used`, `Which property makes each step work?`]] }
  },
  exit: {
    q1: { q: `Which method separates sand from water?`, opts: [`Distillation`, `Filtration`, `Chromatography`, `A magnet`], inline: true, because: true },
    q2: { q: `Black ink separates into blue, red and yellow bands. This shows that black ink is…`, opts: [`An element`, `A compound`, `A mixture`, `A pure substance`], inline: true }
  },
  guide: {
    objetivo: `El alumno elige y justifica un método de separación según las propiedades de los componentes y planea separaciones de varios pasos.`,
    antes: [`Demostración: tira de filtro de café, plumón negro lavable y un vaso con un poco de agua (el punto de tinta por encima del nivel del agua).`, `Probar antes el plumón: la tinta permanente no se separa con agua.`, `Tener a la mano la tabla de métodos y propiedades de las Concept notes.`],
    demo: `Pon la tira con tinta en el agua al empezar; mientras el agua sube, haz la predicción. Al cerrar, el patrón ya estará listo.`,
    errores: [[`«Filtrando se le quita la sal al agua.»`, `"Where is the salt in salt water? Can you see any grains?"`], [`«Para separar una mezcla hay que hacer una reacción.»`, `"Did the dyes turn into new substances, or just move apart?"`], [`«El negro es un solo colorante.»`, `"Then why did we see blue and red on the strip?"`]],
    A: `Un método a la vez, con ejemplos de cocina (colador, imán, hervir agua con sal).`,
    B: `Planes de separación de varios pasos con el orden justificado; destilación fraccionada del petróleo y enlace con el punto de ebullición.`,
    codes: [[`E06`, `método que no usa la propiedad correcta`], [`E08`, `plan sin orden o con pasos omitidos`]]
  },
  key: {
    hook: `<b>B</b>. Paper chromatography: water climbs the paper and carries each dye a different distance, depending on how strongly it sticks to the paper and how well it dissolves in water. Each ink leaves its own pattern.`,
    p1: `(a) filtration (a strainer) (b) magnet (c) evaporation`,
    p2: `Distillation: boil the water and condense the vapor. Filtration won't work because the salt is dissolved and passes through the filter.`,
    p3: `a) Pen B (same dyes at the same distances). b) The red dye: it traveled the shortest distance. Sample data.`,
    transfer: `Step 1: a magnet pulls out the steel cans (steel is magnetic; aluminum and plastic aren't). Step 2: separate aluminum from plastic; real plants use an eddy-current separator that pushes aluminum away, but accept sorting by density or by hand if it's justified. Properties: magnetism; conductivity or density.`,
    x1: `<b>B</b>, filtration: the sand doesn't dissolve and stays on the filter.`,
    x2: `<b>C</b>, a mixture: it separated by a physical method.`
  }
}
];
