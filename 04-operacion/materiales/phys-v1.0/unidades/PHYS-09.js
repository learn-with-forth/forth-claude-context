/* Forth: kits v1.0, unidad PHYS-09 Waves. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
/* Pulso de media onda sobre una cuerda horizontal. */
const pulse = (x0, x1, y, c, w, a, col = C, sw = 4) => line(plot(x => Math.abs(x - c) < w / 2 ? y - a * Math.cos(Math.PI * (x - c) / w) ** 2 : y, x0, x1, 120), col, sw);

window.ART = Object.assign(window.ART || {}, {
  stadium: () => {
    const row = (y, k, off) => Array.from({ length: 11 }, (_, i) => { const x = 22 + i * 26 + off, up = Math.max(0, 1 - Math.abs(i - 5) / 2.2); return `<g transform="translate(${x} ${y - up * 12})">${up > .3 ? path(`M-6-2L-10 ${-16 - up * 8}M6-2L10 ${-16 - up * 8}`, 'none', 4.6) : ''}<rect x="-8" y="-4" width="16" height="24" rx="6" fill="${[RD, BL, YE, C, W][(i + k) % 5]}" stroke="${F}" stroke-width="2.2"/><circle cx="0" cy="-10" r="6.500" fill="${SK}" stroke="${F}" stroke-width="2"/></g>`; }).join('') + `<path d="M4 ${y + 18}H296" stroke="${F}" stroke-width="7"/><path d="M4 ${y + 18}H296" stroke="${GR}" stroke-width="3"/>`;
    return svg(300, 160, 'Fans in a stadium stand up one after another and raise their arms to make a wave', `${row(50, 0, 0)}${row(92, 2, 0)}${row(134, 4, 0)}`);
  },

  twowaves: () => {
    const coils = (x0, x1, y) => { let g = '', x = x0; while (x < x1) { g += `<path d="M${x.toFixed(1)} ${y - 15}v30" stroke="${F}" stroke-width="2.4"/>`; x += 6 + 4.2 * Math.cos(2 * Math.PI * (x - x0) / 86); } return g; };
    return svg(440, 182, 'A transverse wave with crest, trough, wavelength and amplitude; and a longitudinal wave with compressions and rarefactions', `
      ${tt(4, 16, 'transverse', 14, 's', 800)}<path d="M100 56H436" stroke="${GR}" stroke-width="1.8"/>${wave(100, 56, 330, 30, 110, C, 4.5)}${tt(127, 20, 'crest', 12.5, 'm', 700)}${tt(183, 102, 'trough', 12.5, 'm', 700)}${dim(237.5, 18, 347.5, 18)}${tt(292, 12, 'wavelength, λ', 12.5, 'm', 700)}${dim(402.5, 57, 402.5, 84)}${tt(394, 98, 'amplitude, A', 12.5, 'm', 700)}
      ${tt(4, 128, 'longitudinal', 14, 's', 800)}${coils(104, 430, 136)}${tt(148, 170, 'spread out', 12.5, 'm', 700)}${dim(190, 114, 276, 114)}${tt(233, 110, 'λ', 14, 'm', 800)}${tt(272, 170, 'compression', 12.5, 'm', 700)}`);
  },

  concert: () => svg(300, 164, 'A stage with a singer and a bass player on the left; far away on the right, a listener in the back row', `
    ${rect(6, 118, 108, 32, BR, 2, 3)}${ground(114, 296, 150)}<path d="M8 8H112" stroke="${F}" stroke-width="5"/>${[[24, RD], [60, YE], [96, BL]].map(([x, c]) => path(`M${x - 8} 10h16l4 14h-24Z`, c, 2.4)).join('')}
    ${fig(38, 118, .82, { ra: [[8, -62], [4, -80]], la: [[-13, -60], [-12, -46]], shirt: RD })}<path d="M44 58v-8" stroke="${F}" stroke-width="5"/>${fig(86, 118, .82, { ra: [[12, -60], [2, -54]], la: [[-14, -62], [-22, -66]], shirt: BL })}<path d="M62 60L98 82" stroke="${F}" stroke-width="5"/><ellipse cx="96" cy="80" rx="12" ry="9" fill="${C}" stroke="${F}" stroke-width="2.6"/>
    ${wave(120, 48, 116, 12, 14, C, 3)}${wave(120, 88, 116, 12, 58, BL, 3)}${tt(178, 28, 'high notes', 13, 'm', 700)}${tt(178, 118, 'low notes', 13, 'm', 700)}${fig(266, 150, .86, { shirt: YE })}${tt(266, 48, '?', 24, 'm', 800, BR)}`),

  sametime: () => svg(440, 172, 'Two waves with the same speed: low frequency with a long wavelength and high frequency with a short wavelength', `
    ${tt(4, 30, 'low f', 14.5, 's', 800)}${wave(72, 40, 300, 20, 150, BL, 4)}${arr(376, 40, 430, 40, F, 4)}${tt(403, 28, 'v', 15, 'm', 800)}${tt(4, 48, 'long λ', 13, 's', 500)}
    ${tt(4, 98, 'high f', 14.5, 's', 800)}${wave(72, 104, 300, 20, 50, C, 4)}${arr(376, 104, 430, 104, F, 4)}${tt(403, 92, 'v', 15, 'm', 800)}${tt(4, 116, 'short λ', 13, 's', 500)}
    ${pill(60, 134, 320, 36, I)}${tt(220, 157, 'Same medium, same speed: v = fλ', 15, 'm', 800)}`),

  underwater: () => svg(300, 160, 'A person swims underwater in a pool while two people shout from the edge', `
    <rect x="0" y="68" width="220" height="92" fill="${SKY}"/><path d="M0 68q14-7 28 0t28 0 28 0 28 0 28 0 28 0 28 0 24 0" fill="none" stroke="${BL}" stroke-width="4"/><path d="M220 56H300V160H220Z" fill="${CR}" stroke="${F}" stroke-width="3"/><path d="M220 80H300M220 104H300M220 128H300M246 56V80M272 80V104M246 104V128M272 128V160" stroke="${F}" stroke-width="1.4"/>
    ${fig(244, 56, .5, { la: [[-12, -66], [-8, -86]], shirt: RD })}${fig(278, 56, .5, { la: [[-12, -66], [-8, -86]], shirt: YE })}${[[214, 22, 7], [204, 20, 12], [194, 18, 17]].map(([x, y, r]) => path(`M${x + r * .3} ${y - r}q-${r * .8} ${r} 0 ${r * 2}`, 'none', 2.6)).join('')}
    <g transform="translate(128 124) rotate(-84)">${fig(0, 0, .82, { la: [[-9, -86], [-6, -106]], ra: [[9, -86], [6, -106]], ll: [[-5, -24], [-9, -4]], lr: [[6, -24], [3, -3]], shirt: BL })}</g>${[[34, 106, 4], [28, 94, 3], [38, 84, 2.500]].map(([x, y, r]) => circ(x, y, r, W, 1.6)).join('')}${tt(150, 108, '?', 26, 'm', 800, BR)}`),

  boundary2: () => {
    const p = (x, t, end, back, t1, t2) => tt(x + 100, 15, t, 14, 'm', 800) + pulse(x + 6, x + 186, 60, x + 66, 60, 26) + arr(x + 100, 40, x + 140, 40, F, 3) + pulse(x + 6, x + 186, 122, x + 66, 60, back) + arr(x + 140, back > 0 ? 102 : 140, x + 100, back > 0 ? 102 : 140, F, 3) + end(x + 188, 60) + end(x + 188, 122) + tt(x + 100, 168, t1, 13.5, 'm', 700, BR);
    const wall = (x, y) => `<path d="M${x} ${y - 26}V${y + 26}" stroke="${F}" stroke-width="6"/>`, ring = (x, y) => `<path d="M${x} ${y - 28}V${y + 28}" stroke="${GR}" stroke-width="5"/>${circ(x, y, 6, YE, 2.4)}`;
    return svg(440, 176, 'A pulse on a rope reaches a fixed end and comes back upside down; at a free end it comes back right side up', `${p(8, 'fixed end', wall, -26, 'comes back upside down')}${p(230, 'free end', ring, 26, 'comes back right side up')}`);
  },

  puddle: () => svg(300, 160, 'Two raindrops have just fallen into a puddle, and their round ripples are about to meet', `
    <ellipse cx="150" cy="104" rx="142" ry="50" fill="${SKY}" stroke="${F}" stroke-width="3"/>${[[92, 100], [208, 106]].map(([x, y]) => [12, 28, 44].map((r, i) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.2}" ry="${r * .5}" fill="none" stroke="${i === 2 ? F : BL}" stroke-width="${3 - i * .4}"/>`).join('')).join('')}
    ${[[92, 40], [208, 48]].map(([x, y]) => path(`M${x} ${y - 20}q-11 17 0 22 11-5 0-22Z`, BL, 2.6)).join('')}${tt(150, 40, '?', 28, 'm', 800, BR)}${[[30, 24], [58, 14], [262, 22]].map(([x, y]) => `<path d="M${x} ${y}l-3 12" stroke="${F}" stroke-width="2.4" stroke-linecap="round"/>`).join('')}`),

  superpos: () => {
    const p = (x, t, a2, mid, t2) => { const w = 44, r = (y, f) => line(plot(f, x + 4, x + 196, 120).map(([u, v]) => [u, y - v]), C, 3.8); const g = (u, c, a) => Math.abs(u - c) < w / 2 ? a * Math.cos(Math.PI * (u - c) / w) ** 2 : 0;
      return tt(x + 100, 14, t, 14, 'm', 800) + r(52, u => g(u, x + 52, 20) + g(u, x + 148, a2)) + arr(x + 80, 34, x + 98, 34, F, 2.4) + arr(x + 120, a2 > 0 ? 34 : 68, x + 102, a2 > 0 ? 34 : 68, F, 2.4) + r(108, u => g(u, x + 100, 20 + a2)) + r(156, u => g(u, x + 52, a2) + g(u, x + 148, 20)) + tt(x + 158, 96, t2, 13, 'm', 700, BR); };
    return svg(440, 182, 'Two pulses meet: if both point up they add to a bigger one, and if they are opposite they cancel for a moment; afterwards each one continues', `${p(38, 'both up: they add', 20, 40, 'bigger')}${p(242, 'opposite: they cancel', -20, 0, 'flat')}${tt(2, 56, 'before', 12, 's', 600)}${tt(2, 112, 'meet', 12, 's', 600)}${tt(2, 160, 'after', 12, 's', 600)}`);
  },

  guitarneck: () => svg(300, 160, 'Close-up of a guitar: a finger presses one string on the neck while another hand plucks it', `
    ${path('M186 164Q158 134 182 108L186 56Q164 26 196-4H304V164Z', C, 3.2)}<rect x="-6" y="58" width="222" height="46" fill="${BR}" stroke="${F}" stroke-width="3"/>${[18, 48, 76, 102, 126, 148, 168].map(x => `<path d="M${x} 58V104" stroke="${S}" stroke-width="3"/>`).join('')}${circ(232, 84, 25, D, 3)}${[68, 81, 94].map(y => `<path d="M-4 ${y}H290" stroke="${I}" stroke-width="2.4"/>`).join('')}${rect(276, 58, 9, 50, D, 2, 1)}
    ${limb('M60 160Q50 132 74 118T90 84', 12)}${limb('M296 20Q262 12 246 34T234 66', 12)}${tt(110, 36, '?', 28, 'm', 800, BR)}`),

  harmonics: () => {
    const h = (y, n, a, b) => { const f = s => line(plot(x => y - s * 17 * Math.sin(Math.PI * n * (x - 60) / 220), 60, 280, 90), s > 0 ? C : S, s > 0 ? 4 : 2.6); return f(-1) + f(1) + Array.from({ length: n + 1 }, (_, i) => dot(60 + 220 * i / n, y, 4.500)).join('') + tt(46, y + 5, 'n = ' + n, 13.5, 'e', 800) + tt(300, y + 5, a, 14, 's', 700) + tt(436, y + 5, b, 14, 'e', 800, BR); };
    return svg(440, 184, 'First three harmonics of a string fixed at both ends, with nodes marked: half a wavelength, one wavelength and one and a half wavelengths', `
      ${tt(300, 14, 'wavelength', 12.5, 's', 600)}${tt(436, 14, 'frequency', 12.5, 'e', 600)}${h(40, 1, 'λ = 2L', 'f')}${h(90, 2, 'λ = L', '2f')}${h(140, 3, 'λ = 2L ÷ 3', '3f')}${dim(60, 166, 280, 166)}${tt(170, 180, 'L', 14, 'm', 800)}${dot(306, 168, 4.5)}${tt(316, 172, 'node: never moves', 12.5, 's', 600)}`);
  }
});

(window.KITS ||= []).push(

/* ===================== PHYS-09.01 ===================== */
{
  code: `PHYS-09.01`, titleEs: `¿Cómo viaja la ola del estadio si nadie corre?`,
  hook: {
    q: `How does a stadium wave move if nobody runs around the stadium?`, isNew: true, context: `Sports`, art: `stadium`,
    intro: `Forty thousand people, one wave. It goes around the whole stadium in less than a minute. But when it's over, everybody is still sitting in the same seat, with the same nachos.`,
    notice: `Watch a video of a stadium wave. Follow one person with your eyes. How do they move?`,
    wonder: `Write one question you have about waves.`,
    predictQ: `What travels around the stadium?`,
    options: [`Only the motion, from person to person`, `The people, one seat at a time`, `The air above the crowd`],
    leads: `Types and properties of waves`
  },
  notes: {
    subtitle: `What a wave is`,
    idea: `A wave carries energy from one place to another without carrying matter. Each part just moves around its own place.`,
    diagram: { art: `twowaves`, mh: 210 },
    law: { title: `Two ways to sort waves`, html: tab([`Type`, `The medium moves…`, `Example`], [[`transverse`, `at 90° to the wave`, `rope`], [`longitudinal`, `along the wave`, `sound`]]) + sm(`<b>Mechanical</b> waves need a medium (air, water, rope). <b>Electromagnetic</b> waves, like light, don't: they're transverse, but no matter moves.`) },
    words: [[`medium`, `what the wave travels through`], [`wavelength, λ`, `from crest to crest, in m`], [`amplitude, A`, `from the middle to a crest`], [`frequency, f`, `waves per second, Hz`]],
    example: {
      q: `In a photo of a rope, 3 full waves fit in 6.0 m. The crests are 0.20 m above the middle. Find the wavelength and the amplitude.`,
      steps: [`Asked for: λ and A.`, `3 waves in 6.0 m; crest 0.20 m above the middle.`, `λ = length ÷ number of waves; A goes from the middle.`, `λ = 6.0 ÷ 3 = 2.0 m; A = 0.20 m`, `<b>λ = 2.0 m; A = 0.20 m</b>`, `From trough to crest, it's 0.40 m, twice A. OK.`, `A photo doesn't show the frequency: you'd need a video.`]
    },
    watch: `The amplitude goes from the <b>middle</b>, not from trough to crest. <span class="tag c">E07</span> Wavelength is horizontal; amplitude is vertical. <span class="tag c">E07</span> The water doesn't travel with the wave. <span class="tag c">E02</span>`,
    say: [`The medium moves ___, and the wave moves ___.`, `The wavelength goes from ___ to ___.`]
  },
  practice: {
    subtitle: `Parts of a wave`,
    p1: { q: `From a crest to the next trough, a wave measures 1.5 m along the horizontal and 0.80 m along the vertical.`, fill: `λ = 2 × ___ = ___ m<br>A = ___ ÷ 2 = ___ m` },
    p2: { q: `A rubber duck floats on a lake. A wave goes by, toward the shore. Will the wave take the duck to the beach? Describe how it moves.`, hint: `think of one person in the stadium.` },
    p3: { q: `Sort these waves.`, table: { head: [`Wave`, hw(`Transverse or longitudinal?`, 230), hw(`Does it need a medium?`, 200)], rows: [[`light from the Sun`, ``, ``], [`a voice in the air`, ``, ``], [`a rope that you shake up and down`, ``, ``], [`a slinky that you push and pull`, ``, ``]] }, parts: [] },
    transfer: { title: `looking inside the Earth`, q: `Earthquakes make two kinds of waves: P waves, which are longitudinal, and S waves, which are transverse. S waves can't travel through liquids. On the far side of the Earth, detectors get P waves, but no S waves. What does that tell us?` }
  },
  exit: {
    q1: { q: `A wave passes under a leaf that floats on a pond. The leaf moves mostly…`, opts: [`up and down`, `forward with the wave`, `backward`, `it doesn't move`], inline: true, because: true },
    q2: { q: `The distance from one crest to the next one is the…`, opts: [`amplitude`, `period`, `frequency`, `wavelength`], inline: true }
  },
  guide: {
    objetivo: `El alumno distingue ondas transversales y longitudinales, mecánicas y electromagnéticas, e identifica sus partes en un diagrama.`,
    antes: [`Repasar periodo y frecuencia (PHYS-08.01).`, `Tener una cuerda, un cable largo o un resorte de juguete.`, `Buscar un video corto de una ola de estadio.`],
    demo: `Pide que siga con el dedo a una sola persona del video. Pregunta cuánto avanzó.`,
    errores: [[`«La ola se lleva el agua a la orilla.»`, `"Then why isn't the middle of the lake empty?"`], [`«La amplitud es de valle a cresta.»`, `"How far does the rope get from its rest position?"`], [`«Todas las ondas necesitan un medio.»`, `"What is there between the Sun and us?"`]],
    A: `Rotular dibujos impresos: cresta, valle, longitud de onda y amplitud, con regla.`,
    B: `Gráficas contra posición y contra tiempo: en cuál se lee λ y en cuál T.`,
    codes: [[`E07`, `confundir amplitud con longitud de onda`], [`E02`, `creer que la onda transporta materia`], [`E05`, `contar medias ondas`]]
  },
  key: {
    hook: `<b>A</b>. Each person only stands up and sits down, a little after their neighbor. What goes around the stadium is the pattern of motion. A wave on water or on a rope works the same way.`,
    p1: `1.5, 3.0; 0.80, 0.40.`,
    p2: `No. The duck goes up and down, and a little back and forth, and ends up almost in the same place. The wave carries energy, not water. (Wind can push the duck.)`,
    p3: `Light: transverse; no. Voice: longitudinal; yes. Rope: transverse; yes. Slinky: longitudinal; yes.`,
    transfer: `Claim: part of the Earth's inside is liquid. Evidence: P waves get to the other side, but S waves don't. Reasoning: S waves can't cross a liquid, and P waves can. So on their way through the center, the waves must meet a liquid layer: the outer core.`,
    x1: `<b>A</b>: the leaf moves around its place, and the wave goes on.`,
    x2: `<b>D</b>: it's the length of one full wave.`
  }
},

