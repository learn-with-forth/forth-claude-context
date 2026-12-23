/* Forth: kits v1.0, unidad PHYS-10 Sound. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;

window.ART = Object.assign(window.ART || {}, {
  storm: () => svg(300, 160, 'A person looks out of a window at a storm cloud with a lightning bolt far away', `
    <rect x="0" y="0" width="300" height="160" fill="${CR}"/>${rect(104, 10, 184, 122, '#4b6470', 4, 5)}
    <path d="M160 58a18 18 0 0 1 8-34 26 26 0 0 1 48-8 21 21 0 0 1 34 14 15 15 0 0 1-4 28Z" fill="${GR}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>${path('M208 58L188 88H204L192 122 226 80H208L220 58Z', YE, 2.6)}<path d="M106 122Q160 108 286 120V130H106Z" fill="#6d9a6b" stroke="${F}" stroke-width="2.4"/>
    ${[[128, 40], [138, 70], [126, 92], [256, 78], [270, 50], [250, 100]].map(([x, y]) => `<path d="M${x} ${y}l-4 12" stroke="${SKY}" stroke-width="2.2"/>`).join('')}${rect(96, 132, 200, 9, W, 2, 3)}
    ${fig(54, 160, 1.12, { ra: [[14, -62], [28, -74]], shirt: BL })}${tt(262, 32, '?', 24, 'm', 800, W)}`),

  airsound: () => {
    let d = '', s = 7; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let k = 0; k < 330; k++) { const x = 70 + r() * 356, p = .5 + .5 * Math.cos(2 * Math.PI * (x - 98) / 110); if (r() < .12 + .88 * p ** 1.6) d += `<circle cx="${x.toFixed(1)}" cy="${(26 + r() * 62).toFixed(1)}" r="2.2" fill="${F}"/>`; }
    return svg(440, 180, 'A speaker makes sound: the air particles are crowded in compressions and spread out in rarefactions; a graph shows high and low pressure', `
      ${rect(66, 22, 364, 70, I, 4, 0, I)}${d}${rect(6, 24, 34, 66, C, 4, 3)}${path('M40 40L58 28V86L40 74Z', S, 3)}
      ${tt(98, 16, 'compression', 12.5, 'm', 700)}${tt(208, 16, 'compression', 12.5, 'm', 700)}${tt(153, 106, 'rarefaction', 12.5, 'm', 700)}${tt(263, 106, 'rarefaction', 12.5, 'm', 700)}
      <path d="M66 144H428" stroke="${GR}" stroke-width="1.8"/>${wave(70, 144, 356, 20, 110, C, 4)}${tt(60, 134, 'high', 12, 'e', 600)}${tt(60, 160, 'low', 12, 'e', 600)}${tt(248, 178, 'pressure of the air', 12.5, 'm', 600)}`);
  },

  phone85: () => svg(300, 160, 'A phone shows a headphone level of 88 decibels, a little over the 85 decibel mark; headphones lie next to it', `
    ${rect(34, 6, 88, 148, F, 13, 2)}${rect(42, 18, 72, 122, W, 4, 1.4)}${tt(78, 38, 'Headphones', 10.5, 'm', 700)}${tt(78, 74, '88', 33, 'm', 800, BR)}${tt(78, 90, 'dB', 14, 'm', 700)}
    <rect x="50" y="104" width="56" height="10" rx="5" fill="${SS}" stroke="${F}" stroke-width="1.8"/><rect x="50" y="104" width="42" height="10" rx="5" fill="${C}" stroke="${F}" stroke-width="1.8"/><path d="M89 98V120" stroke="${F}" stroke-width="2.6"/>${tt(89, 132, '85', 11, 'm', 700)}
    ${path('M176 112V84a42 42 0 0 1 84 0V112', 'none', 9)}${path('M176 112V84a42 42 0 0 1 84 0V112', 'none', 4, S)}${rect(162, 92, 28, 46, RD, 9, 3)}${rect(246, 92, 28, 46, RD, 9, 3)}${tt(218, 112, '?', 26, 'm', 800, BR)}`),

  dbladder: () => svg(440, 188, 'Decibel scale: whisper 30, conversation 60, limit for 8 hours 85, loud concert 110; each 10 decibels means 10 times the intensity', `
    <path d="M22 96H424" stroke="${F}" stroke-width="3"/>${[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120].map(v => { const x = 22 + v * 3.3; return `<path d="M${x} ${v % 20 ? 91 : 88}V${v % 20 ? 101 : 104}" stroke="${F}" stroke-width="2"/>` + (v % 20 ? '' : tt(x, 118, v, 12, 'm', 600)); }).join('')}${tt(438, 134, 'decibels (dB)', 12.5, 'e', 600)}
    ${[[30, 'whisper', S, 40], [60, 'talking', S, 40], [85, '8 h limit', YE, 26], [110, 'loud concert', RD, 40]].map(([v, s, c, h]) => { const x = 22 + v * 3.3; return circ(x, 96, 7, c, 2.4) + `<path d="M${x} 86V${h + 16}" stroke="${F}" stroke-width="1.6"/>` + tt(x, h + 8, s, 13, 'm', 700); }).join('')}
    ${arr(61, 154, 94, 154, C, 3)}${tt(104, 159, '+10 dB = 10 times the intensity', 14, 's', 800, BR)}${arr(61, 177, 71, 177, C, 2)}${tt(104, 182, '+3 dB = about twice the intensity', 14, 's', 800, BR)}`),

  siren: () => svg(300, 160, 'An ambulance with its lights on drives past a person on the sidewalk', `
    ${ground(4, 296, 142)}<g transform="translate(96 142)">${path('M4-12V-66q0-6 6-6h76l28 26 12 6v28Z', W, 3.2)}${path('M84-64L106-44H84Z', SKY, 2.4)}<path d="M4-38H80" stroke="${RD}" stroke-width="7"/>${path('M34-66v18m-9-9h18', 'none', 6, RD)}${rect(46, -84, 26, 12, RD, 3, 2.6)}${circ(30, -11, 12, D, 1)}${circ(30, -11, 5, S, 1)}${circ(98, -11, 12, D, 1)}${circ(98, -11, 5, S, 1)}</g>
    ${[[134, 46], [172, 46]].map(([x, y], i) => `<path d="M${x} ${y}l${i ? 14 : -14}-9M${x} ${y + 10}h${i ? 17 : -17}" stroke="${C}" stroke-width="3.4" stroke-linecap="round"/>`).join('')}${fig(266, 142, .92, { la: [[-13, -72], [-8, -88]], shirt: YE })}${fig(40, 142, .92, { ra: [[13, -72], [8, -88]], shirt: BL })}${tt(266, 34, '?', 24, 'm', 800, BR)}${tt(40, 34, '?', 24, 'm', 800, BR)}${arr(136, 28, 184, 28, F, 3.4)}`),

  dopplerc: () => svg(440, 180, 'Sound waves from a moving ambulance: they are close together in front of it and spread out behind it', `
    ${[78, 62, 46, 30, 14].map((r, i) => `<circle cx="${(186 + i * 11)}" cy="82" r="${r}" fill="none" stroke="${C}" stroke-width="2.8"/>`).join('')}${rect(218, 70, 30, 20, W, 3, 2.6)}<path d="M218 82H248" stroke="${RD}" stroke-width="4"/>${arr(252, 80, 290, 80, F, 4)}
    ${fig(318, 122, .74, { shirt: BL })}${fig(58, 132, .74, { shirt: RD })}
    ${tt(388, 68, 'in front:', 14, 'm', 800)}${tt(388, 86, 'more waves per', 12.5, 'm', 500)}${tt(388, 102, 'second: higher', 12.5, 'm', 500)}${tt(52, 24, 'behind:', 14, 'm', 800)}${tt(52, 42, 'fewer: lower', 12.5, 'm', 500)}
    ${tt(220, 175, 'The siren itself never changes.', 13.5, 'm', 700)}`),

  fillbottle: () => svg(300, 160, 'Water pours from a faucet into a bottle that is partly full', `
    ${path('M96 6h54q24 0 24 26v8H152V34q0-8-8-8H96Z', GR, 3)}<path d="M163 42V120" stroke="${BL}" stroke-width="8"/>${path('M130 156V84q0-14 14-20V50h38v14q14 6 14 20v72Z', 'none', 3.6)}<path d="M132 154V112H194V154Z" fill="${BL}" fill-opacity=".75"/><path d="M132 112H194" stroke="${F}" stroke-width="2"/>
    ${[[214, 74, 9], [224, 72, 15], [234, 70, 21]].map(([x, y, r]) => path(`M${x} ${y - r}q${r * .8} ${r} 0 ${r * 2}`, 'none', 3, C)).join('')}${tt(270, 82, '?', 28, 'm', 800, BR)}${tt(60, 100, 'glug,', 14, 'm', 700)}${tt(60, 120, 'glug…', 14, 'm', 700)}`),

  tubes2: () => {
    const env = (x0, y, L, f) => [1, -1].map(s => line(plot(x => y - s * 15 * f((x - x0) / L), x0, x0 + L, 50), s > 0 ? C : S, 3.4)).join('');
    return svg(440, 176, 'First resonance of two tubes: open at both ends it holds half a wave; closed at one end it holds a quarter of a wave', `
      ${tt(120, 16, 'open at both ends', 14, 'm', 800)}<path d="M20 26H220M20 70H220" stroke="${F}" stroke-width="4"/>${env(20, 48, 200, u => Math.cos(Math.PI * u))}${tt(120, 92, 'half a wave: L = λ ÷ 2', 13.5, 'm', 700, BR)}
      ${tt(120, 112, 'closed at one end (a bottle)', 14, 'm', 800)}<path d="M20 122H220M20 166H220M220 120V168" stroke="${F}" stroke-width="4"/>${env(20, 144, 200, u => Math.cos(Math.PI / 2 * u))}
      ${tt(334, 150, 'a quarter of a wave:', 13, 'm', 700, BR)}${tt(334, 168, 'L = λ ÷ 4', 13.5, 'm', 700, BR)}
      ${pill(246, 22, 186, 74, I)}${tt(339, 44, 'open end:', 13, 'm', 700)}${tt(339, 61, 'the air moves the most', 12.5, 'm', 500)}${tt(339, 84, 'closed end: it can’t move', 12.5, 'm', 500)}`);
  },

  headph: () => svg(300, 160, 'A person with headphones sits calmly in a plane seat next to a window and a loud engine', `
    <path d="M0 0H300V160H0Z" fill="${SS}"/>${rect(196, 26, 62, 82, SKY, 24, 4)}${path('M178 92h64q22 0 22 20t-22 20h-64Z', GR, 3)}${circ(184, 112, 15, F, 2)}${[[276, 84], [284, 100], [282, 118]].map(([x, y]) => path(`M${x} ${y}q5-5 0-10`, 'none', 2.6)).join('')}
    ${path('M46 152V72q0-18 18-18h8q14 0 14 18v80Z', C, 3.2)}${rect(48, 122, 84, 24, C, 6, 3.2)}${fig(100, 160, 1.16, { ll: [[30, -42], [34, -10]], lr: [[28, -46], [40, -12]], la: [[-8, -56], [14, -50]], ra: [[8, -56], [26, -50]], shirt: BL })}
    <path d="M84 56a17 17 0 0 1 32 0" fill="none" stroke="${F}" stroke-width="5"/>${rect(94, 46, 13, 20, RD, 5, 2.6)}${[[140, 118, 8], [150, 112, 14], [160, 106, 20]].map(([x, y, r]) => path(`M${x} ${y - r}q-${r * .8} ${r} 0 ${r * 2}`, 'none', 2.8)).join('')}${tt(150, 34, '?', 26, 'm', 800, BR)}`),

  cancel: () => {
    const b = x => 96 * 0 + 146 - 19 * Math.sin((x - 60) / 3.1) * Math.cos((x - 60) / 38);
    return svg(440, 178, 'A noise wave plus the same wave upside down gives silence; two close frequencies give beats that grow and fade', `
      ${tt(4, 26, 'noise', 13, 's', 700)}${wave(60, 22, 130, 14, 43.4, C, 3.6)}${tt(208, 28, '+', 20, 'm', 800)}${wave(226, 22, 90, 14, 43.4, F, 3.6, .5)}${tt(271, 54, 'upside down', 12.5, 'm', 600)}${tt(334, 28, '=', 20, 'm', 800)}<path d="M352 22H434" stroke="${F}" stroke-width="3.6"/>${tt(393, 46, 'silence', 13.5, 'm', 800, BR)}
      <path d="M4 74H436" stroke="${GR}" stroke-width="1.6"/>
      ${tt(4, 150, 'beats', 13, 's', 700)}${line(plot(b, 60, 436, 480), C, 2)}${tt(60 + 38 * Math.PI * .5, 112, 'soft', 12.5, 'm', 700)}${tt(60 + 38 * Math.PI, 112, 'loud', 12.5, 'm', 700)}${tt(60 + 38 * Math.PI * 1.5, 112, 'soft', 12.5, 'm', 700)}${tt(60 + 38 * Math.PI * 2, 112, 'loud', 12.5, 'm', 700)}${tt(440, 94, 'two notes that are almost equal', 13, 'e', 600)}`);
  }
});

(window.KITS ||= []).push(

/* ===================== PHYS-10.01 ===================== */
{
  code: `PHYS-10.01`, titleEs: `¿Cómo saber qué tan lejos cayó un rayo?`,
  hook: {
    q: `How can you tell how far away lightning struck?`, isNew: true, context: `Weather`, art: `storm`,
    intro: `You're at home, looking out of the window. A flash lights up the whole street. A few seconds later: boom. The flash and the thunder start at the same place, at the same moment.`,
    notice: `From inside, during a storm: what comes first, the flash or the thunder?`,
    wonder: `Write one question you have about storms.`,
    predictQ: `What would tell you the distance?`,
    options: [`The seconds between the flash and the thunder`, `How bright the flash is`, `How loud the thunder is`],
    leads: `Nature and speed of sound`
  },
  notes: {
    subtitle: `What sound is`,
    idea: `Sound is a longitudinal wave: zones of crowded and spread-out particles move through matter. It can't cross empty space.`,
    diagram: { art: `airsound`, mh: 200 },
    law: { title: `How fast is sound?`, html: LAW(`d = v × t`, 15.5) + LAW(`v<sub>air</sub> = 331 + 0.6 T`, 15.5) + sm(`T in °C, v in m/s`) + tab([`Medium`, `v (m/s)`], [[`air, 20 °C`, `343`], [`water`, `about 1,480`], [`steel`, `about 5,960`]]) },
    words: [[`compression`, `particles close together`], [`rarefaction`, `particles spread out`], [`medium`, `matter that carries the sound`], [`vacuum`, `empty space, no matter`]],
    example: {
      q: `You see a flash and hear the thunder 6.0 s later. It's 20 °C. How far away was the lightning?`,
      steps: [`Asked for: distance, in m.`, `t = 6.0 s; v = 343 m/s at 20 °C.`, `The light arrives almost at once. d = v × t for the sound.`, `343 × 6.0 = 2,058 m`, `<b>2,100 m, or about 1.3 miles</b>`, `(m/s) × s = m. OK.`, `Shortcut: 5 seconds is about 1 mile.`]
    },
    watch: `A louder sound isn't faster. <span class="tag c">E02</span> Sound is faster in solids and liquids than in air. <span class="tag c">E02</span> <b>Safety:</b> if you hear thunder, you're close enough to be hit. Go inside.`,
    say: [`Sound needs a medium because…`, `It's faster in ___ than in ___.`]
  },
  practice: {
    subtitle: `Sound on the move`,
    p1: { q: `It's 35 °C in Dallas. How far does sound travel in 3.0 s?`, fill: `v = 331 + 0.6 × ___ = ___ m/s<br>d = ___ × ___<br>d = ___ m` },
    p2: { q: `Someone hits a long steel rail with a hammer, 1,000 m away. If you're near the rail, you hear the hit twice. Why? How much time is there between the two?`, hint: `the sound has two ways to get to you.` },
    p3: { q: `A sound has to travel 100. m.`, table: { head: [`Through…`, `v (m/s)`, hw(`Time (s)`, 200), hw(`Fastest to slowest`, 180)], rows: [[`air`, `343`, ``, ``], [`water`, `1,480`, ``, ``], [`steel`, `5,960`, ``, ``], [`empty space`, `—`, ``, ``]] }, parts: [] },
    transfer: { title: `explosions in space movies`, q: `In a movie, a spaceship explodes, and the crew of another ship, far away in space, hears a huge boom. What would they really hear? Explain.` }
  },
  exit: {
    q1: { q: `Sound can't travel through…`, opts: [`steel`, `water`, `empty space`, `air`], inline: true, because: true },
    q2: { q: `The thunder arrives 3.0 s after the flash. The lightning was about…`, opts: [`9 m away`, `1,000 m away`, `100 m away`, `9,000 m away`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica el sonido como onda longitudinal que necesita un medio y calcula distancias con su rapidez.`,
    antes: [`Repasar ondas longitudinales (PHYS-09.01) y v = fλ (PHYS-09.02).`, `Tener un resorte de juguete o un video de uno.`, `Buscar un video de un rayo con su trueno.`],
    demo: `Pon el video y pide que cuente en voz alta entre el relámpago y el trueno.`,
    errores: [[`«El sonido más fuerte llega antes.»`, `"Does a whisper arrive later than a shout?"`], [`«En sólidos no pasa el sonido.»`, `"Can you hear music through a wall?"`], [`«En el espacio se oye.»`, `"What would the sound push on?"`]],
    A: `Contar segundos y multiplicar por 343; comparar tres medios.`,
    B: `Relacionar la rapidez con la rigidez y la densidad del medio.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-10.02 en la misma hora.`,
    codes: [[`E02`, `creer que más fuerte es más rápido`], [`E06`, `usar la rapidez de otro medio`], [`E04`, `mezclar millas y metros`]]
  },
  key: {
    hook: `<b>A</b>. Light gets to you almost instantly, but sound needs about 3 seconds for each kilometer, or 5 for each mile. Count the seconds and multiply by 343 m/s. Brightness and loudness also depend on the lightning itself and on the clouds.`,
    p1: `35, 352; 352 × 3.0; 1,100 m (1,056).`,
    p2: `One sound travels in the steel: 1,000 ÷ 5,960 = 0.17 s. The other one travels in the air: 1,000 ÷ 343 = 2.9 s. There are about 2.7 s between them.`,
    p3: `Air: 0.292 s, third. Water: 0.0676 s, second. Steel: 0.0168 s, first. Empty space: it never gets there.`,
    transfer: `Claim: they would hear nothing. Evidence: there's no air between the two ships. Reasoning: sound is a wave of moving particles. In empty space, there are no particles to pass it on. They would see the light, because light doesn't need a medium.`,
    x1: `<b>C</b>: there's no matter to carry it.`,
    x2: `<b>B</b>: 343 × 3.0 = 1,030 m.`
  }
},

/* ===================== PHYS-10.02 ===================== */
{
  code: `PHYS-10.02`, titleEs: `Tu teléfono avisa a los 85 dB: ¿qué tanto peor es 88?`,
  hook: {
    q: `Your phone warns you at 85 dB. How much worse is 88 dB?`, isNew: true, context: `Music`, art: `phone85`,
    intro: `You're listening to your favorite song. The phone shows a message: your headphones are too loud. You check, and it's 88 decibels. Only three more than the limit. Is it a big deal?`,
    notice: `Look for the headphone level in your phone's settings. Write the number it shows.`,
    wonder: `Write one question you have about loud sounds.`,
    predictQ: `Compared with 85 dB, a sound of 88 dB brings your ears…`,
    options: [`about 4% more energy`, `3 times as much energy`, `twice as much energy`],
    leads: `Pitch, loudness and decibels`
  },
  notes: {
    subtitle: `High, low, loud, soft`,
    idea: `The frequency sets the pitch. The intensity sets the loudness. Decibels count by multiplying, not by adding.`,
    diagram: { art: `dbladder`, mh: 160 },
    law: { title: `Decibels`, html: LAW(`β = 10 log ${fr(`I`, `I₀`)}`) + sm(`I in W/m²; I₀ = 10⁻¹² W/m², the softest sound you can hear.`) + tab([`If you add…`, `The intensity is…`], [[`3 dB`, `2 times as big`], [`10 dB`, `10 times as big`], [`20 dB`, `100 times as big`]]) },
    words: [[`pitch`, `how high or low a note is`], [`loudness`, `how strong it sounds to you`], [`intensity, I`, `power per area, W/m²`], [`hearing range`, `about 20 to 20,000 Hz`]],
    example: {
      q: `A concert is 100 dB, and a conversation is 60 dB. How many times as intense is the concert?`,
      steps: [`Asked for: how many times bigger I is.`, `100 dB and 60 dB: a difference of 40 dB.`, `Every 10 dB multiplies the intensity by 10.`, `40 dB is 4 steps: 10 × 10 × 10 × 10`, `<b>10,000 times as intense</b>`, `Not 1.7 times: decibels don't work like that. OK.`, `To your ears, it sounds only about 16 times as loud.`]
    },
    watch: `60 dB isn't twice as much as 30 dB: it's 1,000 times the intensity. <span class="tag c">E03</span> High pitch isn't the same as loud. <span class="tag c">E02</span> 0 dB isn't silence: it's the softest sound we hear. <span class="tag c">E02</span>`,
    say: [`It's ___ dB louder, so its intensity…`, `The pitch is higher because…`]
  },
  practice: {
    subtitle: `Counting in tens`,
    p1: { q: `The noise in a classroom goes from 50 dB to 80 dB.`, fill: `difference = ___ dB<br>that's ___ steps of 10 dB<br>intensity: ___ times as big` },
    p2: { q: `A vacuum cleaner makes a sound with I = 10⁻⁵ W/m². How many decibels is that?`, hint: `first divide by 10⁻¹², and then count the zeros.` },
    p3: { q: `The longest safe time each day, according to a U.S. health agency:`, table: { head: [`Level (dB)`, `Time`], rows: [[`85`, `8 h`], [`88`, `4 h`], [`91`, `2 h`], [`94`, `1 h`]] }, parts: [`a) What happens to the time for every 3 dB? Why does that make sense?`, `b) How long would it be safe at 100 dB?`] },
    transfer: { title: `your own headphones`, q: `You listen at 94 dB for 3 hours a day. A friend turns hers down to 85 dB.`, cols: [[`Your time`, `Is 3 hours safe at 94 dB?`], [`9 dB less`, `How many times less energy?`], [`Advice`, `Two ways to protect your ears`]] }
  },
  exit: {
    q1: { q: `A note with a higher pitch has…`, opts: [`a bigger amplitude`, `a higher frequency`, `a higher speed`, `more decibels`], inline: true, because: true },
    q2: { q: `Compared with 20 dB, a sound of 40 dB has an intensity…`, opts: [`2 times as big`, `20 times as big`, `40 times as big`, `100 times as big`], inline: true }
  },
  guide: {
    objetivo: `El alumno relaciona frecuencia con tono e intensidad con volumen, y compara sonidos en la escala de decibeles.`,
    antes: [`Repasar potencias de diez y logaritmos (MATH-08.02).`, `Tener a la mano un generador de tonos gratuito, a volumen bajo.`, `Bajar el volumen de los audífonos del alumno antes de la demostración.`],
    demo: `Reproduce, a volumen bajo, un tono de 200 Hz y otro de 2,000. Pregunta qué cambió: ¿tono o volumen?`,
    errores: [[`«88 es casi lo mismo que 85.»`, `"What does the table say about the safe time?"`], [`«Agudo es fuerte.»`, `"Can a high note be soft?"`], [`«60 dB es el doble de 30.»`, `"How many steps of 10 are there?"`]],
    A: `Contar pasos de 10 dB y multiplicar por 10, sin logaritmos.`,
    B: `Usar la ecuación en los dos sentidos y sumar dos fuentes iguales (+3 dB).`,
    codes: [[`E03`, `tratar los decibeles como escala lineal`], [`E02`, `confundir tono con volumen`], [`E01`, `no conocer logaritmos`]]
  },
  key: {
    hook: `<b>C</b>. Every 3 dB, the intensity doubles. At 88 dB, your ears get twice the energy each second, so the safe time drops from 8 hours to 4. That's why a small change in the number matters so much.`,
    p1: `30; 3; 1,000.`,
    p2: `I ÷ I₀ = 10⁻⁵ ÷ 10⁻¹² = 10⁷; β = 10 × 7 = 70 dB.`,
    p3: `a) It's cut in half. The energy per second doubles, so in half the time you get the same total. b) 97 dB: 30 min; 100 dB: 15 min.`,
    transfer: `Your time: no; at 94 dB the limit is 1 hour. 9 dB less: 3 steps of 3 dB, so 2 × 2 × 2 = 8 times less energy. Advice: turn it down, take breaks, or use headphones that block outside noise, so you don't need a high volume.`,
    x1: `<b>B</b>: the frequency sets the pitch.`,
    x2: `<b>D</b>: two steps of 10 dB, 10 × 10.`,
    note: `Los tiempos son los del NIOSH (85 dBA por 8 horas y mitad de tiempo cada 3 dB). En este transfer se califica un punto por columna correcta y uno por el factor de 8.`
  }
},

/* ===================== PHYS-10.03 ===================== */
{
  code: `PHYS-10.03`, titleEs: `¿Por qué cambia el tono de la sirena cuando pasa la ambulancia?`,
  hook: {
    q: `Why does an ambulance siren change pitch as it passes?`, isNew: true, context: `Everyday`, art: `siren`,
    intro: `You hear it coming: a high wail. It races past you, and suddenly the sound drops: nyeeeee-yooooom. The paramedics inside, though, will tell you that the siren never changed.`,
    notice: `Move your phone quickly past a friend's ear while it plays one steady note.`,
    wonder: `Write one question you have about moving sounds.`,
    predictQ: `Why does it sound lower after it passes?`,
    options: [`The driver switches the siren`, `The waves bunch up in front and spread out behind`, `The sound gets weaker, so it gets lower`],
    leads: `The Doppler effect`
  },
  notes: {
    subtitle: `Waves from something that moves`,
    idea: `If you and the source get closer, more waves reach you each second: a higher pitch. If you move apart, a lower one.`,
    diagram: { art: `dopplerc`, mh: 200 },
    law: { title: `Doppler equation`, html: LAW(`f′ = f ${fr(`v ± v<sub>you</sub>`, `v ∓ v<sub>source</sub>`)}`) + sm(`v = 343 m/s, the speed of sound.`) + sm(`<b>Getting closer:</b> choose the signs that make f′ bigger (+ on top, − below).<br><b>Moving apart:</b> the opposite.`) + sm(`It also works for light, with another equation.`) },
    words: [[`source`, `what makes the sound`], [`observer`, `who hears it`], [`f′`, `the frequency you hear`], [`shift`, `the change from f to f′`]],
    example: {
      q: `An ambulance comes toward you at 30. m/s. Its siren is 700. Hz. What frequency do you hear?`,
      steps: [`Asked for: f′.`, `f = 700. Hz; v<sub>source</sub> = 30. m/s; you're standing still.`, `Getting closer: minus sign below, so f′ gets bigger.`, `700. × 343 ÷ (343 − 30.) = 700. × 1.096`, `<b>767 Hz</b>`, `It's higher than 700 Hz. OK.`, `The change depends on the speed, not on the distance.`]
    },
    watch: `The pitch doesn't keep going up as it comes closer; what goes up is the <b>loudness</b>. <span class="tag c">E02</span> Check the sign: closer must give a higher f′. <span class="tag c">E03</span> The source's frequency never changes. <span class="tag c">E02</span>`,
    say: [`I hear a higher pitch because the waves…`, `If both move together, then…`]
  },
  practice: {
    subtitle: `Coming and going`,
    p1: { q: `The same ambulance (700. Hz, 30. m/s) has passed and moves away from you.`, fill: `Moving apart: the sign below is ___<br>f′ = 700. × 343 ÷ ___<br>f′ = ___ Hz` },
    p2: { q: `A car alarm rings at 500. Hz in a parking lot. You ride your bike toward it at 10. m/s. What frequency do you hear?`, hint: `who is moving? Which part of the equation changes?` },
    p3: { q: `Is the pitch you hear higher, lower or the same as the real one?`, table: { head: [`Situation`, hw(`Higher, lower or the same?`, 200), hw(`Why?`, 260)], rows: [[`A train comes toward you.`, ``, ``], [`A train moves away from you.`, ``, ``], [`You follow a truck at its same speed.`, ``, ``], [`You run toward a bell.`, ``, ``]] }, parts: [] },
    transfer: { title: `runaway galaxies`, q: `Astronomers measure the light of far galaxies. Almost all of it arrives with a lower frequency than expected: it's shifted toward red. The farther the galaxy, the bigger the shift. What does this tell us?` }
  },
  exit: {
    q1: { q: `An ambulance has passed you and moves away. Compared with its real pitch, you hear…`, opts: [`a higher one`, `a lower one`, `the same one`, `one that keeps rising`], inline: true, because: true },
    q2: { q: `The driver of the ambulance hears the siren with…`, opts: [`a higher pitch`, `a lower pitch`, `its real pitch, all the time`, `no sound at all`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica y predice el cambio de frecuencia cuando la fuente o el observador se mueven.`,
    antes: [`Repasar v = fλ (PHYS-09.02).`, `Buscar un video corto de un auto de carreras o una sirena que pasa.`, `Repasar cómo sustituir en una ecuación con signos opcionales.`],
    demo: `Pon el video y pide que imite el sonido con la voz. Pregunta en qué momento exacto baja.`,
    errores: [[`«El tono sube mientras se acerca.»`, `"Does it get higher, or only louder?"`], [`«El chofer cambia la sirena.»`, `"What does the driver hear?"`], [`«Uso el signo que sea.»`, `"Should your answer be bigger or smaller than 700?"`]],
    A: `Dibujar círculos de onda con el centro que se mueve; decidir solo «más agudo» o «más grave».`,
    B: `Fuente y observador en movimiento, y hallar la rapidez a partir de dos frecuencias.`,
    codes: [[`E03`, `elegir mal el signo`], [`E02`, `confundir tono con volumen`], [`E06`, `mover el término equivocado`]]
  },
  key: {
    hook: `<b>B</b>. The ambulance chases the waves in front of it, so they're closer together, and more of them reach you each second: a high pitch. Behind it, the waves are spread out, and you get fewer per second: a low pitch.`,
    p1: `+; 343 + 30. = 373; 644 Hz.`,
    p2: `You move, so the top changes: 500. × (343 + 10.) ÷ 343 = 515 Hz.`,
    p3: `Toward you: higher; more waves per second. Away: lower; fewer. Same speed: the same; the distance doesn't change. You run toward it: higher; you meet the waves sooner.`,
    transfer: `Claim: the galaxies are moving away from us, so the universe is expanding. Evidence: their light arrives with a lower frequency, and more so for farther galaxies. Reasoning: when a source moves away, its waves arrive more spread out. A bigger shift means a higher speed.`,
    x1: `<b>B</b>: the waves arrive spread out.`,
    x2: `<b>C</b>: the driver moves with the siren.`,
    note: `En cosmología, el corrimiento al rojo se explica como expansión del espacio; para high school basta la analogía con el efecto Doppler.`
  }
},

/* ===================== PHYS-10.04 ===================== */
{
  code: `PHYS-10.04`, titleEs: `¿Cómo sabes de oído que la botella ya casi está llena?`,
  hook: {
    q: `How can you hear when your water bottle is almost full?`, isNew: true, context: `Everyday`, art: `fillbottle`,
    intro: `You fill your metal bottle at the fountain. You can't see inside, but you never spill. Somehow your ears tell you when to stop. What exactly are they hearing?`,
    notice: `Fill a bottle with your eyes closed. Describe how the sound changes.`,
    wonder: `Write one question you have about sounds and containers.`,
    predictQ: `As the bottle fills up, the sound gets…`,
    options: [`higher, because there's less air inside`, `lower, because there's more water inside`, `softer, but the note doesn't change`],
    leads: `Resonance, strings and air columns`
  },
  notes: {
    subtitle: `Resonance`,
    idea: `Every object has frequencies at which it vibrates best. In a tube, only the waves that fit its length survive.`,
    diagram: { art: `tubes2`, mh: 200 },
    law: { title: `Air columns`, html: LAW(`open at both ends: f<sub>n</sub> = ${fr(`nv`, `2L`)}`, 14.5) + sm(`n = 1, 2, 3…`) + LAW(`closed at one end: f<sub>n</sub> = ${fr(`nv`, `4L`)}`, 14.5) + sm(`n = 1, 3, 5… (only odd numbers)`) + sm(`<b>Resonance:</b> small pushes at the right frequency make a big vibration.`) },
    words: [[`resonance`, `big vibration at the right f`], [`natural frequency`, `how an object likes to vibrate`], [`air column`, `the air inside a tube`], [`fundamental`, `the lowest note, n = 1`]],
    example: {
      q: `A bottle has 0.20 m of air above the water. It works like a tube closed at one end. What note does it play?`,
      steps: [`Asked for: fundamental frequency, in Hz.`, `L = 0.20 m; v = 343 m/s; closed at one end; n = 1.`, `f₁ = v ÷ 4L`, `343 ÷ (4 × 0.20) = 343 ÷ 0.80`, `<b>430 Hz</b>`, `Close to the 440 Hz note that orchestras use. OK.`, `With 0.10 m of air, it's 860 Hz: twice as high.`]
    },
    watch: `L is the length of the <b>air</b>, not of the water. <span class="tag c">E05</span> Use 4L for a bottle and 2L for a tube open at both ends. <span class="tag c">E06</span> Here v is the speed of sound in air. <span class="tag c">E06</span>`,
    say: [`The air column gets ___, so the note…`, `It resonates because the pushes…`]
  },
  practice: {
    subtitle: `Tubes that sing`,
    p1: { q: `A flute works like a tube open at both ends. Its air column is 0.66 m long.`, fill: `f₁ = 343 ÷ (2 × ___)<br>f₁ = 343 ÷ ___<br>f₁ = ___ Hz` },
    p2: { q: `You want a tube closed at one end to play 440 Hz. How long should its air column be?`, hint: `solve f₁ = v ÷ 4L for L.` },
    p3: { q: `You keep filling the same bottle.`, table: { head: [`Air left (m)`, hw(`λ = 4L (m)`, 190), hw(`f₁ (Hz)`, 190), hw(`Higher or lower?`, 180)], rows: [[`0.20`, ``, ``, `start`], [`0.10`, ``, ``, ``], [`0.050`, ``, ``, ``]] }, parts: [] },
    transfer: { title: `don't march on the bridge`, q: `When soldiers get to a bridge, they stop marching together and walk normally, each at their own rhythm. It's an old rule, from the time when a bridge fell under marching soldiers. Explain it with physics.` }
  },
  exit: {
    q1: { q: `You pour water into a bottle. The note goes…`, opts: [`down: more water`, `up: a shorter air column`, `nowhere: it stays the same`, `down: a heavier bottle`], inline: true, because: true },
    q2: { q: `In its lowest note, a tube closed at one end holds…`, opts: [`¼ of a wave`, `½ of a wave`, `1 full wave`, `2 full waves`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica la resonancia y calcula frecuencias de tubos abiertos y cerrados y de cuerdas.`,
    antes: [`Repasar ondas estacionarias en cuerdas (PHYS-09.05).`, `Tener una botella y agua.`, `Opcional: un afinador gratuito en el teléfono, para medir la nota.`],
    demo: `Sopla sobre la boca de una botella y agrega agua. Pide que tararee cada nota.`,
    errores: [[`«Más agua, sonido más grave.»`, `"What is vibrating: the water or the air?"`], [`«Uso 2L para la botella.»`, `"How many open ends does it have?"`], [`«Resonancia es eco.»`, `"Which one needs repeated pushes?"`]],
    A: `Ordenar botellas por nota y medir el aire que queda, antes de usar la ecuación.`,
    B: `Armónicos impares en tubos cerrados y dos resonancias seguidas para hallar v.`,
    codes: [[`E06`, `confundir 2L con 4L`], [`E05`, `usar la altura del agua`], [`E02`, `creer que vibra el agua`]]
  },
  key: {
    hook: `<b>A</b>. The falling water shakes the air above it, and that air resonates. As the bottle fills, the column of air gets shorter, the waves that fit are shorter, and the note gets higher. Your ear knows that a fast rise means "almost full".`,
    p1: `0.66; 1.32; 260 Hz.`,
    p2: `L = 343 ÷ (4 × 440) = 0.19 m (0.195).`,
    p3: `0.20 m: 0.80 m, 430 Hz. 0.10 m: 0.40 m, 860 Hz, higher. 0.050 m: 0.20 m, 1,700 Hz, higher still.`,
    transfer: `Claim: marching in step could make the bridge resonate. Evidence: a bridge fell under soldiers who marched together. Reasoning: a bridge has its own natural frequency. If all the steps push at that rhythm, each one adds to the last, and the vibration grows. With random steps, the pushes don't add up.`,
    x1: `<b>B</b>: shorter column, shorter wave, higher frequency.`,
    x2: `<b>A</b>: L = λ ÷ 4.`,
    note: `Una botella con cuello angosto se parece más a un resonador de Helmholtz: la nota también sube al llenarla, pero 4L solo da un valor aproximado. El puente es el de Broughton, Inglaterra, 1831.`
  }
},

/* ===================== PHYS-10.05 ===================== */
{
  code: `PHYS-10.05`, titleEs: `¿Cómo funcionan los audífonos que cancelan el ruido?`,
  hook: {
    q: `How do noise-cancelling headphones work?`, isNew: true, context: `Technology`, art: `headph`,
    intro: `On a plane, the engine roars next to your seat. You flip a tiny switch on your headphones, and the roar fades away. You weren't even playing music. Where did the noise go?`,
    notice: `Try on headphones with and without noise cancelling. Which sounds disappear?`,
    wonder: `Write one question you have about headphones.`,
    predictQ: `What do they do to the noise?`,
    options: [`They hide it behind louder sounds`, `They play the same noise, upside down`, `They block it with very thick foam`],
    leads: `Beats and noise cancellation`
  },
  notes: {
    subtitle: `Sound plus sound`,
    idea: `Two sounds can add up to silence, if one is the other upside down. If their frequencies are a bit different, you hear beats.`,
    diagram: { art: `cancel`, mh: 200 },
    law: { title: `Interference you can hear`, html: LAW(`f<sub>beat</sub> = |f₁ − f₂|`) + sm(`<b>Beats:</b> the sound goes loud, soft, loud, soft. Count how many times per second.`) + sm(`<b>Noise cancelling:</b> a tiny microphone listens to the noise, and a chip makes the opposite wave.`) },
    words: [[`beat`, `one loud–soft cycle`], [`destructive`, `the waves cancel`], [`in tune`, `with the same frequency`], [`opposite`, `crest where the other has a trough`]],
    example: {
      q: `A piano tuner hits a 440 Hz fork and plays a string. He hears 3 beats per second. What could the frequency of the string be?`,
      steps: [`Asked for: frequency of the string.`, `f₁ = 440 Hz; f<sub>beat</sub> = 3 Hz.`, `f<sub>beat</sub> = |f₁ − f₂|: the string can be above or below.`, `440 − 3 = 437; 440 + 3 = 443`, `<b>437 Hz or 443 Hz</b>`, `Both differ by 3 Hz from 440. OK.`, `He tightens the string: if the beats slow down, it was 437.`]
    },
    watch: `Beats don't tell you which note is higher: there are two possible answers. <span class="tag c">E05</span> Cancelling doesn't destroy the energy of the noise everywhere, only near your ear. <span class="tag c">E02</span>`,
    say: [`The beats get slower, so the two notes…`, `They cancel because one wave is…`]
  },
  practice: {
    subtitle: `Beats and silence`,
    p1: { q: `Two flutes play 256 Hz and 260 Hz at the same time.`, fill: `f<sub>beat</sub> = |___ − ___|<br>f<sub>beat</sub> = ___ beats per second<br>in 5 s, you hear ___ beats` },
    p2: { q: `Two guitars play the same string. One is at 330 Hz, and you count 10 beats in 5.0 s. What could the other one be at?`, hint: `beats per second first.` },
    p3: { q: `You tune a string with a 440 Hz fork. After each turn of the peg, the string is tighter.`, table: { head: [`Turns`, `Beats per second`], rows: [[`0`, `6`], [`1`, `4`], [`2`, `2`], [`3`, `0`]] }, parts: [`a) A tighter string has a higher frequency. At the start, was it above or below 440 Hz? What was it?`, `b) What does it mean when the beats disappear?`] },
    transfer: { title: `the engine and the baby`, q: `On the plane, noise-cancelling headphones remove the steady hum of the engines very well. But you still hear a baby crying three rows behind you. Why do they work better with one than with the other?` }
  },
  exit: {
    q1: { q: `To cancel a sound, you need another one with the same frequency and amplitude, and…`, opts: [`in step with it`, `opposite to it`, `with a higher pitch`, `much louder`], inline: true, because: true },
    q2: { q: `You play 500 Hz and 503 Hz together. You hear…`, opts: [`1,003 beats per second`, `503 beats per second`, `no beats`, `3 beats per second`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica las pulsaciones y la cancelación de ruido como interferencia, y calcula la frecuencia de pulsación.`,
    antes: [`Repasar superposición (PHYS-09.04).`, `Tener un generador de tonos gratuito que permita dos frecuencias, a volumen bajo.`, `Bajar el volumen antes de empezar.`],
    demo: `Reproduce, a volumen bajo, 440 y 443 Hz juntos. Pide que marque las pulsaciones con el dedo.`,
    errores: [[`«Los audífonos tapan el ruido con música.»`, `"What if there's no music playing?"`], [`«Dos sonidos siempre suenan más fuerte.»`, `"What do +5 and −5 add up to?"`], [`«Sé cuál es más aguda por las pulsaciones.»`, `"Does |f₁ − f₂| have a sign?"`]],
    A: `Contar pulsaciones con el dedo y restar frecuencias.`,
    B: `Decidir si la cuerda está arriba o abajo según cómo cambian las pulsaciones al tensarla.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-10.04 en la misma hora.`,
    codes: [[`E05`, `dar solo una de las dos respuestas`], [`E02`, `creer que dos sonidos siempre se refuerzan`], [`E03`, `sumar en lugar de restar`]]
  },
  key: {
    hook: `<b>B</b>. A small microphone hears the noise, and the headphones play its opposite: where the noise has a crest, they make a trough. Near your ear, the two waves add up to almost zero. Foam also helps, mostly with high sounds.`,
    p1: `256, 260; 4; 20.`,
    p2: `10 ÷ 5.0 = 2 beats per second: 328 Hz or 332 Hz.`,
    p3: `a) Below: as f went up, the beats got slower. It was 434 Hz. b) The string and the fork have the same frequency: it's in tune.`,
    transfer: `Claim: steady, low sounds are easier to cancel. Evidence: the hum disappears, but the crying doesn't. Reasoning: the headphones need to make the exact opposite wave in time. The hum repeats all the time, and its waves are long. A cry changes fast and has short waves, so a tiny delay ruins the match.`,
    x1: `<b>B</b>: crest with trough.`,
    x2: `<b>D</b>: 503 − 500 = 3.`,
    note: `El temario marca este hook como del banco, pero no está en la tabla 2.8.3.`
  }
}
);
}
