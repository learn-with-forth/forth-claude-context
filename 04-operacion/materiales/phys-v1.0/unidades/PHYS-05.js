/* Forth: kits v1.0, unidad PHYS-05 Momentum and Collisions. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
const bike = (x, y, k = 1, c = BL) => `<g transform="translate(${x} ${y}) scale(${k})">${circ(-28, -16, 16, 'none', 3.2)}${circ(28, -16, 16, 'none', 3.2)}${path('M-28-16L-12-42H18L28-16M-12-42L-2-16H-28M-2-16L18-42M18-42L15-52H24M-16-46H-6', 'none', 3)}<circle cx="-8" cy="-94" r="9" fill="${SK}" stroke="${F}" stroke-width="2.6"/><path d="M-18-95a10 10 0 0 1 20 0q-10-6-20 0Z" fill="${RD}" stroke="${F}" stroke-width="2"/>${path('M-10-76L-10-50', 'none', 19)}${path('M-10-76L-10-50', 'none', 14, c)}${path('M-10-48L6-34L0-14', 'none', 8)}${limb('M-9-74L4-60L18-56', 5)}</g>`;
const truck = (x, y, k = 1, c = YE) => `<g transform="translate(${x} ${y}) scale(${k})">${rect(0, -70, 92, 56, c, 3, 3.2)}${path('M92-14V-52H112L126-34V-14Z', W, 3.2)}${path('M99-46H110L119-34H99Z', SKY, 2)}${[20, 70, 110].map(q => circ(q, -11, 11, D, 1) + circ(q, -11, 4.500, S, 1)).join('')}</g>`;
const ball = (x, y, r, f, n) => circ(x, y, r, f, 2.8) + (n ? circ(x, y, r * .5, W, 1.4) + tt(x, y + r * .22, n, r * .62, 'm', 800) : '');

window.ART = Object.assign(window.ART || {}, {
  biketruck: () => svg(300, 160, 'A cyclist rides fast next to a truck that is hardly moving', `
    ${ground(4, 296, 146)}${truck(150, 146, 1.1)}${bike(66, 146, 1.02)}${[56, 72, 88].map(y => path(`M4 ${y}h18`, 'none', 2.6)).join('')}`),

  pcompare: () => svg(440, 172, 'A bike with its rider, 80 kilograms at 8 meters per second, has a momentum of 640; a truck, 8000 kilograms at 0.05 meters per second, has 400', `
    ${bike(52, 98, .72)}${tt(106, 52, '80 kg × 8.0 m/s', 14, 's', 600)}${arr(108, 74, 236, 74, C, 6)}${tt(246, 80, 'p = 640 kg·m/s', 15.5, 's', 800, BR)}
    ${truck(8, 160, .72)}${tt(106, 124, '8,000 kg × 0.050 m/s', 14, 's', 600)}${arr(108, 146, 188, 146, C, 6)}${tt(246, 152, 'p = 400 kg·m/s', 15.5, 's', 800, BR)}`),

  phonecase: () => svg(300, 160, 'Two phones fall toward the floor: one is bare and the other one has a thick soft case', `
    ${ground(10, 290, 148)}<g transform="rotate(14 82 84)">${rect(60, 44, 44, 80, F, 7, 2)}${rect(65, 52, 34, 60, SKY, 2, 1.4)}</g><g transform="rotate(14 216 84)">${rect(186, 36, 60, 96, C, 15, 3)}${rect(194, 44, 44, 80, F, 7, 2)}${rect(199, 52, 34, 60, SKY, 2, 1.4)}</g>
    ${[[76, 34], [100, 26], [192, 26], [222, 18]].map(([x, y]) => `<path d="M${x} ${y}v-14" stroke="${F}" stroke-width="2.8" stroke-linecap="round"/>`).join('')}${tt(8, 24, 'no case', 13.5, 's', 700)}${tt(240, 26, 'soft case', 13.5, 's', 700)}`),

  impulse2: () => svg(440, 176, 'Two graphs of force against time with the same area: without a case the force is big and short; with a case it is small and long', `
    ${axes(20, 134, 176, 122, 'time', 'force')}${path('M50 134L62 26L74 134Z', RD, 2.8)}${tt(84, 48, 'no case:', 13.5, 's', 700)}${tt(84, 65, 'big force,', 13, 's', 500)}${tt(84, 81, 'short time', 13, 's', 500)}
    ${axes(236, 134, 190, 122, 'time', 'force')}${path('M262 134L322 112L382 134Z', '#8fb48c', 2.8)}${tt(322, 70, 'with a case:', 13.5, 'm', 700)}${tt(322, 87, 'small force, long time', 13, 'm', 500)}
    ${tt(220, 170, 'Same area = same impulse', 14.5, 'm', 800, BR)}`),

  ftri: () => svg(424, 124, 'Force against time during a kick: it goes up from 0 to 900 newtons at 5 milliseconds and back to 0 at 10 milliseconds', `
    ${axes(56, 98, 290, 92, '', 'force (N)')}${[2, 4, 6, 8, 10].map(t => `<path d="M${56 + t * 24} 95v6" stroke="${F}" stroke-width="1.8"/>` + tt(56 + t * 24, 115, t, 12)).join('')}${dash(56, 24, 176, 24, S, 1.6)}${tt(48, 28, '900', 12, 'e')}${path('M56 98L176 24L296 98Z', CR, 3.4, C)}${tt(352, 102, 'time (ms)', 12.5, 's')}`),

  rocketspace: () => svg(300, 160, 'A rocket travels through empty space among stars, far from any planet', `
    <rect width="300" height="160" fill="${D}"/>${[[20, 30], [60, 120], [90, 24], [150, 140], [200, 22], [262, 60], [280, 130], [36, 78]].map(([x, y]) => `<path d="M${x - 4} ${y}h8M${x} ${y - 4}v8" stroke="${I}" stroke-width="1.6"/>`).join('')}
    <g transform="translate(160 80) rotate(-14)">${path('M-46-18H34q34 4 50 18-16 14-50 18H-46Z', W, 3, F)}${path('M-46-18L-66-36H-34L-18-18ZM-46 18L-66 36H-34L-18 18Z', RD, 3, F)}${path('M34-18q34 4 50 18-16 14-50 18Z', RD, 3, F)}${circ(8, 0, 9, SKY, 3)}${rect(-58, -10, 12, 20, GR, 1, 2.6)}</g>${tt(66, 146, '?', 26, 'm', 800, YE)}`),

  pushoff: () => svg(440, 176, 'Two skaters at rest push each other; afterwards a 50 kilogram skater moves right at 3 meters per second and a 75 kilogram skater moves left at 2 meters per second', `
    <path d="M6 128H206M226 128H434" stroke="${BL}" stroke-width="4"/>${fig(88, 126, .84, { ra: [[14, -66], [24, -62]], la: [[12, -62], [23, -58]], shirt: BL })}${fig(128, 126, .74, { la: [[-14, -66], [-22, -64]], ra: [[-12, -62], [-22, -60]], shirt: RD })}
    ${fig(268, 126, .84, { ra: [[14, -66], [26, -62]], la: [[12, -62], [25, -58]], rot: -8, shirt: BL })}${fig(388, 126, .74, { la: [[-14, -66], [-26, -64]], ra: [[-12, -62], [-26, -60]], rot: 8, shirt: RD })}${arr(256, 30, 226, 30, C, 4)}${arr(394, 30, 430, 30, C, 4)}
    ${tt(106, 18, 'before', 14, 'm', 800)}${tt(328, 18, 'after', 14, 'm', 800)}${tt(106, 148, 'at rest: p = 0', 13.5, 'm', 700)}
    ${tt(276, 148, '75 kg × (−2.0)', 12.5, 'm', 600)}${tt(384, 148, '50. kg × 3.0', 12.5, 'm', 600)}${tt(328, 169, '−150 + 150 = 0', 14.5, 'm', 800, BR)}`),

  cueball: () => svg(300, 160, 'On a pool table, the white cue ball rolls toward a colored ball', `
    ${rect(4, 16, 292, 128, BR, 12, 3)}${rect(18, 30, 264, 100, '#6d9a6b', 4, 2.6)}${[[18, 30], [150, 28], [282, 30], [18, 130], [150, 132], [282, 130]].map(([x, y]) => dot(x, y, 9, D)).join('')}
    ${ball(92, 82, 17, W)}${ball(188, 82, 17, RD, '3')}${arr(114, 82, 158, 82, I, 5)}${tt(236, 90, '?', 26, 'm', 800, I)}`),

  coll3: () => {
    const b = (x, y, f) => circ(x, y, 12, f, 2.6), r = (y, n, l, a) => tt(4, y - 1, n, 14, 's', 800) + tt(4, y + 16, l, 12.5, 's', 500) + b(168, y, W) + arr(184, y, 212, y, C, 3.6) + b(232, y, RD) + `<path d="M262 ${y - 18}V${y + 18}" stroke="${GR}" stroke-width="2"/>` + a;
    return svg(440, 178, 'Three kinds of collisions: elastic, where kinetic energy stays the same; inelastic, where some is lost; and perfectly inelastic, where the objects stick together', `
      ${tt(200, 14, 'before', 13, 'm', 700)}${tt(346, 14, 'after', 13, 'm', 700)}
      ${r(44, 'elastic', 'KE stays the same', b(300, 44, W) + b(360, 44, RD) + arr(376, 44, 404, 44, C, 3.6))}
      ${r(98, 'inelastic', 'some KE is lost', b(300, 98, W) + arr(316, 98, 330, 98, C, 3.2) + b(366, 98, RD) + arr(382, 98, 404, 98, C, 3.6))}
      ${r(152, 'perfectly inelastic', 'they stick; most KE lost', b(318, 152, W) + b(342, 152, RD) + arr(358, 152, 374, 152, C, 3.6))}`);
  },

  crashmap: () => svg(300, 160, 'An intersection seen from above: tire marks from two cars meet and one single mark goes off diagonally; an investigator measures it', `
    <rect width="300" height="160" fill="#8fb48c"/><path d="M96 0H172V160H96Z" fill="${GR}"/><path d="M0 62H300V132H0Z" fill="${GR}"/><path d="M96 0V62H0M0 132H96V160M172 160V132H300M300 62H172V0" fill="none" stroke="${F}" stroke-width="3"/>
    <path d="M6 92H126M6 104H126M126 156V102M138 156V102" stroke="${D}" stroke-width="4"/><path d="M130 94L196 42M140 104L204 54" stroke="${D}" stroke-width="4" stroke-dasharray="8 4"/>
    <g transform="translate(222 34) rotate(-38)">${rect(-24, -12, 34, 22, RD, 5, 2.6)}${rect(0, -16, 32, 22, YE, 5, 2.6)}</g>${fig(266, 126, .62, { la: [[-14, -62], [-28, -54]], shirt: YE })}${dash(246, 92, 176, 88, W, 3)}${tt(42, 40, '?', 30, 'm', 800)}`),

  pxy: () => svg(440, 182, 'Two cars, one going east and one going north, stick together; the final momentum is the diagonal of the two initial ones', `
    ${tt(92, 16, 'before', 14, 'm', 800)}${rect(8, 80, 38, 22, RD, 5, 2.6)}${arr(50, 91, 100, 91, C, 4)}${rect(112, 134, 22, 38, BL, 5, 2.6)}${arr(123, 130, 123, 100, F, 4)}${tt(30, 124, 'east', 12.5, 'm', 600)}${tt(142, 158, 'north', 12.5, 's', 600)}
    <path d="M196 20V172" stroke="${GR}" stroke-width="2"/>${tt(318, 16, 'after: they stick', 14, 'm', 800)}
    ${arr(236, 146, 350, 146, C, 4.500)}${arr(350, 146, 350, 50, F, 4.500)}${arr(236, 146, 348, 50, BR, 5.500)}${ang(236, 146, 34, 0, 40)}${tt(280, 138, 'θ', 14, 'm', 800)}
    ${tt(294, 166, 'p from the first car', 12.5, 'm', 600)}${tt(358, 92, 'p from the', 12.5, 's', 600)}${tt(358, 108, 'second car', 12.5, 's', 600)}${tt(276, 84, 'total p', 14, 'e', 800, BR)}`)
});

(window.KITS ||= []).push(

/* ===================== PHYS-05.01 ===================== */
{
  code: `PHYS-05.01`, titleEs: `¿Puede una bici tener más momentum que un camión?`,
  hook: {
    q: `Can a bicycle have more momentum than a truck?`, isNew: true, context: `Travel`, art: `biketruck`,
    intro: `Sports announcers say a team "has momentum". In physics, it's a number you can calculate for anything that moves. A bike with its rider is 80 kg. A truck is about 8,000 kg.`,
    notice: `Roll a pen and then a full bottle at the same speed. Which one is easier to stop?`,
    wonder: `Write one question you have about stopping things that move.`,
    predictQ: `Could the bike ever have more momentum?`,
    options: [`Yes, if the truck is hardly moving`, `No: the truck always weighs more`, `Only if the bike goes downhill`],
    leads: `Momentum`
  },
  notes: {
    subtitle: `Mass in motion`,
    idea: `Momentum is mass times velocity. It tells how hard it is to stop something. It's a vector: it has a direction.`,
    diagram: { art: `pcompare` },
    law: { title: `Momentum`, html: LAW(`p = m × v`) + sm(`Unit: <b>kg·m/s</b>. It points the same way as v.`) + tab([`Object`, `p (kg·m/s)`], [[`fastball, 0.145 kg at 42 m/s`, `6.1`], [`runner, 60. kg at 8.0 m/s`, `480`], [`car, 1,200 kg at 25 m/s`, `30,000`]]) },
    words: [[`momentum, p`, `mass × velocity`], [`vector`, `it has a direction`], [`at rest`, `v = 0, so p = 0`], [`opposite`, `with a different sign`]],
    example: {
      q: `Which is harder to stop: a 0.145 kg fastball at 42 m/s or a 7.0 kg bowling ball at 1.0 m/s?`,
      steps: [`Asked for: the one with more momentum.`, `Fastball: 0.145 kg, 42 m/s. Bowling ball: 7.0 kg, 1.0 m/s.`, `p = m × v for each one`, `0.145 × 42 = 6.1; 7.0 × 1.0 = 7.0`, `<b>The bowling ball: 7.0 kg·m/s</b>`, `Both have the same unit, so you can compare. OK.`, `They're close: speed makes up for the small mass.`]
    },
    watch: `Something heavy at rest has <b>zero</b> momentum. <span class="tag c">E02</span> Momentum isn't a force or an energy. <span class="tag c">E01</span> Going left? Then p is negative. <span class="tag c">E03</span> Grams to kilograms first. <span class="tag c">E04</span>`,
    say: [`It has more momentum because…`, `Its momentum is negative because…`]
  },
  practice: {
    subtitle: `How much momentum?`,
    p1: { q: `A 70. kg skater moves at 6.0 m/s to the left. Right is positive.`, fill: `v = ___ m/s<br>p = ___ × ___<br>p = ___ kg·m/s` },
    p2: { q: `A 1,500 kg car goes 20. m/s. How fast must a 6,000 kg truck go to have the same momentum?`, hint: `write p = p, with m × v on each side.` },
    p3: { q: `Three football players on the same line. Right is positive.`, table: { head: [`Player`, `m (kg)`, `v (m/s)`], rows: [[`A`, `110`, `+4.0`], [`B`, `80.`, `−6.0`], [`C`, `95`, `+5.0`]] }, parts: [`a) Find the momentum of each one. Whose is the biggest in size?`, `b) A and B run into each other and hold on. Which way do they go?`] },
    transfer: { title: `parking a giant`, q: `A loaded cargo ship is 2.0 × 10⁸ kg. Near the port, it moves at only 0.50 m/s, slower than you walk. Even so, tugboats start to slow it down very far from the dock. Why?` }
  },
  exit: {
    q1: { q: `A 10,000 kg truck is parked. Its momentum is…`, opts: [`10,000 kg·m/s`, `98,000 kg·m/s`, `zero`, `impossible to know`], inline: true, because: true },
    q2: { q: `A 0.50 kg ball goes from +4.0 m/s to −4.0 m/s. Its change in momentum is…`, opts: [`0 kg·m/s`, `−4.0 kg·m/s`, `+4.0 kg·m/s`, `−2.0 kg·m/s`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula la cantidad de movimiento con su signo y compara objetos de distinta masa y velocidad.`,
    antes: [`Repasar velocidad con signo (PHYS-01.02).`, `Tener dos objetos que rueden, uno ligero y uno pesado.`, `Aclarar que «momentum» en español es cantidad de movimiento.`],
    demo: `Rueda una pluma y luego una botella llena. Pide que las detenga con un dedo y compare.`,
    errores: [[`«Lo más pesado siempre tiene más.»`, `"Even if it's parked?"`], [`«Momentum es fuerza.»`, `"What are the units of each one?"`], [`«El signo no importa.»`, `"What happens when two players run into each other head-on?"`]],
    A: `Tabla de m, v y p con números enteros; ordenar objetos de menor a mayor.`,
    B: `Cambio de momentum cuando algo rebota, con signos, y suma de momentos de un sistema.`,
    nota: `Tema de 0.5 sesión: se puede unir con el inicio de PHYS-05.02 en la misma hora.`,
    codes: [[`E02`, `creer que p depende solo de la masa`], [`E03`, `perder el signo`], [`E04`, `usar gramos`]]
  },
  key: {
    hook: `<b>A</b>. Momentum depends on the mass and on the velocity. A cyclist at 8.0 m/s has 640 kg·m/s. A truck that creeps at 0.050 m/s has only 400. A parked truck has zero.`,
    p1: `−6.0; 70. × (−6.0); −420 kg·m/s.`,
    p2: `1,500 × 20. = 6,000 × v; v = 5.0 m/s.`,
    p3: `a) A +440, B −480, C +475 kg·m/s. B has the biggest one in size. b) 440 − 480 = −40 kg·m/s: to the left, very slowly.`,
    transfer: `Claim: the ship is very hard to stop, even at that speed. Evidence: p = 2.0 × 10⁸ × 0.50 = 1.0 × 10⁸ kg·m/s, as much as 3,300 cars on a highway. Reasoning: to take away so much momentum with the force of a few tugboats, they need a lot of time.`,
    x1: `<b>C</b>: v = 0, so p = 0.`,
    x2: `<b>B</b>: 0.50 × (−4.0 − 4.0) = −4.0 kg·m/s.`
  }
},

/* ===================== PHYS-05.02 ===================== */
{
  code: `PHYS-05.02`, titleEs: `¿Cómo salva una funda blanda al teléfono que se cae?`,
  hook: {
    q: `How does a soft case save a phone that falls?`, isNew: true, context: `Technology`, art: `phonecase`,
    intro: `Two identical phones slip off the same table. They hit the floor at the same speed. One screen turns into a spider web. The other phone, in a soft case, survives.`,
    notice: `Press your thumb on a phone case, a helmet pad or a shoe sole. What does it do?`,
    wonder: `Write one question you have about breaking things.`,
    predictQ: `What does the soft case do?`,
    options: [`It makes the phone fall more slowly`, `It makes the stop last longer`, `It takes away the phone's momentum before it lands`],
    leads: `Impulse`
  },
  notes: {
    subtitle: `Force and time`,
    idea: `To stop something, you need an impulse: force × time. If the stop takes longer, the force is smaller.`,
    diagram: { art: `impulse2` },
    law: { title: `Impulse–momentum theorem`, html: LAW(`J = F × Δt = Δp`) + LAW(`F × Δt = m(v − v₀)`, 15.5) + sm(`Unit: N·s, the same as kg·m/s.`) + sm(`The impulse is the <b>area</b> under a force–time graph.`) },
    words: [[`impulse, J`, `force × time it acts`], [`Δp`, `change in momentum`], [`Δt`, `how long the contact lasts`], [`cushion`, `make a hit softer`]],
    example: {
      q: `A 0.20 kg phone hits the floor at 4.4 m/s and stops. Bare, it takes 0.0010 s. In its case, 0.0050 s. Find the force in each case.`,
      steps: [`Asked for: average force, with and without the case.`, `m = 0.20 kg; v₀ = 4.4 m/s; v = 0.`, `F = Δp ÷ Δt; Δp is the same in both.`, `Δp = 0.88 kg·m/s; 0.88 ÷ 0.0010 and 0.88 ÷ 0.0050`, `<b>880 N bare; 180 N in its case</b>`, `5 times the time, 5 times less force. OK.`, `880 N is like an adult standing on the phone's corner.`]
    },
    watch: `The case doesn't change Δp: the phone stops in both cases. It changes the <b>time</b>. <span class="tag c">E02</span> If something bounces, Δp is bigger than if it just stops. <span class="tag c">E03</span> Milliseconds to seconds. <span class="tag c">E04</span>`,
    say: [`The change in momentum is the same, but…`, `More time means less force because…`]
  },
  practice: {
    subtitle: `Hit, kick, land`,
    p1: { q: `A bat hits a 0.15 kg ball at rest on a tee. The ball leaves at 40. m/s. The contact lasts 0.010 s.`, fill: `Δp = ___ × ___ = ___ N·s<br>F = ___ ÷ ___<br>F = ___ N` },
    p2: { q: `A 70. kg gymnast lands at 5.0 m/s. With stiff legs, she stops in 0.020 s. With bent knees, in 0.25 s. Find the force each time.`, hint: `find Δp once. It works for both.` },
    p3: { tag: `Graph`, q: `This is the force of a foot on a 0.45 kg soccer ball at rest: <div style="max-width:380px;margin:2px auto 0">${window.ART.ftri()}</div>`, parts: [`a) Find the impulse. Remember: 1 ms = 0.001 s.`, `b) How fast does the ball leave?`] },
    transfer: { title: `airbags and your own design`, q: `A 60. kg passenger moves at 15 m/s when the car stops. Against a hard dashboard, the stop takes 0.010 s. With a belt and an airbag, 0.15 s.`, cols: [[`Hard dashboard`, `Force, in N`], [`Belt and airbag`, `Force, in N`], [`Your design`, `How would you protect an egg that falls 2 m?`]] }
  },
  exit: {
    q1: { q: `An airbag protects people because it…`, opts: [`makes their momentum change less`, `makes the stop last longer`, `takes away their mass`, `pushes harder than the dashboard`], because: true },
    q2: { q: `A force of 20. N acts for 3.0 s. The impulse is…`, opts: [`6.7 N·s`, `23 N·s`, `17 N·s`, `60. N·s`], inline: true }
  },
  guide: {
    objetivo: `El alumno usa el teorema impulso–momentum para calcular fuerzas en choques y explicar diseños de seguridad.`,
    antes: [`Repasar cambio de momentum con signos (PHYS-05.01).`, `Tener una esponja o una almohada y un objeto que no se rompa.`, `Repasar milisegundos a segundos.`],
    demo: `Deja caer una goma sobre la mesa y luego sobre una almohada. Pregunta en cuál tarda más en detenerse.`,
    errores: [[`«La funda hace que caiga más lento.»`, `"Do they fall from the same height?"`], [`«La funda quita momentum.»`, `"What is the final velocity in both cases?"`], [`«Rebotar es más suave que detenerse.»`, `"Which one changes its velocity more?"`]],
    A: `Tabla con Δp fijo y tiempos distintos: ver cómo baja la fuerza al duplicar el tiempo.`,
    B: `Diseñar un empaque para un huevo con restricciones de tamaño y materiales (HS-PS2-3).`,
    codes: [[`E02`, `creer que cambia Δp y no el tiempo`], [`E04`, `usar milisegundos sin convertir`], [`E03`, `signo de v al rebotar`]]
  },
  key: {
    hook: `<b>B</b>. Both phones land at the same speed and end up at rest, so Δp is the same. The soft case squeezes, and the stop takes several times longer. With the same impulse and more time, the force on the glass is much smaller.`,
    p1: `0.15 × 40. = 6.0; 6.0 ÷ 0.010; 600 N.`,
    p2: `Δp = 70. × 5.0 = 350 kg·m/s. Stiff legs: 350 ÷ 0.020 = 17,500 N (18,000). Bent knees: 350 ÷ 0.25 = 1,400 N.`,
    p3: `a) Area: ½ × 0.010 s × 900 N = 4.5 N·s. b) 4.5 ÷ 0.45 = 10. m/s.`,
    transfer: `Hard dashboard: 60. × 15 ÷ 0.010 = 90,000 N. Belt and airbag: 900 ÷ 0.15 = 6,000 N, 15 times less. Your design: anything that makes the stop last longer, such as foam, crumpled paper or a parachute that lowers the speed before the hit.`,
    x1: `<b>B</b>: same Δp, more time, less force.`,
    x2: `<b>D</b>: 20. × 3.0 = 60. N·s.`,
    note: `El temario sugería las bolsas de aire como hook; ya se usan en química (CHEM-12.05), así que aquí quedaron como transfer. Los tiempos de contacto son valores de ejemplo.`
  }
},

