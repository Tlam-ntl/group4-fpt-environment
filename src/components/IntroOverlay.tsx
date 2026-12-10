import { useEffect, useRef, useState } from 'react';
import { RESEARCH_TOPIC } from '../data/researchData';
import { clampNumber, computeIntroMotion, easeOutCubic } from '../utils/researchLogic';

interface IntroOverlayProps {
  onOpenComplete: () => void;
}

type IntroState = 'closed' | 'zipping' | 'auto_zipping' | 'opening' | 'open';

interface TearParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  color: string;
}

const ZIP_COMPLETE_THRESHOLD = 0.88;
const AUTO_ZIP_MS = 720;
const OPEN_MS = 2000;

function paintArchivalFibers(canvas: HTMLCanvasElement | null, seedOffset: number) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = 720;
  const height = 420;
  canvas.width = width;
  canvas.height = height;

  let seed = 2026 + seedOffset * 131;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Dry matte paper tooth grain so the surface reads as tactile paperboard, not plastic
  const img = ctx.createImageData(width, height);
  const data = img.data;
  for (let i = 0; i < data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const delta = (seed % 19) - 9;
    data[i] = clampNumber(0, 255, 203 + delta);
    data[i + 1] = clampNumber(0, 255, 182 + delta);
    data[i + 2] = clampNumber(0, 255, 156 + Math.round(delta * 0.9));
    data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);

  // Subtle natural lignin & recycled carton specks
  for (let i = 0; i < 950; i += 1) {
    const x = rand() * width;
    const y = rand() * height;
    const r = 0.45 + rand() * 1.15;
    ctx.fillStyle =
      rand() > 0.25 ? 'rgba(68, 46, 24, 0.16)' : 'rgba(246, 236, 220, 0.22)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Multi-angle matte cellulose pulp strands
  for (let i = 0; i < 460; i += 1) {
    const x = rand() * width;
    const y = rand() * height;
    const len = 2.5 + rand() * 11;
    const angle = rand() * Math.PI;
    const roll = rand();
    ctx.strokeStyle =
      roll > 0.45
        ? 'rgba(78, 52, 26, 0.12)'
        : 'rgba(245, 234, 218, 0.18)';
    ctx.lineWidth = 0.5 + rand() * 0.55;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    ctx.stroke();
  }
}

