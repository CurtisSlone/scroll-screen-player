import {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {animate} from 'animejs';
import {PRESENTATIONS, bySlug} from './presentations';
import {buildTimeline} from './lib/timeline';
import {useReducedMotion} from './lib/animation';
import {ACCENT_VAR, type NativePresentation, type Presentation} from './presentations/types';

// Beat-to-beat entrance transitions: lead with a cube roll, then vary.
const STAGE_TRANSITIONS = [
  {opacity: [0, 1], rotateY: [-90, 0]}, // cube roll in from the left
  {opacity: [0, 1], rotateX: [90, 0]}, // cube roll up
  {opacity: [0, 1], rotateY: [90, 0]}, // cube roll in from the right
  {opacity: [0, 1], translateX: [140, 0]}, // slide
  {opacity: [0, 1], scale: [0.9, 1]}, // zoom
  {opacity: [0, 1], rotateX: [-90, 0]}, // cube roll down
];

/**
 * Scroll-paced scene player. Scroll = move between beats. Within a beat: a
 * media-backed scene plays its video segment then holds; a native scene animates
 * (on enter, and on Space via `step`). Pick with ?p=<slug>.
 */
export function App() {
  const params = new URLSearchParams(window.location.search);

  // Opt-in still capture: ?capture=<slug>&beat=N renders one held beat, no chrome.
  // Driven by scripts/capture.mjs. Native presentations only.
  const captureSlug = params.get('capture');
  if (captureSlug) {
    const cp = bySlug(captureSlug);
    if (cp && cp.kind === 'native') return <CaptureViewer presentation={cp} />;
  }

  const slug = params.get('p');
  const presentation = slug ? bySlug(slug) : PRESENTATIONS.length === 1 ? PRESENTATIONS[0] : undefined;

  if (PRESENTATIONS.length === 0) return <Onboarding />;
  if (!presentation) return <Picker />;
  return presentation.kind === 'native' ? (
    <NativeViewer presentation={presentation} />
  ) : (
    <MediaViewer presentation={presentation} />
  );
}

/** Shared: scroll sections that report which beat is centered, + the fixed chrome. */
function useActiveSection(count: number) {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio >= 0.6) {
            const i = Number((e.target as HTMLElement).dataset.index);
            if (!Number.isNaN(i)) setActive(i);
          }
        }
      },
      {threshold: [0.6]},
    );
    sectionRefs.current.forEach((s) => s && io.observe(s));
    return () => io.disconnect();
  }, [count]);
  return {sectionRefs, active, setActive};
}

function Chrome({
  label,
  accent,
  index,
  total,
  sceneTags,
  sectionRefs,
}: {
  label: string;
  accent: string;
  index: number;
  total: number;
  sceneTags: {n: string; label: string; accent: string}[];
  sectionRefs: React.RefObject<(HTMLElement | null)[]>;
}) {
  const progress = ((index + 1) / total) * 100;
  return (
    <>
      <div className="topbar">
        <i style={{width: `${progress}%`}} />
      </div>
      <div className="hud" style={{['--accent' as string]: accent}}>
        <span className="hud__label">{label}</span>
      </div>
      <div className="sections">
        {sceneTags.map((s, i) => (
          <section
            key={`${s.n}-${i}`}
            data-index={i}
            ref={(el) => {
              sectionRefs.current[i] = el;
            }}
            className="section"
          >
            <span className="tag" style={{['--accent' as string]: s.accent}}>
              <b>{s.n}</b> {s.label}
            </span>
          </section>
        ))}
      </div>
    </>
  );
}

// ── Native viewer: React/CSS scenes; scroll = beat, Space = step within a beat ──
function NativeViewer({presentation}: {presentation: NativePresentation}) {
  const count = presentation.scenes.length;
  const {sectionRefs, active} = useActiveSection(count);

  // Space / arrows / Enter advance between beats. Scrolling still works too.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const fwd =
        e.key === ' ' || e.code === 'Space' || e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'Enter';
      const back = e.key === 'ArrowUp' || e.key === 'ArrowLeft';
      if (!fwd && !back) return;
      e.preventDefault();
      const next = back ? Math.max(0, active - 1) : Math.min(count - 1, active + 1);
      sectionRefs.current[next]?.scrollIntoView({behavior: 'smooth', block: 'center'});
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, count, sectionRefs]);

  const scene = presentation.scenes[active];
  const Comp = scene.Component;
  const tags = presentation.scenes.map((s) => ({n: s.n, label: s.label, accent: ACCENT_VAR[s.accent ?? 'accent']}));

  // Roll the new beat in (cube roll, then other transitions). Before paint, so no flash.
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (reduced) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      return;
    }
    const v = STAGE_TRANSITIONS[active % STAGE_TRANSITIONS.length];
    animate(el, {...v, duration: 660, ease: 'outCubic'});
  }, [active, reduced]);

  return (
    <div className="app">
      <div className="stage stage--native" key={active}>
        <div className="stage__inner" ref={stageRef}>
          {scene.title && <h2 className="scene-title">{scene.title}</h2>}
          <Comp active step={0} />
        </div>
      </div>
      <Chrome
        label={scene.label}
        accent={ACCENT_VAR[scene.accent ?? 'accent']}
        index={active}
        total={count}
        sceneTags={tags}
        sectionRefs={sectionRefs}
      />
    </div>
  );
}