/* ===================== PHYS-09.02 ===================== */
{
  code: `PHYS-09.02`, titleEs: `En un concierto, ¿llegan juntas las notas agudas y las graves?`,
  hook: {
    q: `At a concert, do the high notes and the low notes reach the back row together?`, isNew: true, context: `Music`, art: `concert`,
    intro: `You bought the cheapest tickets: last row, 100 meters from the stage. The singer hits a very high note just as the bass plays a very low one. Which one gets to your ears first?`,
    notice: `Listen to a song from another room. Does it sound out of time?`,
    wonder: `Write one question you have about music and distance.`,
    predictQ: `In the last row, you hear…`,
    options: [`the high note first`, `the low note first`, `both at the same time`],
    leads: `The wave equation`
  },
  notes: {
    subtitle: `Speed, frequency, wavelength`,
    idea: `The medium sets the speed of a wave. If the frequency goes up, the wavelength goes down, and the speed stays the same.`,
    diagram: { art: `sametime` },
    law: { title: `The wave equation`, html: LAW(`v = f × λ`) + LAW(`v = λ ÷ T`, 15.5) + tab([`Wave`, `Speed (m/s)`], [[`sound in air (20 °C)`, `343`], [`sound in water`, `about 1,480`], [`sound in steel`, `about 5,960`], [`light in empty space`, `3.00 × 10⁸`]]) },
    words: [[`frequency, f`, `waves per second; the source sets it`], [`wavelength, λ`, `length of one wave`], [`period, T`, `time for one wave`], [`hertz, Hz`, `1 ÷ s`]],
    example: {
      q: `Orchestras tune to a note of 440. Hz. How long are its waves in air?`,
      steps: [`Asked for: λ, in m.`, `f = 440. Hz; in air, v = 343 m/s.`, `v = f × λ, so λ = v ÷ f`, `343 ÷ 440.`, `<b>0.780 m</b>`, `(m/s) ÷ (1/s) = m. OK.`, `One octave higher, at 880. Hz, it's half as long: 0.390 m.`]
    },
    watch: `A higher frequency doesn't make the wave faster in the same medium. <span class="tag c">E02</span> "Waves per minute" isn't Hz: divide by 60. <span class="tag c">E04</span> f and T aren't the same: f = 1/T. <span class="tag c">E06</span>`,
    say: [`The speed is the same because the medium…`, `If f doubles, λ…`]
  },
  practice: {
    subtitle: `v = fλ`,
    p1: { q: `At the beach, the waves are 2.0 m long, and 3 of them go by every 6.0 s.`, fill: `f = ___ ÷ ___ = ___ Hz<br>v = ___ × ___<br>v = ___ m/s` },
    p2: { q: `Wi-Fi uses radio waves of 2.4 × 10⁹ Hz. They travel at the speed of light. How long is one wave?`, hint: `is it a mechanical or an electromagnetic wave? Which speed do you need?` },
    p3: { q: `You shake the same slinky at different frequencies (example data).`, table: { head: [`f (Hz)`, `λ (m)`], rows: [[`1.0`, `2.4`], [`2.0`, `1.2`], [`3.0`, `0.80`], [`4.0`, `0.60`]] }, parts: [`a) Find the speed in each row. What do you notice?`, `b) What kind of relationship do f and λ have? Predict λ at 6.0 Hz.`] },
    transfer: { title: `a tsunami slows down`, q: `In the deep ocean, a tsunami can move at 200. m/s, with waves 200. km long. Near the coast, it slows down to 10. m/s. Its period doesn't change.`, cols: [[`Its period`, `In seconds and in minutes`], [`Near the coast`, `Its new wavelength`], [`Why so tall?`, `Where does its energy go?`]] }
  },
  exit: {
    q1: { q: `The frequency of a sound doubles in the same air. Its wavelength…`, opts: [`doubles`, `is cut in half`, `stays the same`, `is 4 times as long`], inline: true, because: true },
    q2: { q: `What sets the speed of a sound?`, opts: [`how loud it is`, `how high it is`, `the medium`, `who makes it`], inline: true }
  },
  guide: {
    objetivo: `El alumno usa v = fλ y explica que la rapidez depende del medio, mientras que la frecuencia depende de la fuente.`,
    antes: [`Repasar periodo, frecuencia y longitud de onda (PHYS-09.01).`, `Repasar notación científica.`, `Tener música a la mano, para oírla de cerca y de lejos.`],
    demo: `Pon una canción y pide que se aleje, o que imagine oírla desde la calle. ¿Se desarma el ritmo?`,
    errores: [[`«Las notas agudas llegan antes.»`, `"Would a marching band sound right from far away?"`], [`«Si sube f, sube v.»`, `"What happens to λ in the slinky data?"`], [`«Más fuerte es más rápido.»`, `"Does a whisper arrive later than a shout?"`]],
    A: `Tabla f, λ, v con el mismo medio y números enteros.`,
    B: `Cambios de medio con f constante y ondas electromagnéticas con potencias de diez.`,
    codes: [[`E02`, `creer que f cambia la rapidez`], [`E04`, `ondas por minuto como Hz`], [`E06`, `confundir f con T`]]
  },
  key: {
    hook: `<b>C</b>. All sounds travel at the same speed in the same air, about 343 m/s. A high note has more waves per second, but each one is shorter. If high notes were faster, music would sound like a mess in the last row.`,
    p1: `3 ÷ 6.0 = 0.50; 0.50 × 2.0; 1.0 m/s.`,
    p2: `λ = 3.00 × 10⁸ ÷ 2.4 × 10⁹ = 0.13 m (0.125 m).`,
    p3: `a) 2.4 m/s in every row: the slinky sets the speed. b) Inverse: 2.4 ÷ 6.0 = 0.40 m.`,
    transfer: `Its period: 200,000 ÷ 200. = 1,000 s, about 17 minutes. Near the coast: 10. × 1,000 = 10,000 m = 10. km. Why so tall: the same energy is squeezed into a much shorter wave, in shallow water, so the wave grows taller.`,
    x1: `<b>B</b>: the speed doesn't change.`,
    x2: `<b>C</b>: the medium, and its temperature.`,
    note: `En este transfer se califica un punto por columna correcta y uno por las unidades.`
  }
},

