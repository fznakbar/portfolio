// scenes.jsx — Parallax background layers + sky for each chapter.
// Each chapter has a backdrop type that maps to a set of layered SVG silhouettes.

// Sky gradients keyed by timeOfDay — all daytime moods (no night).
const SKY = {
  morning:      ['#7ec8e3', '#b8e0f0', '#fce8c4', '#fff5e1'],   // crisp morning
  noon:         ['#4a9fd9', '#7fc1e8', '#bde0f4', '#e8f4fb'],   // bright daylight
  highaltitude: ['#3a78b8', '#6aa8d8', '#a8d0ec', '#dceaf6'],   // deep blue at altitude
  goldenhour:   ['#3a3a78', '#9a5a78', '#e8a468', '#ffd098'],   // warm achievement glow
  cleanblue:    ['#5a9ad0', '#8ac0e2', '#cae4f2', '#ecf4fb'],   // clean office-tower sky
  sunrise:      ['#a85a78', '#e08858', '#f5c078', '#ffe0b8'],   // forward-looking new day
};

function Sky({ stops }) {
  const id = React.useMemo(() => 'sky-' + Math.random().toString(36).slice(2, 8), []);
  return (
    <svg className="bg-sky" preserveAspectRatio="none" viewBox="0 0 100 100">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          {stops.map((c, i) => (
            <stop key={i} offset={`${(i / (stops.length - 1)) * 100}%`} stopColor={c} />
          ))}
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${id})`} />
    </svg>
  );
}

// Stars + moon for night scenes
function NightDecor({ visible }) {
  if (!visible) return null;
  const stars = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < 60; i++) {
      arr.push({
        x: Math.random() * 100,
        y: Math.random() * 55,
        r: Math.random() * 1.2 + 0.3,
        d: Math.random() * 3,
      });
    }
    return arr;
  }, []);
  return (
    <svg className="bg-decor" preserveAspectRatio="xMidYMid slice" viewBox="0 0 100 100">
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity="0.85">
          <animate attributeName="opacity" values="0.3;1;0.3" dur={`${2 + s.d}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <circle cx="82" cy="14" r="3.4" fill="#f4eed0" />
      <circle cx="80.6" cy="13.2" r="3.4" fill="rgba(0,0,0,0)" stroke="rgba(244,238,208,.15)" strokeWidth="0.3" />
    </svg>
  );
}

function Sun({ visible, color = '#fff5c4' }) {
  if (!visible) return null;
  return (
    <svg className="bg-decor" preserveAspectRatio="xMidYMid slice" viewBox="0 0 100 100">
      <circle cx="78" cy="22" r="6" fill={color} opacity="0.9" />
      <circle cx="78" cy="22" r="11" fill={color} opacity="0.18" />
    </svg>
  );
}

// Cloud band — slow drift
function Clouds({ tone = '#ffffff', opacity = 0.75 }) {
  return (
    <svg className="bg-clouds" preserveAspectRatio="xMidYMid slice" viewBox="0 0 200 30">
      <g fill={tone} opacity={opacity}>
        <ellipse cx="20" cy="15" rx="14" ry="4.5" />
        <ellipse cx="55" cy="12" rx="10" ry="3.5" />
        <ellipse cx="90" cy="17" rx="16" ry="5" />
        <ellipse cx="130" cy="13" rx="11" ry="3.8" />
        <ellipse cx="170" cy="16" rx="14" ry="4.2" />
      </g>
    </svg>
  );
}

// ── Backdrops ───────────────────────────────────────────────────────────────
// Each backdrop has 3 parallax layers: far, mid, near. Returned as fragments
// rendered inside positioned divs by the parent.

function FarMountains({ tone }) {
  return (
    <svg className="bg-layer-svg" preserveAspectRatio="xMidYMax slice" viewBox="0 0 400 100">
      <path d={`M0 70 L40 45 L70 55 L100 38 L140 60 L180 42 L220 58 L260 40 L300 55 L340 38 L400 50 L400 100 L0 100 Z`}
            fill={tone} />
    </svg>
  );
}

