// transitions.jsx — Chapter-to-chapter cinematic overlays.
// Renders a fullscreen <TransitionLayer> during the 1.2s window when the
// chapter index changes. Each transition pairs a departing motif (driven by
// the OLD chapter) with an arrival motif (driven by the NEW chapter).
//
// Phases (managed by the parent App):
//   - idle:     no overlay, normal scene
//   - playing:  overlay rendered, ~1200ms of animation, then idle
//
// Direction matters: forward (idx grows) plays cinematics; backward just snaps.

const TRANSITION_MS = 2200;

// A diagonal sweep wipe that briefly veils the screen — so the underlying
// chapter swap (which happens at the midpoint) isn't a hard cut.
function SweepWipe({ tone = '#0a0e1f' }) {
  return (
    <div className="cine-sweep" style={{ background: tone }}>
      <div className="cine-sweep-inner" />
    </div>
  );
}

// Cessna lifts off — used for ch1 → ch2 (pilot training takes off into school)
function CessnaLiftoff() {
  return (
    <svg className="cine-svg" viewBox="0 0 200 100" preserveAspectRatio="xMidYMid slice">
      <g className="cine-cessna">
        <ellipse cx="0" cy="0" rx="18" ry="3.4" fill="#1a1d2e" />
        <polygon points="14,0 22,-6 24,0 22,2" fill="#1a1d2e" />
        <rect x="-9" y="-5" width="18" height="1.6" fill="#1a1d2e" />
        <path d="M-6 -2 Q-3 -5 4 -5 Q6 -5 7 -2 Z" fill="#7dd3fc" opacity="0.8" />
        <rect x="-21" y="-1.6" width="4" height="3.2" rx="1" fill="#1a1d2e" />
        {/* spinning prop */}
        <ellipse cx="-22" cy="0" rx="0.8" ry="5" fill="#fbbf24" opacity="0.4">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360"
                            dur="0.08s" repeatCount="indefinite" />
        </ellipse>
      </g>
    </svg>
  );
}

// 737 streaks across at altitude — used for ch2 → ch3 (school → cockpit job)
function JetStreak() {
  return (
    <svg className="cine-svg" viewBox="0 0 200 100" preserveAspectRatio="xMidYMid slice">
      <g className="cine-jet">
        {/* contrail */}
        <rect x="-200" y="-1" width="200" height="2" fill="#fff" opacity="0.7" rx="1" />
        <rect x="-180" y="-2" width="160" height="0.8" fill="#fff" opacity="0.5" />
        {/* small 737 silhouette */}
        <path d="M0 0 Q-3 -1.4 -8 -1 L-2 -1 L4 -2 L8 -1 L4 0 L8 1 L4 2 L-2 1 L-8 1 Q-3 1.4 0 0 Z"
              fill="#1a1d2e" />
        <polygon points="2,-1 5,-3 6,-1" fill="#1a1d2e" />
      </g>
    </svg>
  );
}

// 737 lands & cafe boots up — used for ch3 → ch4 (job loss → bootcamp)
function JetLanding() {
  return (
    <svg className="cine-svg" viewBox="0 0 200 100" preserveAspectRatio="xMidYMid slice">
      <g className="cine-land">
        <path d="M0 0 Q-4 -2 -12 -1.5 L-3 -1.5 L6 -3 L12 -1.5 L6 0 L12 1.5 L6 3 L-3 1.5 L-12 1.5 Q-4 2 0 0 Z"
              fill="#1a1d2e" />
        <polygon points="3,-1.5 7,-5 9,-1.5" fill="#1a1d2e" />
      </g>
    </svg>
  );
}

// Monitor power-on — used for ch4 → ch5 (cafe → engineer at SiCepat)
function MonitorBoot() {
  return (
    <div className="cine-monitor-wrap">
      <div className="cine-monitor">
        <div className="cine-monitor-screen">
          <div className="cine-boot-line">> initializing dashboard</div>
          <div className="cine-boot-line">> loading SiCepat//ops…</div>
          <div className="cine-boot-line cine-ok">✓ ready</div>
        </div>
      </div>
    </div>
  );
}