/* ===================== PHYS-09.03 ===================== */
{
  code: `PHYS-09.03`, titleEs: `¿Por qué hay tanto silencio bajo el agua?`,
  hook: {
    q: `Why is it so quiet underwater, even when everyone is shouting by the pool?`, isNew: true, context: `Summer`, art: `underwater`,
    intro: `Music, splashing, kids shouting. You put your head underwater, and almost all of it disappears. But if someone taps two spoons together <i>in</i> the water, you hear it perfectly.`,
    notice: `In the bathtub, listen with your ears underwater. Then tap the side of the tub.`,
    wonder: `Write one question you have about hearing underwater.`,
    predictQ: `Where does the shouting go?`,
    options: [`Sound can't travel in water`, `Most of it bounces off the surface`, `Water makes your ears stop working`],
    leads: `Reflection and boundary behavior`
  },
  notes: {
    subtitle: `When a wave meets a border`,
    idea: `At a boundary, part of a wave bounces back and part goes through. The more different the two media are, the more it bounces.`,
    diagram: { art: `boundary2`, mh: 200 },
    law: { title: `What happens at the border?`, html: tab([`Boundary`, `Reflected pulse`], [[`fixed end`, `upside down`], [`free end`, `right side up`], [`light rope → heavy rope`, `upside down`], [`heavy rope → light rope`, `right side up`]]) + sm(`The part that goes through keeps its <b>frequency</b>. Its speed and wavelength change.`) },
    words: [[`boundary`, `border between two media`], [`reflected`, `it bounces back`], [`transmitted`, `it goes through`], [`echo`, `sound that bounces back`]],
    example: {
      q: `A 5.0 Hz wave goes from a thin rope, where it moves at 10. m/s, to a thick one, where it moves at 4.0 m/s. Find its wavelength in each rope.`,
      steps: [`Asked for: λ in both ropes.`, `f = 5.0 Hz in both; v₁ = 10. m/s; v₂ = 4.0 m/s.`, `λ = v ÷ f, with the same f.`, `10. ÷ 5.0 = 2.0 m; 4.0 ÷ 5.0 = 0.80 m`, `<b>2.0 m and 0.80 m</b>`, `Slower rope, shorter waves. OK.`, `The hand that shakes the rope sets the frequency.`]
    },
    watch: `The frequency <b>doesn't</b> change at a boundary. <span class="tag c">E02</span> In an echo, the sound travels the distance twice: there and back. <span class="tag c">E05</span> A fixed end flips the pulse; a free end doesn't. <span class="tag c">E01</span>`,
    say: [`Part of the wave ___, and part of it…`, `It comes back upside down because…`]
  },
  practice: {
    subtitle: `Bounce or pass?`,
    p1: { q: `You send an upward pulse along a rope.`, fill: `Tied to a wall: it comes back ___<br>Free to slide: it comes back ___<br>What never changes: the ___` },
    p2: { q: `You shout at a cliff and hear the echo 1.2 s later. Sound moves at 343 m/s. How far away is the cliff?`, hint: `how many times does the sound cover that distance?` },
    p3: { q: `Sound with a frequency of 500. Hz goes from air into water.`, table: { head: [`Medium`, `v (m/s)`, hw(`f (Hz)`, 160), hw(`λ (m)`, 160)], rows: [[`air`, `343`, ``, ``], [`water`, `1,480`, ``, ``]] }, parts: [] },
    transfer: { title: `the cold gel at the doctor's`, q: `Before an ultrasound, the doctor puts a cold, wet gel on the skin. Without it, there would be a thin layer of air between the device and the body, and the image would be almost black. Why?` }
  },
  exit: {
    q1: { q: `A wave goes from one medium into another. What stays the same?`, opts: [`its speed`, `its wavelength`, `its frequency`, `its amplitude`], inline: true, because: true },
    q2: { q: `An upward pulse on a rope reaches an end tied to a wall. It comes back…`, opts: [`pointing down`, `pointing up`, `twice as tall`, `it doesn't come back`], inline: true }
  },
  guide: {
    objetivo: `El alumno predice qué pasa cuando una onda llega a una frontera: reflexión en extremo fijo o libre, y transmisión con la misma frecuencia.`,
    antes: [`Repasar v = fλ (PHYS-09.02).`, `Tener una cuerda o un cable largo amarrado a una manija.`, `Opcional: una simulación gratuita de ondas en una cuerda.`],
    demo: `Manda un pulso por la cuerda amarrada y pide que diga cómo regresa: igual o de cabeza.`,
    errores: [[`«En el agua no viaja el sonido.»`, `"How do whales talk to each other?"`], [`«Al cambiar de medio, cambia la frecuencia.»`, `"Could more waves come out than went in?"`], [`«El eco recorre la distancia una vez.»`, `"Where does the sound start? Where does it end?"`]],
    A: `Predecir con dibujos: pulso que llega, pulso que regresa, sin números.`,
    B: `Comparar cuánto se refleja y cuánto se transmite según las rapideces de los dos medios.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-09.02 en la misma hora.`,
    codes: [[`E02`, `creer que cambia la frecuencia`], [`E05`, `no contar la ida y la vuelta`], [`E01`, `no conocer extremo fijo y libre`]]
  },
  key: {
    hook: `<b>B</b>. Air and water are so different that almost all the sound from the air bounces off the surface: more than 99% of its energy. Sound does travel in water, even faster than in air. That's why you hear the spoons.`,
    p1: `upside down; right side up; frequency.`,
    p2: `343 × 1.2 = 412 m there and back, so the cliff is 210 m away.`,
    p3: `Air: 500. Hz; 0.686 m. Water: 500. Hz; 2.96 m. Faster medium, longer waves.`,
    transfer: `Claim: the gel lets the sound into the body. Evidence: with a layer of air, the image is almost black. Reasoning: sound going between air and skin bounces almost completely, because they're very different media. The gel is similar to skin, so there's no big boundary, and the sound goes through.`,
    x1: `<b>C</b>: the source sets it.`,
    x2: `<b>A</b>: a fixed end flips the pulse.`
  }
},

