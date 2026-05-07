// app.jsx — main React app for the career journey site

const { useState, useEffect, useRef, useCallback, useMemo } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "walkSpeed": 1,
  "autoPlay": false,
  "autoPlaySeconds": 8,
  "characterScale": 1,
  "showProgress": true,
  "soundOn": false
}/*EDITMODE-END*/;

// Tone palettes — every chapter is daytime, just with a different mood/atmosphere.
// No "career fading into night" feel: the sky stays alive throughout.
const TONE = {
  morning:      { far: '#b8d4e8', mid: '#5a8aa8', accent: '#f5d99a', ground: '#8a9a7a' }, // crisp morning
  noon:         { far: '#9ec4e0', mid: '#4a7aa0', accent: '#fff5c4', ground: '#7a9a6a' }, // bright daylight
  highaltitude: { far: '#b8d8ec', mid: '#3a6a90', accent: '#fff8d8', ground: '#a8c4d8' }, // above-cloud blue (cockpit)
  goldenhour:   { far: '#e8a878', mid: '#a85a48', accent: '#ffd989', ground: '#8a5a3a' }, // warm golden (achievement)
  cleanblue:    { far: '#a8cee8', mid: '#3a6a98', accent: '#ffeaa0', ground: '#6a8a78' }, // clean office sky
  sunrise:      { far: '#f0c098', mid: '#c8704a', accent: '#ffd078', ground: '#8a6a48' }, // forward-looking new dawn
};

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [idx, setIdx] = useState(0);
  const [outroVisible, setOutroVisible] = useState(false);
  // Transition state: when user advances forward, we play a cinematic for
  // ~half the TRANSITION_MS, then swap the chapter at the midpoint.
  const [transition, setTransition] = useState(null); // { fromIdx, toIdx } | null
  const total = CHAPTERS.length;
  const ch = CHAPTERS[idx];
  const tone = TONE[ch.timeOfDay];

  const goNext = useCallback(() => {
    if (transition) return;
    setIdx((i) => {
      if (i >= total - 1) {
        setOutroVisible(true);
        return i;
      }
      const next = i + 1;
      // Trigger cinematic
      setTransition({ fromIdx: i, toIdx: next });
      // Swap chapter at midpoint so the wipe hides the cut
      setTimeout(() => {
        setOutroVisible(false);
        setIdx(next);
      }, (TRANSITION_MS * 0.55) | 0);
      return i; // don't change yet
    });
  }, [total, transition]);

  const goPrev = useCallback(() => {
    if (transition) return;
    setOutroVisible(false);
    setIdx((i) => Math.max(0, i - 1));
  }, [transition]);

  const restart = useCallback(() => {
    setOutroVisible(false);
    setIdx(0);
  }, []);

  // Keyboard nav
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); goNext(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev]);

  // Wheel + swipe nav
  useEffect(() => {
    let lock = false;
    const armUnlock = () => { setTimeout(() => { lock = false; }, 650); };

    const onWheel = (e) => {
      if (lock) return;
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 12) return;
      lock = true;
      if (delta > 0) goNext(); else goPrev();
      armUnlock();
    };
    window.addEventListener('wheel', onWheel, { passive: true });

    let touchX = null, touchY = null;
    const onTS = (e) => {
      const t0 = e.touches[0];
      touchX = t0.clientX; touchY = t0.clientY;
    };
    const onTE = (e) => {
      if (touchX == null) return;
      const t0 = e.changedTouches[0];
      const dx = t0.clientX - touchX;
      const dy = t0.clientY - touchY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) goNext(); else goPrev();
      }
      touchX = touchY = null;
    };
    window.addEventListener('touchstart', onTS, { passive: true });
    window.addEventListener('touchend', onTE, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTS);
      window.removeEventListener('touchend', onTE);
    };
  }, [goNext, goPrev]);

  // Auto-play
  useEffect(() => {
    if (!t.autoPlay) return;
    if (outroVisible) return;
    const id = setTimeout(() => goNext(), t.autoPlaySeconds * 1000);
    return () => clearTimeout(id);
  }, [t.autoPlay, t.autoPlaySeconds, idx, outroVisible, goNext]);

  // Character is always walking — keeps the journey feeling alive.
  const walking = true;

  // All chapters are daytime — sun visible throughout, just different colors/positions.
  const showSun = ['morning', 'noon', 'highaltitude', 'cleanblue'].includes(ch.timeOfDay);
  const showSunset = ['goldenhour', 'sunrise'].includes(ch.timeOfDay);
  const showNight = false;

  // Parallax: each chapter has its own self-contained backdrop, so we
  // animate a brief slide-in from the right on chapter change rather than
  // accumulating offset (which would push later chapters off-screen).
  const [enterOffset, setEnterOffset] = useState(0);
  useEffect(() => {
    setEnterOffset(40); // start off-screen right
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setEnterOffset(0));
    });
    return () => cancelAnimationFrame(id);
  }, [idx]);
  const farOffset = enterOffset * 0.4;
  const midOffset = enterOffset;

  return (
    <div className="stage">
      {/* Sky */}
      <Sky stops={SKY[ch.timeOfDay]} key={ch.timeOfDay /* re-render so gradient swaps */} />

      {/* Decor — sun, night sky, etc. */}
      <Sun visible={showSun} color={ch.timeOfDay === 'noon' ? '#fffbe0' : ch.timeOfDay === 'highaltitude' ? '#fff8d8' : '#ffd58a'} />
      <Sun visible={showSunset} color={ch.timeOfDay === 'goldenhour' ? '#ffd078' : '#ffb070'} />
      <NightDecor visible={showNight} />

      {/* Cloud band (lighter at day, dim at night) */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, opacity: 0.75,
                    transition: 'opacity 1s ease' }}>
        <Clouds tone={ch.timeOfDay === 'goldenhour' || ch.timeOfDay === 'sunrise' ? '#ffe2c0' : '#ffffff'}
                opacity={ch.timeOfDay === 'noon' || ch.timeOfDay === 'highaltitude' ? 0.85 : 0.6} />
      </div>

      {/* Far parallax */}
      <div className="bg-far"
           style={{ transform: `translateX(${farOffset}%)`, transition: 'transform 1.1s cubic-bezier(.5,.05,.2,1)' }}>
        <FarMountains tone={tone.far} />
      </div>

      {/* Mid parallax — landmark per chapter */}
      <div className="bg-mid"
           style={{ transform: `translateX(${midOffset}%)`, transition: 'transform 1.2s cubic-bezier(.5,.05,.2,1)' }}>
        <BackdropSVG kind={ch.backdrop} tone={tone.mid} accent={tone.accent} />
      </div>

      {/* Ground */}
      <Ground tone={tone.ground} accent={tone.accent} kind={ch.backdrop} />

      {/* Character */}
      <Character era={ch.era} walking={walking} scale={t.characterScale} />

      {/* Brand */}
      <div className="brand">
        <div className="name">Fauzan Akbar</div>
        <div className="role">Career Journey · 2012 — 2025</div>
      </div>

      {/* Progress */}
      {t.showProgress && (
        <div className="progress" aria-label="progress">
          <span className="label">{String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
          <div className="dots">
            {CHAPTERS.map((_, i) => (
              <div key={i} className={'dot ' + (i === idx ? 'active' : i < idx ? 'past' : '')}
                   onClick={() => { if (transition) return; setOutroVisible(false); setIdx(i); }}
                   style={{ cursor: 'pointer' }} />
            ))}
          </div>
        </div>
      )}

      {/* Info panel */}
      {!outroVisible && (
        <div className="panel-wrap" key={ch.id} data-screen-label={`${String(idx+1).padStart(2,'0')} ${ch.title}`}>
          <div className="panel panel-enter">
            <div className="year">{ch.year} · {ch.location}</div>
            <h2>{ch.title}</h2>
            <div className="role">{ch.role}</div>
            <div className="summary">{ch.summary}</div>

            <div className="section-label">Highlights</div>
            <ul>
              {ch.achievements.map((a, i) => <li key={i}>{a}</li>)}
            </ul>

            <div className="section-label">Skills</div>
            <div className="skills">
              {ch.skills.map((s) => <span key={s} className="skill-chip">{s}</span>)}
            </div>
          </div>
        </div>
      )}

      {/* Nav buttons */}
      <button className="nav-btn prev" onClick={goPrev} disabled={idx === 0 && !outroVisible}
              aria-label="Previous chapter">‹</button>
      <button className="nav-btn next" onClick={goNext} disabled={outroVisible}
              aria-label="Next chapter">›</button>
      <div className="nav-hint">↔ scroll · swipe · arrows · click ›</div>

      {/* Cinematic transition overlay */}
      {transition && (
        <TransitionLayer fromIdx={transition.fromIdx} toIdx={transition.toIdx}
                         onDone={() => setTransition(null)} />
      )}

      {/* Outro */}
      <div className={'outro ' + (outroVisible ? 'visible' : '')}>
        <div className="outro-card">
          <h3>Thanks for walking with me.</h3>
          <p>From the cockpit to the codebase — and still moving forward.<br/>Let's connect.</p>
          <a href="https://www.linkedin.com/in/fznakbar/" target="_blank" rel="noopener noreferrer">LinkedIn →</a>
          <button className="restart" onClick={restart}>Restart journey</button>
        </div>
      </div>

      {/* Tweaks */}
      <TweaksPanel title="Tweaks">
        <TweakSection label="Playback" />
        <TweakToggle label="Auto-play" value={t.autoPlay}
                     onChange={(v) => setTweak('autoPlay', v)} />
        <TweakSlider label="Auto-play seconds" value={t.autoPlaySeconds}
                     min={4} max={20} step={1} unit="s"
                     onChange={(v) => setTweak('autoPlaySeconds', v)} />
        <TweakSection label="Character" />
        <TweakSlider label="Walk speed" value={t.walkSpeed}
                     min={0.5} max={2} step={0.1} unit="x"
                     onChange={(v) => setTweak('walkSpeed', v)} />
        <TweakSlider label="Size" value={t.characterScale}
                     min={0.6} max={1.6} step={0.1} unit="x"
                     onChange={(v) => setTweak('characterScale', v)} />
        <TweakSection label="UI" />
        <TweakToggle label="Show progress" value={t.showProgress}
                     onChange={(v) => setTweak('showProgress', v)} />
        <TweakSection label="Jump to chapter" />
        <TweakSelect label="Chapter"
                     value={String(idx)}
                     options={CHAPTERS.map((c, i) => ({ value: String(i), label: `${i+1}. ${c.title}` }))}
                     onChange={(v) => { setOutroVisible(false); setIdx(Number(v)); }} />
        <TweakButton label="Restart journey" onClick={restart} secondary />
      </TweaksPanel>

      {/* Apply walk speed via CSS variable on the character */}
      <style>{`
        .character.walking { animation-duration: ${0.55 / t.walkSpeed}s !important; }
        .character.walking .leg-front,
        .character.walking .leg-back,
        .character.walking .arm-front,
        .character.walking .arm-back {
          animation-duration: ${0.55 / t.walkSpeed}s !important;
        }
      `}</style>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