// Truck drives off — used for ch5 → ch6 (engineer → lead)
function TruckOff() {
  return (
    <svg className="cine-svg" viewBox="0 0 200 100" preserveAspectRatio="xMidYMax slice">
      <g className="cine-truck">
        <rect x="-30" y="-13" width="44" height="26" rx="1" fill="#3a6a98" />
        <rect x="-30" y="-7" width="44" height="3" fill="#ffd078" />
        <rect x="14" y="-7" width="16" height="20" rx="1" fill="#3a6a98" />
        <path d="M16 -3 L26 -3 L29 6 L16 6 Z" fill="#ffd078" opacity="0.7" />
        {/* wheels */}
        {[-22, -8, 6, 22].map((cx, i) => (
          <g key={i} transform={`translate(${cx}, 14)`}>
            <circle r="3.6" fill="#0a0e1f" />
            <circle r="1.4" fill="#ffd078" />
            <line x1="-2.4" y1="0" x2="2.4" y2="0" stroke="#ffd078" strokeWidth="0.6">
              <animateTransform attributeName="transform" type="rotate"
                                from="0" to="360" dur="0.18s" repeatCount="indefinite" />
            </line>
          </g>
        ))}
      </g>
    </svg>
  );
}

// Nodes coalesce into a cap — used for ch6 → ch7 (lead → graduation)
function NodesToCap() {
  const nodes = [
    { x: 30, y: 70 }, { x: 60, y: 30 }, { x: 90, y: 75 },
    { x: 120, y: 25 }, { x: 150, y: 65 }, { x: 170, y: 35 },
  ];
  return (
    <svg className="cine-svg" viewBox="0 0 200 100" preserveAspectRatio="xMidYMid slice">
      <g className="cine-converge">
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r="3.5" fill="#ffd078">
            <animate attributeName="cx" from={n.x} to="100" dur="1.6s" begin={`${i*0.08}s`} fill="freeze" />
            <animate attributeName="cy" from={n.y} to="40" dur="1.6s" begin={`${i*0.08}s`} fill="freeze" />
            <animate attributeName="r" from="3.5" to="0.5" dur="1.6s" begin={`${i*0.08}s`} fill="freeze" />
          </circle>
        ))}
        {/* graduation cap fades in at center */}
        <g className="cine-cap" transform="translate(100, 40)">
          <polygon points="-14,2 0,-5 14,2 0,9" fill="#0a0e1f" stroke="#ffd078" strokeWidth="0.5" />
          <circle cx="0" cy="2" r="1" fill="#ffd078" />
          <line x1="0" y1="2" x2="11" y2="6" stroke="#ffd078" strokeWidth="0.5" />
          <circle cx="11" cy="9" r="1" fill="#ffd078" />
        </g>
      </g>
    </svg>
  );
}

// Map (fromIdx → toIdx) → motif component(s).
function getTransitionContent(fromIdx, toIdx) {
  // Forward only — going back skips cinematics
  if (toIdx <= fromIdx) return null;
  const key = `${fromIdx}-${toIdx}`;
  switch (key) {
    case '0-1': return <CessnaLiftoff />;
    case '1-2': return <JetStreak />;
    case '2-3': return <JetLanding />;
    case '3-4': return <MonitorBoot />;
    case '4-5': return <TruckOff />;
    case '5-6': return <NodesToCap />;
    default:    return <SweepWipe />;
  }
}

function TransitionLayer({ fromIdx, toIdx, onDone }) {
  React.useEffect(() => {
    const id = setTimeout(() => onDone && onDone(), TRANSITION_MS);
    return () => clearTimeout(id);
  }, [fromIdx, toIdx, onDone]);

  const content = getTransitionContent(fromIdx, toIdx);
  if (!content) return null;
  return (
    <div className="cine-layer">
      {content}
    </div>
  );
}

window.TransitionLayer = TransitionLayer;
window.TRANSITION_MS = TRANSITION_MS;
