/* Forth: kits v1.0, unidad CHEM-00 Foundations of Chemistry. Alumno en inglés; guía en español. «___» = espacio para escribir. */
(window.KITS ||= []).push(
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

);