function ControlTower({ tone, accent }) {
  return (
    <g>
      {/* control tower — taller cabin with antenna */}
      <rect x="22" y="44" width="6" height="46" fill={tone} />
      <rect x="14" y="32" width="22" height="14" rx="1" fill={tone} />
      {/* tower windows wrap-around */}
      <rect x="16" y="34" width="18" height="3" fill={accent} opacity="0.75" />
      <rect x="16" y="38" width="18" height="3" fill={accent} opacity="0.55" />
      {/* antenna */}
      <line x1="25" y1="32" x2="25" y2="22" stroke={tone} strokeWidth="0.8" />
      <circle cx="25" cy="22" r="1" fill="#ef4444">
        <animate attributeName="opacity" values="1;0.3;1" dur="1.4s" repeatCount="indefinite" />
      </circle>

      {/* hangar */}
      <rect x="42" y="60" width="48" height="30" fill={tone} />
      <path d="M42 60 L66 50 L90 60" fill={tone} />
      <rect x="62" y="74" width="10" height="16" fill={accent} opacity="0.35" />
      {/* fuel truck way back */}
      <g opacity="0.55">
        <rect x="98" y="78" width="14" height="6" fill={tone} />
        <rect x="96" y="74" width="6" height="10" fill={tone} />
        <circle cx="101" cy="86" r="1.4" fill="#0a0e1f" />
        <circle cx="109" cy="86" r="1.4" fill="#0a0e1f" />
      </g>

      {/* ── Single-engine prop plane (Cessna 172-style) — taxiing on runway ── */}
      {/* Animation: gentle bob + propeller spin. Wheels are static (taxiing slow). */}
      <g>
        <animateTransform attributeName="transform" type="translate"
                          values="105,72; 105,71.5; 105,72" dur="1.6s" repeatCount="indefinite" />
        {/* fuselage */}
        <ellipse cx="0" cy="0" rx="18" ry="3.4" fill={tone} />
        {/* tail */}
        <polygon points="14,0 22,-6 24,0 22,2" fill={tone} />
        <polygon points="16,0 22,-6 19,-1" fill={tone} opacity="0.85" />
        {/* high wing — single overhead wing */}
        <rect x="-9" y="-5" width="18" height="1.6" fill={tone} />
        {/* wing strut */}
        <line x1="-7" y1="-3.4" x2="-3" y2="0" stroke={tone} strokeWidth="0.5" />
        <line x1="7"  y1="-3.4" x2="3"  y2="0" stroke={tone} strokeWidth="0.5" />
        {/* cockpit window — bubble */}
        <path d="M-6 -2 Q-3 -5 4 -5 Q6 -5 7 -2 Z" fill={accent} opacity="0.7" />
        {/* nose / engine cowl */}
        <rect x="-21" y="-1.6" width="4" height="3.2" rx="1" fill={tone} />
        {/* fixed landing gear — tripod */}
        <line x1="-4" y1="2.4" x2="-6" y2="6" stroke={tone} strokeWidth="0.7" />
        <line x1="4"  y1="2.4" x2="6"  y2="6" stroke={tone} strokeWidth="0.7" />
        <circle cx="-6" cy="6.3" r="1" fill="#0a0e1f" />
        <circle cx="6"  cy="6.3" r="1" fill="#0a0e1f" />
        {/* tail wheel */}
        <line x1="20" y1="2" x2="21" y2="4" stroke={tone} strokeWidth="0.5" />
        <circle cx="21" cy="4.4" r="0.6" fill="#0a0e1f" />

        {/* ── Spinning propeller ── */}
        <g transform="translate(-22, 0)">
          {/* prop hub */}
          <circle cx="0" cy="0" r="1.1" fill={accent} />
          {/* spinning blur disc */}
          <ellipse cx="0" cy="0" rx="0.8" ry="5" fill={accent} opacity="0.35">
            <animateTransform attributeName="transform" type="rotate"
                              from="0" to="360" dur="0.08s" repeatCount="indefinite" />
          </ellipse>
          {/* second blade pair (gives a strobing motion-blur feel) */}
          <ellipse cx="0" cy="0" rx="0.6" ry="5" fill="#fff" opacity="0.18">
            <animateTransform attributeName="transform" type="rotate"
                              from="45" to="405" dur="0.08s" repeatCount="indefinite" />
          </ellipse>
        </g>
      </g>
    </g>
  );
}

function CampusBuilding({ tone, accent }) {
  return (
    <g>
      <rect x="40" y="40" width="80" height="50" fill={tone} />
      <rect x="60" y="20" width="40" height="22" fill={tone} />
      <polygon points="60,20 80,8 100,20" fill={tone} />
      {/* windows */}
      {[0,1,2,3].map(r => [0,1,2,3,4,5].map(c => (
        <rect key={`${r}-${c}`} x={48 + c * 12} y={48 + r * 8} width="6" height="4" fill={accent} opacity="0.6" />
      )))}
      {/* trees */}
      <circle cx="20" cy="78" r="10" fill={tone} />
      <circle cx="150" cy="80" r="8" fill={tone} />
    </g>
  );
}

