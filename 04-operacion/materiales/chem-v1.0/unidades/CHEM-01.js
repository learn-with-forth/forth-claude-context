/* Forth: kits v1.0, unidad CHEM-01 Matter and Change. Alumno en inglés; guía en español. «___» = espacio para escribir. */
(window.KITS ||= []).push(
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
);
