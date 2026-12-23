/* Forth: kits v1.0, unidad PHYS-07 Rotational Motion (honors). Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
/* Flecha curva de giro: centro, radio, ángulos en grados (positivo = antihorario). */
const spin = (x, y, r, a1, a2, c = C, w = 4) => { const s = a2 > a1 ? 1 : -1, q = a => [x + r * Math.cos(a * Math.PI / 180), y - r * Math.sin(a * Math.PI / 180)], e = q(a2), b = q(a2 - s * 24 * 28 / r); return ang(x, y, r, a1, a2 - s * 14 * 28 / r, c, w) + arr(b[0], b[1], e[0], e[1], c, w); };
const H = 'Tema de Honors: confirmar que el curso del alumno lo incluye.';

window.ART = Object.assign(window.ART || {}, {
  dashwheel: () => svg(300, 160, 'A car dashboard with a speedometer and, next to it, a big wheel with a question mark', `
    ${path('M10 118a72 72 0 1 1 144 0Z', F, 3)}${Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (1 - i / 6), q = r => `${(82 + r * Math.cos(a)).toFixed(1)} ${(112 - r * Math.sin(a)).toFixed(1)}`; return `<path d="M${q(62)}L${q(53)}" stroke="${I}" stroke-width="2.6"/>` + tt(82 + 41 * Math.cos(a), 115 - 41 * Math.sin(a), i * 20, 10.5, 'm', 700, I); }).join('')}<path d="M82 112L98 62" stroke="${YE}" stroke-width="4" stroke-linecap="round"/>${dot(82, 112, 5, YE)}${tt(82, 138, 'no GPS', 14, 'm', 700)}
    ${ground(170, 296, 146)}${circ(232, 92, 53, D, 2)}${circ(232, 92, 34, GR, 3)}${[0, 60, 120, 180, 240, 300].map(a => `<path d="M232 92L${(232 + 32 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(92 + 32 * Math.sin(a * Math.PI / 180)).toFixed(1)}" stroke="${F}" stroke-width="5"/>`).join('')}${circ(232, 92, 8, W, 2.6)}${tt(232, 26, '?', 26, 'm', 800, BR)}`),

  linang: () => {
    const row = (y, a, b, c) => tt(224, y, a, 13.5, 's', 600) + tt(334, y, b, 15, 'm', 800) + tt(394, y, c, 15, 'm', 800, BR);
    return svg(440, 176, 'A point on a circle turns through an angle theta and travels an arc r theta; a table pairs x with theta, v with omega and a with alpha', `
      <circle cx="104" cy="92" r="66" fill="${I}" stroke="${F}" stroke-width="3"/><path d="M104 92H170" stroke="${F}" stroke-width="3"/><path d="M104 92L137 34.800" stroke="${F}" stroke-width="3"/>${ang(104, 92, 66, 0, 60, C, 6)}${ang(104, 92, 24, 0, 60, F, 2.4)}${dot(170, 92, 6, YE)}${dot(137, 34.8, 6, C)}
      ${tt(134, 80, 'θ', 16, 'm', 800)}${tt(138, 108, 'r', 15, 'm', 800)}${tt(170, 48, 's = rθ', 15, 's', 800, BR)}
      ${tt(334, 26, 'line', 13.5, 'm', 700)}${tt(394, 26, 'turn', 13.5, 'm', 700)}<path d="M222 36H434" stroke="${F}" stroke-width="2"/>${row(62, 'position', 'x', 'θ')}${row(94, 'velocity', 'v', 'ω')}${row(126, 'acceleration', 'a', 'α')}${tt(328, 160, 'v = rω and a = rα', 14.5, 'm', 800)}`);
  },

  doorknob: () => svg(300, 160, 'A person is about to push a door; one hand points at the knob far from the hinges and another arrow points near the hinges', `
    ${ground(10, 290, 150)}${rect(120, 10, 92, 140, CR, 0, 3)}${rect(128, 18, 76, 131, BR, 0, 3)}${rect(140, 30, 52, 44, '#a8683c', 1, 2)}${rect(140, 88, 52, 48, '#a8683c', 1, 2)}${[36, 82, 126].map(y => rect(200, y, 9, 14, GR, 1, 1.8)).join('')}${circ(138, 82, 6, YE, 2.4)}
    ${fig(70, 150, 1.12, { ra: [[16, -66], [38, -62]], la: [[-13, -60], [-12, -44]], shirt: RD })}${tt(256, 86, 'hinges', 13.5, 'm', 700)}${tt(256, 44, '?', 28, 'm', 800, BR)}`),

  torque3: () => {
    const d = (x, r, a, t, u) => `<path d="M${x} 116H${x + 104}" stroke="${BR}" stroke-width="11"/><path d="M${x} 116H${x + 104}" stroke="${C}" stroke-width="6"/>${circ(x, 116, 7, GR, 2.6)}${arr(x + r - 44 * Math.cos(a), 110 - 44 * Math.sin(a), x + r, 110, RD, 4.500)}${tt(x + 52, 144, t, 13.5, 'm', 700)}${tt(x + 52, 162, u, 12.5, 'm', 500)}`;
    return svg(440, 170, 'A door seen from above with the same push at three places: far from the hinge it turns easily, near the hinge it is hard, and at a slant only part of the push turns it', `
      ${d(16, 92, Math.PI / 2, 'far from the axis', 'big torque')}${d(172, 24, Math.PI / 2, 'near the axis', 'small torque')}${d(328, 92, Math.PI / 6, 'at a slant', 'only part of it turns')}
      ${tt(18, 98, 'axis', 12, 'm', 500).replace('x="18"', 'x="22"')}${tt(108, 52, 'F', 15, 'm', 800)}${tt(196, 52, 'F', 15, 'm', 800)}${tt(376, 78, 'F', 15, 'm', 800)}${dim(16, 24, 108, 24)}${tt(62, 18, 'r', 14, 'm', 800)}${dim(172, 24, 196, 24)}${tt(184, 18, 'r', 14, 'm', 800)}`);
  },

  seesaw: () => svg(300, 160, 'A seesaw with an adult on one side and a small child on the other; it tilts toward the adult', `
    ${ground(8, 292, 148)}${path('M136 148L150 108L164 148Z', GR, 3)}<g transform="rotate(9 150 106)">${rect(24, 100, 252, 11, YE, 3, 3)}
    ${fig(226, 138, 1.02, { hip: [0, -44], ll: [[-20, -40], [-20, -18]], lr: [[-18, -38], [-24, -16]], la: [[-14, -58], [-24, -46]], ra: [[-12, -56], [-22, -44]], shirt: BL })}${fig(52, 128, .62, { hip: [0, -46], ll: [[22, -42], [22, -18]], lr: [[20, -40], [26, -16]], la: [[14, -58], [26, -48]], ra: [[13, -56], [24, -46]], shirt: RD })}</g>${tt(150, 30, '?', 30, 'm', 800, BR)}`),

  balance: () => svg(440, 176, 'A balanced seesaw: 200 newtons at 3.0 meters on the left and 600 newtons at 1.0 meter on the right make equal torques', `
    ${path('M206 128L220 96L234 128Z', GR, 3)}<path d="M180 129H260" stroke="${F}" stroke-width="3"/>${rect(28, 86, 384, 10, YE, 3, 2.8)}${rect(26, 58, 28, 27, RD, 3, 2.8)}${rect(262, 38, 44, 47, BL, 3, 2.8)}
    ${arr(40, 98, 40, 128, F, 4)}${arr(284, 98, 284, 148, F, 5.5)}${tt(56, 124, '200 N', 14, 's', 800)}${tt(298, 134, '600 N', 14, 's', 800)}${dim(40, 28, 220, 28)}${dim(220, 28, 284, 28)}${tt(130, 20, '3.0 m', 14, 'm', 800)}${tt(252, 20, '1.0 m', 14, 'm', 800)}${dash(220, 24, 220, 86, GR)}
    ${tt(220, 171, '200 N × 3.0 m = 600 N × 1.0 m', 15, 'm', 800, BR)}`),

  skater: () => {
    const sk = (x, o, c) => fig(x, 138, 1.12, { ...o, shirt: c }) + path(`M${x - 14} 142h16`, 'none', 3.4);
    return svg(300, 160, 'A figure skater spins with arms open, and then with arms pulled in', `
      <path d="M6 145H294" stroke="${BL}" stroke-width="4"/>${sk(84, { la: [[-22, -74], [-42, -78]], ra: [[22, -74], [42, -78]], ll: [[-2, -24], [-3, -3]], lr: [[16, -34], [30, -22]] }, RD)}${sk(222, { la: [[-11, -62], [4, -66]], ra: [[11, -62], [-4, -70]], ll: [[-3, -24], [-3, -3]], lr: [[4, -24], [3, -4]] }, RD)}
      ${arr(140, 84, 172, 84, F, 4)}${tt(156, 66, '?', 24, 'm', 800, BR)}`);
  },

  Lcons: () => svg(440, 180, 'With arms out, the rotational inertia is big and the spin is slow; with arms in, the inertia is small and the spin is fast; their product is the same', `
    ${fig(70, 126, .98, { la: [[-22, -74], [-42, -78]], ra: [[22, -74], [42, -78]], ll: [[-3, -24], [-3, -3]], lr: [[3, -24], [3, -3]], shirt: RD })}${fig(250, 126, .98, { la: [[-11, -62], [4, -66]], ra: [[11, -62], [-4, -70]], ll: [[-3, -24], [-3, -3]], lr: [[3, -24], [3, -3]], shirt: RD })}
    ${path('M44 134q26 12 52 0m-9-2l9 2-5 8', 'none', 3, C)}${path('M214 130q36 22 72 0m-10-3l10 3-4 10M222 142q28 14 56 0', 'none', 3, C)}
    ${tt(124, 88, 'big I', 14.5, 's', 800)}${tt(124, 108, 'slow ω', 14.5, 's', 800, BR)}${tt(290, 88, 'small I', 14.5, 's', 800)}${tt(290, 108, 'fast ω', 14.5, 's', 800, BR)}${arr(180, 60, 214, 60, F, 3.6)}
    ${tt(200, 172, 'I × ω is the same in both', 14.5, 'm', 800)}`)
});