// ── Capture viewer: one held beat, no chrome, for an opt-in still export ────────
// The export script (scripts/capture.mjs) emulates reduced motion (so on-enter
// animations settle to their final frame deterministically) and passes a high step
// (so step-gated content is fully revealed), then screenshots each beat at 2x.
function CaptureViewer({presentation}: {presentation: NativePresentation}) {
  const params = new URLSearchParams(window.location.search);
  const count = presentation.scenes.length;
  const beat = Math.max(0, Math.min(count - 1, Number(params.get('beat') ?? '0')));
  const step = Number(params.get('step') ?? '99'); // reveal step-gated content fully
  // Let the export script discover how many beats to screenshot.
  (window as unknown as {__sspBeatCount?: number}).__sspBeatCount = count;
  const scene = presentation.scenes[beat];
  const Comp = scene.Component;
  return (
    <div className="app capture">
      <div className="stage stage--native">
        <div className="stage__inner">
          {scene.title && <h2 className="scene-title">{scene.title}</h2>}
          <Comp active step={step} />
        </div>
      </div>
    </div>
  );
}

// ── Media viewer: plays a finished video scroll-paced (seek + hold) ─────────────
function MediaViewer({presentation}: {presentation: Presentation}) {
  const scenes = useMemo(() => buildTimeline(presentation), [presentation]);
  const {sectionRefs, active, setActive} = useActiveSection(scenes.length);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playUntil = useRef<number>(Infinity);
  const [mediaDuration, setMediaDuration] = useState(Infinity);

  const endOf = (i: number) => (i + 1 < scenes.length ? scenes[i + 1].start : mediaDuration);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    setActive((i) => i); // no-op to keep setActive referenced
    playUntil.current = endOf(active);
    v.currentTime = scenes[active].start + 0.001;
    void v.play().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, mediaDuration]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => {
      if (v.currentTime >= playUntil.current - 0.04) {
        v.pause();
        v.currentTime = Math.max(0, playUntil.current - 0.05);
      }
    };
    v.addEventListener('timeupdate', onTime);
    return () => v.removeEventListener('timeupdate', onTime);
  }, []);

  const scene = scenes[active];
  const tags = scenes.map((s) => ({n: s.n, label: s.label, accent: s.accent}));

  return (
    <div className="app">
      <video
        ref={videoRef}
        className="stage"
        src={`${import.meta.env.BASE_URL}${presentation.media}`}
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={(e) => setMediaDuration(e.currentTarget.duration || Infinity)}
      />
      <Chrome
        label={scene.label}
        accent={scene.accent}
        index={active}
        total={scenes.length}
        sceneTags={tags}
        sectionRefs={sectionRefs}
      />
    </div>
  );
}

function Onboarding() {
  return (
    <div className="card">
      <div className="card__eyebrow">SCROLL-SCENE PLAYER</div>
      <h1>No presentations yet</h1>
      <p>Add one, then reload:</p>
      <ol>
        <li>Native deck: <code>src/presentations/&lt;slug&gt;.tsx</code> (React scenes), or</li>
        <li>Media deck: drop <code>app/public/&lt;slug&gt;.mp4</code> + <code>&lt;slug&gt;.ts</code></li>
        <li>Register it in <code>src/presentations/index.ts</code></li>
      </ol>
      <p className="card__muted">See ../workflows/build-a-presentation.md</p>
    </div>
  );
}

function Picker() {
  return (
    <div className="card">
      <div className="card__eyebrow">SCROLL-SCENE PLAYER</div>
      <h1>Pick a presentation</h1>
      <ul className="picker">
        {PRESENTATIONS.map((p) => (
          <li key={p.slug}>
            <a href={`?p=${p.slug}`}>{p.title}</a>
            <span>{p.kind === 'native' ? 'native' : 'media'} · {p.slug}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