/* ===================== PHYS-05.03 ===================== */
{
  code: `PHYS-05.03`, titleEs: `¿Cómo avanza un cohete en el espacio vacío?`,
  hook: {
    q: `How can a rocket move through empty space?`, isNew: true, context: `Space`, art: `rocketspace`,
    intro: `A swimmer pushes on the water. A runner pushes on the ground. A plane pushes on the air. But in space there's nothing to push on. In 1920, a newspaper even said that a rocket could never work there.`,
    notice: `Blow up a balloon and let it go. Which way does the air come out? Which way does the balloon go?`,
    wonder: `Write one question you have about space travel.`,
    predictQ: `What pushes a rocket forward in space?`,
    options: [`The launch pad, which gave it one big push`, `The gravity of the planets ahead`, `The gas that it throws out backward`],
    leads: `Conservation of momentum`
  },
  notes: {
    subtitle: `Nothing lost, nothing gained`,
    idea: `If no outside force acts on a system, its total momentum doesn't change. What one part gains, the other part loses.`,
    diagram: { art: `pushoff` },
    law: { title: `Conservation of momentum`, html: LAW(`Σp<sub>before</sub> = Σp<sub>after</sub>`) + sm(`Two objects that start at rest:`) + LAW(`0 = m₁v₁ + m₂v₂`, 15.5) + sm(`They go in opposite directions, and the lighter one goes faster.`) },
    words: [[`system`, `all the objects you count`], [`isolated`, `no net force from outside`], [`conserved`, `the total stays the same`], [`recoil`, `moving back after pushing`]],
    example: {
      q: `A 60. kg skater stands still on the ice and throws a 5.0 kg ball forward at 12 m/s. How fast does the skater move, and in which direction?`,
      steps: [`Asked for: velocity of the skater after the throw.`, `Before: all at rest, p = 0. Forward is positive.`, `System: skater + ball. 0 = m₁v₁ + m₂v₂`, `0 = 60. × v + 5.0 × 12; v = −60. ÷ 60.`, `<b>−1.0 m/s: backward</b>`, `Total: −60. + 60. = 0. OK.`, `12 times the mass, 12 times less speed.`]
    },
    watch: `Include <b>both</b> objects in the system. <span class="tag c">E08</span> Zero total doesn't mean that nothing moves: two momenta can cancel. <span class="tag c">E02</span> Velocities in opposite directions have opposite signs. <span class="tag c">E03</span>`,
    say: [`Before, the total momentum is…`, `It moves backward because…`]
  },
  practice: {
    subtitle: `Push and recoil`,
    p1: { q: `Two skaters at rest push each other. The 50. kg one moves at +3.0 m/s. The other one has a mass of 75 kg.`, fill: `0 = 50. × ___ + ___ × v<br>v = −___ ÷ ___<br>v = ___ m/s` },
    p2: { q: `A 100. kg astronaut floats at rest, 20. m from her ship. She throws a 2.0 kg wrench at 5.0 m/s, away from the ship. How long does it take her to reach it?`, hint: `first find how fast she moves.` },
    p3: { q: `Two lab carts at rest are pushed apart by a spring (example data).`, table: { head: [`m₁ (kg)`, `v₁ (m/s)`, `m₂ (kg)`, `v₂ (m/s)`], rows: [[`1.0`, `+0.60`, `1.0`, `−0.59`], [`1.0`, `+0.80`, `2.0`, `−0.41`], [`0.50`, `+0.90`, `1.5`, `−0.29`]] }, wide: true, parts: [`a) Find the total momentum after each trial. Is it conserved?`, `b) m₁ = 1.0 kg moves at +1.0 m/s. Predict v₂ for m₂ = 4.0 kg.`] },
    transfer: { title: `a real rocket engine`, q: `A small 1,000 kg rocket is in deep space. Every second, its engine throws out 2.0 kg of gas at 2,500 m/s, relative to the rocket.`, cols: [[`The gas`, `Its momentum each second`], [`The rocket`, `Force on it, in N`], [`The start`, `Its acceleration, in m/s²`]] }
  },
  exit: {
    q1: { q: `A person on a skateboard throws a heavy ball. Both were at rest. Right after, the total momentum is…`, opts: [`forward`, `backward`, `zero`, `bigger than before`], inline: true, because: true },
    q2: { q: `The person moves back more slowly than the ball goes forward because the person has…`, opts: [`less force on them`, `more mass`, `more friction`, `less momentum`], inline: true }
  },
  guide: {
    objetivo: `El alumno aplica la conservación de la cantidad de movimiento a retrocesos y explosiones en una dimensión.`,
    antes: [`Repasar momentum con signos (PHYS-05.01) y tercera ley (PHYS-03.05).`, `Tener un globo para la demostración.`, `Acordar el sentido positivo antes de cada problema.`],
    demo: `Infla un globo y suéltalo sin amarrar. Pregunta qué empuja a qué.`,
    errores: [[`«El cohete empuja el aire.»`, `"Is there any air up there?"`], [`«Si el total es cero, nada se mueve.»`, `"What do +150 and −150 add up to?"`], [`«El patinador y la pelota salen igual de rápido.»`, `"What has to be equal: v or p?"`]],
    A: `Dos objetos en reposo, con masas en razón simple (1 a 2, 1 a 3), y tabla antes/después.`,
    B: `Sistemas que ya se mueven antes de separarse, y empuje de un cohete.`,
    codes: [[`E03`, `signos de las velocidades`], [`E08`, `olvidar un objeto del sistema`], [`E02`, `creer que hace falta aire para empujar`]]
  },
  key: {
    hook: `<b>C</b>. The engine pushes gas backward at very high speed, and the gas pushes the rocket forward. The momentum of the gas and the one the rocket gains are equal and opposite. No air is needed. The newspaper corrected its mistake in 1969.`,
    p1: `3.0, 75; 150 ÷ 75; −2.0 m/s.`,
    p2: `v = 2.0 × 5.0 ÷ 100. = 0.10 m/s toward the ship; 20. ÷ 0.10 = 200 s, a bit more than 3 minutes.`,
    p3: `a) +0.01, −0.02 and +0.015 kg·m/s: almost zero every time, so yes, within the error of the lab. b) v₂ = −1.0 ÷ 4.0 = −0.25 m/s.`,
    transfer: `The gas: 2.0 × 2,500 = 5,000 kg·m/s each second. The rocket: 5,000 N, because F = Δp ÷ Δt. The start: 5,000 ÷ 1,000 = 5.0 m/s². As it uses up its fuel, its mass drops, and its acceleration grows.`,
    x1: `<b>C</b>: it was zero before, and nothing from outside changed it.`,
    x2: `<b>B</b>: same size of momentum, more mass, less speed.`,
    note: `El temario marca este hook como del banco, pero no está en la tabla 2.8.3. En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-05.04 ===================== */
{
  code: `PHYS-05.04`, titleEs: `¿Por qué se detiene en seco la bola blanca de billar?`,
  hook: {
    q: `Why does the cue ball stop dead when it hits another ball head-on?`, isNew: true, context: `Sports`, art: `cueball`,
    intro: `The white ball rolls fast, straight at the red one. Click! The white ball stops right there, as if someone had grabbed it. The red one shoots off at almost the same speed.`,
    notice: `Slide a coin into another one, head-on. What does each coin do?`,
    wonder: `Write one question you have about things that crash.`,
    predictQ: `Why does the white ball stop?`,
    options: [`The other ball takes all its momentum`, `The cloth of the table stops it`, `The red ball pushes harder than the white one`],
    leads: `Elastic and inelastic collisions`
  },
  notes: {
    subtitle: `Three kinds of collisions`,
    idea: `Momentum is conserved in every collision. Kinetic energy is conserved only in elastic ones.`,
    diagram: { art: `coll3`, mh: 200 },
    law: { title: `Before = after`, html: LAW(`m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′`, 14.5) + sm(`If they <b>stick together</b>:`) + LAW(`m₁v₁ + m₂v₂ = (m₁ + m₂)v′`, 14.5) + sm(`To classify, compare the kinetic energy (KE = ½mv²) before and after.`) },
    words: [[`elastic`, `KE stays the same`], [`inelastic`, `some KE becomes heat and sound`], [`perfectly inelastic`, `they stick together`], [`v′`, `velocity after the collision`]],
    example: {
      q: `A 1,500 kg car at 20. m/s hits a parked 1,000 kg car, and they stick together. Find their velocity. How much kinetic energy is lost?`,
      steps: [`Asked for: v′, and the KE lost.`, `Before: 1,500 kg at 20. m/s and 1,000 kg at 0.`, `They stick: m₁v₁ = (m₁ + m₂)v′. Then compare ½mv².`, `v′ = 30,000 ÷ 2,500 = 12 m/s; KE: 300,000 → 180,000 J`, `<b>12 m/s; 120,000 J lost (40%)</b>`, `12 is less than 20: more mass, same momentum. OK.`, `The lost energy bent metal and made heat and noise.`]
    },
    watch: `"Conserved" isn't the same for p and KE: always check which one. <span class="tag c">E02</span> The heavy object and the light one feel the same force. <span class="tag c">E02</span> Head-on: one velocity is negative. <span class="tag c">E03</span>`,
    say: [`Momentum is conserved because…`, `This collision is ___, because the kinetic energy…`]
  },
  practice: {
    subtitle: `Crash, bounce, stick`,
    p1: { q: `A 3.0 kg cart at 4.0 m/s hits a 1.0 kg cart at rest, and they stick.`, fill: `3.0 × ___ = (___ + ___) × v′<br>v′ = ___ ÷ ___<br>v′ = ___ m/s` },
    p2: { q: `A 0.50 kg ball at +2.0 m/s hits an equal ball at rest. The first one stops. How fast does the second one leave? Is it an elastic collision?`, hint: `momentum gives you the velocity. Then compare ½mv².` },
    p3: { q: `In three collisions, a 1.0 kg cart at +3.0 m/s hits a 1.0 kg cart at rest.`, table: { head: [`Collision`, `v₁′ (m/s)`, `v₂′ (m/s)`], rows: [[`A`, `0`, `+3.0`], [`B`, `+1.5`, `+1.5`], [`C`, `+0.5`, `+2.5`]] }, parts: [`a) Check that momentum is conserved in all three.`, `b) Classify each one with its kinetic energy.`] },
    transfer: { title: `cars that crumple on purpose`, q: `A 1,200 kg car hits a wall at 15 m/s and stops. A stiff car would stop in 0.050 s. A car with a front that crumples takes 0.15 s.`, cols: [[`Energy`, `KE before. Where does it go?`], [`Force`, `Stiff car and crumple zone`], [`Explain it`, `Why is it good that the front breaks?`]] }
  },
  exit: {
    q1: { q: `Two lumps of clay hit each other and stick. What is conserved?`, opts: [`kinetic energy only`, `momentum only`, `both`, `neither`], inline: true, because: true },
    q2: { q: `A 2.0 kg cart at 6.0 m/s hits a 4.0 kg cart at rest, and they stick. Now they move at…`, opts: [`3.0 m/s`, `6.0 m/s`, `2.0 m/s`, `12 m/s`], inline: true }
  },
  guide: {
    objetivo: `El alumno resuelve choques en una dimensión con conservación de momentum y los clasifica según su energía cinética.`,
    antes: [`Repasar conservación de momentum (PHYS-05.03) y KE = ½mv² (se retoma en PHYS-06.02).`, `Tener dos monedas iguales sobre una mesa lisa.`, `Opcional: una simulación gratuita de choques.`],
    demo: `Desliza una moneda contra otra igual, de frente. Pregunta qué pasó con el movimiento de la primera.`,
    errores: [[`«La energía cinética siempre se conserva.»`, `"What makes the noise in a crash?"`], [`«El objeto grande golpea más fuerte.»`, `"What does the third law say?"`], [`«Si se pegan, se detienen.»`, `"Where would the momentum go?"`]],
    A: `Tabla antes/después con dos renglones por objeto; empezar con choques en que se pegan.`,
    B: `Choques elásticos con dos incógnitas y choques de frente con signos.`,
    nota: `Tema de 1.5 sesiones: choques en que se pegan (Practice 1 y transfer) en la primera hora; clasificación (Practice 2–3) en la siguiente.`,
    codes: [[`E02`, `creer que KE siempre se conserva`], [`E03`, `signos en choques de frente`], [`E06`, `usar la fórmula de «se pegan» cuando rebotan`]]
  },
  key: {
    hook: `<b>A</b>. The balls have the same mass, and the collision is almost elastic. The white ball gives all its momentum and kinetic energy to the red one. They push each other with the same force, but one is slowed down and the other one is sped up.`,
    p1: `4.0, 3.0 + 1.0; 12 ÷ 4.0; 3.0 m/s.`,
    p2: `+2.0 m/s. KE before: ½ × 0.50 × 2.0² = 1.0 J. After: 1.0 J. It's elastic.`,
    p3: `a) Before: 3.0 kg·m/s. After: 3.0 in A, 1.5 + 1.5 in B, 0.5 + 2.5 in C. b) KE before: 4.5 J. A: 4.5 J, elastic. B: 2.25 J and the same velocity, perfectly inelastic. C: 3.25 J, inelastic.`,
    transfer: `Energy: ½ × 1,200 × 15² = 135,000 J; it bends metal and becomes heat and sound. Force: Δp = 18,000 kg·m/s; 360,000 N in the stiff car and 120,000 N with the crumple zone. Explain it: the front breaks so that the people don't. The stop lasts 3 times longer, so the force is 3 times smaller.`,
    x1: `<b>B</b>: when they stick, kinetic energy is always lost.`,
    x2: `<b>C</b>: 12 ÷ 6.0 = 2.0 m/s.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. La bola blanca se detiene del todo solo si llega sin rodar hacia delante; si rueda, avanza un poco después.`
  }
},