function Cockpit({ tone, accent }) {
  // Realistic Boeing 737 NG side silhouette.
  return (
    <g>
      {/* fuselage — long tube with rounded nose and tapered tail */}
      <path d="M22 65
               Q14 65 14 60
               Q14 56 22 56
               L150 53
               Q172 53 178 58
               L188 60
               Q186 64 178 65
               L172 67
               Q165 70 150 70
               L30 70
               Q22 70 22 65 Z"
            fill={tone} />

      {/* cockpit windows — angled at the nose */}
      <path d="M16 58 L24 56 L26 60 L17 61 Z" fill={accent} opacity="0.7" />

      {/* passenger windows row */}
      {Array.from({ length: 22 }).map((_, i) => (
        <rect key={i} x={32 + i * 5} y="60" width="2.4" height="2" rx="0.6"
              fill={accent} opacity="0.55" />
      ))}

      {/* vertical stabilizer (tail fin) */}
      <path d="M158 53 L172 35 L182 35 L178 53 Z" fill={tone} />
      {/* horizontal stabilizer */}
      <path d="M168 56 L188 50 L190 53 L172 58 Z" fill={tone} />

      {/* main wing — swept */}
      <path d="M70 67 L120 67 L138 78 L92 78 Z" fill={tone} opacity="0.92" />

      {/* engine nacelle hanging below wing (CFM56) */}
      <ellipse cx="98" cy="80" rx="11" ry="4" fill={tone} />
      <ellipse cx="89" cy="80" rx="2" ry="3" fill={accent} opacity="0.5" />

      {/* nose-gear + main-gear hint */}
      <rect x="30" y="70" width="1.2" height="3" fill={tone} />
      <rect x="105" y="78" width="1.2" height="3" fill={tone} />
    </g>
  );
}

function Cafe({ tone, accent }) {
  // Hacktiv8 bootcamp scene — bright cafe storefront PLUS the engineer's
  // big code-editor monitor (the chapter where Fauzan started writing JavaScript).
  return (
    <g>
      {/* cafe storefront pushed to far left */}
      <rect x="0" y="50" width="60" height="40" fill={tone} opacity="0.85" />
      <rect x="6" y="58" width="14" height="16" fill={accent} opacity="0.45" />
      <rect x="24" y="58" width="14" height="16" fill={accent} opacity="0.45" />
      <rect x="42" y="58" width="14" height="16" fill={accent} opacity="0.45" />
      <rect x="22" y="76" width="14" height="14" fill={tone} />
      {/* awning */}
      <path d="M-2 50 L62 50 L58 56 L2 56 Z" fill={tone} opacity="0.9" />

      {/* ── Big "monitor" — the bootcamp learner's screen, centered ── */}
      <g transform="translate(72, 28)">
        {/* monitor bezel */}
        <rect x="0" y="0" width="76" height="46" rx="1" fill={tone} />
        <rect x="2" y="2" width="72" height="42" fill="#0a0e1f" opacity="0.95" />
        {/* monitor stand */}
        <rect x="34" y="46" width="8" height="6" fill={tone} />
        <rect x="28" y="51" width="20" height="2" rx="1" fill={tone} />
        {/* mac-style traffic lights */}
        <circle cx="6" cy="5.5" r="0.9" fill="#f87171" />
        <circle cx="9" cy="5.5" r="0.9" fill="#fbbf24" />
        <circle cx="12" cy="5.5" r="0.9" fill="#34d399" />
        {/* sidebar */}
        <rect x="3" y="8" width="6" height="34" fill={accent} opacity="0.18" />
        {/* code lines */}
        {[
          { y: 9,  w: 18, c: '#7dd3fc' },
          { y: 9,  x: 22, w: 12, c: '#fcd34d' },
          { y: 12, w: 8,  c: '#a78bfa' },
          { y: 12, x: 12, w: 10, c: '#fff' },
          { y: 12, x: 24, w: 14, c: '#fcd34d' },
          { y: 15, w: 6,  c: '#a78bfa' },
          { y: 15, x: 10, w: 22, c: '#7dd3fc' },
          { y: 18, w: 14, c: '#fff', opacity: 0.6 },
          { y: 18, x: 18, w: 20, c: '#fcd34d' },
          { y: 21, w: 10, c: '#7dd3fc' },
          { y: 21, x: 14, w: 8,  c: '#a78bfa' },
          { y: 21, x: 24, w: 16, c: '#fcd34d' },
          { y: 24, w: 22, c: '#fff', opacity: 0.55 },
          { y: 27, w: 12, c: '#a78bfa' },
          { y: 27, x: 16, w: 18, c: '#7dd3fc' },
          { y: 30, w: 8,  c: '#fcd34d' },
          { y: 30, x: 12, w: 26, c: '#fff', opacity: 0.5 },
          { y: 33, w: 14, c: '#a78bfa' },
          { y: 33, x: 18, w: 10, c: '#fcd34d' },
          { y: 36, w: 6,  c: '#7dd3fc' },
          { y: 36, x: 10, w: 30, c: '#fff', opacity: 0.55 },
          { y: 39, w: 16, c: '#a78bfa' },
          { y: 39, x: 20, w: 14, c: '#fcd34d' },
        ].map((l, i) => (
          <rect key={i}
                x={12 + (l.x || 0)} y={l.y} width={l.w} height={1.4}
                fill={l.c} opacity={l.opacity ?? 0.9} rx="0.3" />
        ))}
        {/* blinking cursor */}
        <rect x="42" y="39" width="0.8" height="1.6" fill="#fff">
          <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
        </rect>
      </g>

      {/* coffee cup with steam — to the right of monitor, near where character stands */}
      <g transform="translate(160, 78)" opacity="0.85">
        <rect x="0" y="0" width="6" height="6" rx="0.5" fill={tone} />
        <rect x="6" y="2" width="2" height="3" rx="1" fill="none" stroke={tone} strokeWidth="0.6" />
        <path d="M2 0 Q3 -3 1 -5 Q4 -7 2 -9" stroke={accent} strokeWidth="0.5" fill="none">
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2.4s" repeatCount="indefinite" />
        </path>
      </g>
    </g>
  );
}