/* ===================== PHYS-09.04 ===================== */
{
  code: `PHYS-09.04`, titleEs: `¿Qué pasa cuando se encuentran dos ondas en un charco?`,
  hook: {
    q: `Two raindrops fall into a puddle. What happens when their ripples meet?`, isNew: true, context: `Weather`, art: `puddle`,
    intro: `Plip. Plop. Each drop makes its own set of circles, and the circles grow toward each other. In a moment, they'll touch. If they were cars, there would be a crash.`,
    notice: `Drop two small things into a sink full of water at the same time. Watch the circles.`,
    wonder: `Write one question you have about ripples.`,
    predictQ: `When the circles meet, they…`,
    options: [`pass through each other and go on`, `bounce off each other`, `cancel each other and disappear`],
    leads: `Superposition and interference`
  },
  notes: {
    subtitle: `Waves that overlap`,
    idea: `When waves overlap, their heights add up. Then each one goes on as if nothing had happened.`,
    diagram: { art: `superpos`, mh: 190 },
    law: { title: `Superposition`, html: LAW(`y = y₁ + y₂`) + sm(`Two equal sources, in step. One is farther from you:`) + tab([`Path difference`, `Interference`], [[`0, λ, 2λ…`, `constructive: they add`], [`½λ, 1½λ…`, `destructive: they cancel`]]) },
    words: [[`superposition`, `adding overlapping waves`], [`interference`, `the result of the overlap`], [`in step`, `crest with crest`], [`path difference`, `how much farther one travels`]],
    example: {
      q: `Two speakers play the same 343 Hz note, in step. You're 5.0 m from one and 6.5 m from the other. Is it loud or quiet there?`,
      steps: [`Asked for: constructive or destructive.`, `f = 343 Hz; v = 343 m/s; distances 5.0 and 6.5 m.`, `First λ = v ÷ f. Then compare the path difference with λ.`, `λ = 1.0 m; 6.5 − 5.0 = 1.5 m = 1½ λ`, `<b>Destructive: it's quiet</b>`, `A half wavelength extra: crest meets trough. OK.`, `Move until the difference is 1.0 or 2.0 m, and it gets loud.`]
    },
    watch: `Waves don't crash or bounce off each other: they pass through. <span class="tag c">E02</span> Add with signs: a trough is negative. <span class="tag c">E03</span> Compare the path difference with λ. <span class="tag c">E05</span>`,
    say: [`At this point, they add up to…`, `The path difference is ___ wavelengths, so…`]
  },
  practice: {
    subtitle: `Add them up`,
    p1: { q: `Two pulses are at the same place at the same time.`, fill: `+4 cm and +3 cm: ___ cm<br>+4 cm and −4 cm: ___ cm<br>+2 cm and −5 cm: ___ cm` },
    p2: { q: `Two speakers play the same note, in step, with λ = 0.80 m. You're 3.0 m from one and 3.4 m from the other. Is it loud or quiet?`, hint: `how many wavelengths is the difference?` },
    p3: { q: `Two waves on the same rope at one instant. Find the shape of the rope, and then draw it.`, table: { head: [`x (m)`, `0`, `1`, `2`, `3`, `4`], rows: [[`y₁ (cm)`, `0`, `+3`, `0`, `−3`, `0`], [`y₂ (cm)`, `+2`, `0`, `−2`, `0`, `+2`], [`y₁ + y₂`, ``, ``, ``, ``, ``]] }, parts: [] },
    transfer: { title: `dead spots in a theater`, q: `A theater has two speakers that play the same sound, in step. For a note with λ = 1.0 m, compare two seats.`, cols: [[`Seat A`, `10.0 m and 12.0 m from the speakers`], [`Seat B`, `10.0 m and 11.5 m from the speakers`], [`Fix it`, `What could the theater change?`]] }
  },
  exit: {
    q1: { q: `A 5 cm crest meets a 5 cm trough. At that instant, the height is…`, opts: [`10 cm`, `0 cm`, `5 cm`, `−10 cm`], inline: true, because: true },
    q2: { q: `After two waves overlap, each one…`, opts: [`is destroyed`, `bounces back`, `goes on as before`, `moves more slowly`], inline: true }
  },
  guide: {
    objetivo: `El alumno predice el resultado de dos ondas que se superponen y reconoce interferencia constructiva y destructiva.`,
    antes: [`Repasar partes de la onda (PHYS-09.01) y suma con signos.`, `Tener una charola con un poco de agua.`, `Tener papel cuadriculado para sumar ondas punto por punto.`],
    demo: `Toca el agua de la charola con dos dedos al mismo tiempo, frente a la cámara.`,
    errores: [[`«Las ondas chocan y rebotan.»`, `"If two people talk at once, do their voices bounce back?"`], [`«Si se cancelan, desaparecen para siempre.»`, `"What do you see a moment later?"`], [`«Se suman sin signo.»`, `"Is a trough above or below the line?"`]],
    A: `Sumar alturas en papel cuadriculado, con pulsos rectangulares.`,
    B: `Diferencia de caminos con varias longitudes de onda y dos fuentes en el plano.`,
    codes: [[`E02`, `creer que las ondas rebotan entre sí`], [`E03`, `sumar sin signo`], [`E05`, `no comparar la diferencia con λ`]]
  },
  key: {
    hook: `<b>A</b>. Where the circles overlap, the water goes higher or lower for an instant, because the heights add up. Then both sets of circles keep growing, as if the other one weren't there.`,
    p1: `7; 0; −3.`,
    p2: `3.4 − 3.0 = 0.40 m = ½λ: destructive, so it's quiet.`,
    p3: `+2, +3, −2, −3, +2 cm.`,
    transfer: `Seat A: the difference is 2.0 m = 2λ, constructive: loud. Seat B: 1.5 m = 1½λ, destructive: quiet. Fix it: move a speaker or put soft, irregular panels on the walls. In real music, there are many notes at once, so it's never completely quiet.`,
    x1: `<b>B</b>: +5 and −5 add up to 0.`,
    x2: `<b>C</b>: they pass through each other.`,
    note: `En este transfer se califica un punto por columna correcta y uno por comparar con λ.`
  }
},

