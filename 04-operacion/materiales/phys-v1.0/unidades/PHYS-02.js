/* Forth: kits v1.0, unidad PHYS-02 Motion in Two Dimensions. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
const dogTop = (x, y, r, k, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${path('M-20 0q-12-2-14-10', 'none', 4)}<ellipse cx="0" cy="0" rx="22" ry="10" fill="${c}" stroke="${F}" stroke-width="2.8"/>${path('M22-7l-4-8 10 3ZM22 7l-4 8 10-3Z', c, 2.4)}<circle cx="26" cy="0" r="9" fill="${c}" stroke="${F}" stroke-width="2.8"/><circle cx="35" cy="0" r="2.6" fill="${F}"/></g>`;

window.ART = Object.assign(window.ART || {}, {
  dogs: () => svg(300, 160, 'Seen from above, a person holds two leashes: a big dog pulls to the right and a small dog pulls up and to the right', `
    ${path('M88 96L196 124', 'none', 2.6)}${path('M88 88L166 42', 'none', 2.6)}
    <g transform="translate(74 92) rotate(20)"><ellipse cx="0" cy="0" rx="13" ry="27" fill="${BL}" stroke="${F}" stroke-width="3"/>${limb('M4-20L20-8', 6)}${limb('M4 20L20 8', 6)}<circle cx="1" cy="0" r="11" fill="${F}"/></g>
    ${dogTop(224, 131, 14, 1.35, C)}${dogTop(182, 32, -30, .85, W)}${tt(120, 26, 'small dog', 13, 'm', 700)}${tt(214, 100, 'big dog', 13, 'm', 700)}${tt(30, 128, '?', 28, 'm', 800, BR)}${tt(38, 26, 'from above', 12.5, 'm', 500)}`),

  tiptail: () => svg(440, 172, 'Vector addition tip to tail: 4 units to the right and then 3 units up make a resultant of 5 units; the resultant has components in x and y', `
    ${arr(20, 140, 180, 140, F, 4)}${arr(180, 140, 180, 22, F, 4)}${arr(20, 140, 178, 20, C, 5)}${ang(20, 140, 38, 0, 36)}${tt(70, 130, 'θ', 15, 'm', 800)}
    ${tt(100, 158, 'A = 4', 14, 'm', 700)}${tt(190, 86, 'B = 3', 14, 's', 700)}${tt(84, 66, 'R = 5', 15, 'e', 800, BR)}
    ${pill(250, 14, 182, 142, I)}${tt(341, 36, 'break it, add it', 13.5, 'm', 800)}${arr(272, 122, 344, 58, C, 4)}${dash(272, 122, 344, 122)}${dash(344, 122, 344, 58)}
    ${tt(308, 140, 'x-component', 12, 'm', 600)}${tt(350, 88, 'y-', 12, 's', 600)}${tt(350, 103, 'component', 12, 's', 600)}`),

  nextlane: () => svg(300, 160, 'Two cars move to the right in neighboring lanes of a highway; the one next to you has a question mark over it', `
    <path d="M0 40H300V148H0Z" fill="${GR}"/><path d="M0 40H300M0 148H300" stroke="${F}" stroke-width="3"/><path d="M8 94H300" stroke="${W}" stroke-width="3" stroke-dasharray="14 10"/>
    ${car(150, 82, .82, W)}${car(40, 138, .92, C)}${arr(242, 66, 284, 66, YE, 4)}${arr(146, 122, 200, 122, YE, 4)}${tt(236, 126, 'you', 16, 's', 800, W)}${tt(130, 72, '?', 28, 'm', 800, YE)}${tt(150, 24, 'both going forward', 14, 'm', 700)}`),

  boatriver: () => svg(440, 176, 'A boat heads straight across a river at 4 meters per second while the current carries it at 3 meters per second; from the shore it moves diagonally at 5 meters per second', `
    <rect x="0" y="16" width="250" height="140" fill="${SKY}"/><path d="M0 16H250M0 156H250" stroke="${F}" stroke-width="3"/>${[[150, 34], [190, 62], [20, 60], [14, 110], [206, 128]].map(([x, y]) => path(`M${x} ${y}q6-5 12 0t12 0`, 'none', 1.8, BL)).join('')}
    ${arr(70, 140, 70, 36, F, 4)}${arr(70, 140, 148, 140, F, 4)}${arr(70, 140, 146, 38, C, 5)}${dash(70, 36, 148, 36)}${dash(148, 140, 148, 36)}
    ${path('M62 150v-14q8-14 16 0v14Z', RD, 2.6)}${tt(62, 84, '4 m/s', 13.5, 'e', 700)}${tt(158, 144, '3 m/s', 13.5, 's', 700)}${tt(156, 104, '5 m/s', 14, 's', 800, BR)}
    ${tt(262, 44, 'in the water', 14, 's', 700)}${tt(262, 62, '4 m/s, straight across', 13, 's', 500)}${tt(262, 92, '+ the current', 14, 's', 700)}${tt(262, 110, '3 m/s, downstream', 13, 's', 500)}${tt(262, 140, '= from the shore', 14, 's', 800, BR)}${tt(262, 158, '5 m/s, diagonal', 13, 's', 500)}`),

  arcshot: () => svg(300, 168, 'A basketball player shoots; the ball follows a high arc toward the hoop', `
    ${ground(4, 296, 154)}${fig(54, 154, .92, { ra: [[16, -86], [14, -108]], la: [[10, -84], [22, -104]], ll: [[-2, -24], [-10, -3]], lr: [[10, -24], [8, -3]], rot: 2, shirt: BL })}
    <path d="M262 154V44" stroke="${F}" stroke-width="6"/>${rect(250, 26, 9, 50, W, 0, 2.6)}${path('M216 68H250', 'none', 4.5, RD)}${path('M218 70l5 22h18l5-22M224 70l10 22M240 70l-10 22', 'none', 1.6)}
    <path d="M82 46Q156 -22 232 62" fill="none" stroke="${F}" stroke-width="2.4" stroke-dasharray="6 6"/>${circ(76, 48, 11, C, 2.6)}${path('M76 37v22M65 48h22', 'none', 1.6)}${circ(152, 14, 11, C, 2.6)}${path('M152 3v22M141 14h22', 'none', 1.6)}`),

  projcomp: () => {
    const X = t => 40 + t * 62, Y = t => 144 - (100 * t - 25 * t * t) * 1.12;
    return svg(440, 178, 'A projectile path with velocity components: the horizontal arrow stays the same while the vertical one shrinks, is zero at the top and then points down', `
      ${ground(20, 330, 146)}<path d="${plot(t => Y(t), 0, 4, 40).map(([t, y], i) => `${i ? 'L' : 'M'}${X(t).toFixed(1)} ${y.toFixed(1)}`).join('')}" fill="none" stroke="${F}" stroke-width="2.2" stroke-dasharray="5 5"/>
      ${[0, 1, 2, 3].map(t => { const x = X(t), y = Y(t), v = (100 - 50 * t) * .4; return arr(x, y, x + 40, y, C, 3.6) + (v ? arr(x, y, x, y - v, F, 3.6) : '') + circ(x, y, 6, YE, 2.2); }).join('')}
      ${tt(X(2) + 4, Y(2) - 14, 'top: only the horizontal part', 12.5, 'm', 600)}
      ${pill(338, 14, 98, 62, CR)}${tt(387, 34, 'horizontal', 13, 'm', 700, BR)}${tt(387, 51, 'never', 12.5, 'm', 500)}${tt(387, 66, 'changes', 12.5, 'm', 500)}
      ${pill(338, 84, 98, 62, SS)}${tt(387, 104, 'vertical', 13, 'm', 700)}${tt(387, 121, 'loses 9.8 m/s', 12.5, 'm', 500)}${tt(387, 136, 'each second', 12.5, 'm', 500)}`);
  },

  hose: () => svg(300, 160, 'A person holds a garden hose; three dashed lines show three possible angles for the water', `
    ${ground(4, 296, 146)}${fig(56, 146, .9, { ra: [[14, -62], [28, -58]], la: [[10, -58], [24, -54]], shirt: YE })}${limb('M10 142Q36 150 44 120T78 92', 5, '#6d9a6b')}${path('M76 98L92 84', 'none', 9)}
    ${[[20, 'low'], [45, 'halfway'], [70, 'steep']].map(([a, s]) => { const r = a * Math.PI / 180, L = a === 70 ? 66 : 92; return dash(94 + 6 * Math.cos(r), 82 - 6 * Math.sin(r), 94 + L * Math.cos(r), 82 - L * Math.sin(r), BL, 4) + tt(94 + (L + 8) * Math.cos(r) + (a === 70 ? -4 : 2), 82 - (L + 8) * Math.sin(r) + 4, s, 13.5, 's', 700); }).join('')}
    ${tt(232, 132, 'where does it land?', 13, 'm', 600)}`),

  angles3: () => {
    const p = a => { const r = a * Math.PI / 180, k = 330, v2 = k; const T = 2 * Math.sin(r); return plot(t => 146 - (Math.sin(r) * t - t * t / 2) * v2, 0, T, 40).map(([t, y]) => [30 + Math.cos(r) * t * v2, y]); };
    return svg(440, 176, 'Three paths with the same speed: 45 degrees goes the farthest, and 30 and 60 degrees land at the same place', `
      ${ground(16, 424, 148)}${line(p(60), F, 3.2)}${line(p(45), C, 4.5)}${line(p(30), F, 3.2, 'none', 'stroke-dasharray="8 5"')}
      ${tt(92, 56, '60°', 14, 'e', 800)}${tt(320, 98, '45°', 15, 's', 800, BR)}${tt(150, 98, '30°', 14, 'm', 800)}
      ${dot(316, 147, 6)}${dot(360, 147, 6, C)}${tt(312, 174, '30° and 60°', 12.5, 'e', 700)}${tt(362, 174, '45°: farthest', 12.5, 's', 700, BR)}`);
  }
});

(window.KITS ||= []).push(

/* ===================== PHYS-02.01 ===================== */
{
  code: `PHYS-02.01`, titleEs: `Paseas dos perros y cada uno jala hacia otro lado: ¿a dónde vas?`,
  hook: {
    q: `You're walking two dogs, and each one pulls a different way. Which way do you go?`, isNew: true, context: `Everyday`, art: `dogs`,
    intro: `The big dog smells a taco truck. The small one sees a squirrel. Both leashes are in your hand, both dogs pull at the same time, and you can only move in one direction.`,
    notice: `Pull a shoe with two strings in different directions. Draw the path it follows.`,
    wonder: `Write one question you have about pushing or pulling in two directions.`,
    predictQ: `You'll be pulled…`,
    options: [`toward the big dog, and that's it`, `somewhere in between, closer to the big dog`, `nowhere: the two pulls cancel`],
    leads: `Vector addition and components`
  },
  notes: {
    subtitle: `Adding arrows`,
    idea: `To add vectors, put them tip to tail. The resultant goes from the start of the first one to the tip of the last one.`,
    diagram: { art: `tiptail` },
    law: { title: `Components make it easy`, html: LAW(`A<sub>x</sub> = A cos θ`, 15.5) + LAW(`A<sub>y</sub> = A sin θ`, 15.5) + sm(`Add all the x parts, then all the y parts:`) + LAW(`R = √(R<sub>x</sub>² + R<sub>y</sub>²)`, 15.5) + LAW(`tan θ = R<sub>y</sub> ÷ R<sub>x</sub>`, 15.5) + sm(`θ is measured from the x-axis.`) },
    words: [[`resultant, R`, `the sum of the vectors`], [`component`, `the part along one axis`], [`tip to tail`, `one starts where the other ends`], [`perpendicular`, `at 90°`]],
    example: {
      q: `A hiker walks 5.0 km east and then 4.0 km at 60° north of east. How far is she from the start, and in which direction?`,
      steps: [`Asked for: size and angle of the resultant.`, `A = 5.0 km at 0°; B = 4.0 km at 60°.`, `Components: x = cos, y = sin. Add x with x, and y with y.`, `x = 5.0 + 2.0 = 7.0; y = 0 + 3.46 = 3.46; R = √(7.0² + 3.46²)`, `<b>7.8 km, 26° north of east</b>`, `It's less than 5.0 + 4.0 = 9.0 km. OK.`, `Two sides of a triangle are always longer than the third.`]
    },
    watch: `Don't add the sizes: 3 and 4 make 7 only if they point the same way. <span class="tag c">E02</span> cos goes with x only if θ is measured from the x-axis. <span class="tag c">E06</span> Left and down are negative. <span class="tag c">E03</span>`,
    say: [`Its x-component is ___ because…`, `The resultant points…`]
  },
  practice: {
    subtitle: `Break it, add it`,
    p1: { q: `A drone flies 60. m in a straight line, at 30° above the horizontal.`, fill: `x = 60. × cos ___ = ___ m<br>y = 60. × ___ = ___ m` },
    p2: { q: `You walk 3 blocks east and 4 blocks north. How many blocks away are you in a straight line? In which direction?`, hint: `draw the triangle. Which side is the resultant?` },
    p3: { q: `The two dogs from the hook. x is east and y is north.`, table: { head: [`Pull`, hw(`x (N)`, 180), hw(`y (N)`, 180)], rows: [[`Big dog: 50. N, east`, ``, ``], [`Small dog: 40. N, 60° north of east`, ``, ``], [`Total`, ``, ``], [`Size and angle of the total`, ``, ``]] }, parts: [] },
    transfer: { title: `the shortcut across the park`, q: `A rectangular park is 120 m long and 90. m wide. You can walk along two of its sides or straight across the grass. You walk at 1.4 m/s.`, cols: [[`Along the sides`, `Distance and time`], [`Across the grass`, `Distance and time`], [`Compare`, `What do both walks have in common?`]] }
  },
  exit: {
    q1: { q: `Two vectors have sizes of 3 and 4. Their sum can never have a size of…`, opts: [`1`, `5`, `7`, `8`], inline: true, because: true },
    q2: { q: `A 10. N force points 60° above the x-axis. Its x-component is…`, opts: [`5.0 N`, `8.7 N`, `10. N`, `17 N`], inline: true }
  },
  guide: {
    objetivo: `El alumno suma vectores de forma gráfica y por componentes, y da la magnitud y la dirección de la resultante.`,
    antes: [`Repasar seno, coseno y Pitágoras (PHYS-00.05).`, `Comprobar que la calculadora esté en grados.`, `Tener dos lápices o flechas de papel para la suma punta con cola.`],
    demo: `Muestra los perros. Pide que dibuje una flecha para su propio movimiento antes de elegir.`,
    errores: [[`«3 más 4 siempre es 7.»`, `"What if they point in opposite directions?"`], [`«Gana el más fuerte y ya.»`, `"Does the small dog's pull disappear?"`], [`«x siempre lleva coseno.»`, `"Where is the angle measured from?"`]],
    A: `Solo vectores perpendiculares, con dibujo a escala en papel cuadriculado antes de usar Pitágoras.`,
    B: `Tres o más vectores, ángulos en otros cuadrantes y el vector que equilibra a la suma.`,
    codes: [[`E02`, `sumar magnitudes directamente`], [`E06`, `cambiar seno por coseno`], [`E03`, `signos en otros cuadrantes`]]
  },
  key: {
    hook: `<b>B</b>. Forces are vectors, so both pulls count. The resultant is between them and closer to the bigger one. They would cancel only if they had the same size and opposite directions.`,
    p1: `cos 30°: 52 m; sin 30°: 30. m.`,
    p2: `√(3² + 4²) = 5 blocks; tan θ = 4 ÷ 3, so 53° north of east.`,
    p3: `Big dog: 50. and 0. Small dog: 40. cos 60° = 20. and 40. sin 60° = 35. Total: 70. and 35. Size: √(70.² + 35²) = 78 N; angle: 26° north of east (27° if you use the rounded 35). It's closer to the big dog.`,
    transfer: `Along the sides: 210 m, 150 s. Across: √(120² + 90.²) = 150 m, 107 s (about 110 s). Compare: the shortcut saves 60 m and about 43 s. Both walks have the same displacement: 150 m from one corner to the other.`,
    x1: `<b>D</b>: the biggest sum is 3 + 4 = 7, and the smallest is 4 − 3 = 1.`,
    x2: `<b>A</b>: 10. × cos 60° = 5.0 N.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-02.02 ===================== */
{
  code: `PHYS-02.02`, titleEs: `¿Por qué el auto de al lado parece ir hacia atrás?`,
  hook: {
    q: `You're both driving forward. Why does the car next to you seem to roll backward?`, isNew: true, context: `Travel`, art: `nextlane`,
    intro: `You look out the side window on the highway. The car in the next lane slides slowly backward past your window. Its wheels are turning forward, and nobody is in reverse.`,
    notice: `On your next ride, watch a car in the next lane. Does it go forward or backward for you?`,
    wonder: `Write one question you have about how motion looks from a moving car.`,
    predictQ: `What's going on?`,
    options: [`It's moving forward, but more slowly than you`, `It's really going in reverse`, `It's an illusion made by the glass`],
    leads: `Relative velocity`
  },
  notes: {
    subtitle: `Who is watching?`,
    idea: `Velocity depends on who measures it. When something moves inside something that moves, the velocities add as vectors.`,
    diagram: { art: `boatriver` },
    law: { title: `Two useful rules`, html: sm(`<b>1. Riding on something that moves:</b>`) + LAW(`v<sub>ground</sub> = v<sub>in the water</sub> + v<sub>water</sub>`, 14.5) + sm(`<b>2. How another object looks to you:</b>`) + LAW(`v<sub>relative</sub> = v<sub>object</sub> − v<sub>you</sub>`, 14.5) + sm(`Same line: use + and −. At 90°: use Pythagoras.`) },
    words: [[`relative velocity`, `seen from a moving object`], [`frame of reference`, `the point of view you use`], [`current`, `the motion of the water`], [`headwind / tailwind`, `against you / with you`]],
    example: {
      q: `A boat moves at 4.0 m/s through the water, pointing straight across a river 80. m wide. The current is 3.0 m/s. How fast does it move, seen from the shore? How long does it take?`,
      steps: [`Asked for: speed from the shore and time to cross.`, `Across: 4.0 m/s. Downstream: 3.0 m/s. They're at 90°.`, `v = √(across² + downstream²); time uses only "across".`, `√(16 + 9.0) = 5.0 m/s; t = 80. ÷ 4.0`, `<b>5.0 m/s; 20. s</b>`, `5.0 is bigger than each part and smaller than 7.0. OK.`, `Meanwhile, the current carries it 3.0 × 20. = 60. m downstream.`]
    },
    watch: `The current doesn't change the time to cross: it's perpendicular. <span class="tag c">E02</span> Choose a positive direction before you subtract. <span class="tag c">E03</span> Always say "relative to what". <span class="tag c">E05</span>`,
    say: [`Relative to the ground, it moves…`, `Seen from my car, it goes…`]
  },
  practice: {
    subtitle: `Points of view`,
    p1: { q: `You drive at 28 m/s. The car in the next lane goes 25 m/s in the same direction.`, fill: `v<sub>relative</sub> = ___ − ___<br>v<sub>relative</sub> = ___ m/s<br>For you, it moves ___` },
    p2: { q: `A moving walkway at the airport is 66 m long and moves at 0.80 m/s. You walk on it at 1.4 m/s. How long does it take you to get to the end?`, hint: `both velocities point the same way.` },
    p3: { q: `A plane flies at 250. m/s through the air. The wind is 40. m/s.`, table: { head: [`Wind`, `Direction`], rows: [[`tailwind`, `with the plane`], [`headwind`, `against the plane`], [`crosswind`, `at 90° to the plane`]] }, parts: [`a) Find the plane's speed relative to the ground in each case.`, `b) How many minutes does it take to fly 500. km with the tailwind? And with the headwind?`] },
    transfer: { title: `why is the flight back longer?`, q: `Dallas and New York are about 2,200 km apart. A jet flies at 900. km/h through the air. High up, a wind of 100. km/h often blows from west to east.`, cols: [[`Dallas → New York`, `Speed over the ground and time`], [`New York → Dallas`, `Speed over the ground and time`], [`Explain it`, `Would no wind be fairer?`]] }
  },
  exit: {
    q1: { q: `You point straight across a river and swim. There's a current. Seen from the shore, you move…`, opts: [`straight across`, `straight downstream`, `backward`, `diagonally, partly downstream`], because: true },
    q2: { q: `Two trains move toward each other, each at 30 m/s. Seen from one, the other one moves at…`, opts: [`0 m/s`, `30 m/s`, `60 m/s`, `900 m/s`], inline: true }
  },
  guide: {
    objetivo: `El alumno suma y resta velocidades en una y dos dimensiones para describir el movimiento desde distintos marcos de referencia.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar suma de vectores perpendiculares (PHYS-02.01).`, `Opcional: un video corto grabado desde la ventana de un auto o un tren.`],
    demo: `Muestra el dibujo. Pide que imagine que va sentado en el auto de abajo y mira por la ventana.`,
    errores: [[`«Si se ve hacia atrás, va en reversa.»`, `"What would a person standing on the sidewalk see?"`], [`«La corriente hace que tarde más en cruzar.»`, `"Does the current push you toward the other shore?"`], [`«La velocidad es una sola.»`, `"How fast are you moving now, relative to the Sun?"`]],
    A: `Solo casos en una línea, con personas y bandas transportadoras.`,
    B: `Hallar hacia dónde debe apuntar el bote para llegar justo enfrente, y cuánto tarda.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-02.01 en la misma hora.`,
    codes: [[`E03`, `restar en el orden contrario`], [`E02`, `creer que la corriente cambia el tiempo de cruce`], [`E05`, `no decir respecto a qué`]]
  },
  key: {
    hook: `<b>A</b>. Both cars move forward relative to the road, but yours is faster. Relative to you, the other car has a velocity that points backward. Someone on the sidewalk would see both going forward.`,
    p1: `25 − 28; −3 m/s; backward, at 3 m/s.`,
    p2: `1.4 + 0.80 = 2.2 m/s; 66 ÷ 2.2 = 30. s.`,
    p3: `a) Tailwind 290. m/s; headwind 210. m/s; crosswind √(250.² + 40.²) = 253 m/s. b) 500,000 ÷ 290. = 1,720 s = 28.7 min; 500,000 ÷ 210. = 2,380 s = 39.7 min.`,
    transfer: `To New York: 1,000 km/h; 2.2 h. To Dallas: 800 km/h; 2.75 h. Explain it: the round trip takes 4.95 h with wind and 4.89 h without it. The wind takes away more time than it gives, because the plane spends longer flying against it.`,
    x1: `<b>D</b>: your velocity across and the current add up.`,
    x2: `<b>C</b>: 30 − (−30) = 60 m/s.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. La rapidez del viento es un valor de ejemplo.`
  }
},