// LogisticsTruck — slide 5: Fauzan's engineer years at SiCepat.
// A delivery truck with rotating wheels and parallax-feeling motion lines.
function LogisticsTruck({ tone, accent }) {
  return (
    <g>
      {/* speed lines behind the truck — animate position to feel like motion */}
      <g opacity="0.4">
        {[58, 62, 66, 70, 74].map((y, i) => (
          <rect key={i} x="0" y={y} width="14" height="0.6" fill={accent} opacity={0.3 + i*0.08}>
            <animate attributeName="x" values="-20;220" dur={`${1.2 + i*0.15}s`}
                     repeatCount="indefinite" begin={`${i*0.2}s`} />
          </rect>
        ))}
      </g>

      {/* warehouse silhouette in background */}
      <g opacity="0.65">
        <rect x="0" y="48" width="44" height="42" fill={tone} />
        <polygon points="0,48 22,38 44,48" fill={tone} />
        {/* loading-dock door */}
        <rect x="8" y="68" width="12" height="22" fill={accent} opacity="0.35" />
        <rect x="26" y="68" width="12" height="22" fill={accent} opacity="0.35" />
        {/* SiCepat-style stripe */}
        <rect x="0" y="58" width="44" height="2" fill={accent} opacity="0.85" />
      </g>

      {/* ── The truck — moving, with rotating wheels ── */}
      <g transform="translate(58, 52)">
        {/* gentle bob to feel alive */}
        <animateTransform attributeName="transform" type="translate"
                          values="58,52; 58,51.6; 58,52" dur="0.8s" repeatCount="indefinite" />

        {/* trailer / cargo box */}
        <rect x="0" y="0" width="62" height="26" rx="1" fill={tone} />
        {/* SiCepat orange band */}
        <rect x="0" y="6" width="62" height="3" fill={accent} />
        {/* rear door panels */}
        <line x1="31" y1="2" x2="31" y2="24" stroke="#0a0e1f" strokeWidth="0.4" opacity="0.5" />
        <rect x="55" y="14" width="5" height="6" fill={accent} opacity="0.6" rx="0.3" />
        {/* package logo */}
        <rect x="10" y="13" width="12" height="9" fill="#fff" opacity="0.85" rx="0.5" />
        <rect x="14" y="13" width="4" height="9" fill={accent} opacity="0.7" />
        <rect x="10" y="16.5" width="12" height="1.2" fill={accent} opacity="0.8" />

        {/* cab — to the right (truck moving →) */}
        <rect x="62" y="6" width="22" height="20" rx="1" fill={tone} />
        <rect x="62" y="6" width="22" height="2.5" fill={accent} opacity="0.7" />
        {/* windshield */}
        <path d="M64 10 L78 10 L82 18 L64 18 Z" fill={accent} opacity="0.7" />
        <line x1="73" y1="10" x2="73" y2="18" stroke="#0a0e1f" strokeWidth="0.3" opacity="0.5" />
        {/* side mirror */}
        <rect x="83" y="11" width="2" height="3" fill={tone} />
        {/* headlight */}
        <circle cx="83" cy="22" r="1" fill="#fff8d8" />

        {/* chassis / underside */}
        <rect x="0" y="26" width="84" height="2" fill="#0a0e1f" opacity="0.7" />

        {/* ── Wheels — rotating spokes ── */}
        {/* trailer rear-axle pair */}
        {[8, 18].map((cx, i) => (
          <g key={`r${i}`} transform={`translate(${cx}, 30)`}>
            <circle cx="0" cy="0" r="4.2" fill="#0a0e1f" />
            <circle cx="0" cy="0" r="3.4" fill="#1a1d2e" />
            <g>
              <line x1="-3" y1="0" x2="3" y2="0" stroke={accent} strokeWidth="0.5" />
              <line x1="0" y1="-3" x2="0" y2="3" stroke={accent} strokeWidth="0.5" />
              <line x1="-2.1" y1="-2.1" x2="2.1" y2="2.1" stroke={accent} strokeWidth="0.4" opacity="0.7" />
              <line x1="-2.1" y1="2.1" x2="2.1" y2="-2.1" stroke={accent} strokeWidth="0.4" opacity="0.7" />
              <animateTransform attributeName="transform" type="rotate"
                                from="0" to="360" dur="0.4s" repeatCount="indefinite" />
            </g>
            <circle cx="0" cy="0" r="0.8" fill={accent} />
          </g>
        ))}
        {/* trailer front-axle */}
        <g transform="translate(40, 30)">
          <circle cx="0" cy="0" r="4.2" fill="#0a0e1f" />
          <circle cx="0" cy="0" r="3.4" fill="#1a1d2e" />
          <g>
            <line x1="-3" y1="0" x2="3" y2="0" stroke={accent} strokeWidth="0.5" />
            <line x1="0" y1="-3" x2="0" y2="3" stroke={accent} strokeWidth="0.5" />
            <line x1="-2.1" y1="-2.1" x2="2.1" y2="2.1" stroke={accent} strokeWidth="0.4" opacity="0.7" />
            <line x1="-2.1" y1="2.1" x2="2.1" y2="-2.1" stroke={accent} strokeWidth="0.4" opacity="0.7" />
            <animateTransform attributeName="transform" type="rotate"
                              from="0" to="360" dur="0.4s" repeatCount="indefinite" />
          </g>
          <circle cx="0" cy="0" r="0.8" fill={accent} />
        </g>
        {/* cab wheel */}
        <g transform="translate(72, 30)">
          <circle cx="0" cy="0" r="4.2" fill="#0a0e1f" />
          <circle cx="0" cy="0" r="3.4" fill="#1a1d2e" />
          <g>
            <line x1="-3" y1="0" x2="3" y2="0" stroke={accent} strokeWidth="0.5" />
            <line x1="0" y1="-3" x2="0" y2="3" stroke={accent} strokeWidth="0.5" />
            <line x1="-2.1" y1="-2.1" x2="2.1" y2="2.1" stroke={accent} strokeWidth="0.4" opacity="0.7" />
            <line x1="-2.1" y1="2.1" x2="2.1" y2="-2.1" stroke={accent} strokeWidth="0.4" opacity="0.7" />
            <animateTransform attributeName="transform" type="rotate"
                              from="0" to="360" dur="0.4s" repeatCount="indefinite" />
          </g>
          <circle cx="0" cy="0" r="0.8" fill={accent} />
        </g>
      </g>
    </g>
  );
}