(window.KITS ||= []).push(

/* ===================== PHYS-07.01 ===================== */
{
  code: `PHYS-07.01`, titleEs: `¿Cómo sabe un auto a qué velocidad va sin GPS?`,
  hook: {
    q: `How does a car know its speed without GPS?`, isNew: true, context: `Travel`, art: `dashwheel`,
    intro: `Cars had speedometers a hundred years before anyone had GPS. Drive into a tunnel, lose the signal, and the needle still shows your speed. The car can't see the road go by.`,
    notice: `Turn a bike or toy wheel once. How far does it roll?`,
    wonder: `Write one question you have about wheels.`,
    predictQ: `What does the car measure?`,
    options: [`How fast its wheels turn`, `How strong the wind is`, `How loud its engine is`],
    leads: `Rotational kinematics`
  },
  notes: {
    subtitle: `Turning, with numbers`,
    idea: `Angle, angular velocity and angular acceleration describe a turn the way x, v and a describe a straight line.`,
    diagram: { art: `linang`, mh: 200 },
    law: { title: `From turning to moving`, html: LAW(`s = rθ &nbsp;·&nbsp; v = rω &nbsp;·&nbsp; a = rα`, 15) + sm(`Only with angles in <b>radians</b>:<br>1 turn = 360° = 2π rad`) + LAW(`ω = Δθ ÷ Δt &nbsp;·&nbsp; α = Δω ÷ Δt`, 14.5) + sm(`With constant α:<br>ω = ω₀ + αt &nbsp; and &nbsp; θ = ω₀t + ½αt²`) },
    words: [[`radian, rad`, `angle with an arc equal to r`], [`angular velocity, ω`, `radians per second`], [`angular acceleration, α`, `change of ω per second`], [`rpm`, `turns per minute`]],
    example: {
      q: `A car wheel has a radius of 0.30 m and turns at 90. rad/s. How fast does the car go? How many turns does the wheel make each second?`,
      steps: [`Asked for: v, and turns per second.`, `r = 0.30 m; ω = 90. rad/s.`, `v = rω; 1 turn = 2π rad.`, `0.30 × 90. = 27 m/s; 90. ÷ 6.28 = 14.3`, `<b>27 m/s; 14 turns per second</b>`, `Radians have no unit, so m × rad/s = m/s. OK.`, `27 m/s is about 60 mph: a highway speed.`]
    },
    watch: `Change turns, degrees and rpm to radians first. <span class="tag c">E04</span> Every point of a wheel has the same ω, but not the same v. <span class="tag c">E02</span> r is the radius, not the diameter. <span class="tag c">E05</span>`,
    say: [`Its angular velocity is…`, `The outer point moves faster because…`]
  },
  practice: {
    subtitle: `Turns, radians, meters`,
    p1: { q: `A ceiling fan makes 3.0 turns per second. Its blades are 0.40 m long.`, fill: `ω = 3.0 × ___ = ___ rad/s<br>tip: v = ___ × ___<br>v = ___ m/s` },
    p2: { q: `A wheel starts from rest and gets to 12 rad/s in 4.0 s. What is its angular acceleration? Through how many radians does it turn?`, hint: `use the same steps as for a car that speeds up.` },
    p3: { q: `Three things that turn. Find ω, and the speed of a point at the distance r.`, table: { head: [`Object`, `Turns`, `r (m)`, hw(`ω (rad/s)`, 130), hw(`v (m/s)`, 130)], rows: [[`clock hand`, `1 in 60 s`, `0.10`, ``, ``], [`drill`, `25 per s`, `0.0050`, ``, ``], [`Earth`, `1 in 24 h`, `6.37 × 10⁶`, ``, ``]] }, parts: [] },
    transfer: { title: `bigger tires`, q: `A car's computer thinks that its wheels have a radius of 0.32 m. The owner puts on bigger ones, with a radius of 0.35 m. The speedometer says 60. mph.`, cols: [[`The wheel`, `What does the computer really count?`], [`Real speed`, `In mph`], [`A ticket?`, `The limit is 60. What happened?`]] }
  },
  exit: {
    q1: { q: `All the points of a turning wheel have the same…`, opts: [`angular velocity`, `speed`, `distance traveled`, `centripetal acceleration`], inline: true, because: true },
    q2: { q: `One full turn, in radians, is…`, opts: [`π`, `180`, `360`, `2π`], inline: true }
  },
  guide: {
    objetivo: `El alumno describe rotaciones con desplazamiento, velocidad y aceleración angulares en radianes y las relaciona con magnitudes lineales.`,
    antes: [H, `Repasar movimiento circular (PHYS-04.01) y las ecuaciones de PHYS-01.05.`, `Tener un rollo de cinta o una lata, para marcar un punto en el borde.`],
    demo: `Marca un punto en una lata y ruédala una vuelta sobre una regla. Pregunta cuánto avanzó.`,
    errores: [[`«El borde y el centro giran distinto.»`, `"How many turns does each one make in a minute?"`], [`«Uso grados en v = rω.»`, `"How many radians is one turn?"`], [`«rpm es lo mismo que rad/s.»`, `"What do you have to change: the turns, the minutes or both?"`]],
    A: `Contar vueltas y convertir a radianes antes de usar v = rω.`,
    B: `Problemas con aceleración angular constante y transmisión entre ruedas de distinto radio.`,
    codes: [[`E04`, `usar grados, vueltas o rpm`], [`E02`, `creer que v es igual en todo el disco`], [`E05`, `usar el diámetro`]]
  },
  key: {
    hook: `<b>A</b>. A sensor counts how fast the wheels turn. The computer knows the radius, so it calculates v = rω. That's why it still works in a tunnel, and also why it's wrong if you change the size of the tires.`,
    p1: `2π, 19; 0.40 × 18.8; 7.5 m/s.`,
    p2: `α = 12 ÷ 4.0 = 3.0 rad/s²; θ = ½ × 3.0 × 4.0² = 24 rad (almost 4 turns).`,
    p3: `Clock hand: 0.10 rad/s, 0.010 m/s. Drill: 160 rad/s (157), 0.79 m/s. The Earth: 24 h = 86,400 s; 7.27 × 10⁻⁵ rad/s, 463 m/s at the equator.`,
    transfer: `The wheel: it counts turns, so it knows ω, not v. Real speed: 60. × 0.35 ÷ 0.32 = 66 mph. A ticket: yes, it's possible. For the same ω, a bigger radius goes faster, so the speedometer reads too low.`,
    x1: `<b>A</b>: they all turn together.`,
    x2: `<b>D</b>: the circumference is 2π times the radius.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-07.02 ===================== */
{
  code: `PHYS-07.02`, titleEs: `¿Por qué la perilla está lejos de las bisagras?`,
  hook: {
    q: `Why are doorknobs far from the hinges?`, isNew: true, context: `Home`, art: `doorknob`,
    intro: `Look at any door in your house. The hinges are on one side, and the knob is all the way on the other side. Never in the middle, and never next to the hinges. Nobody ever explains why.`,
    notice: `Push a door gently at the knob, and then a few inches from the hinges. Compare.`,
    wonder: `Write one question you have about tools or handles.`,
    predictQ: `Why put it on the far side?`,
    options: [`It only looks better there`, `It takes less force to turn the door`, `The door weighs less on that side`],
    leads: `Torque`
  },
  notes: {
    subtitle: `Force that turns`,
    idea: `Torque is how strongly a force turns something. It grows with the force and with its distance to the axis.`,
    diagram: { art: `torque3` },
    law: { title: `Torque`, html: LAW(`τ = r × F × sin θ`) + sm(`<b>r</b> goes from the axis to where you push.<br><b>θ</b> is the angle between r and F.`) + sm(`Unit: <b>N·m</b> (here we don't call it a joule).`) + sm(`Counterclockwise is positive; clockwise is negative. The torque is biggest at 90°.`) },
    words: [[`torque, τ`, `turning effect of a force`], [`axis`, `line it turns around`], [`lever arm`, `r sin θ`], [`lever`, `bar that turns on a fixed point`]],
    example: {
      q: `You push with 80. N on the end of a 0.25 m wrench, at 90°. What torque do you apply to the bolt?`,
      steps: [`Asked for: torque, in N·m.`, `r = 0.25 m; F = 80. N; θ = 90°.`, `τ = rF sin θ`, `0.25 × 80. × 1`, `<b>20. N·m</b>`, `At 90°, sin θ = 1: the best angle. OK.`, `At 30° you'd get only 10. N·m with the same force.`]
    },
    watch: `More force isn't always more torque: at the hinge, r = 0 and nothing turns. <span class="tag c">E02</span> It's sin θ, and θ is measured from the bar. <span class="tag c">E06</span> Centimeters to meters. <span class="tag c">E04</span>`,
    say: [`It turns more easily because r is…`, `To get the same torque with less force…`]
  },
  practice: {
    subtitle: `Push in the right place`,
    p1: { q: `You push a door with 10. N at 0.80 m from its hinges. How hard would you have to push at 0.20 m to get the same torque?`, fill: `τ = ___ × ___ = ___ N·m<br>F = ___ ÷ 0.20<br>F = ___ N` },
    p2: { q: `You stand on a bike pedal with 500. N. The crank is 0.17 m long, and your force makes an angle of 60.° with it. Find the torque.`, hint: `sin or cos? The torque is biggest at 90°.` },
    p3: { q: `Four ways to push on a wrench. The bolt needs 19 N·m to come loose.`, table: { head: [`Try`, `r (m)`, `F (N)`, `θ`], rows: [[`1`, `0.20`, `100.`, `90°`], [`2`, `0.30`, `100.`, `30°`], [`3`, `0.40`, `50.`, `90°`], [`4`, `0.15`, `120.`, `90°`]] }, parts: [`a) Find the torque of each try.`, `b) Which ones loosen the bolt? Which one takes the least force?`] },
    transfer: { title: `opening a can of paint`, q: `You put the tip of a screwdriver under the lid and push down on the handle with 15 N. It turns on the rim of the can: the handle is 20. cm from the rim, and the tip is 1.0 cm from it.`, cols: [[`Your torque`, `In N·m`], [`On the lid`, `The force of the tip, in N`], [`What's the price?`, `Compare how far your hand and the tip move`]] }
  },
  exit: {
    q1: { q: `You push very hard right on the hinges of a door. It doesn't open because…`, opts: [`the door is too heavy`, `r is zero, so the torque is zero`, `the force is too small`, `of friction`], because: true },
    q2: { q: `The same force makes the biggest torque when its angle with the bar is…`, opts: [`0°`, `30°`, `90°`, `180°`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula la torca de una fuerza con su distancia al eje y su ángulo, y explica cómo funcionan las palancas.`,
    antes: [H, `Repasar seno de un ángulo (PHYS-00.05).`, `Tener cerca una puerta que abra con facilidad.`],
    demo: `Pide que abra una puerta con un dedo, primero junto a la perilla y luego cerca de las bisagras.`,
    errores: [[`«Con más fuerza siempre gira más.»`, `"What happens if you push right on the hinges?"`], [`«Va coseno, como en el trabajo.»`, `"At 90°, is the torque biggest or zero?"`], [`«N·m es joule.»`, `"Does the wrench move along the force or around the bolt?"`]],
    A: `Solo fuerzas a 90°, con dibujos donde el alumno mide r desde el eje.`,
    B: `Torca neta de varias fuerzas con signo, y brazo de palanca r sen θ.`,
    codes: [[`E02`, `pensar solo en la fuerza`], [`E06`, `usar coseno o medir mal θ`], [`E04`, `centímetros sin convertir`]]
  },
  key: {
    hook: `<b>B</b>. The torque is r × F. Far from the hinges, r is big, so a small force is enough. Near the hinges, you'd need several times more force to open the same door.`,
    p1: `0.80 × 10. = 8.0; 8.0; 40. N.`,
    p2: `0.17 × 500. × sin 60.° = 74 N·m.`,
    p3: `a) 20. N·m; 15 N·m; 20. N·m; 18 N·m. b) Tries 1 and 3. Try 3 takes the least force: only 50. N, thanks to the longer wrench.`,
    transfer: `Your torque: 0.20 × 15 = 3.0 N·m. On the lid: 3.0 ÷ 0.010 = 300 N, 20 times your force. What's the price: your hand moves 20 times farther than the tip, so the work is the same.`,
    x1: `<b>B</b>: without a distance, there's no torque.`,
    x2: `<b>C</b>: sin 90° = 1.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-07.03 ===================== */
{
  code: `PHYS-07.03`, titleEs: `¿Puede un niño equilibrar a un adulto en el sube y baja?`,
  hook: {
    q: `Can a small child balance an adult on a seesaw?`, isNew: true, context: `Everyday`, art: `seesaw`,
    intro: `Dad sits down on one side, and the little one goes up like a rocket and stays there, with both feet in the air. Dad is four times as heavy. Is there any way to make it fair?`,
    notice: `Balance a ruler on your finger with a coin on one end. Where does your finger go?`,
    wonder: `Write one question you have about balance.`,
    predictQ: `Could they balance, without anyone pushing?`,
    options: [`No: the heavier one always wins`, `Only if they weigh the same`, `Yes, if they sit at different distances`],
    leads: `Rotational equilibrium`
  },
  notes: {
    subtitle: `Balanced torques`,
    idea: `If something doesn't move and doesn't turn, its forces add up to zero, and its torques do too.`,
    diagram: { art: `balance`, mh: 200 },
    law: { title: `Two conditions`, html: LAW(`Στ = 0 &nbsp; and &nbsp; ΣF = 0`) + sm(`On a seesaw:`) + LAW(`F₁r₁ = F₂r₂`, 15.5) + sm(`You can choose any point as the axis. Choose one where there's an unknown force: its torque is zero.`) + sm(`The weight of a uniform bar acts at its middle.`) },
    words: [[`equilibrium`, `no change in motion or turning`], [`pivot`, `point where it turns`], [`uniform`, `the same all along`], [`center of mass`, `where the weight acts`]],
    example: {
      q: `A 25 kg child sits 2.4 m from the middle of a seesaw. Where should a 75 kg adult sit to balance it?`,
      steps: [`Asked for: distance from the adult to the pivot.`, `25 kg at 2.4 m; 75 kg at r.`, `Στ = 0: m₁g × r₁ = m₂g × r₂. The g cancels.`, `25 × 2.4 = 75 × r; r = 60. ÷ 75`, `<b>0.80 m from the middle</b>`, `3 times the mass, 3 times closer. OK.`, `The seat of the adult has to be near the pivot.`]
    },
    watch: `What has to be equal is force × distance, not the weights. <span class="tag c">E02</span> Measure every distance from the <b>same</b> axis. <span class="tag c">E06</span> Don't forget the weight of the bar. <span class="tag c">E08</span>`,
    say: [`The clockwise torque is…`, `I choose the axis at ___ because…`]
  },
  practice: {
    subtitle: `Find the balance`,
    p1: { q: `Ana weighs 300. N and sits 2.0 m from the pivot. Ben weighs 400. N. Where should he sit?`, fill: `Ana: τ = ___ × ___ = ___<br>___ = 400. × r<br>r = ___ m` },
    p2: { q: `A uniform 100. N plank, 4.0 m long, rests on a support at each end. A 300. N person stands 1.0 m from the left end. How hard does each support push?`, hint: `put the axis at the left end. The plank's weight acts at 2.0 m.` },
    p3: { q: `A meter stick hangs from its middle. Fill in what's missing so that it balances.`, table: { head: [`Left side`, `Right side`, hw(`What's missing?`, 260)], rows: [[`100. g at 30. cm`, `150. g at ? cm`, ``], [`200. g at 15 cm`, `? g at 30. cm`, ``], [`50. g at 40. cm`, `80. g at 25 cm`, `Does it balance?`]] }, parts: [] },
    transfer: { title: `a gallon of milk`, q: `You hold a gallon of milk (38 N) with your elbow bent. Your hand is 0.35 m from the elbow. Your biceps pulls up only 0.050 m from it. Ignore the weight of your arm.`, cols: [[`The milk`, `Its torque about the elbow`], [`The biceps`, `Its force, in N`], [`Compare`, `How many times the weight of the milk?`]] }
  },
  exit: {
    q1: { q: `Two kids with different weights balance a seesaw. What's equal on both sides?`, opts: [`the weights`, `the distances`, `the masses`, `the torques`], inline: true, because: true },
    q2: { q: `A 200. N child sits 1.5 m from the pivot. To balance, a 300. N child sits at…`, opts: [`1.0 m`, `1.5 m`, `2.3 m`, `0.67 m`], inline: true }
  },
  guide: {
    objetivo: `El alumno resuelve problemas de equilibrio rotacional con suma de torcas y suma de fuerzas igual a cero.`,
    antes: [H, `Repasar torca (PHYS-07.02) y equilibrio (PHYS-03.03).`, `Tener una regla y monedas iguales.`],
    demo: `Equilibra una regla sobre un lápiz con dos monedas de un lado y una del otro. Pide que adivine las distancias.`,
    errores: [[`«Tienen que pesar igual.»`, `"What else can you change on a seesaw?"`], [`«El peso de la tabla no cuenta.»`, `"Where is its middle? Is that the pivot?"`], [`«Mido cada distancia desde su orilla.»`, `"What point does it turn around?"`]],
    A: `Balancines con dos pesos y pivote en el centro; números enteros.`,
    B: `Vigas con dos soportes, letreros con cable en ángulo y elección del eje.`,
    codes: [[`E02`, `igualar pesos en lugar de torcas`], [`E06`, `medir desde ejes distintos`], [`E08`, `olvidar el peso de la barra`]]
  },
  key: {
    hook: `<b>C</b>. What has to match is weight × distance. If Dad is four times as heavy, he has to sit four times closer to the pivot. The child stays at the end, and they balance.`,
    p1: `300. × 2.0 = 600; 600; 1.5 m.`,
    p2: `Axis at the left end: 4.0 × R = 100. × 2.0 + 300. × 1.0 = 500; the right support pushes with 125 N. The left one, with 400. − 125 = 275 N.`,
    p3: `20. cm. 100. g. Yes: 50. × 40. = 2,000 and 80. × 25 = 2,000.`,
    transfer: `The milk: 38 × 0.35 = 13 N·m. The biceps: 13.3 ÷ 0.050 = 270 N (266). Compare: 7 times the weight of the milk. The arm gives up force, but a small pull of the muscle moves the hand a long way.`,
    x1: `<b>D</b>: F × r is the same on both sides.`,
    x2: `<b>A</b>: 300 ÷ 300. = 1.0 m.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-07.04 ===================== */
{
  code: `PHYS-07.04`, titleEs: `¿Por qué los patinadores giran más rápido al juntar los brazos?`,
  hook: {
    q: `Why do figure skaters spin faster when they pull their arms in?`, isNew: true, context: `Sports`, art: `skater`,
    intro: `A skater starts to spin slowly, with both arms wide open. She pulls them against her chest and turns into a blur. She hasn't pushed the ice again. Where did that speed come from?`,
    notice: `Watch a video of a skating spin. When does she open her arms again?`,
    wonder: `Write one question you have about spinning.`,
    predictQ: `She spins faster because…`,
    options: [`the air slows her down less`, `her mass is now closer to the axis`, `her skates push the ice again`],
    leads: `Rotational inertia and angular momentum`
  },
  notes: {
    subtitle: `Angular momentum`,
    idea: `It's harder to turn something if its mass is far from the axis. With no outside torque, I × ω stays the same.`,
    diagram: { art: `Lcons`, mh: 185 },
    law: { title: `Conservation of angular momentum`, html: LAW(`L = I × ω`) + LAW(`I₁ω₁ = I₂ω₂`, 15.5) + sm(`<b>I</b> depends on the mass <b>and</b> on where it is.`) + tab([`Same mass and radius`, `I`], [[`hoop (all the mass at the edge)`, `mr²`], [`solid disk`, `½mr²`]]) },
    words: [[`rotational inertia, I`, `how hard it is to turn`], [`angular momentum, L`, `I × ω`], [`conserved`, `it doesn't change`], [`tuck`, `a diver's ball shape`]],
    example: {
      q: `A skater spins at 2.0 turns per second with I = 3.6 kg·m². She pulls her arms in, and I drops to 1.2 kg·m². How fast does she spin now?`,
      steps: [`Asked for: ω₂, in turns per second.`, `I₁ = 3.6; ω₁ = 2.0; I₂ = 1.2.`, `No outside torque: I₁ω₁ = I₂ω₂`, `ω₂ = 3.6 × 2.0 ÷ 1.2`, `<b>6.0 turns per second</b>`, `I is 3 times smaller, so ω is 3 times bigger. OK.`, `To stop, she opens her arms again and brakes with her skates.`]
    },
    watch: `Two objects with the same mass can have different I. <span class="tag c">E02</span> Nothing pushed her: L is the same, and only ω changed. <span class="tag c">E02</span> Less I means <b>more</b> ω. <span class="tag c">E03</span>`,
    say: [`Its mass is farther from the axis, so…`, `The angular momentum is conserved because…`]
  },
  practice: {
    subtitle: `Spinning bodies`,
    p1: { q: `A diver leaves the board turning at 0.50 turns per second, with I = 14 kg·m². In a tuck, I = 3.5 kg·m².`, fill: `I₁ω₁ = ___ × ___ = ___<br>ω₂ = ___ ÷ 3.5<br>ω₂ = ___ turns per second` },
    p2: { q: `A hoop and a solid disk have the same mass and radius. They roll down the same ramp from rest. Which one gets to the bottom first? Why?`, hint: `which one is harder to turn?` },
    p3: { q: `A diver's angular momentum is 30. kg·m²/s during the whole dive.`, table: { head: [`Position`, `I (kg·m²)`, hw(`ω (rad/s)`, 170), hw(`Time for one turn (s)`, 190)], rows: [[`straight`, `15`, ``, ``], [`pike`, `7.5`, ``, ``], [`tuck`, `4.0`, ``, ``]] }, parts: [] },
    transfer: { title: `a star that shrinks`, q: `A star like the Sun turns once every 25 days. At the end of its life, it shrinks until its radius is 100 times smaller. Suppose it keeps its mass. (I depends on r².)`, cols: [[`Its inertia`, `How many times smaller?`], [`Its spin`, `How many times faster?`], [`One turn`, `How long does it take now?`]] }
  },
  exit: {
    q1: { q: `A skater pulls her arms in. Which quantity stays the same?`, opts: [`her angular velocity`, `her rotational inertia`, `her angular momentum`, `her kinetic energy`], inline: true, because: true },
    q2: { q: `With no outside torque, I becomes 3 times smaller. Then ω becomes…`, opts: [`3 times bigger`, `3 times smaller`, `9 times bigger`, `the same`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica la inercia rotacional y usa la conservación del momento angular en patinadores, clavadistas y otros cuerpos.`,
    antes: [H, `Repasar conservación de momentum (PHYS-05.03) y velocidad angular (PHYS-07.01).`, `Buscar un video corto de un giro de patinaje.`],
    demo: `Muestra el video. Pide que diga «now» cuando la patinadora cierre los brazos.`,
    errores: [[`«Se empuja otra vez con el patín.»`, `"What did her feet do at that moment?"`], [`«Misma masa, misma inercia.»`, `"Where is the mass of a hoop? And of a disk?"`], [`«Se conserva la velocidad.»`, `"Which two things are multiplied in L?"`]],
    A: `Razonar con factores: I entre 2, ω por 2, antes de usar unidades.`,
    B: `Calcular I de objetos simples, energía cinética rotacional y por qué aumenta al cerrar los brazos.`,
    codes: [[`E02`, `creer que se necesita un empujón`], [`E03`, `invertir la razón entre I y ω`], [`E01`, `no conocer la inercia rotacional`]]
  },
  key: {
    hook: `<b>B</b>. With her arms in, her mass is closer to the axis, so her rotational inertia is smaller. The ice makes almost no torque, so I × ω can't change. If I goes down, ω goes up.`,
    p1: `14 × 0.50 = 7.0; 7.0; 2.0 turns per second.`,
    p2: `The solid disk. In the hoop, all the mass is far from the axis, so its I is bigger. More of its energy goes into turning, and less into moving forward.`,
    p3: `Straight: 2.0 rad/s, 3.1 s. Pike: 4.0 rad/s, 1.6 s. Tuck: 7.5 rad/s, 0.84 s.`,
    transfer: `Its inertia: 100² = 10,000 times smaller. Its spin: 10,000 times faster. One turn: 25 days = 2,160,000 s; divided by 10,000, that's 216 s, less than 4 minutes.`,
    x1: `<b>C</b>: there's no outside torque.`,
    x2: `<b>A</b>: the product Iω doesn't change.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades. Es una simplificación: las estrellas pierden masa y momento angular, y las enanas blancas reales suelen girar mucho más despacio.`
  }
}
);
}