/* ===================== PHYS-02.03 ===================== */
{
  code: `PHYS-02.03`, titleEs: `¿Por qué se lanza el balón de basquetbol en arco?`,
  hook: {
    q: `Why do basketball players shoot the ball in an arc?`, isNew: true, context: `Sports`, art: `arcshot`,
    intro: `The shortest way to the hoop is a straight line. But at the free-throw line, everybody sends the ball up first. Even the best players in the world shoot it in an arc.`,
    notice: `Toss a crumpled sheet of paper into a trash can. Draw the path it follows.`,
    wonder: `Write one question you have about throwing things.`,
    predictQ: `Once the ball has left the player's hand, what acts on it?`,
    options: [`The push of the hand, until it runs out`, `Nothing, until it starts to fall`, `Only gravity, and a little air`],
    leads: `Projectile motion`
  },
  notes: {
    subtitle: `Two motions at once`,
    idea: `A projectile moves sideways at a constant velocity and, at the same time, it's in free fall. One doesn't change the other.`,
    diagram: { art: `projcomp`, mh: 200 },
    law: { title: `Split it: x and y`, html: tab([``, `Horizontal`, `Vertical`], [[`a`, `0`, `−g`], [`v`, `v₀ cos θ`, `v₀ sin θ − gt`], [`position`, `x = v₀ cos θ · t`, `y = h₀ + v₀ sin θ · t − ½gt²`]]) + sm(`<b>Time</b> is the same in both columns. Find it with one, and use it in the other.`) },
    words: [[`projectile`, `only gravity acts on it`], [`trajectory`, `the path it follows`], [`range`, `horizontal distance it covers`], [`independent`, `one doesn't affect the other`]],
    example: {
      q: `A ball rolls off a table 0.80 m high at 2.0 m/s. How far from the table does it land?`,
      steps: [`Asked for: horizontal distance.`, `x: v = 2.0 m/s. y: v₀ = 0; it falls 0.80 m.`, `Time from the vertical: ½gt² = 0.80. Then x = v × t.`, `t = √(2 × 0.80 ÷ 9.8) = 0.40 s; x = 2.0 × 0.40`, `<b>0.81 m from the table</b>`, `m/s × s = m. The mass isn't needed. OK.`, `A faster ball lands farther, but takes the same 0.40 s.`]
    },
    watch: `At the top, only the <b>vertical</b> velocity is zero; the ball still moves sideways. <span class="tag c">E02</span> Don't use the whole v₀ in the equations: use its components. <span class="tag c">E06</span> sin is for the vertical part. <span class="tag c">E03</span>`,
    say: [`Horizontally, it…; vertically, it…`, `I find the time with the ___ motion.`]
  },
  practice: {
    subtitle: `Sideways and down`,
    p1: { q: `You kick a ball at 20. m/s, 30° above flat ground.`, fill: `v₀<sub>x</sub> = 20. × cos 30° = ___ m/s<br>v₀<sub>y</sub> = 20. × ___ = ___ m/s<br>t = 2 × ___ ÷ 9.8 = ___ s in the air` },
    p2: { q: `You flick a coin off a table 1.0 m high. At the same moment, another coin drops from the same height. Which one lands first? After how long?`, hint: `look only at the vertical motion.` },
    p3: { q: `A free throw (example data). The hoop is 3.05 m high and 4.20 m away.`, table: { head: [`t (s)`, `x (m)`, `y (m)`], rows: [[`0`, `0`, `2.00`], [`0.25`, `1.05`, `3.18`], [`0.50`, `2.10`, `3.75`], [`0.75`, `3.15`, `3.71`], [`1.00`, `4.20`, `3.05`]] }, parts: [`a) Find the horizontal velocity in each interval. Does it change?`, `b) Between which times is the ball at its highest point? Does it go in?`] },
    transfer: { title: `a drone with a first-aid kit`, q: `A rescue drone flies level at 10. m/s, 44 m above the ground. It has to drop a small first-aid kit on a marked spot. Ignore the air.`, cols: [[`Time to fall`, `Use the vertical motion`], [`Distance`, `How far does the kit move sideways?`], [`The plan`, `Where should the drone let go?`]] }
  },
  exit: {
    q1: { q: `At the highest point of its arc, a ball's velocity is…`, opts: [`zero`, `horizontal`, `straight down`, `straight up`], inline: true, because: true },
    q2: { q: `With no air, a projectile's horizontal velocity…`, opts: [`grows as it falls`, `shrinks as it rises`, `is zero at the top`, `stays the same`], inline: true }
  },
  guide: {
    objetivo: `El alumno resuelve problemas de tiro horizontal y oblicuo tratando por separado el movimiento horizontal y el vertical, unidos por el tiempo.`,
    antes: [`Repasar componentes (PHYS-02.01) y caída libre (PHYS-01.06).`, `Tener dos monedas y una regla sobre la mesa.`, `Opcional: una simulación gratuita de proyectiles, sin resistencia del aire.`],
    demo: `Pide que lance una bola de papel al bote. Pregunta qué la empuja en pleno vuelo.`,
    errores: [[`«La fuerza de la mano sigue en el balón.»`, `"What is touching the ball right now?"`], [`«Arriba la velocidad es cero.»`, `"If it stopped at the top, where would it land?"`], [`«La que va de lado tarda más en caer.»`, `"Which column has gravity in it?"`]],
    A: `Interpretar la trayectoria y explicar la gravedad; solo tiro horizontal, con tabla de dos columnas.`,
    B: `Tiempo de vuelo, alcance y altura máxima desde una altura inicial, y ajustar el ángulo para encestar.`,
    nota: `Tema de 2 sesiones: tiro horizontal (Practice 2 y transfer) en la primera; oblicuo (Practice 1 y 3) en la segunda.`,
    codes: [[`E02`, `creer que v = 0 en el punto más alto`], [`E06`, `usar v₀ completa en x o en y`], [`E03`, `intercambiar seno y coseno`]]
  },
  key: {
    hook: `<b>C</b>. Nothing pushes the ball forward after it leaves the hand: it keeps its horizontal velocity, and gravity bends its path down. A straight throw would drop below the rim. With an arc, the ball comes down into the hoop from above, where the opening looks bigger.`,
    p1: `17 m/s; sin 30°, 10. m/s; 10. m/s, 2.0 s.`,
    p2: `They land together, after √(2 × 1.0 ÷ 9.8) = 0.45 s. Both fall 1.0 m from rest in the vertical direction.`,
    p3: `a) 1.05 m ÷ 0.25 s = 4.20 m/s every time: it doesn't change. b) Between 0.50 and 0.75 s (at 0.61 s, 3.81 m). Yes: at 1.00 s it's at the hoop, 3.05 m high, and coming down.`,
    transfer: `Time to fall: √(2 × 44 ÷ 9.8) = 3.0 s. Distance: 10. × 3.0 = 30. m. The plan: let go 30. m before the spot. The kit keeps moving forward with the drone's velocity while it falls.`,
    x1: `<b>B</b>: the vertical part is zero, and the horizontal part doesn't change.`,
    x2: `<b>D</b>: there's no horizontal force.`,
    note: `Es el tema de «The Physics Behind Basketball» (punto 2.8.5 del documento maestro), previsto como PHYS-PM-01. En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-02.04 ===================== */
{
  code: `PHYS-02.04`, titleEs: `¿Con qué ángulo llega más lejos el agua de la manguera?`,
  hook: {
    q: `At what angle does a garden hose shoot water the farthest?`, isNew: true, context: `Outdoors`, art: `hose`,
    intro: `The plants at the far end of the yard are thirsty, and the hose is too short. You can't turn the water up any more. All you can change is where you point it.`,
    notice: `Next time you use a hose, change only the angle. Where does the water land?`,
    wonder: `Write one question you have about throwing or kicking far.`,
    predictQ: `To reach the farthest plant, point the hose…`,
    options: [`steep, at about 70°`, `low, at about 20°`, `halfway, at about 45°`],
    leads: `Launch angle, range and maximum height`
  },
  notes: {
    subtitle: `Far or high?`,
    idea: `On flat ground and without air, 45° gives the longest range. Two angles that add up to 90° give the same range.`,
    diagram: { art: `angles3` },
    law: { title: `If it lands at launch height`, html: LAW(`range = ${fr(`v₀² sin 2θ`, `g`)}`, 15.5) + LAW(`maximum height = ${fr(`(v₀ sin θ)²`, `2g`)}`, 15.5) + LAW(`time in the air = ${fr(`2 v₀ sin θ`, `g`)}`, 15.5) + sm(`Launched from a height? Go back to x and y.`) },
    words: [[`launch angle, θ`, `from the horizontal`], [`range`, `how far it lands`], [`maximum height`, `highest point of the path`], [`complementary`, `two angles that add up to 90°`]],
    example: {
      q: `Water leaves a hose at 10. m/s and 45°, and lands at the same height. How far does it go? How high?`,
      steps: [`Asked for: range and maximum height.`, `v₀ = 10. m/s; θ = 45°; same height at both ends.`, `Range formula, then maximum height formula.`, `10.² × sin 90° ÷ 9.8 = 10.2; (10. × 0.707)² ÷ 19.6 = 2.55`, `<b>10. m far and 2.6 m high</b>`, `sin 90° = 1, the biggest a sine can be. OK.`, `At 45°, the range is always 4 times the maximum height.`]
    },
    watch: `The formula has <b>sin 2θ</b>, not 2 sin θ. Double the angle first. <span class="tag c">E03</span> It only works if it lands at launch height. <span class="tag c">E06</span> The highest path isn't the farthest one. <span class="tag c">E02</span>`,
    say: [`A steeper angle gives more ___ but less ___.`, `The best angle is 45° only if…`]
  },
  practice: {
    subtitle: `Changing the angle`,
    p1: { q: `The same hose (10. m/s), but now at 30°.`, fill: `2θ = ___°<br>range = 10.² × sin ___ ÷ 9.8<br>range = ___ m` },
    p2: { q: `At which other angle would the water land at the same place as with 30°? Which of the two streams stays in the air longer?`, hint: `the two angles add up to 90°.` },
    p3: { q: `A ball leaves the ground at 20. m/s. Fill in the table.`, table: { head: [`Angle`, hw(`Range (m)`, 150), hw(`Height (m)`, 150), hw(`Time (s)`, 150)], rows: [[`15°`, ``, ``, ``], [`45°`, ``, ``, ``], [`75°`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `the shot put`, q: `In the shot put, athletes push a heavy metal ball that leaves the hand about 2 m above the ground. Coaches teach an angle below 45°. Give one reason why 45° isn't the best angle here.` }
  },
  exit: {
    q1: { q: `You double the launch speed and keep the angle. On flat ground, the range is…`, opts: [`2 times as long`, `4 times as long`, `the same`, `half as long`], inline: true, because: true },
    q2: { q: `A ball kicked at 25° lands at the same place as one kicked, at the same speed, at…`, opts: [`65°`, `50°`, `75°`, `45°`], inline: true }
  },
  guide: {
    objetivo: `El alumno predice cómo cambian el alcance, la altura máxima y el tiempo de vuelo con el ángulo y la rapidez de lanzamiento.`,
    antes: [`Tema de Honors: confirmar que el curso del alumno lo incluye.`, `Repasar PHYS-02.03 y el seno de ángulos entre 90° y 180°.`, `Opcional: una simulación gratuita de proyectiles.`],
    demo: `Muestra el dibujo. Si hay jardín y manguera, puede probarlo con agua y contar pasos.`,
    errores: [[`«Entre más alto, más lejos.»`, `"What happens to the water if you point it straight up?"`], [`«sen 2θ es dos veces sen θ.»`, `"What is sin 60°? And 2 × sin 30°?"`], [`«45° siempre es lo mejor.»`, `"What if you throw it from a balcony?"`]],
    A: `Explorar en una simulación: cambiar solo el ángulo, anotar el alcance y buscar parejas iguales.`,
    B: `Deducir la fórmula del alcance desde x y y, y lanzamientos desde una altura.`,
    codes: [[`E03`, `calcular 2 sen θ`], [`E06`, `usar la fórmula con alturas distintas`], [`E02`, `creer que más alto es más lejos`]]
  },
  key: {
    hook: `<b>C</b>. If you point low, the water moves fast sideways but falls too soon. If you point high, it stays in the air for long but moves slowly sideways. Around 45°, you get the best mix. Real water needs a bit less than 45°, because of the air and because you hold the hose above the ground.`,
    p1: `60°; 60°; 8.8 m.`,
    p2: `At 60°. That stream stays longer: 1.8 s, against 1.0 s, because its vertical velocity is bigger.`,
    p3: `15°: 20. m, 1.4 m, 1.1 s. 45°: 41 m, 10. m, 2.9 s. 75°: 20. m, 19 m, 3.9 s.`,
    transfer: `Claim: a lower angle works better because the ball starts above the ground. Evidence: the hand is about 2 m high. Reasoning: 45° is best only when it lands at launch height. With the extra fall, the ball already has more time in the air, so it helps to give it more horizontal velocity. It's also true that athletes push harder at lower angles.`,
    x1: `<b>B</b>: the range depends on v₀², and 2² = 4.`,
    x2: `<b>A</b>: 25° + 65° = 90°.`,
    note: `Con un lanzamiento desde 2 m, el ángulo ideal queda cerca de 42°; los ángulos medidos en atletas van de 26° a 41°, porque así logran más rapidez.`
  }
}
);
}