// OrgNet — slide 6: supervisory metaphor.
// A team-network diagram: one "lead" node with team members radiating out,
// connected by data-flow lines. Pulses travel along edges to show coordination.
function OrgNet({ tone, accent }) {
  // Lead node center-left, team nodes around — composed so the character
  // (which sits in the right ~25% of the stage) doesn't occlude the lead.
  const lead = { x: 78, y: 52 };
  const team = [
    { x: 28,  y: 28, label: 'A' },
    { x: 28,  y: 76, label: 'B' },
    { x: 128, y: 28, label: 'C' },
    { x: 128, y: 76, label: 'D' },
    { x: 14,  y: 52, label: 'E' },
    { x: 78,  y: 18, label: 'G' },
    { x: 78,  y: 86, label: 'H' },
    { x: 142, y: 52, label: 'F' },
  ];
  return (
    <g>
      {/* light "office" backdrop — soft glass partitions to ground the scene */}
      <g opacity="0.18">
        <rect x="0" y="80" width="200" height="20" fill={tone} />
        <rect x="0" y="20" width="200" height="0.8" fill={accent} />
      </g>

      {/* connection lines — lead → each team member */}
      {team.map((m, i) => (
        <g key={`edge-${i}`}>
          <line x1={lead.x} y1={lead.y} x2={m.x} y2={m.y}
                stroke={accent} strokeWidth="0.4" opacity="0.55" strokeDasharray="2 1.5" />
          {/* pulse traveling along the edge */}
          <circle r="1" fill={accent}>
            <animate attributeName="cx"
                     values={`${lead.x};${m.x};${lead.x}`}
                     dur={`${2.4 + (i % 3) * 0.5}s`}
                     repeatCount="indefinite"
                     begin={`${i * 0.3}s`} />
            <animate attributeName="cy"
                     values={`${lead.y};${m.y};${lead.y}`}
                     dur={`${2.4 + (i % 3) * 0.5}s`}
                     repeatCount="indefinite"
                     begin={`${i * 0.3}s`} />
            <animate attributeName="opacity"
                     values="0;1;1;0"
                     dur={`${2.4 + (i % 3) * 0.5}s`}
                     repeatCount="indefinite"
                     begin={`${i * 0.3}s`} />
          </circle>
        </g>
      ))}

      {/* team member nodes */}
      {team.map((m, i) => (
        <g key={`node-${i}`} transform={`translate(${m.x}, ${m.y})`}>
          <circle r="6" fill={tone} stroke={accent} strokeWidth="0.6" />
          {/* simple person glyph */}
          <circle cx="0" cy="-1.5" r="1.6" fill={accent} opacity="0.85" />
          <path d="M-3 3.5 Q0 0 3 3.5" fill={accent} opacity="0.85" />
          {/* status dot */}
          <circle cx="4.5" cy="-4.5" r="1" fill="#34d399">
            <animate attributeName="opacity" values="1;0.4;1"
                     dur={`${1.8 + (i % 4) * 0.4}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}

      {/* lead node — bigger, highlighted */}
      <g transform={`translate(${lead.x}, ${lead.y})`}>
        {/* subtle glow ring */}
        <circle r="14" fill="none" stroke={accent} strokeWidth="0.4" opacity="0.4">
          <animate attributeName="r" values="11;15;11" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.5;0.1;0.5" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle r="9" fill={tone} stroke={accent} strokeWidth="1.2" />
        {/* lead glyph */}
        <circle cx="0" cy="-2.5" r="2.4" fill={accent} />
        <path d="M-4.5 5 Q0 0.5 4.5 5" fill={accent} />
        {/* small star above */}
        <polygon points="0,-9 1,-7 3,-7 1.5,-5.5 2,-3.5 0,-4.5 -2,-3.5 -1.5,-5.5 -3,-7 -1,-7"
                 fill={accent} opacity="0.95" />
      </g>

      {/* data labels: subtle sprint board lines bottom-right */}
      <g opacity="0.45" transform="translate(160, 82)">
        {[0,1,2].map(i => (
          <rect key={i} x="0" y={i * 4} width={14 - i*3} height="1.2" fill={accent} rx="0.3" />
        ))}
      </g>
    </g>
  );
}

function OfficeBuilding({ tone, accent }) {
  // Mid-rise office with a giant lit code-editor window — the 5th chapter's
  // "frontend engineer" energy. Random-ish lit windows + one big monitor.
  return (
    <g>
      {/* low-rise behind */}
      <rect x="0" y="48" width="22" height="42" fill={tone} opacity="0.7" />
      <rect x="22" y="38" width="20" height="52" fill={tone} opacity="0.85" />

      {/* main building (mid) */}
      <rect x="44" y="22" width="60" height="68" fill={tone} />
      {/* SiCepat orange stripe */}
      <rect x="44" y="22" width="60" height="2.5" fill={accent} opacity="0.9" />

      {/* window grid on main building */}
      {Array.from({ length: 9 }).map((_, r) =>
        Array.from({ length: 5 }).map((_, c) => {
          const lit = (r * 5 + c) % 3 !== 0;
          return (
            <rect key={`m${r}-${c}`} x={48 + c * 11} y={28 + r * 6.5}
                  width="7" height="3" fill={accent}
                  opacity={lit ? 0.55 : 0.18} />
          );
        })
      )}

      {/* ── Big "monitor" window — the engineer's screen ── */}
      <rect x="118" y="32" width="68" height="44" fill={tone} />
      <rect x="120" y="34" width="64" height="40" fill="#0a0e1f" opacity="0.95" />
      {/* mac-style traffic lights */}
      <circle cx="124" cy="37.5" r="0.9" fill="#f87171" />
      <circle cx="127" cy="37.5" r="0.9" fill="#fbbf24" />
      <circle cx="130" cy="37.5" r="0.9" fill="#34d399" />
      {/* sidebar */}
      <rect x="121" y="40" width="6" height="33" fill={accent} opacity="0.12" />
      {/* code lines — varying widths/colors to read as syntax */}
      {[
        { y: 41, w: 18, c: '#7dd3fc' }, // keyword (blue)
        { y: 41, x: 22, w: 12, c: '#fcd34d' }, // string
        { y: 44, w: 8,  c: '#a78bfa' }, // const
        { y: 44, x: 12, w: 10, c: '#fff' },
        { y: 44, x: 24, w: 14, c: '#fcd34d' },
        { y: 47, w: 6,  c: '#a78bfa' },
        { y: 47, x: 10, w: 22, c: '#7dd3fc' },
        { y: 50, w: 14, c: '#fff', opacity: 0.6 },
        { y: 50, x: 18, w: 20, c: '#fcd34d' },
        { y: 53, w: 10, c: '#7dd3fc' },
        { y: 53, x: 14, w: 8,  c: '#a78bfa' },
        { y: 53, x: 24, w: 16, c: '#fcd34d' },
        { y: 56, w: 22, c: '#fff', opacity: 0.55 },
        { y: 59, w: 12, c: '#a78bfa' },
        { y: 59, x: 16, w: 18, c: '#7dd3fc' },
        { y: 62, w: 8,  c: '#fcd34d' },
        { y: 62, x: 12, w: 26, c: '#fff', opacity: 0.5 },
        { y: 65, w: 14, c: '#a78bfa' },
        { y: 65, x: 18, w: 10, c: '#fcd34d' },
        { y: 68, w: 6,  c: '#7dd3fc' },
        { y: 68, x: 10, w: 30, c: '#fff', opacity: 0.55 },
      ].map((l, i) => (
        <rect key={i}
              x={130 + (l.x || 0)} y={l.y} width={l.w} height={1.4}
              fill={l.c} opacity={l.opacity ?? 0.9} rx="0.3" />
      ))}
      {/* blinking cursor */}
      <rect x="160" y="68" width="0.8" height="1.6" fill="#fff">
        <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
      </rect>
    </g>
  );
}

function Skyline({ tone, accent }) {
  // Dense Jakarta-ish night skyline — antennas, rooftop blinkers, windows.
  const buildings = [
    [0,   45, 22, 55, 'flat'],
    [22,  28, 20, 72, 'antenna'],
    [42,  38, 18, 62, 'flat'],
    [60,  18, 24, 82, 'spire'],
    [84,  32, 22, 68, 'flat'],
    [106, 10, 26, 90, 'antenna'],
    [132, 22, 24, 78, 'crown'],
    [156, 14, 22, 86, 'spire'],
    [178, 35, 22, 65, 'flat'],
  ];
  return (
    <g>
      {buildings.map((b, i) => {
        const [x, y, w, h, top] = b;
        return (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} fill={tone} />
            {top === 'antenna' && (
              <g>
                <rect x={x + w/2 - 0.4} y={y - 8} width="0.8" height="8" fill={tone} />
                <circle cx={x + w/2} cy={y - 8} r="0.8" fill="#ef4444">
                  <animate attributeName="opacity" values="1;0.2;1" dur="1.6s" repeatCount="indefinite" />
                </circle>
              </g>
            )}
            {top === 'spire' && (
              <polygon points={`${x},${y} ${x+w/2},${y-10} ${x+w},${y}`} fill={tone} />
            )}
            {top === 'crown' && (
              <g>
                <rect x={x + 2} y={y - 4} width={w - 4} height="4" fill={tone} />
                <rect x={x + w/2 - 0.4} y={y - 9} width="0.8" height="5" fill={tone} />
                <circle cx={x + w/2} cy={y - 9} r="0.8" fill="#ef4444">
                  <animate attributeName="opacity" values="1;0.2;1" dur="2s" repeatCount="indefinite" />
                </circle>
              </g>
            )}
          </g>
        );
      })}

      {/* Lit windows — deterministic-ish pattern, plenty of warm glow */}
      {buildings.flatMap((b, bi) => {
        const [x, y, w, h] = b;
        const cols = Math.max(2, Math.floor(w / 4));
        const rows = Math.max(3, Math.floor(h / 5));
        const cells = [];
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const seed = (bi * 37 + r * 7 + c * 13) % 11;
            if (seed < 5) continue; // unlit
            const warm = seed > 8;
            cells.push(
              <rect key={`${bi}-${r}-${c}`}
                    x={x + 1.5 + c * (w - 3) / cols}
                    y={y + 2 + r * (h - 3) / rows}
                    width={Math.max(1.4, (w - 3) / cols - 1)}
                    height={Math.max(1.4, (h - 3) / rows - 1.5)}
                    fill={warm ? '#fde68a' : accent}
                    opacity={warm ? 0.85 : 0.55} />
            );
          }
        }
        return cells;
      })}
    </g>
  );
}

// Graduation scene — university gate + giant graduation cap + diploma scroll.
function GraduationScene({ tone, accent }) {
  return (
    <g>
      {/* university gate / arched building */}
      <rect x="10" y="50" width="44" height="50" fill={tone} />
      <path d="M10 50 Q32 30 54 50" fill={tone} />
      {/* gate columns */}
      <rect x="14" y="58" width="4" height="42" fill={tone} opacity="0.6" />
      <rect x="46" y="58" width="4" height="42" fill={tone} opacity="0.6" />
      {/* arched doorway lit */}
      <path d="M22 100 L22 78 Q32 64 42 78 L42 100 Z" fill={accent} opacity="0.7" />
      {/* gate windows */}
      <rect x="16" y="62" width="3" height="3" fill={accent} opacity="0.65" />
      <rect x="45" y="62" width="3" height="3" fill={accent} opacity="0.65" />

      {/* small low-rise behind */}
      <rect x="58" y="70" width="30" height="30" fill={tone} opacity="0.78" />
      {[0,1,2,3].map(r => [0,1,2,3].map(c => (
        <rect key={`${r}-${c}`} x={61 + c * 6.5} y={73 + r * 6}
              width="3" height="3" fill={accent} opacity="0.5" />
      )))}

      {/* ── BIG graduation cap centerpiece ── */}
      <g transform="translate(110, 32)">
        {/* base of cap (the head fitting) */}
        <ellipse cx="0" cy="14" rx="11" ry="3" fill="#0f172a" />
        <rect x="-10" y="10" width="20" height="6" fill="#0f172a" />
        <ellipse cx="0" cy="10" rx="10" ry="2.5" fill="#1f2937" />
        {/* mortarboard top */}
        <polygon points="-22,2 0,-7 22,2 0,11" fill="#0a0e1f" stroke={accent} strokeWidth="0.6" />
        <polygon points="-22,2 0,11 0,11 -22,2" fill="#000" opacity="0.3" />
        {/* button on top */}
        <circle cx="0" cy="2" r="1.2" fill={accent} />
        {/* tassel */}
        <line x1="0" y1="2" x2="18" y2="6" stroke={accent} strokeWidth="0.5" />
        <line x1="18" y1="6" x2="18" y2="14" stroke={accent} strokeWidth="0.7" />
        {[0,1,2,3,4].map(i => (
          <line key={i} x1={17 + i * 0.5} y1="14" x2={17.5 + i * 0.5} y2="18"
                stroke={accent} strokeWidth="0.4" />
        ))}
        <circle cx="18" cy="14" r="1.4" fill={accent} />
      </g>

      {/* Diploma scroll */}
      <g transform="translate(140, 58)">
        <rect x="-2" y="0" width="20" height="14" rx="0.5" fill="#fef3c7" opacity="0.92" />
        <rect x="-3" y="-1" width="3" height="16" rx="0.5" fill="#dc2626" opacity="0.85" />
        <rect x="17" y="-1" width="3" height="16" rx="0.5" fill="#dc2626" opacity="0.85" />
        {[3,5,7,9,11].map((y, i) => (
          <rect key={i} x="1" y={y} width={i % 2 ? 13 : 9} height="0.8" fill="#78716c" opacity="0.7" />
        ))}
        {/* ribbon seal */}
        <circle cx="13" cy="11" r="1.6" fill="#dc2626" />
      </g>
    </g>
  );
}

function BackdropSVG({ kind, tone, accent }) {
  return (
    <svg className="bg-layer-svg" preserveAspectRatio="xMidYMax slice" viewBox="0 0 200 100">
      {kind === 'runway' && <ControlTower tone={tone} accent={accent} />}
      {kind === 'campus' && <CampusBuilding tone={tone} accent={accent} />}
      {kind === 'cockpit' && <Cockpit tone={tone} accent={accent} />}
      {kind === 'cafe' && <Cafe tone={tone} accent={accent} />}
      {kind === 'office' && <OfficeBuilding tone={tone} accent={accent} />}
      {kind === 'truck' && <LogisticsTruck tone={tone} accent={accent} />}
      {kind === 'skyline' && <Skyline tone={tone} accent={accent} />}
      {kind === 'orgnet' && <OrgNet tone={tone} accent={accent} />}
      {kind === 'graduation' && <GraduationScene tone={tone} accent={accent} />}
    </svg>
  );
}

// Ground stripe (with optional runway markings for first chapter, road for truck)
function Ground({ tone, accent, kind }) {
  return (
    <svg className="bg-ground" preserveAspectRatio="none" viewBox="0 0 200 20">
      <rect width="200" height="20" fill={tone} />
      {kind === 'runway' && (
        <g>
          {[0,1,2,3,4,5,6,7,8,9].map(i => (
            <rect key={i} x={i * 22 + 4} y="9" width="12" height="1.5" fill={accent} opacity="0.7" />
          ))}
        </g>
      )}
      {kind === 'truck' && (
        <g>
          {/* asphalt road with dashed lane markings — animated to feel like motion */}
          <rect width="200" height="20" fill="#1a1d2e" opacity="0.55" />
          {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => (
            <rect key={i} x={i * 18 + 2} y="9" width="10" height="1.6" fill={accent} opacity="0.85">
              <animate attributeName="x" values={`${i*18 - 18};${i*18 + 18}`}
                       dur="0.6s" repeatCount="indefinite" />
            </rect>
          ))}
        </g>
      )}
      {kind !== 'runway' && kind !== 'truck' && (
        <g opacity="0.3">
          {[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i => (
            <rect key={i} x={i * 17 + 5} y="3" width="2" height="1" fill={accent} />
          ))}
        </g>
      )}
    </svg>
  );
}

window.SKY = SKY;
window.Sky = Sky;
window.NightDecor = NightDecor;
window.Sun = Sun;
window.Clouds = Clouds;
window.FarMountains = FarMountains;
window.BackdropSVG = BackdropSVG;
window.Ground = Ground;
