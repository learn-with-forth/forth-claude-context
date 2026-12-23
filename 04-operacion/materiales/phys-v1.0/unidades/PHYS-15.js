/* Forth: kits v1.0, unidad PHYS-15 Magnetism and Electromagnetism. Alumno en inglés; guía en español. «___» = espacio para escribir.
   Título, objetivo, sesiones y NGSS salen del temario (catalogo.js). */
{
const { F, C, S, I, D, W, SS, CR, SK, GR, RD, BL, SKY, YE, BR, tt, sb, svg, arr, dim, line, dash, path, plot, rect, circ, dot, axes, ground, fig, car, jet, limb, block, spring, wave, ang, pill, LAW, sm, fr, hw, tab } = window.DIB;
const GN = '#6d9a6b';
/* Imán de barra: N rojo a la izquierda (o derecha si inv). */
const mag = (x, y, w, h, inv = 0) => rect(x, y, w / 2, h, inv ? BL : RD, 2, 2.8) + rect(x + w / 2, y, w / 2, h, inv ? RD : BL, 2, 2.8) + tt(x + w / 4, y + h / 2 + 6, inv ? 'S' : 'N', 16, 'm', 800, W) + tt(x + w * .75, y + h / 2 + 6, inv ? 'N' : 'S', 16, 'm', 800, W);
/* Medidor con aguja: a = ángulo desde la vertical. */
const meter = (x, y, a = 0, r = 21) => circ(x, y, r, W, 3) + `<path d="M${x - r * .7} ${y - r * .2}A${r * .74} ${r * .74} 0 0 1 ${x + r * .7} ${y - r * .2}" fill="none" stroke="${GR}" stroke-width="2"/><path d="M${x} ${y + r * .5}L${(x + r * 1.15 * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(y + r * .5 - r * 1.15 * Math.cos(a * Math.PI / 180)).toFixed(1)}" stroke="${C}" stroke-width="3" stroke-linecap="round"/>${dot(x, y + r * .5, 3)}`;
/* Bobina horizontal: n vueltas. */
const coil = (x, y, w, h, n, c = C) => Array.from({ length: n }, (_, i) => `<ellipse cx="${(x + w * (i + .5) / n).toFixed(1)}" cy="${y}" rx="${(w / n * .42).toFixed(1)}" ry="${h / 2}" fill="none" stroke="${F}" stroke-width="6"/><ellipse cx="${(x + w * (i + .5) / n).toFixed(1)}" cy="${y}" rx="${(w / n * .42).toFixed(1)}" ry="${h / 2}" fill="none" stroke="${c}" stroke-width="2.8"/>`).join('');

window.ART = Object.assign(window.ART || {}, {
  cutmagnet: () => svg(300, 160, 'A bar magnet with N and S poles is about to be cut in half with a saw; two pieces with question marks lie below', `
    ${mag(62, 52, 176, 38)}<path d="M150 44V102" stroke="${F}" stroke-width="2.6" stroke-dasharray="6 5"/><g transform="translate(140 38) rotate(-10)">${path('M-4-10H96V4H-4Z', '#c5ccc7', 2.6)}<path d="M-3 4l5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6" fill="none" stroke="${F}" stroke-width="2"/>${rect(94, -16, 28, 26, BR, 6, 2.6)}</g>
    ${rect(44, 112, 88, 36, GR, 2, 2.8)}${rect(168, 112, 88, 36, GR, 2, 2.8)}${tt(88, 138, '? ?', 20, 'm', 800, W)}${tt(212, 138, '? ?', 20, 'm', 800, W)}`),

  barfield: () => {
    const l = (h, w, d) => path(`M${132 - w} 84C${132 - w - d} ${84 - h} ${132 + w + d} ${84 - h} ${132 + w} 84`, 'none', 2.2, C) + arr(130, 84 - h * .75, 140, 84 - h * .75, C, 2.2) + path(`M${132 - w} 84C${132 - w - d} ${84 + h} ${132 + w + d} ${84 + h} ${132 + w} 84`, 'none', 2.2, C) + arr(130, 84 + h * .75, 140, 84 + h * .75, C, 2.2);
    return svg(440, 176, 'Field lines of a bar magnet go out of the north pole and into the south pole; in iron, magnetic domains are mixed up or lined up', `
      ${l(38, 50, 10)}${l(68, 54, 28)}${l(100, 57, 58)}${mag(82, 70, 100, 28)}${arr(76, 84, 38, 84, C, 2.2)}${arr(226, 84, 188, 84, C, 2.2)}${tt(132, 173, 'out of N, into S', 13, 'm', 700)}
      ${[[16, 'iron: domains mixed up', [20, 200, 100, 290, 330, 150, 60, 240, 120, 10]], [98, 'magnet: domains lined up', [0, 4, -4, 0, 5, -3, 2, 0, -4, 3]]].map(([y, t, as]) => rect(284, y, 140, 46, CR, 3, 2.6) + as.map((a, i) => { const x = 298 + (i % 5) * 28, yy = y + 13 + Math.floor(i / 5) * 21, r = a * Math.PI / 180; return arr(x - 9 * Math.cos(r), yy + 9 * Math.sin(r), x + 9 * Math.cos(r), yy - 9 * Math.sin(r), F, 2); }).join('') + tt(354, y + 64, t, 12.5, 'm', 700)).join('')}`);
  },

  crane: () => svg(300, 160, 'A crane holds an old car in the air under a big round disk', `
    ${ground(6, 294, 148)}${path('M40 146V96H92V146Z', YE, 3.2)}${rect(50, 104, 24, 20, SKY, 2, 2.2)}${path('M86 98L214 10', 'none', 10)}${path('M86 98L214 10', 'none', 5, YE)}<path d="M214 12V52" stroke="${F}" stroke-width="4"/>${path('M184 62q0-12 14-12h32q14 0 14 12v8h-60Z', GR, 3.2)}${rect(180, 68, 68, 9, F, 2, 1)}${car(161, 122, 1, C)}${[34, 60, 82].map(x => circ(x, 144, 7, D, 1)).join('')}
    ${path('M228 146l10-12 22 2 12 10ZM252 134l6-10 18 4-4 8Z', '#c5ccc7', 2.4)}${tt(278, 60, '?', 30, 'm', 800, BR)}`),

  oersted: () => svg(440, 178, 'A straight wire with current has circular field lines around it, given by the right hand; a coil with current has a field like a bar magnet', `
    <path d="M92 6V146" stroke="${F}" stroke-width="9"/><path d="M92 6V146" stroke="${YE}" stroke-width="4.500"/>${arr(116, 44, 116, 8, F, 3.4)}${tt(126, 26, 'I', 15, 's', 800)}
    ${[[30, 11], [52, 19], [74, 27]].map(([rx, ry]) => `<path d="M${92 - 5} ${84 - ry}A${rx} ${ry} 0 1 0 ${92 + 5} ${84 - ry}" fill="none" stroke="${C}" stroke-width="2.6"/>` + arr(92 - 2, 84 + ry, 92 + 9, 84 + ry, C, 2.4)).join('')}${tt(172, 74, 'B', 15, 's', 800, BR)}${tt(92, 164, 'thumb: I · fingers: B', 13, 'm', 700)}
    <path d="M208 12V166" stroke="${GR}" stroke-width="2"/>${coil(262, 70, 120, 52, 8)}${path('M262 96V130H306M382 96V130H338', 'none', 3)}<path d="M306 118V142M314 124V136M330 118V142M338 124V136" stroke="${F}" stroke-width="3.4"/>${arr(382, 70, 432, 70, C, 3)}${arr(214, 70, 260, 70, C, 3)}${path('M392 54Q412 6 322 6T252 54', 'none', 2.4, C)}${arr(330, 6, 318, 6, C, 2.4)}
    ${tt(398, 92, 'N', 17, 'm', 800, RD)}${tt(246, 92, 'S', 17, 'm', 800, BL)}${tt(322, 164, 'a coil acts like a bar magnet', 13, 'm', 700)}`),

  speaker: () => svg(300, 160, 'A phone connected by a wire to a loudspeaker from which sound waves come out', `
    ${rect(16, 38, 48, 90, F, 8, 2)}${rect(21, 47, 38, 68, SKY, 2, 1.4)}${path('M34 92V66l16-4v24', 'none', 3)}${circ(31, 92, 4.5, F, 1)}${circ(47, 86, 4.5, F, 1)}${path('M64 100q26 30 46 0t38-4', 'none', 3.6)}
    ${rect(148, 14, 92, 132, BR, 6, 3.4)}${circ(194, 98, 36, D, 3.2)}${circ(194, 98, 27, GR, 2.4)}${circ(194, 98, 10, D, 2)}${circ(194, 38, 15, D, 3)}${circ(194, 38, 6, GR, 1.6)}${[16, 28, 40].map((r, i) => path(`M${248 + i * 14} ${98 - r}q${r * .55} ${r} 0 ${r * 2}`, 'none', 3.4, C)).join('')}${tt(108, 62, '?', 30, 'm', 800, BR)}`),

  rhforce: () => svg(440, 178, 'The force points up, at 90 degrees to both the current, which comes toward you, and the field, which points right; and a cross section of a speaker shows the coil between the poles of a magnet pushing the cone', `
    ${arr(96, 104, 190, 104, BL, 5)}${tt(198, 110, 'B', 17, 's', 800, BL)}${arr(96, 104, 48, 146, F, 5)}${tt(8, 168, 'I (or v), toward you', 13.5, 's', 800)}${arr(96, 104, 96, 18, RD, 5)}${tt(106, 28, 'F', 17, 's', 800, RD)}${path('M96 90h14v14', 'none', 1.6)}${tt(168, 66, 'all at 90°', 13, 'm', 700)}
    <path d="M250 10V168" stroke="${GR}" stroke-width="2"/>${rect(272, 38, 62, 24, RD, 2, 2.6)}${rect(272, 76, 62, 24, BL, 2, 2.6)}${rect(272, 114, 62, 24, RD, 2, 2.6)}${tt(300, 55, 'N', 14, 'm', 800, W)}${tt(300, 93, 'S', 14, 'm', 800, W)}${tt(300, 131, 'N', 14, 'm', 800, W)}<path d="M318 69H356M318 107H356" stroke="${F}" stroke-width="3"/>${[322, 330, 338].map(x => dot(x, 69, 4.2, C) + dot(x, 107, 4.2, C)).join('')}${path('M356 69L392 28V148L356 107Z', CR, 3)}${arr(372, 88, 404, 88, C, 3.6)}${arr(372, 88, 344, 88, C, 3.6)}
    ${tt(332, 24, 'magnet', 12.5, 'e', 600)}${tt(414, 24, 'cone', 12.5, 'm', 600)}${tt(344, 168, 'the coil pushes the cone', 13, 'm', 700)}`),

  wireless: () => svg(300, 160, 'A phone lies on a round charging pad with no cable attached to the phone, and its battery symbol shows it is charging', `
    <path d="M8 136H292" stroke="${F}" stroke-width="5"/><ellipse cx="150" cy="122" rx="82" ry="15" fill="${W}" stroke="${F}" stroke-width="3.2"/><path d="M68 122v8q0 12 82 12t82-12v-8" fill="${SS}" stroke="${F}" stroke-width="3.2"/>${path('M232 128q34 4 60-6', 'none', 4)}<g transform="translate(150 92) rotate(-7)">${path('M-82-8L-60-24H76L60-8Z', F, 3)}${path('M-70-10L-54-21H66L54-10Z', SKY, 1.4)}<path d="M-82-8H60V0H-82Z" fill="${D}" stroke="${F}" stroke-width="2"/><path d="M60-8L76-24V-16L60 0Z" fill="${D}" stroke="${F}" stroke-width="2"/></g>
    ${rect(116, 16, 58, 30, W, 5, 3)}${rect(174, 24, 6, 14, F, 1, 1)}<rect x="121" y="21" width="30" height="20" fill="${GN}"/>${path('M148 19l-9 13h9l-4 12 13-15h-9Z', YE, 2)}${tt(48, 78, 'no plug', 14, 'm', 700)}${tt(250, 66, '?', 32, 'm', 800, BR)}`),

  induct3: () => {
    const p = (x, dx, a, t, u) => coil(x + 62, 62, 66, 50, 5) + `${path(`M${x + 62} 86V112H${x + 78}M${x + 128} 86V112H${x + 112}`, 'none', 2.6)}` + meter(x + 95, 116, a, 18) + mag(x + 4, 52, 58, 20, 1) + (dx ? arr(dx > 0 ? x + 12 : x + 54, 40, dx > 0 ? x + 54 : x + 12, 40, C, 3.4) : tt(x + 32, 42, 'still', 12.5, 'm', 700)) + tt(x + 72, 152, t, 13, 'm', 700) + tt(x + 72, 170, u, 12.5, 'm', 700, BR);
    return svg(440, 178, 'A magnet moving into a coil makes a current one way; a magnet at rest makes none; a magnet moving out makes a current the other way', `${p(2, 1, 42, 'moving in', 'current')}${p(148, 0, 0, 'at rest', 'no current')}${p(294, -1, -42, 'moving out', 'current, reversed')}`);
  },

  evbrake: () => svg(300, 160, 'An electric car goes down a hill and slows down while its battery gauge goes up', `
    <path d="M0 74L300 148V160H0Z" fill="${GN}"/><path d="M0 74L300 148" stroke="${F}" stroke-width="3.4"/><g transform="translate(76 90) rotate(14)">${car(0, 0, 1.2, BL)}${path('M66-34l-10 13h9l-4 10 13-14h-9Z', YE, 1.8)}</g>
    ${rect(196, 14, 74, 36, W, 5, 3.2)}${rect(270, 24, 7, 16, F, 1, 1)}<rect x="201" y="19" width="40" height="26" fill="${GN}"/><rect x="241" y="19" width="14" height="26" fill="#b9d7b6"/>${arr(214, 70, 252, 70, C, 3.6)}${tt(188, 40, '+', 24, 'm', 800)}${tt(262, 100, '?', 28, 'm', 800, BR)}`),

  motorgen: () => {
    const trans = `${rect(300, 34, 86, 84, 'none', 2, 13, GR)}${[52, 66, 80, 94].map(y => `<path d="M286 ${y}H315" stroke="${C}" stroke-width="5"/>`).join('')}${[46, 55, 64, 73, 82, 91, 100].map(y => `<path d="M371 ${y}H400" stroke="${BL}" stroke-width="4"/>`).join('')}`;
    return svg(440, 178, 'A motor turns electricity into motion and a generator does the reverse; a transformer has two coils on an iron core and changes AC voltage', `
      ${circ(118, 42, 21, YE, 3)}${tt(118, 48, 'motor', 12, 'm', 800)}${tt(40, 47, 'electricity', 13, 'm', 700)}${tt(204, 47, 'motion', 13, 'm', 700)}${arr(76, 42, 94, 42, C, 3)}${arr(142, 42, 172, 42, C, 3)}
      ${circ(118, 112, 21, YE, 3)}${tt(118, 109, 'gene-', 11.5, 'm', 800)}${tt(118, 121, 'rator', 11.5, 'm', 800)}${tt(40, 117, 'electricity', 13, 'm', 700)}${tt(204, 117, 'motion', 13, 'm', 700)}${arr(94, 112, 76, 112, C, 3)}${arr(172, 112, 142, 112, C, 3)}${tt(118, 160, 'the same machine, in reverse', 13, 'm', 700)}
      <path d="M244 10V168" stroke="${GR}" stroke-width="2"/>${trans}${tt(343, 16, 'transformer (AC only)', 13, 'm', 700)}${tt(266, 72, sb('V', 'p'), 14, 'm', 800)}${tt(266, 90, sb('N', 'p'), 14, 'm', 800)}${tt(422, 72, sb('V', 's'), 14, 'm', 800)}${tt(422, 90, sb('N', 's'), 14, 'm', 800)}${tt(343, 146, 'more turns → more volts', 13, 'm', 700, BR)}${tt(343, 164, 'fewer turns → fewer volts', 13, 'm', 700, BR)}`);
  }
});

(window.KITS ||= []).push(

/* ===================== PHYS-15.01 ===================== */
{
  code: `PHYS-15.01`, titleEs: `Cortas un imán a la mitad: ¿te quedan un norte y un sur?`,
  hook: {
    q: `You cut a magnet in half. Do you get one north pole and one south pole?`, isNew: true, context: `Everyday`, art: `cutmagnet`,
    intro: `One end of the magnet is N, and the other end is S. Cut it right in the middle. It makes perfect sense that you'd have an N piece in one hand and an S piece in the other. But nature disagrees.`,
    notice: `Play with two fridge magnets. When do they pull, and when do they push?`,
    wonder: `Write one question you have about magnets.`,
    predictQ: `After the cut, you have…`,
    options: [`one N piece and one S piece`, `two smaller magnets, each with N and S`, `two pieces that aren't magnets anymore`],
    leads: `Magnets and magnetic fields`
  },
  notes: {
    subtitle: `Poles and field lines`,
    idea: `Every magnet has two poles, always. Its field lines go out of N and into S, and they close inside the magnet.`,
    diagram: { art: `barfield`, mh: 200 },
    law: { title: `Rules for magnets`, html: `<ul class="ul" style="font-size:13px"><li>Like poles repel. Opposite poles attract.</li><li>Lines close together: a strong field.</li><li>A compass needle points along the field.</li><li>Iron, nickel and cobalt can become magnets. Copper, aluminum and wood can't.</li></ul>` + sm(`<b>The Earth</b> is a giant magnet. The N of a compass points north because there's a magnetic <b>south</b> pole up there.`) + sm(`Unit of field, B: <b>tesla, T</b>.`) },
    words: [[`pole`, `end where the field is strongest`], [`magnetic field, B`, `region where magnets feel a force`], [`domain`, `tiny region that acts like a magnet`], [`compass`, `a small magnet that can turn`]],
    example: {
      q: `You put a compass a few centimeters from the N pole of a bar magnet. Which way does the N of the needle point?`,
      steps: [`Asked for: the direction of the needle.`, `The compass is near the N pole of the magnet.`, `A needle points along the field, and lines go out of N.`, `At that place, the field points away from the magnet.`, `<b>Away from the magnet</b>`, `N repels N, so the needle's N is pushed away. OK.`, `Near the S pole, it would point toward the magnet.`]
    },
    watch: `Magnetic poles aren't electric charges: N isn't "+". <span class="tag c">E02</span> You can't separate N from S. <span class="tag c">E02</span> Not every metal is attracted by a magnet: try a penny or a soda can. <span class="tag c">E02</span>`,
    say: [`The field lines go from…`, `It becomes a magnet when its domains…`]
  },
  practice: {
    subtitle: `Attract, repel or nothing`,
    p1: { q: `You hang a bar magnet from a string, and it can turn freely.`, fill: `Its N end points to the Earth's ___<br>N is attracted by an ___ pole<br>So up there we have a magnetic ___` },
    p2: { q: `A nail isn't a magnet. But if it hangs from a magnet, it can hold up a second nail. How is that possible?`, hint: `what happens to the domains in the first nail?` },
    p3: { q: `What happens in each pair?`, table: { head: [`Pair`, hw(`Attract, repel or nothing?`, 200), hw(`Why?`, 240)], rows: [[`N and S`, ``, ``], [`S and S`, ``, ``], [`a magnet and an iron nail`, ``, ``], [`a magnet and a copper coin`, ``, ``]] }, parts: [] },
    transfer: { title: `the compass that lies`, q: `Your phone has a compass. You put it on a car mount that holds it with a magnet, and now the map turns around like crazy. You take it off, and it works again. Explain.` }
  },
  exit: {
    q1: { q: `Outside a magnet, the field lines go…`, opts: [`from N to S`, `from S to N`, `in circles around N`, `in no particular direction`], inline: true, because: true },
    q2: { q: `If you hit a magnet many times with a hammer, it gets weaker because…`, opts: [`its charge leaks out`, `its poles wear off`, `its domains get out of line`, `it loses electrons`], inline: true }
  },
  guide: {
    objetivo: `El alumno describe campos magnéticos con líneas, explica los polos y los dominios, y ubica el campo de la Tierra.`,
    antes: [`Tener dos imanes de refrigerador, un clip y una moneda.`, `Repasar líneas de campo eléctrico (PHYS-13.03).`, `Alejar los imanes de tarjetas, relojes y marcapasos.`],
    demo: `Acerca dos imanes frente a la cámara por un lado y por el otro. Pide que describa qué siente cuando él lo intenta.`,
    errores: [[`«Un pedazo es norte y el otro es sur.»`, `"What would you find if you cut one piece again?"`], [`«El norte es positivo.»`, `"Does a magnet attract a neutral piece of paper?"`], [`«Los imanes atraen todos los metales.»`, `"Does it pick up a soda can?"`]],
    A: `Dibujar líneas con una brújula imaginaria en ocho puntos alrededor del imán.`,
    B: `Dominios, temperatura de Curie y diferencia entre norte geográfico y magnético.`,
    nota: `Tema de 0.5 sesión: se puede unir con PHYS-15.02 en la misma hora.`,
    codes: [[`E02`, `tratar los polos como cargas`], [`E07`, `dibujar al revés las líneas`], [`E01`, `no conocer los dominios`]]
  },
  key: {
    hook: `<b>B</b>. A magnet is made of billions of tiny regions, the domains, all pointing the same way. Each half still has its domains lined up, so it has its own N and its own S. You can cut again and again: nobody has ever found a pole by itself.`,
    p1: `north; S (south); south pole.`,
    p2: `The field of the magnet lines up the domains of the first nail, so it becomes a magnet for a while. It can attract the second nail. When you take the magnet away, most domains get mixed up again.`,
    p3: `N and S: attract. S and S: repel. Iron nail: attract; its domains line up. Copper coin: nothing; copper has no domains to line up.`,
    transfer: `Claim: the magnet in the mount changes the direction of the field at the phone. Evidence: it fails only on the mount. Reasoning: a compass shows the direction of the total field where it is. The magnet is weak, but very close, and there its field is much stronger than the Earth's.`,
    x1: `<b>A</b>: inside, they go back from S to N.`,
    x2: `<b>C</b>: the hits shake the domains.`,
    note: `Las monedas de un centavo en EE. UU. son de zinc con cobre desde 1982 (de acero en 1943). En algunos países hay monedas de acero que sí se pegan al imán.`
  }
},

/* ===================== PHYS-15.02 ===================== */
{
  code: `PHYS-15.02`, titleEs: `¿Cómo suelta el auto la grúa del deshuesadero?`,
  hook: {
    q: `How can a junkyard crane pick up a car and then just let go?`, isNew: true, context: `Technology`, art: `crane`,
    intro: `A steel disk comes down, touches the roof, and a whole car goes up in the air. No hooks. The crane turns, and the car drops. A normal magnet would never let go like that.`,
    notice: `Watch a video of a scrapyard crane. What does the operator do to drop the car?`,
    wonder: `Write one question you have about big machines.`,
    predictQ: `How does it let go of the car?`,
    options: [`Its magnet works only while a current flows`, `It turns the magnet around to push the car`, `It shakes the car until it falls`],
    leads: `Magnetic fields from currents`
  },
  notes: {
    subtitle: `Magnets you can switch`,
    idea: `An electric current makes a magnetic field around it. Wind the wire into a coil, and you get a magnet with a switch.`,
    diagram: { art: `oersted`, mh: 200 },
    law: { title: `Field of a current`, html: LAW(`B = ${fr(`μ₀I`, `2πr`)}`) + sm(`Long, straight wire: that's B = 2.0 × 10⁻⁷ × I ÷ r, in teslas.`) + sm(`<b>Right-hand rule:</b> point your thumb along I. Your fingers curl the way B goes.`) + sm(`<b>A stronger electromagnet:</b> more current, more turns per meter, and an iron core.`) },
    words: [[`electromagnet`, `a coil with current, and iron inside`], [`solenoid`, `a long coil`], [`core`, `what's inside the coil`], [`right-hand rule`, `it gives the direction of B`]],
    example: {
      q: `A wire carries 10. A. How strong is its magnetic field 2.0 cm away? Compare it with the Earth's, about 5 × 10⁻⁵ T.`,
      steps: [`Asked for: B, in teslas.`, `I = 10. A; r = 2.0 cm = 0.020 m.`, `B = 2.0 × 10⁻⁷ × I ÷ r`, `2.0 × 10⁻⁷ × 10. ÷ 0.020`, `<b>1.0 × 10⁻⁴ T</b>`, `It has the same order of size as the Earth's. OK.`, `It's twice the Earth's field: enough to turn a compass.`]
    },
    watch: `It takes a <b>current</b>: a battery that isn't connected makes no field. <span class="tag c">E02</span> Use your <b>right</b> hand, with the conventional current. <span class="tag c">E06</span> Centimeters to meters. <span class="tag c">E04</span>`,
    say: [`My thumb points…, so the field…`, `It lets go because the current…`]
  },
  practice: {
    subtitle: `Currents and fields`,
    p1: { q: `The current in a vertical wire goes up. You look at it from above.`, fill: `The field goes around it ___<br>If you reverse the current: ___<br>Twice as far away: B is ___` },
    p2: { q: `You wind a wire around a nail and connect it to a 1.5 V battery. It picks up 4 paper clips. Name three ways to make it stronger.`, hint: `look at the list in your notes.` },
    p3: { q: `A class changed the number of turns, with the same current (example data).`, table: { head: [`Turns`, `Paper clips`], rows: [[`10`, `4`], [`20`, `8`], [`30`, `11`], [`40`, `16`]] }, parts: [`a) What kind of relationship do the data show?`, `b) Predict the clips for 50 turns. Name two things the class had to keep the same.`] },
    transfer: { title: `Oersted's surprise`, q: `In 1820, during a class, the teacher Hans Christian Oersted turned on a current, and a compass that was near the wire moved. He turned it off, and the needle went back. What did he discover? Use his observation as evidence.` }
  },
  exit: {
    q1: { q: `To swap the N and S poles of an electromagnet, you…`, opts: [`add more turns`, `reverse the current`, `take out the iron core`, `use a longer wire`], inline: true, because: true },
    q2: { q: `You bring a compass close to a wire with a strong current. The needle…`, opts: [`doesn't move`, `points to the battery`, `turns, because the current makes a field`, `loses its magnetism`] }
  },
  guide: {
    objetivo: `El alumno predice el campo alrededor de una corriente con la regla de la mano derecha y explica cómo funciona un electroimán.`,
    antes: [`Repasar campo magnético (PHYS-15.01) y corriente (PHYS-14.01).`, `Tener un clavo, un metro de alambre con forro y una pila AA. Conectar solo unos segundos: se calienta.`, `Buscar un video de una grúa de chatarra.`],
    demo: `Muestra el video de la grúa y pausa justo antes de que suelte el auto.`,
    errores: [[`«La pila es la que atrae.»`, `"Does the battery attract clips by itself?"`], [`«Uso la mano que sea.»`, `"What answer does each hand give?"`], [`«El alambre de cobre es un imán.»`, `"What happens when you disconnect it?"`]],
    A: `Practicar la regla de la mano derecha con un lápiz como alambre en cuatro posiciones.`,
    B: `Campo de dos alambres paralelos y diseño de un experimento (HS-PS2-5).`,
    codes: [[`E06`, `usar la mano izquierda o el sentido equivocado`], [`E02`, `creer que el voltaje solo produce campo`], [`E04`, `centímetros sin convertir`]]
  },
  key: {
    hook: `<b>A</b>. The disk is an electromagnet: a big coil with iron inside. When the operator turns on the current, it's a strong magnet, and it holds the car. When the current stops, the field disappears, and the car drops.`,
    p1: `counterclockwise; clockwise; half as strong.`,
    p2: `More turns around the nail; more current (another battery in series, only for a few seconds); a thicker or better iron core. Winding the turns closer together also helps.`,
    p3: `a) Almost directly proportional: about 0.4 clips for each turn. b) About 20 clips. The current (or the battery), the nail, and the size of the clips.`,
    transfer: `Claim: an electric current makes a magnetic field. Evidence: the needle moved only while the current was on, and went back when it was off. Reasoning: a compass needle moves only if the magnetic field around it changes. The only thing that changed was the current. That joined electricity and magnetism.`,
    x1: `<b>B</b>: the direction of B depends on I.`,
    x2: `<b>C</b>: that's what Oersted saw.`
  }
},

/* ===================== PHYS-15.03 ===================== */
{
  code: `PHYS-15.03`, titleEs: `¿Cómo convierte una bocina la electricidad en música?`,
  hook: {
    q: `How does a speaker turn an electric signal into music?`, isNew: true, context: `Music`, art: `speaker`,
    intro: `A thin wire goes from your phone to the speaker. There's no air in it and no sound: only a tiny current that changes all the time. On the other side, the whole room is dancing.`,
    notice: `Touch the cone of a speaker gently while it plays. What do you feel?`,
    wonder: `Write one question you have about sound and electricity.`,
    predictQ: `What happens inside the speaker?`,
    options: [`Electricity makes sound just by flowing`, `A magnet pushes a coil of wire back and forth`, `Tiny strings vibrate, as in a guitar`],
    leads: `Magnetic force on charges and wires`
  },
  notes: {
    subtitle: `A sideways push`,
    idea: `A magnetic field pushes on moving charges and on wires with current. The push is always at 90° to both.`,
    diagram: { art: `rhforce`, mh: 200 },
    law: { title: `Magnetic force`, html: LAW(`one charge: F = qvB sin θ`, 15) + LAW(`a wire: F = ILB sin θ`, 15) + sm(`θ is the angle between B and the motion (or the wire). At 0°, there's no force.`) + sm(`<b>Right hand:</b> fingers along v (or I), curl them toward B, and your thumb gives F. For a <b>negative</b> charge, F is the opposite.`) },
    words: [[`tesla, T`, `1 N/(A·m)`], [`perpendicular`, `at 90°`], [`cone`, `the part of a speaker that moves air`], [`deflect`, `bend the path of something`]],
    example: {
      q: `A 0.20 m wire carries 3.0 A at 90° to a 0.50 T field. How big is the force on it?`,
      steps: [`Asked for: F, in N.`, `L = 0.20 m; I = 3.0 A; B = 0.50 T; θ = 90°.`, `F = ILB sin θ, with sin 90° = 1.`, `3.0 × 0.20 × 0.50`, `<b>0.30 N</b>`, `A × m × N/(A·m) = N. OK.`, `If you reverse the current, the force points the other way.`]
    },
    watch: `A charge at rest feels <b>no</b> magnetic force. <span class="tag c">E02</span> For an electron, reverse the direction your hand gives. <span class="tag c">E06</span> The force doesn't point along B: it's sideways. <span class="tag c">E02</span>`,
    say: [`The force is at 90° to…`, `There's no force because the charge…`]
  },
  practice: {
    subtitle: `Push on it`,
    p1: { q: `A proton (1.60 × 10⁻¹⁹ C) moves at 2.0 × 10⁶ m/s, at 90° to a 0.10 T field.`, fill: `F = q × v × B<br>F = ___ × ___ × ___<br>F = ___ N` },
    p2: { q: `The coil of a speaker has 8.0 m of wire in a 1.2 T field, at 90°. The current is 0.50 A. How big is the force? What happens to it when the current reverses?`, hint: `the signal of a song reverses hundreds of times per second.` },
    p3: { q: `Is there a magnetic force?`, table: { head: [`Situation`, hw(`Is there a force?`, 180), hw(`Why?`, 260)], rows: [[`a wire with current, parallel to B`, ``, ``], [`a wire with current, at 90° to B`, ``, ``], [`a charge at rest in a strong field`, ``, ``], [`an electron and a proton, same v`, ``, ``]] }, parts: [] },
    transfer: { title: `the northern lights`, q: `The Sun sends out fast charged particles all the time. Near the poles of the Earth, they hit the air and make it glow. In Texas, you almost never see it. How does the Earth's magnetic field explain that?` }
  },
  exit: {
    q1: { q: `A magnetic field makes no force on a charge that is…`, opts: [`moving at 90° to it`, `at rest`, `positive`, `moving very fast`], inline: true, because: true },
    q2: { q: `The current in a wire doubles, in the same field. The force on it is…`, opts: [`the same`, `half as big`, `4 times as big`, `twice as big`], inline: true }
  },
  guide: {
    objetivo: `El alumno calcula la fuerza magnética sobre una carga en movimiento o un alambre con corriente y halla su dirección con la mano derecha.`,
    antes: [`Repasar campo de una corriente (PHYS-15.02) y seno.`, `Tener una bocina a la vista, sin desarmarla.`, `Revisar qué versión de la regla de la mano derecha usa su escuela.`],
    demo: `Pon música con graves y pide que toque con suavidad el frente de la bocina.`,
    errores: [[`«El campo jala la carga hacia el polo.»`, `"Which direction does your thumb give?"`], [`«Una carga quieta también siente fuerza.»`, `"What is v in the equation?"`], [`«Para el electrón es igual.»`, `"What's the sign of its charge?"`]],
    A: `Solo ángulos de 90° y direcciones en los ejes, con la mano frente a la cámara.`,
    B: `Trayectoria circular de una carga (r = mv/qB) y espectrómetro de masas.`,
    codes: [[`E06`, `mano derecha con cargas negativas`], [`E02`, `creer que la fuerza va a lo largo de B`], [`E03`, `errores con potencias de diez`]]
  },
  key: {
    hook: `<b>B</b>. Behind the cone, there's a coil of wire in the field of a strong magnet. The current of the signal makes a force on the coil. When the current reverses, so does the force, and the cone goes back and forth, hundreds of times per second. It pushes the air, and that's sound.`,
    p1: `1.60 × 10⁻¹⁹, 2.0 × 10⁶, 0.10; 3.2 × 10⁻¹⁴ N.`,
    p2: `F = 0.50 × 8.0 × 1.2 = 4.8 N. When the current reverses, the force has the same size and the opposite direction, so the cone moves the other way.`,
    p3: `Parallel: no; sin 0° = 0. At 90°: yes, the biggest one. At rest: no; v = 0. Electron and proton: yes; the same size, but in opposite directions.`,
    transfer: `Claim: the Earth's field sends the particles toward the poles. Evidence: the lights are common near the poles and rare in Texas. Reasoning: the field pushes moving charges sideways, so they can't cross it straight. They spiral along the field lines, and these lines go down into the Earth near the poles.`,
    x1: `<b>B</b>: v = 0, so F = 0.`,
    x2: `<b>D</b>: F = ILB.`,
    note: `Durante tormentas solares muy fuertes, como la de mayo de 2024, sí se han visto auroras en Texas.`
  }
},

/* ===================== PHYS-15.04 ===================== */
{
  code: `PHYS-15.04`, titleEs: `¿Cómo se carga un teléfono sin conectarlo?`,
  hook: {
    q: `How does wireless phone charging work?`, isNew: true, context: `Technology`, art: `wireless`,
    intro: `You put your phone on a plastic pad, and the battery sign lights up. No plug, no metal touching metal. Lift it a few centimeters, and it stops. Something is crossing the plastic.`,
    notice: `Move a phone slowly away from a wireless charger. At what distance does it stop charging?`,
    wonder: `Write one question you have about charging things.`,
    predictQ: `What crosses from the pad to the phone?`,
    options: [`Tiny sparks that jump through the plastic`, `Heat, which the battery turns into charge`, `A magnetic field that keeps changing`],
    leads: `Electromagnetic induction`
  },
  notes: {
    subtitle: `A field that changes`,
    idea: `If the magnetic field through a coil changes, a voltage appears in the coil. If nothing changes, there's no voltage.`,
    diagram: { art: `induct3`, mh: 200 },
    law: { title: `Faraday and Lenz`, html: LAW(`ε = −N ${fr(`ΔΦ`, `Δt`)}`) + sm(`<b>Φ = B × A</b> is the flux: how much field goes through each loop (Wb = T·m²). N is the number of loops.`) + sm(`<b>More voltage:</b> more loops, a stronger magnet, or a faster change.`) + sm(`<b>Lenz's law</b> (the minus sign): the new current always fights the change that makes it.`) },
    words: [[`induce`, `make happen without contact`], [`flux, Φ`, `field through a loop`], [`emf, ε`, `the induced voltage`], [`primary / secondary`, `coil that sends / that receives`]],
    example: {
      q: `The flux through a coil of 50 loops goes from 0.0020 Wb to 0.0080 Wb in 0.10 s. What voltage appears?`,
      steps: [`Asked for: ε, in volts (its size).`, `N = 50; ΔΦ = 0.0060 Wb; Δt = 0.10 s.`, `ε = N × ΔΦ ÷ Δt`, `50 × 0.0060 ÷ 0.10`, `<b>3.0 V</b>`, `Wb ÷ s = V. OK.`, `In half the time, it would be 6.0 V.`]
    },
    watch: `A strong magnet at rest inside a coil makes <b>nothing</b>: the flux has to change. <span class="tag c">E02</span> Use ΔΦ, not Φ. <span class="tag c">E06</span> The induced current doesn't always go against the field: it goes against the <b>change</b>. <span class="tag c">E02</span>`,
    say: [`There's a voltage because the flux…`, `If the magnet moves faster, then…`]
  },
  practice: {
    subtitle: `Change makes voltage`,
    p1: { q: `A coil has 100 loops. The flux through it drops by 0.010 Wb in 0.50 s.`, fill: `ΔΦ ÷ Δt = ___ ÷ ___<br>ε = ___ × 0.020<br>ε = ___ V` },
    p2: { q: `A coil is connected to a meter. What does the meter show if a strong magnet is at rest inside the coil? And while you pull it out? And if you pull it out twice as fast?`, hint: `ask the same question each time: is the flux changing?` },
    p3: { q: `A magnet goes through a coil at different speeds (example data).`, table: { head: [`Time to go through (s)`, `Voltage (V)`], rows: [[`0.40`, `0.10`], [`0.20`, `0.20`], [`0.10`, `0.40`]] }, parts: [`a) What kind of relationship is it? How do you know?`, `b) What voltage would you get in 0.10 s with twice as many loops?`] },
    transfer: { title: `the cold stove that cooks`, q: `An induction stove has coils with a current that changes very fast. A steel pot gets hot in seconds. But a wooden spoon on the same burner stays cool, and so does the glass top, almost. Explain.` }
  },
  exit: {
    q1: { q: `A magnet is at rest inside a coil. The induced current is…`, opts: [`very big`, `zero`, `small but constant`, `alternating`], inline: true, because: true },
    q2: { q: `Which change gives you a bigger voltage?`, opts: [`moving the magnet faster`, `using fewer loops`, `using a weaker magnet`, `stopping the magnet`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica cómo un campo magnético que cambia induce una corriente y, en Honors, calcula el voltaje con la ley de Faraday.`,
    antes: [`Repasar campos magnéticos (PHYS-15.01, 15.02).`, `Opcional: una simulación gratuita de imán y bobina.`, `Los cálculos con flujo son de nivel Honors; en curso regular basta la parte cualitativa.`],
    demo: `En la simulación, mete el imán, déjalo quieto y sácalo. Pide que prediga la aguja en cada caso.`,
    errores: [[`«Un imán dentro de la bobina da corriente.»`, `"What does the needle do when it stops?"`], [`«Mientras más fuerte el imán, siempre hay más corriente.»`, `"Even if nothing moves?"`], [`«La energía sale de la nada.»`, `"What do you feel when you push the magnet in?"`]],
    A: `Tabla de tres casos (entra, quieto, sale) y lista de «cómo hacerlo más fuerte».`,
    B: `Sentido de la corriente con la ley de Lenz y flujo con ángulo.`,
    codes: [[`E02`, `creer que un imán quieto induce corriente`], [`E06`, `usar Φ en lugar de ΔΦ`], [`E03`, `errores al dividir entre tiempos pequeños`]]
  },
  key: {
    hook: `<b>C</b>. Inside the pad, there's a coil with a current that reverses many thousands of times per second, so its magnetic field changes all the time. In the phone, there's another coil. The changing field induces a voltage in it, and that charges the battery. It works only when the coils are very close.`,
    p1: `0.010, 0.50; 100; 2.0.`,
    p2: `At rest: zero. Pulling it out: a current, for as long as the flux changes. Twice as fast: about twice the voltage, for half the time.`,
    p3: `a) Inverse: time × voltage is always 0.040. Half the time, twice the voltage. b) 0.80 V.`,
    transfer: `Claim: the stove heats only things that conduct, by induction. Evidence: the steel pot gets hot, and the wood doesn't. Reasoning: the changing field induces currents in the metal of the pot, and these heat it by its resistance (I²R). Wood is an insulator, so there's no current. The glass gets warm only because it touches the pot.`,
    x1: `<b>B</b>: the flux doesn't change.`,
    x2: `<b>A</b>: the same ΔΦ in less time.`
  }
},

/* ===================== PHYS-15.05 ===================== */
{
  code: `PHYS-15.05`, titleEs: `¿Cómo recupera energía un auto eléctrico cuando frena?`,
  hook: {
    q: `How can an electric car get energy back when it slows down?`, isNew: true, context: `Technology`, art: `evbrake`,
    intro: `A gas car stops, and its brakes get hot: that energy is gone. An electric car goes down a hill, the driver lifts her foot, and the battery goes from 61% to 62%. Did it just make energy?`,
    notice: `Spin a small toy motor with your fingers, if you have one. Is it easy to turn?`,
    wonder: `Write one question you have about electric cars.`,
    predictQ: `Where does that charge come from?`,
    options: [`Its motor turns into a generator`, `The hot brakes warm up the battery`, `Small fans in the front catch the wind`],
    leads: `Motors, generators and transformers`
  },
  notes: {
    subtitle: `Three machines`,
    idea: `A motor turns electricity into motion. A generator is the same machine in reverse. A transformer changes AC voltage.`,
    diagram: { art: `motorgen`, mh: 200 },
    law: { title: `Transformers`, html: LAW(`${fr(`V<sub>s</sub>`, `V<sub>p</sub>`)} = ${fr(`N<sub>s</sub>`, `N<sub>p</sub>`)}`) + sm(`p: primary, the coil that gets the power.<br>s: secondary, the one that gives it.`) + LAW(`V<sub>p</sub>I<sub>p</sub> = V<sub>s</sub>I<sub>s</sub> &nbsp; (ideal)`, 15) + sm(`<b>Step-up:</b> more volts, less current.<br><b>Step-down:</b> fewer volts, more current.`) },
    words: [[`generator`, `motion → electricity`], [`transformer`, `two coils on one iron core`], [`step-down`, `it lowers the voltage`], [`regenerative`, `it gives energy back`]],
    example: {
      q: `A charger changes 120 V into 5.0 V. Its first coil has 480 turns. How many does the second one need?`,
      steps: [`Asked for: N<sub>s</sub>.`, `V<sub>p</sub> = 120 V; V<sub>s</sub> = 5.0 V; N<sub>p</sub> = 480.`, `V<sub>s</sub> ÷ V<sub>p</sub> = N<sub>s</sub> ÷ N<sub>p</sub>`, `N<sub>s</sub> = 480 × 5.0 ÷ 120`, `<b>20. turns</b>`, `Fewer volts, fewer turns: step-down. OK.`, `Then the charger still has to change AC into DC.`]
    },
    watch: `A transformer doesn't work with DC: the field has to change. <span class="tag c">E02</span> It doesn't make energy: if the voltage goes up, the current goes down. <span class="tag c">E02</span> Keep p with p and s with s. <span class="tag c">E06</span>`,
    box2: { title: `Analog and digital signals`, html: `<p style="font-size:13px">An <b>analog</b> signal can have any value, like a groove on a record. A <b>digital</b> one uses only 0s and 1s. Noise doesn't easily turn a 0 into a 1, so digital signals can be copied and stored without losing quality.</p>` }
  },
  practice: {
    subtitle: `Turn it, change it`,
    p1: { q: `A transformer has 100 turns in the primary and 1,000 in the secondary. The primary gets 12 V AC.`, fill: `N<sub>s</sub> ÷ N<sub>p</sub> = ___<br>V<sub>s</sub> = 12 × ___ = ___ V<br>Step-up or step-down? ___` },
    p2: { q: `A power line has to carry 1.0 × 10⁶ W. Find the current at 10,000 V and at 500,000 V. Why do power companies use such high voltages?`, hint: `P = IV gives the current. The heat lost in the wires is I²R.` },
    p3: { q: `Motor, generator or transformer?`, table: { head: [`Machine`, hw(`Which one is it?`, 180), hw(`Energy in → energy out`, 260)], rows: [[`a blender`, ``, ``], [`a wind turbine`, ``, ``], [`the gray can on a power pole`, ``, ``], [`an electric car going down a hill`, ``, ``]] }, parts: [] },
    transfer: { title: `how much does the car get back?`, q: `An 1,800 kg electric car slows down from 20. m/s to a stop. It gets back 60.% of its kinetic energy. The car uses about 0.15 kWh per kilometer (1 kWh = 3.6 × 10⁶ J).`, cols: [[`Energy it gets back`, `In J and in kWh`], [`Extra distance`, `In meters, for each stop`], [`City or highway?`, `Where does this help more? Why?`]] }
  },
  exit: {
    q1: { q: `A transformer needs…`, opts: [`DC, because it's steady`, `AC, because the field has to change`, `a permanent magnet`, `a battery`], inline: true, because: true },
    q2: { q: `A generator turns…`, opts: [`electricity into motion`, `heat into light`, `motion into electricity`, `low voltage into high voltage`], inline: true }
  },
  guide: {
    objetivo: `El alumno explica cómo funcionan motores, generadores y transformadores, y calcula voltajes con la razón de vueltas.`,
    antes: [`Repasar inducción (PHYS-15.04), fuerza sobre un alambre (PHYS-15.03) y P = IV.`, `Buscar una foto de un transformador en un poste, vista desde lejos.`, `Opcional: un video del interior de un motor.`],
    demo: `Pregunta si un motor que se hace girar con la mano podría encender un foco pequeño.`,
    errores: [[`«El auto crea energía en la bajada.»`, `"Where was that energy at the top of the hill?"`], [`«El transformador da más potencia.»`, `"If V goes up 10 times, what happens to I?"`], [`«Funciona con una pila.»`, `"Does the field of a steady current change?"`]],
    A: `Diagrama de flujo «energía que entra → máquina → energía que sale» para cada aparato.`,
    B: `Pérdidas I²R en líneas de transmisión y eficiencia de un sistema completo.`,
    codes: [[`E02`, `creer que el transformador crea energía`], [`E06`, `invertir primario y secundario`], [`E03`, `errores con la razón de vueltas`]]
  },
  key: {
    hook: `<b>A</b>. A motor and a generator are the same machine. When the car speeds up, the battery makes the motor turn the wheels. When it slows down, the wheels turn the motor, it makes a current, and that current charges the battery. The energy was already there, as motion and height.`,
    p1: `10; 10, 120; step-up.`,
    p2: `I = P ÷ V: 100 A and 2.0 A. With 50 times less current, the heat lost in the same wires (I²R) is 2,500 times smaller.`,
    p3: `Blender: motor; electricity → motion. Wind turbine: generator; motion → electricity. Can on the pole: transformer; electricity at high voltage → electricity at 120/240 V. Car downhill: generator; motion → electricity.`,
    transfer: `Energy it gets back: ½ × 1,800 × 20.² = 360,000 J; 60.% is 216,000 J = 0.060 kWh. Extra distance: 0.060 ÷ 0.15 = 0.40 km = 400 m. City or highway: in the city, because there are many more stops. On the highway, there's little braking.`,
    x1: `<b>B</b>: no change, no voltage.`,
    x2: `<b>C</b>: the reverse of a motor.`,
    note: `El temario sugería «How does an electric car store energy?»; se ajustó para llevar a motores y generadores. El 60 % que regresa es un valor alto de ejemplo: en uso real depende de la batería y de la forma de manejar. En este transfer se califica un punto por columna correcta y uno por las unidades. El recuadro de señales cubre HS-PS4-2.`
  }
}
);
}