/* ===================== PHYS-05.05 ===================== */
{
  code: `PHYS-05.05`, titleEs: `¿Cómo se sabe a qué velocidad iba cada auto en un choque?`,
  hook: {
    q: `After a crash, how can an investigator tell how fast each car was going?`, isNew: true, context: `Forensics`, art: `crashmap`,
    intro: `Both drivers say: "I was going 30." There's no video and there are no witnesses. The investigator takes out a tape measure, looks at the marks on the road and asks for the weight of each car.`,
    notice: `Look at the drawing. Which way did the two cars go after the crash?`,
    wonder: `Write one question you have about how investigators work.`,
    predictQ: `Is that enough to find out the speeds?`,
    options: [`No: only the drivers can know`, `Yes, with the marks, the masses and the angle`, `Only if the cars weigh the same`],
    leads: `Collisions in two dimensions`
  },
  notes: {
    subtitle: `Momentum in x and y`,
    idea: `In two dimensions, momentum is conserved along x and along y, separately. Solve two easy problems, then put them together.`,
    diagram: { art: `pxy`, mh: 200 },
    law: { title: `Two equations`, html: LAW(`x: Σp<sub>x before</sub> = Σp<sub>x after</sub>`, 14.5) + LAW(`y: Σp<sub>y before</sub> = Σp<sub>y after</sub>`, 14.5) + sm(`Then: p = √(p<sub>x</sub>² + p<sub>y</sub>²) and tan θ = p<sub>y</sub> ÷ p<sub>x</sub>`) + sm(`If they stick, v′ = p ÷ (m₁ + m₂).`) },
    words: [[`component`, `the part along one axis`], [`resultant`, `the vector sum`], [`skid marks`, `lines left by tires`], [`intersection`, `where two streets cross`]],
    example: {
      q: `A 1,200 kg car goes east at 15 m/s. A 1,500 kg van goes north at 12 m/s. They crash and stick together. Find their velocity right after.`,
      steps: [`Asked for: size and direction of v′.`, `East is x; north is y. Total mass: 2,700 kg.`, `p<sub>x</sub> comes only from the car, and p<sub>y</sub> only from the van.`, `p<sub>x</sub> = 18,000; p<sub>y</sub> = 18,000; p = 25,500; v′ = 25,500 ÷ 2,700`, `<b>9.4 m/s, 45° north of east</b>`, `Equal components give 45°. OK.`, `It's slower than both cars were: some energy was lost.`]
    },
    watch: `Don't add x and y as plain numbers: use Pythagoras. <span class="tag c">E06</span> Find the components <b>before</b> you use conservation. <span class="tag c">E08</span> South and west are negative. <span class="tag c">E03</span>`,
    say: [`Along x, the momentum before is…`, `The y-components have to add up to…`]
  },
  practice: {
    subtitle: `Two axes, two equations`,
    p1: { q: `A 2.0 kg puck goes east at 3.0 m/s. A 1.0 kg puck goes north at 8.0 m/s. They stick.`, fill: `p<sub>x</sub> = ___; p<sub>y</sub> = ___ kg·m/s<br>p = √(___² + ___²) = ___<br>v′ = ___ ÷ 3.0 = ___ m/s` },
    p2: { q: `A toy at rest breaks into three equal pieces. One goes east at 10. m/s, and another one goes north at 10. m/s. How fast does the third one go, and where?`, hint: `the total was zero, in x and in y.` },
    p3: { q: `A pool ball moves along x at 4.00 m/s and hits an equal ball at rest. After the hit:`, table: { head: [`Ball`, `Speed (m/s)`, `Angle`], rows: [[`first`, `3.46`, `30.0° above x`], [`second`, `2.00`, `60.0° below x`]] }, parts: [`a) Add the x-components and the y-components of the velocities. Is momentum conserved?`, `b) Compare the sum of the v² before and after. Is it elastic?`] },
    transfer: { title: `the investigator's report`, q: `Two equal cars, one going east and one going north, stuck together. The marks show that right after the crash they moved at 10. m/s, 37° north of east. The limit was 13 m/s (30 mph).`, cols: [[`The car going east`, `Its speed before the crash`], [`The car going north`, `Its speed before the crash`], [`The report`, `Who was over the limit?`]] }
  },
  exit: {
    q1: { q: `In a two-dimensional collision, momentum is conserved…`, opts: [`only along x`, `only along y`, `along x and along y`, `only if it's elastic`], inline: true, because: true },
    q2: { q: `A ball moving along x hits another one. Afterwards, one has p<sub>y</sub> = +3 kg·m/s. The other one has p<sub>y</sub> =…`, opts: [`+3 kg·m/s`, `−3 kg·m/s`, `0 kg·m/s`, `+6 kg·m/s`], inline: true }
  },
  guide: {
    objetivo: `El alumno resuelve choques en dos dimensiones con conservación de momentum por componentes.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar componentes (PHYS-02.01) y choques en 1D (PHYS-05.04).`, `Comprobar que la calculadora esté en grados.`],
    demo: `Muestra el dibujo visto desde arriba. Pide que señale de dónde venía cada auto.`,
    errores: [[`«Sumo 6 + 8 = 14.»`, `"Do they point the same way?"`], [`«Si iba en x, no puede haber nada en y.»`, `"What do +3 and −3 add up to?"`], [`«No se puede saber sin video.»`, `"What do we know after the crash? What is conserved?"`]],
    A: `Dos objetos que llegan en ángulo recto y se pegan, con tabla de px y py.`,
    B: `Choques elásticos entre masas iguales (salen a 90°) y ángulos que no son rectos.`,
    codes: [[`E08`, `no separar en componentes`], [`E03`, `signos o seno y coseno`], [`E06`, `sumar magnitudes en lugar de vectores`]]
  },
  key: {
    hook: `<b>B</b>. The length of the marks tells how fast the cars moved right after the crash, and the angle tells in which direction. With the masses, conservation of momentum along each street gives the speed of each car before the crash.`,
    p1: `6.0, 8.0; 6.0² + 8.0², 10.; 10. ÷ 3.0 = 3.3 m/s.`,
    p2: `Its components have to be −10. and −10. m/s: 14 m/s to the southwest.`,
    p3: `a) x: 3.46 cos 30° + 2.00 cos 60° = 3.00 + 1.00 = 4.00. y: 1.73 − 1.73 = 0. Yes. b) 16.0 before; 12.0 + 4.00 = 16.0 after. It's elastic.`,
    transfer: `Each car has half of the total mass, so v = 2 × 10. × cos 37° = 16 m/s east, and v = 2 × 10. × sin 37° = 12 m/s north. The report: the car going east was over the limit (16 m/s is about 36 mph). The other one wasn't.`,
    x1: `<b>C</b>: each axis has its own equation.`,
    x2: `<b>B</b>: before the hit, the total along y was zero.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
}
);
}
