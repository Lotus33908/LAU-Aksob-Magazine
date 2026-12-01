/* art.js — the issue's larger illustrations, drawn in code like the icons and the owl.
   One palette (LAU green, cream, warm gold, a little burgundy) and one ink colour, so
   every drawing reads as part of the same hand.

   <div class="draw" data-draw="door"></div>   → filled in by Art.hydrate()
   Art.svg('door')                             → the raw <svg> string */
window.Art = (() => {
  const INK = '#00351F', GOLD = '#C8A951', GOLD_L = '#E8D08A', CREAM = '#FFF4CF', GREEN = '#006341', MINT = '#CFE6DA', BURG = '#7A1F2B';

  /* a door standing ajar, light spilling out — the recurring motif of the cover story */
  const door = (x, y, s, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}">
    <ellipse cx="34" cy="101" rx="48" ry="8" fill="#00140B" opacity=".25"/>
    <path d="M36 101l44 20H18z" fill="${CREAM}" opacity=".38"/>
    <path d="M2 100V30a28 28 0 0 1 56 0v70z" fill="${CREAM}"/>
    <path d="M2 100V30a28 28 0 0 1 56 0v70" fill="none" stroke="#fff" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M2 100V30A28 28 0 0 1 17 5.500l17 9V109z" fill="${INK}" stroke="${GOLD}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="27.500" cy="60" r="2.800" fill="${GOLD}"/>
  </g>`;
  const spark = (x, y, r, c = GOLD_L) => `<path d="M${x} ${y - r}l${r * .28} ${r * .72} ${r * .72} ${r * .28}-${r * .72} ${r * .28}-${r * .28} ${r * .72}-${r * .28}-${r * .72}-${r * .72}-${r * .28} ${r * .72}-${r * .28}z" fill="${c}"/>`;

  const A = {};

  /* COVER — one beginning, many possibilities: a path that becomes a series of doors */
  A.cover = `<svg viewBox="0 0 420 430" aria-hidden="true">
    <defs><radialGradient id="cvGlow"><stop offset="0" stop-color="${CREAM}" stop-opacity=".8"/><stop offset=".5" stop-color="${GOLD_L}" stop-opacity=".22"/><stop offset="1" stop-color="${GOLD_L}" stop-opacity="0"/></radialGradient></defs>
    <circle cx="322" cy="96" r="120" fill="url(#cvGlow)"/>
    <path d="M36 428C120 372 96 318 178 296s92-58 150-92" fill="none" stroke="${GOLD_L}" stroke-width="30" stroke-linecap="round" opacity=".16"/>
    <path d="M36 428C120 372 96 318 178 296s92-58 150-92" fill="none" stroke="${GOLD_L}" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round"/>
    ${door(296, 58, .92)}
    ${door(176, 176, 1.22)}
    ${door(26, 262, 1.62)}
    ${spark(392, 34, 9)}${spark(238, 62, 6)}${spark(402, 168, 5)}${spark(150, 140, 5, '#fff')}${spark(354, 262, 7)}
  </svg>`;

  /* a single door, for section openers */
  A.door = `<svg viewBox="0 0 120 130" aria-hidden="true"><circle cx="60" cy="58" r="56" fill="${GOLD_L}" opacity=".28"/>${door(30, 14, 1)}${spark(102, 22, 7, GOLD)}${spark(16, 44, 5, GOLD)}</svg>`;

  /* the pine forest with an early-warning sensor (What If?) */
  const pine = (x, y, s, c) => `<path d="M${x} ${y}l${12 * s} ${20 * s}h-${7 * s}l${10 * s} ${17 * s}h-${7 * s}l${11 * s} ${18 * s}h-${38 * s}l${11 * s}-${18 * s}h-${7 * s}l${10 * s}-${17 * s}h-${7 * s}z" fill="${c}"/><path d="M${x} ${y + 55 * s}v${9 * s}" stroke="#5B4A22" stroke-width="${3 * s}" stroke-linecap="round"/>`;
  A.forest = `<svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="400" height="190" fill="#E4F1EA"/>
    <circle cx="330" cy="46" r="22" fill="${GOLD_L}"/>
    <path d="M0 130c60-40 110-30 170-8s120 14 230-22v90H0z" fill="${MINT}"/>
    <path d="M0 150c70-30 140-20 210 0s130 6 190-14v54H0z" fill="#8FD1B0"/>
    ${pine(40, 62, 1, '#2E9D6A')}${pine(84, 78, .8, GREEN)}${pine(132, 58, 1.1, '#004A30')}${pine(182, 86, .7, '#2E9D6A')}${pine(300, 74, .95, GREEN)}${pine(350, 90, .75, '#004A30')}
    <g stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round">
      <path d="M236 172V96"/><rect x="226" y="82" width="20" height="15" rx="3" fill="#fff"/><circle cx="236" cy="89.500" r="3" fill="${GOLD}" stroke="none"/>
      <path d="M254 80a14 14 0 0 1 0 19M262 73a24 24 0 0 1 0 33M218 80a14 14 0 0 0 0 19M210 73a24 24 0 0 0 0 33" stroke="${GOLD}" stroke-width="2.200"/>
    </g>
    <path d="M276 150c-5-9 2-13 1-21 6 4 10 10 8 17 3-1 4-4 4-6 4 6 3 13-3 16-5 2-9-1-10-6z" fill="${BURG}"/><path d="M279 152c-2-4 1-6 1-10 3 2 5 5 4 9-1 3-4 3-5 1z" fill="${GOLD}"/>
    <path d="M282 122c-6-8 4-12-2-20M290 116c-4-7 4-10 0-17" fill="none" stroke="#9AA69F" stroke-width="2.500" stroke-linecap="round" opacity=".7"/>
  </svg>`;

  /* the campus on a December evening (Seasonal section) */
  const win = (x, y, lit) => `<path d="M${x} ${y + 20}v-13a6 6 0 0 1 12 0v13z" fill="${lit ? GOLD_L : '#0E4A33'}"/>`;
  A.xmas = `<svg viewBox="0 0 400 236" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="xmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#062116"/><stop offset="1" stop-color="#0E4A33"/></linearGradient></defs>
    <rect width="400" height="236" fill="url(#xmSky)"/>
    <g fill="#fff">${[[24, 22, 1.4], [70, 48, 1], [118, 16, 1.2], [168, 40, .9], [214, 14, 1.3], [262, 36, 1], [312, 18, 1.2], [360, 44, 1], [386, 20, .9], [46, 76, .8], [336, 70, .8], [196, 66, .7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" opacity=".8"/>`).join('')}</g>
    ${spark(292, 30, 7)}
    <path d="M0 60q100 26 200 0t200 0" fill="none" stroke="#04150E" stroke-width="1.500"/>
    <g>${[[30, 67, GOLD], [66, 73, '#fff'], [102, 76, BURG], [138, 73, GOLD], [172, 67, '#fff'], [228, 67, BURG], [262, 73, GOLD], [298, 76, '#fff'], [334, 73, BURG], [370, 67, GOLD]].map(([x, y, c]) => `<circle cx="${x}" cy="${y + 4}" r="4" fill="${c}"/>`).join('')}</g>
    <!-- campus building -->
    <path d="M150 204V110h36V92h128v18h46v94z" fill="#06281A"/>
    <path d="M186 92l64-26 64 26z" fill="#083523"/>
    <path d="M150 110h210M186 92h128" stroke="${GOLD}" stroke-width="1.500" opacity=".5"/>
    ${[166, 198, 222, 266, 290, 334].map((x, i) => win(x, 124, i % 2 === 0)).join('')}
    ${[166, 198, 290, 334].map((x, i) => win(x, 164, i % 2 === 1)).join('')}
    <path d="M232 204v-30a18 18 0 0 1 36 0v30z" fill="${GOLD_L}"/><path d="M250 158v46" stroke="#06281A" stroke-width="2"/>
    <!-- tree -->
    <path d="M78 84l26 38H90l24 34H98l28 40H30l28-40H42l24-34H52z" fill="#1F7A52"/>
    <path d="M78 84l26 38H90l24 34H98l28 40" fill="none" stroke="#2E9D6A" stroke-width="2" opacity=".6"/>
    <rect x="72" y="196" width="12" height="14" fill="#5B4A22"/>
    ${spark(78, 80, 11, GOLD)}
    <path d="M56 122q22 10 44-2M44 156q34 14 68-2" fill="none" stroke="${GOLD_L}" stroke-width="1.500" stroke-dasharray="1 5" stroke-linecap="round"/>
    <!-- snowy ground -->
    <path d="M0 204q100-12 200 0t200 0v32H0z" fill="#E4F1EA"/>
    <path d="M0 214q100-10 200 0t200 0v22H0z" fill="#fff" opacity=".7"/>
  </svg>`;

  /* a student stall selling tote bags (Business Brain) */
  A.stall = `<svg viewBox="0 0 240 150" aria-hidden="true">
    <path d="M24 46h192l-14-30H38z" fill="${GREEN}"/><path d="M24 46q16 14 32 0t32 0 32 0 32 0 32 0 32 0" fill="#fff" stroke="${INK}" stroke-width="2"/>
    <path d="M38 16h164" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M34 50v92M206 50v92" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <rect x="26" y="100" width="188" height="12" rx="3" fill="${GOLD_L}" stroke="${INK}" stroke-width="2"/>
    ${[58, 106, 154].map((x, i) => `<g transform="translate(${x} 60)"><path d="M0 12h28l-2.500 28H2.500z" fill="${i === 1 ? GOLD_L : '#fff'}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M8 12V8a6 6 0 0 1 12 0v4" fill="none" stroke="${INK}" stroke-width="2"/><path d="M9 24l5 5 5-5" fill="none" stroke="${GREEN}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}
    <g transform="translate(186 62) rotate(8)"><rect x="0" y="0" width="30" height="20" rx="3" fill="${BURG}"/><text x="15" y="14.500" font-family="Inter, system-ui, sans-serif" font-weight="800" font-size="11" fill="#fff" text-anchor="middle">$12</text></g>
  </svg>`;

  /* stand-in pictures for "Where is this?" until the real campus photographs are shot */
  const facade = (sign, tone, arches) => `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="400" height="260" fill="#DCEBE2"/>
    <circle cx="344" cy="44" r="20" fill="${GOLD_L}"/>
    <path d="M0 226h400v34H0z" fill="#B9D9C8"/>
    <rect x="46" y="64" width="308" height="162" fill="${tone}" stroke="${INK}" stroke-width="3"/>
    <rect x="36" y="52" width="328" height="16" rx="2" fill="#fff" stroke="${INK}" stroke-width="3"/>
    <rect x="66" y="74" width="268" height="24" rx="3" fill="${INK}"/>
    <text x="200" y="90.500" font-family="Inter, system-ui, sans-serif" font-weight="800" font-size="10" letter-spacing="1" fill="${GOLD_L}" text-anchor="middle">${sign}</text>
    ${[70, 122, 174, 226, 278, 330].map(x => arches
      ? `<path d="M${x - 14} 176v-42a14 14 0 0 1 28 0v42z" fill="#fff" stroke="${INK}" stroke-width="2.500"/><path d="M${x} 120v56M${x - 14} 148h28" stroke="${INK}" stroke-width="1.500"/>`
      : `<rect x="${x - 14}" y="116" width="28" height="60" fill="#fff" stroke="${INK}" stroke-width="2.500"/><path d="M${x} 116v60M${x - 14} 138h28M${x - 14} 158h28" stroke="${INK}" stroke-width="1.500"/>`).join('')}
    <path d="M176 226v-34h48v34" fill="${INK}"/><path d="M200 192v34" stroke="${GOLD}" stroke-width="2"/>
    <path d="M150 226h100M140 236h120M130 246h140" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/>
    <g transform="translate(300 150)"><path d="M0 76V20" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M-9 20h18l-4-14h-10z" fill="${GOLD_L}" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"/><circle cx="0" cy="4" r="2.500" fill="${INK}"/></g>
    <path d="M26 226c-4-22 6-30 0-52 14 10 18 26 10 52z" fill="#2E9D6A" stroke="${INK}" stroke-width="2"/>
  </svg>`;
  A.whereBeirut = facade('ADNAN KASSAR SCHOOL OF BUSINESS', '#F7F1E3', true);
  A.whereByblos = facade('FREM CIVIC CENTER', '#EFE6CF', false);

  /* the path beyond the gates (Beyond Campus) */
  A.gates = `<svg viewBox="0 0 400 96" aria-hidden="true">
    <path d="M70 60C130 20 170 92 230 52s96-28 150-6" fill="none" stroke="${GOLD}" stroke-width="2.500" stroke-dasharray="2 9" stroke-linecap="round"/>
    <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="#fff">
      <path d="M14 84V42l26-18 26 18v42z"/><path d="M30 84V62a10 10 0 0 1 20 0v22" fill="${GOLD_L}"/><path d="M6 84h68" fill="none"/>
    </g>
    ${[[150, 54], [246, 46], [366, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="${GREEN}" stroke="#fff" stroke-width="3"/>`).join('')}
    <g fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">
      <path d="M150 60.500s-6.500-4-6.500-8.300a3.400 3.400 0 0 1 6.500-1.200 3.400 3.400 0 0 1 6.500 1.200c0 4.300-6.500 8.300-6.500 8.300z"/>
      <circle cx="242" cy="46" r="5"/><circle cx="250" cy="46" r="5"/>
      <path d="M366 54s6-5.300 6-10.300a6 6 0 0 0-12 0c0 5 6 10.300 6 10.300z"/><circle cx="366" cy="43.500" r="1.800" fill="#fff"/>
    </g>
  </svg>`;

  /* a silhouette for a profile that is still to be photographed */
  A.portrait = `<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="38" fill="${MINT}"/><circle cx="40" cy="31" r="13" fill="#8FD1B0"/><path d="M14 68c2-15 13-22 26-22s24 7 26 22a38 38 0 0 1-52 0z" fill="#8FD1B0"/></svg>`;

  function hydrate(root = document) {
    root.querySelectorAll('[data-draw]').forEach(n => { const a = A[n.dataset.draw]; if (a && !n.firstElementChild) n.innerHTML = a; });
  }
  return { hydrate, svg: n => A[n] || '', names: Object.keys(A) };
})();
