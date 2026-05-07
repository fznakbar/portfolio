// character.jsx — The walker. Side-view silhouette with a 4-frame walk cycle.
// Outfit morphs based on era: pilot → student → pilot-jet → transition → engineer → lead.

function Character({ era, walking, scale = 1 }) {
  // Color palette per era for the silhouette + accents.
  const palette = {
    pilot:      { body: '#1c2541', skin: '#e8c39e', accent: '#d4af37', cap: '#0a1530' },
    student:    { body: '#2d3748', skin: '#e8c39e', accent: '#5b8def', cap: '#1a202c' },
    transition: { body: '#2a3142', skin: '#e8c39e', accent: '#f59e0b', cap: '#1a1f2e' },
    engineer:   { body: '#1f2937', skin: '#e8c39e', accent: '#10b981', cap: '#0f172a' },
    lead:       { body: '#0f172a', skin: '#e8c39e', accent: '#f97316', cap: '#000' },
  }[era] || { body: '#1c2541', skin: '#e8c39e', accent: '#d4af37', cap: '#0a1530' };

  return (
    <div className={`character ${walking ? 'walking' : 'idle'}`}
         style={{ transform: `scale(${scale})` }}>
      <svg viewBox="0 0 100 180" width="100" height="180">
        {/* shadow */}
        <ellipse cx="50" cy="174" rx="22" ry="3" fill="rgba(0,0,0,0.25)" />

        {/* back leg */}
        <g className="leg leg-back">
          <rect x="44" y="120" width="8" height="40" rx="3" fill={palette.body} />
          <rect x="42" y="155" width="14" height="6" rx="2" fill={palette.cap} />
        </g>

        {/* back arm */}
        <g className="arm arm-back">
          <rect x="34" y="78" width="7" height="34" rx="3" fill={palette.body} />
        </g>

        {/* torso */}
        <rect x="34" y="68" width="32" height="58" rx="6" fill={palette.body} />
        {/* era-specific accent on torso */}
        {era === 'pilot' && (
          <g>
            {/* pilot shirt placket + epaulettes */}
            <rect x="49" y="70" width="2" height="50" fill={palette.accent} opacity="0.55" />
            <rect x="36" y="72" width="6" height="3" fill={palette.accent} />
            <rect x="58" y="72" width="6" height="3" fill={palette.accent} />
            {/* tie */}
            <path d="M48 78 L52 78 L51 96 L49 96 Z" fill={palette.cap} />
          </g>
        )}
        {era === 'student' && (
          <g>
            {/* backpack strap */}
            <rect x="36" y="70" width="3" height="50" fill={palette.accent} opacity="0.7" />
            <rect x="61" y="70" width="3" height="50" fill={palette.accent} opacity="0.7" />
          </g>
        )}
        {era === 'transition' && (
          <g>
            {/* hoodie stripe */}
            <path d="M34 90 L66 90 L66 95 L34 95 Z" fill={palette.accent} opacity="0.6" />
            {/* hood */}
            <path d="M36 68 Q50 56 64 68 L62 72 L38 72 Z" fill={palette.cap} />
          </g>
        )}
        {era === 'engineer' && (
          <g>
            {/* tee logo */}
            <rect x="46" y="82" width="8" height="8" fill={palette.accent} opacity="0.85" />
          </g>
        )}
        {era === 'lead' && (
          <g>
            {/* blazer lapels */}
            <path d="M34 68 L42 90 L42 120 L34 120 Z" fill={palette.cap} opacity="0.6" />
            <path d="M66 68 L58 90 L58 120 L66 120 Z" fill={palette.cap} opacity="0.6" />
            <rect x="49" y="70" width="2" height="50" fill={palette.accent} opacity="0.5" />
          </g>
        )}

        {/* neck */}
        <rect x="46" y="62" width="8" height="10" fill={palette.skin} />

        {/* head */}
        <ellipse cx="50" cy="50" rx="14" ry="16" fill={palette.skin} />
        {/* hair */}
        <path d="M36 48 Q50 30 64 48 L64 42 Q50 30 36 42 Z" fill={palette.cap} />

        {/* era-specific headwear */}
        {era === 'pilot' && (
          <g>
            {/* pilot cap */}
            <path d="M34 40 Q50 26 66 40 L66 44 L34 44 Z" fill={palette.cap} />
            <rect x="32" y="42" width="36" height="4" fill={palette.cap} />
            <rect x="32" y="44" width="36" height="2" fill={palette.accent} opacity="0.7" />
            <path d="M30 46 L70 46 L72 50 L28 50 Z" fill={palette.cap} />
            {/* badge */}
            <circle cx="50" cy="40" r="2.2" fill={palette.accent} />
          </g>
        )}
        {era === 'student' && (
          <g>
            {/* glasses */}
            <circle cx="44" cy="50" r="3.5" fill="none" stroke={palette.cap} strokeWidth="1" />
            <circle cx="56" cy="50" r="3.5" fill="none" stroke={palette.cap} strokeWidth="1" />
            <line x1="47.5" y1="50" x2="52.5" y2="50" stroke={palette.cap} strokeWidth="1" />
          </g>
        )}
        {era === 'transition' && (
          <g>
            {/* hoodie up */}
            <path d="M30 50 Q50 28 70 50 L68 56 L32 56 Z" fill={palette.cap} />
          </g>
        )}
        {era === 'engineer' && (
          <g>
            {/* headphones */}
            <path d="M36 44 Q50 28 64 44" fill="none" stroke={palette.cap} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="36" cy="48" rx="3" ry="4" fill={palette.cap} />
            <ellipse cx="64" cy="48" rx="3" ry="4" fill={palette.cap} />
            <ellipse cx="64" cy="48" rx="1.2" ry="1.6" fill={palette.accent} />
          </g>
        )}
        {era === 'lead' && (
          <g>
            {/* glasses (sleek) */}
            <rect x="40" y="48" width="8" height="4" rx="1" fill="none" stroke={palette.cap} strokeWidth="1" />
            <rect x="52" y="48" width="8" height="4" rx="1" fill="none" stroke={palette.cap} strokeWidth="1" />
            <line x1="48" y1="50" x2="52" y2="50" stroke={palette.cap} strokeWidth="1" />
          </g>
        )}

        {/* front leg */}
        <g className="leg leg-front">
          <rect x="48" y="120" width="8" height="40" rx="3" fill={palette.body} />
          <rect x="46" y="155" width="14" height="6" rx="2" fill={palette.cap} />
        </g>

        {/* front arm */}
        <g className="arm arm-front">
          <rect x="59" y="78" width="7" height="34" rx="3" fill={palette.body} />
          {/* hand prop per era */}
          {era === 'pilot' && (
            // briefcase / flight bag
            <rect x="56" y="108" width="16" height="12" rx="1.5" fill={palette.cap} />
          )}
          {era === 'student' && (
            // book
            <rect x="56" y="108" width="14" height="10" rx="0.5" fill={palette.accent} />
          )}
          {era === 'engineer' && (
            // laptop
            <g>
              <rect x="54" y="106" width="18" height="11" rx="1" fill={palette.cap} />
              <rect x="56" y="108" width="14" height="7" fill={palette.accent} opacity="0.6" />
            </g>
          )}
          {era === 'lead' && (
            // coffee mug
            <g>
              <rect x="58" y="106" width="10" height="12" rx="1" fill={palette.cap} />
              <path d="M68 109 Q72 110 72 113 Q72 116 68 116" fill="none" stroke={palette.cap} strokeWidth="1.5" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}

window.Character = Character;