export function IntroOverlay({ onOpenComplete }: IntroOverlayProps) {
  const [introState, setIntroState] = useState<IntroState>('closed');
  const [isEnteringTitle, setIsEnteringTitle] = useState(true);
  const [isNudged, setIsNudged] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const seamTrackRef = useRef<HTMLDivElement | null>(null);
  const pullTabRef = useRef<HTMLButtonElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fibersTopRef = useRef<HTMLCanvasElement | null>(null);
  const fibersBottomRef = useRef<HTMLCanvasElement | null>(null);
  const onOpenCompleteRef = useRef(onOpenComplete);
  onOpenCompleteRef.current = onOpenComplete;

  useEffect(() => {
    const overlay = overlayRef.current;
    const seamTrack = seamTrackRef.current;
    const pullTab = pullTabRef.current;
    const cursorEl = cursorRef.current;
    const particleCanvas = particleCanvasRef.current;
    if (!overlay || !seamTrack || !pullTab || !particleCanvas) return;

    const pCtx = particleCanvas.getContext('2d');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hasFinePointer =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !reducedMotionQuery.matches;

    let state: IntroState = 'closed';
    let zipTarget = 0;
    let zipCurrent = 0;
    let animFrom = 0;
    let animTo = 0;
    let animDuration = OPEN_MS;
    let animStart = 0;
    let lastFrameTime = 0;
    let rafId = 0;

    let activePointerId: number | null = null;
    let startX = 0;
    let baseZip = 0;
    let grabbedTab = false;
    let maxDragTravel = 0;
    let lastSoundStep = 0;
    let audioCtx: AudioContext | null = null;

    let cursorTargetX = 0;
    let cursorTargetY = 0;
    let cursorCurrentX = 0;
    let cursorCurrentY = 0;
    let cursorVisible = false;

    const particles: TearParticle[] = [];
    let lastParticleZip = 0;

    const setPhase = (next: IntroState) => {
      state = next;
      setIntroState(next);
    };

    const applyMotion = (z: number, o: number) => {
      zipCurrent = clampNumber(0, 1, z);
      const motion = computeIntroMotion(zipCurrent, o);
      overlay.style.setProperty('--zip', motion.zip.toFixed(5));
      overlay.style.setProperty('--tear', motion.tear.toFixed(5));
      overlay.style.setProperty('--open', motion.open.toFixed(5));
      overlay.style.setProperty('--title-scale', motion.titleScale.toFixed(5));
    };

    const updateTrackSpan = () => {
      const span = Math.max(120, seamTrack.clientWidth - pullTab.offsetWidth);
      overlay.style.setProperty('--track-span', `${span}px`);
    };

    const resizeParticleCanvas = () => {
      particleCanvas.width = window.innerWidth;
      particleCanvas.height = window.innerHeight;
      updateTrackSpan();
    };

    const playPerforationTick = (pitchBoost = 0) => {
      if (reducedMotionQuery.matches) return;
      try {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtor) return;
        if (!audioCtx || audioCtx.state === 'closed') {
          audioCtx = new AudioCtor();
        }
        if (audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        const duration = 0.022;
        const len = Math.floor(audioCtx.sampleRate * duration);
        const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < len; i += 1) {
          ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2) * 0.25;
        }
        const src = audioCtx.createBufferSource();
        src.buffer = buf;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1750 + pitchBoost * 500;
        filter.Q.value = 2.0;

        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.32, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        src.start();
      } catch {
        // Ignore blocked WebAudio autoplay
      }
    };

    const maybePlayZipSound = (nextZip: number) => {
      const step = Math.floor(nextZip / 0.036);
      if (step > lastSoundStep) {
        lastSoundStep = step;
        playPerforationTick(nextZip);
      }
    };

    const spawnPaperFlecks = (zipVal: number, count = 2) => {
      if (reducedMotionQuery.matches) return;
      const rect = seamTrack.getBoundingClientRect();
      const px = rect.left + zipVal * rect.width;
      const py = rect.top + rect.height * 0.5;
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: px + (Math.random() - 0.5) * 10,
          y: py + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.65) * 2.1,
          vy: (Math.random() - 0.85) * 2.4,
          size: 2 + Math.random() * 3,
          life: 1,
          color: Math.random() > 0.3 ? '#DEC5A1' : Math.random() > 0.4 ? '#B59164' : '#5E4022',
        });
      }
    };

    const stepParticles = (dtScale: number) => {
      if (!pCtx) return;
      pCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx * dtScale;
        p.y += p.vy * dtScale;
        p.vy += 0.11 * dtScale;
        p.life -= 0.03 * dtScale;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        pCtx.globalAlpha = p.life * 0.82;
        pCtx.fillStyle = p.color;
        pCtx.fillRect(p.x, p.y, p.size, p.size * 0.65);
      }
      pCtx.globalAlpha = 1;
    };

    const startSlowOpen = () => {
      if (reducedMotionQuery.matches) {
        zipTarget = 1;
        applyMotion(1, 1);
        setPhase('open');
        onOpenCompleteRef.current();
        return;
      }
      setPhase('opening');
      animFrom = 0;
      animTo = 1;
      animDuration = OPEN_MS;
      animStart = performance.now();
      ensureRaf();
    };

    const startAutoZipAndOpen = () => {
      if (state === 'open' || state === 'opening' || state === 'auto_zipping') return;
      setIsEnteringTitle(false);

      if (reducedMotionQuery.matches) {
        zipTarget = 1;
        applyMotion(1, 1);
        setPhase('open');
        onOpenCompleteRef.current();
        return;
      }

      if (zipTarget >= ZIP_COMPLETE_THRESHOLD) {
        zipTarget = 1;
        startSlowOpen();
        return;
      }

      setPhase('auto_zipping');
      animFrom = zipCurrent;
      animTo = 1;
      animDuration = Math.max(240, AUTO_ZIP_MS * (1 - zipCurrent));
      animStart = performance.now();
      ensureRaf();
    };

    const tick = (now: number) => {
      rafId = 0;
      const dtMs = lastFrameTime ? Math.min(40, now - lastFrameTime) : 16.67;
      lastFrameTime = now;
      const dtSec = dtMs / 1000;
      const dtScale = dtMs / 16.67;
      let keepRunning = false;

      if (hasFinePointer && cursorVisible && cursorEl) {
        const cLerp = 1 - Math.exp(-dtSec * 24);
        const dxC = cursorTargetX - cursorCurrentX;
        const dyC = cursorTargetY - cursorCurrentY;
        if (Math.abs(dxC) > 0.15 || Math.abs(dyC) > 0.15) {
          cursorCurrentX += dxC * cLerp;
          cursorCurrentY += dyC * cLerp;
          cursorEl.style.transform = `translate3d(${cursorCurrentX.toFixed(1)}px, ${cursorCurrentY.toFixed(1)}px, 0)`;
          keepRunning = true;
        } else {
          cursorCurrentX = cursorTargetX;
          cursorCurrentY = cursorTargetY;
          cursorEl.style.transform = `translate3d(${cursorCurrentX.toFixed(1)}px, ${cursorCurrentY.toFixed(1)}px, 0)`;
        }
      }

      if (
        state === 'zipping' ||
        (state === 'closed' && Math.abs(zipTarget - zipCurrent) > 0.0005)
      ) {
        const zLerp = 1 - Math.exp(-dtSec * 26);
        const nextZ =
          Math.abs(zipTarget - zipCurrent) < 0.0008
            ? zipTarget
            : zipCurrent + (zipTarget - zipCurrent) * zLerp;

        if (nextZ > zipCurrent) {
          maybePlayZipSound(nextZ);
          if (nextZ - lastParticleZip > 0.022) {
            lastParticleZip = nextZ;
            spawnPaperFlecks(nextZ, 2);
          }
        }
        applyMotion(nextZ, 0);
        if (Math.abs(zipTarget - zipCurrent) > 0.0008) keepRunning = true;
      }

      if (state === 'auto_zipping') {
        const elapsed = now - animStart;
        const t = clampNumber(0, 1, elapsed / animDuration);
        const smoothZip = animFrom + (animTo - animFrom) * easeOutCubic(t);
        zipTarget = smoothZip;
        maybePlayZipSound(smoothZip);
        if (smoothZip - lastParticleZip > 0.024) {
          lastParticleZip = smoothZip;
          spawnPaperFlecks(smoothZip, 2);
        }
        applyMotion(smoothZip, 0);

        if (t >= 1) {
          startSlowOpen();
          keepRunning = true;
        } else {
          keepRunning = true;
        }
      } else if (state === 'opening') {
        const elapsed = now - animStart;
        const t = clampNumber(0, 1, elapsed / animDuration);
        const smoothZ = zipCurrent < 1 ? Math.min(1, zipCurrent + dtSec * 3.5) : 1;
        zipTarget = smoothZ;
        applyMotion(smoothZ, t);

        if (t >= 1) {
          applyMotion(1, 1);
          setPhase('open');
          cursorEl?.classList.remove('is-action');
          onOpenCompleteRef.current();
        } else {
          keepRunning = true;
        }
      }

      if (particles.length > 0) {
        stepParticles(dtScale);
        if (particles.length > 0) keepRunning = true;
      }

      if (keepRunning) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        lastFrameTime = 0;
      }
    };

    function ensureRaf() {
      if (!rafId) {
        lastFrameTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    }

    const nudgePullTab = () => {
      setIsNudged(false);
      window.requestAnimationFrame(() => setIsNudged(true));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (state === 'open' || state === 'opening' || state === 'auto_zipping') return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      setIsEnteringTitle(false);

      activePointerId = e.pointerId;
      startX = e.clientX;
      baseZip = zipTarget;
      maxDragTravel = 0;
      grabbedTab = Boolean((e.target as HTMLElement | null)?.closest('.intro-pull-tab'));
      setPhase('zipping');

      try {
        overlay.setPointerCapture(e.pointerId);
      } catch {
        // ignore pointer capture error
      }
    };

    const onPointerMoveOverlay = (e: PointerEvent) => {
      if (state !== 'zipping' || e.pointerId !== activePointerId) return;
      const dx = e.clientX - startX;
      const travel = Math.abs(dx);
      if (travel > maxDragTravel) maxDragTravel = travel;

      const rect = seamTrack.getBoundingClientRect();
      const tabW = pullTab.offsetWidth || 74;
      const trackWidth = Math.max(180, rect.width - tabW);

      if (grabbedTab) {
        zipTarget = clampNumber(baseZip, 1, (e.clientX - rect.left - tabW * 0.5) / trackWidth);
      } else {
        zipTarget = clampNumber(0, 1, baseZip + Math.max(0, dx) / (trackWidth * 0.92));
      }

      ensureRaf();

      if (zipTarget >= 0.95) {
        activePointerId = null;
        zipTarget = 1;
        startSlowOpen();
      }
    };

    const finishZipGesture = (e: PointerEvent) => {
      if (state !== 'zipping' || e.pointerId !== activePointerId) return;
      activePointerId = null;
      try {
        if (overlay.hasPointerCapture(e.pointerId)) {
          overlay.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }

      if (maxDragTravel < 10 && grabbedTab) {
        setPhase('closed');
        startAutoZipAndOpen();
        return;
      }

      if (maxDragTravel < 10 && zipTarget < ZIP_COMPLETE_THRESHOLD) {
        setPhase('closed');
        nudgePullTab();
        return;
      }

      if (zipTarget >= ZIP_COMPLETE_THRESHOLD) {
        zipTarget = 1;
        startSlowOpen();
      } else {
        setPhase('closed');
        ensureRaf();
      }
    };

    const onPullTabClick = (e: MouseEvent) => {
      if (state !== 'closed') return;
      if (e.detail === 0) {
        startAutoZipAndOpen();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (state === 'open') return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      if (state !== 'closed') return;
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (document.activeElement === pullTab) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      startAutoZipAndOpen();
    };

    const onWindowPointerMove = (e: PointerEvent) => {
      if (!hasFinePointer || !cursorEl || e.pointerType !== 'mouse') return;
      cursorTargetX = e.clientX;
      cursorTargetY = e.clientY;
      if (!cursorVisible) {
        cursorVisible = true;
        cursorCurrentX = e.clientX;
        cursorCurrentY = e.clientY;
        cursorEl.classList.add('is-active');
      }

      const nearSeam = Math.abs(e.clientY - window.innerHeight * 0.5) < 42;
      const onTab = Boolean((e.target as HTMLElement | null)?.closest('.intro-pull-tab'));
      const shouldHighlight = state === 'closed' && (nearSeam || onTab);
      cursorEl.classList.toggle('is-action', shouldHighlight);
      ensureRaf();
    };

    const onWindowPointerLeave = () => {
      if (!cursorEl) return;
      cursorVisible = false;
      cursorEl.classList.remove('is-active');
    };

    overlay.addEventListener('pointerdown', onPointerDown);
    overlay.addEventListener('pointermove', onPointerMoveOverlay);
    overlay.addEventListener('pointerup', finishZipGesture);
    overlay.addEventListener('pointercancel', finishZipGesture);
    pullTab.addEventListener('click', onPullTabClick);
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('resize', resizeParticleCanvas);
    if (hasFinePointer) {
      window.addEventListener('pointermove', onWindowPointerMove);
      window.addEventListener('pointerleave', onWindowPointerLeave);
    }

    resizeParticleCanvas();
    paintArchivalFibers(fibersTopRef.current, 1);
    paintArchivalFibers(fibersBottomRef.current, 2);
    applyMotion(0, 0);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      overlay.removeEventListener('pointerdown', onPointerDown);
      overlay.removeEventListener('pointermove', onPointerMoveOverlay);
      overlay.removeEventListener('pointerup', finishZipGesture);
      overlay.removeEventListener('pointercancel', finishZipGesture);
      pullTab.removeEventListener('click', onPullTabClick);
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('resize', resizeParticleCanvas);
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerleave', onWindowPointerLeave);
      if (audioCtx && audioCtx.state !== 'closed') {
        audioCtx.close().catch(() => {});
      }
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className="intro-overlay"
      data-intro-state={introState}
      data-testid="intro-overlay"
      role="region"
      aria-label="Opening cover"
    >
      <div ref={cursorRef} className="intro-cursor" aria-hidden="true">
        <span className="intro-cursor-dot" />
        <span className="intro-cursor-label">PULL</span>
      </div>

      <div className="intro-box-wrap" aria-hidden="true">
        <div className="intro-flap intro-flap-top">
          <div className="intro-flap-surface">
            <canvas ref={fibersTopRef} className="intro-flap-fibers" />
            <div className="intro-core-edge" />
          </div>
          <div className="intro-serrated-edge" />
        </div>

        <div className="intro-flap intro-flap-bottom">
          <div className="intro-serrated-edge" />
          <div className="intro-flap-surface">
            <canvas ref={fibersBottomRef} className="intro-flap-fibers" />
            <div className="intro-core-edge" />
            <div className="intro-print-bottom">
              <div className="mask">
                <p className="intro-rise intro-delay-250 intro-monograph-note">
                  &ldquo;{RESEARCH_TOPIC.question}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <canvas ref={particleCanvasRef} className="intro-tear-particles" aria-hidden="true" />

      <div className="intro-title-stage" aria-hidden="true">
        <div
          className={`intro-title-mask ${isEnteringTitle ? 'is-entering' : ''}`}
        >
          <div
            className="intro-rise intro-delay-65 intro-title-split"
            onAnimationEnd={() => setIsEnteringTitle(false)}
          >
            <h1 className="intro-title-half half-top">{RESEARCH_TOPIC.title}</h1>
            <div className="intro-title-half half-bottom">{RESEARCH_TOPIC.title}</div>
          </div>
        </div>
      </div>

      <div className="intro-seam-track" ref={seamTrackRef}>
        <div className="intro-torn-slit" aria-hidden="true" />
        <div className="intro-strip-remaining" aria-hidden="true">
          <span className="intro-chevrons">› › ›</span>
        </div>
        <div className="intro-zip-head">
          <div className="intro-peel-tail" aria-hidden="true" />
          <button
            ref={pullTabRef}
            type="button"
            className={`intro-pull-tab ${isNudged ? 'is-nudged' : ''}`}
            data-testid="pull-tab"
            aria-label="Pull horizontally across or click to open"
          >
            <span className="intro-pull-tab-grip" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>PULL →</span>
          </button>
        </div>
      </div>

      <div className="intro-hud" aria-hidden="true">
        <header className="intro-hud-header">
          <div className="intro-hdr-left" />

          <div className="intro-hdr-center">
            <div className="mask">
              <div className="intro-rise intro-delay-65 intro-brand-wordmark">Group 4</div>
            </div>
            <div className="mask">
              <div className="intro-rise intro-delay-130 intro-brand-sub">RESEARCH PROJECT</div>
            </div>
          </div>

          <div className="intro-hdr-right" />
        </header>
      </div>
    </div>
  );
}