/* ===================== PHYS-09.05 ===================== */
{
  code: `PHYS-09.05`, titleEs: `¿Cómo da tantas notas una sola cuerda de guitarra?`,
  hook: {
    q: `How can a single guitar string play so many notes?`, isNew: true, context: `Music`, art: `guitarneck`,
    intro: `A guitar has only six strings, but it can play more than forty different notes. The left hand keeps moving up and down the neck, pressing the strings against the wood.`,
    notice: `Stretch a rubber band over a box and pluck it. Then press it in the middle. What changes?`,
    wonder: `Write one question you have about musical instruments.`,
    predictQ: `What does the finger on the neck do?`,
    options: [`It makes the string heavier`, `It makes the part that vibrates shorter`, `It makes the string sound louder`],
    leads: `Standing waves`
  },
  notes: {
    subtitle: `Waves that stay in place`,
    idea: `On a string with fixed ends, only waves that fit survive: a whole number of half wavelengths.`,
    diagram: { art: `harmonics`, mh: 200 },
    law: { title: `String fixed at both ends`, html: LAW(`λ<sub>n</sub> = 2L ÷ n`) + LAW(`f<sub>n</sub> = ${fr(`nv`, `2L`)} = n × f₁`) + sm(`n = 1, 2, 3… is the number of the harmonic, and also the number of loops.`) + sm(`A shorter, tighter or lighter string gives a higher note.`) },
    words: [[`node`, `point that never moves`], [`antinode`, `point that moves the most`], [`fundamental`, `the lowest frequency, n = 1`], [`harmonic`, `a frequency that fits`]],
    example: {
      q: `A guitar string is 0.650 m long. Waves travel on it at 429 m/s. What is its fundamental frequency?`,
      steps: [`Asked for: f₁, in Hz.`, `L = 0.650 m; v = 429 m/s; n = 1.`, `λ₁ = 2L; f₁ = v ÷ λ₁`, `λ₁ = 1.30 m; f₁ = 429 ÷ 1.30`, `<b>330. Hz</b>`, `The first harmonic has one loop: half a wave. OK.`, `It's the thinnest string of a guitar, the high E.`]
    },
    watch: `The fundamental is <b>half</b> a wave, so λ₁ = 2L, not L. <span class="tag c">E07</span> The speed on the string isn't the speed of sound in air. <span class="tag c">E06</span> The ends are nodes: count them too. <span class="tag c">E05</span>`,
    say: [`There are ___ half wavelengths on the string.`, `The note is higher because…`]
  },
  practice: {
    subtitle: `Loops and notes`,
    p1: { q: `A string is 0.80 m long, and waves travel on it at 240 m/s.`, fill: `λ₁ = 2 × ___ = ___ m<br>f₁ = 240 ÷ ___ = ___ Hz<br>f₂ = 2 × ___ = ___ Hz` },
    p2: { q: `A string plays 330 Hz. You press it so that only ⅔ of it vibrates. What note does it play now?`, hint: `the speed is the same. What happens to f if L gets smaller?` },
    p3: { q: `A 1.20 m rope is fixed at both ends. Waves travel on it at 36 m/s.`, table: { head: [`Harmonic`, hw(`Nodes (with the ends)`, 190), hw(`λ (m)`, 150), hw(`f (Hz)`, 150)], rows: [[`n = 1`, ``, ``, ``], [`n = 2`, ``, ``, ``], [`n = 3`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `inside a piano`, q: `Open a piano, and you'll see that the strings for the high notes are short and thin. The strings for the low notes are long and thick, with copper wire around them. Why?` }
  },
  exit: {
    q1: { q: `The second harmonic of a string has, counting the ends,…`, opts: [`1 node`, `2 nodes`, `3 nodes`, `4 nodes`], inline: true, because: true },
    q2: { q: `You cut the vibrating length of a string in half. Its fundamental frequency is…`, opts: [`half as high`, `the same`, `4 times as high`, `twice as high`], inline: true }
  },
  guide: {
    objetivo: `El alumno halla la longitud de onda y la frecuencia de los armónicos de una cuerda fija en sus extremos.`,
    antes: [`Repasar v = fλ (PHYS-09.02) y reflexión en extremo fijo (PHYS-09.03).`, `Tener una liga y una caja, o una guitarra.`, `Opcional: un video de ondas estacionarias en una cuerda.`],
    demo: `Pulsa una liga estirada sobre una caja y luego písala a la mitad. Pide que describa el sonido.`,
    errores: [[`«La fundamental es una onda completa.»`, `"Count the loops. How many make a full wave?"`], [`«Uso 343 m/s para la cuerda.»`, `"What is vibrating: the air or the string?"`], [`«El dedo la hace sonar más fuerte.»`, `"Is it louder or higher?"`]],
    A: `Dibujar los tres primeros armónicos y contar medias ondas antes de usar fórmulas.`,
    B: `Relacionar la rapidez con la tensión y la masa por longitud, y razones entre notas.`,
    codes: [[`E07`, `confundir un lazo con una onda completa`], [`E06`, `usar la rapidez del sonido en aire`], [`E05`, `no contar los extremos`]]
  },
  key: {
    hook: `<b>B</b>. Pressing the string against the neck makes a new fixed end, so a shorter piece vibrates. A shorter string has a shorter wavelength and, at the same speed, a higher frequency: a higher note.`,
    p1: `0.80, 1.6; 1.6, 150; 150, 300.`,
    p2: `f = 330 ÷ ⅔ = 495 Hz (500 with two figures).`,
    p3: `n = 1: 2 nodes, 2.40 m, 15 Hz. n = 2: 3 nodes, 1.20 m, 30. Hz. n = 3: 4 nodes, 0.800 m, 45 Hz.`,
    transfer: `Claim: long, heavy strings give low notes. Evidence: f₁ = v ÷ 2L, and the low strings are longer and thicker. Reasoning: a longer string has a longer wavelength, and in a heavy string, waves travel more slowly. Both make the frequency lower. With length alone, a piano would have to be many meters long.`,
    x1: `<b>C</b>: the two ends and one in the middle.`,
    x2: `<b>D</b>: f₁ = v ÷ 2L.`
  }
}
);
}
