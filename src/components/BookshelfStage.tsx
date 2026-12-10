import { useCallback, useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import { CHAPTERS } from '../data/researchData';
import { mod, shortestChapterDelta, smoothstep } from '../utils/researchLogic';

export interface BookshelfStageHandle {
  goToChapter: (index: number) => void;
  step: (delta: number) => void;
  resetHome: () => void;
  getCoverRect: () => DOMRect | null;
}

interface BookshelfStageProps {
  activeIndex: number;
  isOpen: boolean;
  isIntroActive?: boolean;
  onActiveChange: (index: number) => void;
  onOpenChapter: () => void;
}

interface TapeNode {
  el: HTMLDivElement;
  v: number;
  lift: number;
  r: number;
}

const EASE = 'cubic-bezier(.2,.8,.2,1)';

function buildBookMarkup(title: string, year: string): string {
  const num = year.slice(0, 2);
  return (
    '<span class="book-kicker">RESEARCH PROJECT</span>' +
    '<span class="book-number">' +
    num +
    '</span>' +
    '<span class="book-name">' +
    title +
    '</span>' +
    '<span class="book-bottom">GROUP 4 / VOL. ' +
    num +
    '</span>'
  );
}

export const BookshelfStage = forwardRef<BookshelfStageHandle, BookshelfStageProps>(
  function BookshelfStage(
    { activeIndex, isOpen, isIntroActive = false, onActiveChange, onOpenChapter },
    ref
  ) {
    const stageRef = useRef<HTMLDivElement | null>(null);
    const shelfRef = useRef<HTMLElement | null>(null);
    const playRef = useRef<HTMLButtonElement | null>(null);
    const probeRef = useRef<HTMLDivElement | null>(null);
    const cursorRef = useRef<HTMLDivElement | null>(null);
    const captionTitleRef = useRef<HTMLDivElement | null>(null);
    const captionSubRef = useRef<HTMLDivElement | null>(null);
    const captionYearRef = useRef<HTMLDivElement | null>(null);

    const stateRef = useRef({
      s: 6,
      T: 6,
      active: -1,
      hover: -1,
      mx: -100,
      my: -100,
      cx: -100,
      cy: -100,
      tx: 0,
      ty: 0,
      onCover: false,
      drag: false,
      down: false,
      x0: 0,
      t0: 0,
      suppress: false,
      last: 0,
      H: 400,
      W: typeof window !== 'undefined' ? window.innerWidth : 1440,
      V: typeof window !== 'undefined' ? window.innerHeight : 900,
      ws: 68,
      d: 210,
      gap: 12,
      tapes: [] as TapeNode[],
      isOpen,
      isIntroActive,
    });

    stateRef.current.isOpen = isOpen;
    stateRef.current.isIntroActive = isIntroActive;

    const callbacksRef = useRef({ onActiveChange, onOpenChapter });
    callbacksRef.current = { onActiveChange, onOpenChapter };

    const updateCaption = useCallback((i: number, dir: number) => {
      const f = CHAPTERS[i];
      const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
      const masks = [captionTitleRef.current, captionSubRef.current, captionYearRef.current];
      const texts = [f.title, `${f.romaji} / ${f.kanji}`, String(f.year)];

      texts.forEach((text, j) => {
        const mask = masks[j];
        if (!mask) return;
        if (reduce) {
          mask.textContent = text;
          return;
        }
        Array.from(mask.children).forEach((child) => {
          const old = child as HTMLElement;
          if (old.dataset.leaving) {
            old.getAnimations().forEach((anim) => anim.cancel());
            old.remove();
            return;
          }
          old.dataset.leaving = '1';
          old.style.position = 'absolute';
          old.style.top = '0';
          const a = old.animate(
            [
              { transform: getComputedStyle(old).transform },
              { transform: `translateY(${-dir * 105}%)` },
            ],
            { duration: 650, easing: EASE, fill: 'both' }
          );
          a.onfinish = () => old.remove();
        });
        const span = document.createElement('span');
        span.textContent = text;
        mask.append(span);
        span.animate(
          [{ transform: `translateY(${dir * 105}%)` }, { transform: 'translateY(0)' }],
          { duration: 650, easing: EASE, fill: 'both' }
        );
      });
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        goToChapter(index: number) {
          const st = stateRef.current;
          const delta = shortestChapterDelta(st.T, index, CHAPTERS.length);
          st.T = Math.round(st.T + delta);
        },
        step(delta: number) {
          const st = stateRef.current;
          st.T = Math.round(st.T) + delta;
        },
        resetHome() {
          stateRef.current.T = 6;
        },
        getCoverRect() {
          const tapes = stateRef.current.tapes;
          if (!tapes.length) return null;
          const centerTape = tapes.reduce((a, b) => (Math.abs(a.r) < Math.abs(b.r) ? a : b));
          return centerTape.el.children[1].getBoundingClientRect();
        },
      }),
      []
    );

    useEffect(() => {
      const stage = stageRef.current;
      const shelf = shelfRef.current;
      const playBtn = playRef.current;
      const probe = probeRef.current;
      const cursor = cursorRef.current;
      if (!stage || !shelf || !playBtn || !probe || !cursor) return;

      const st = stateRef.current;
      const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
      let raf = 0;
      let wheelTimer: ReturnType<typeof setTimeout> | undefined;

      // Build 18 circular 3D book items matching the exact reference DOM structure
      stage.innerHTML = '';
      st.tapes = [];
      for (let v = 0; v < 18; v++) {
        const chapter = CHAPTERS[v % CHAPTERS.length];
        const el = document.createElement('div');
        el.className = 'tape';
        el.innerHTML =
          '<button type="button" class="face sp" tabindex="-1" aria-label="' +
          chapter.title +
          '"></button><button type="button" class="face cv" tabindex="-1" aria-label="Open ' +
          chapter.title +
          '"></button>';
        stage.append(el);

        const spineEl = el.children[0] as HTMLElement;
        const coverEl = el.children[1] as HTMLElement;
        const markup = buildBookMarkup(chapter.title, chapter.year);
        spineEl.innerHTML = markup;
        spineEl.style.background = chapter.bg;
        spineEl.style.color = chapter.color;
        coverEl.innerHTML = markup;
        coverEl.style.background = chapter.bg;
        coverEl.style.color = chapter.color;

        const tape: TapeNode = { el, v, lift: 0, r: 0 };
        st.tapes.push(tape);

        el.onpointerenter = () => {
          st.hover = v;
        };
        el.onpointerleave = () => {
          st.hover = -1;
        };
        el.onclick = () => {
          if (st.suppress || st.isOpen) return;
          if (Math.abs(tape.r) < 0.5) {
            st.T = Math.round(st.T);
            callbacksRef.current.onOpenChapter();
          } else {
            st.T = Math.round(st.T + tape.r);
          }
        };
      }

      const computeSize = () => {
        st.W = window.innerWidth;
        st.V = window.innerHeight;
        st.H = probe.getBoundingClientRect().height || 400;
        st.ws = (st.H * 142) / 840;
        st.d = (st.H * 474) / 900;
        st.gap = st.H * 0.03;
        stage.style.setProperty('--ws', `${st.ws}px`);
        stage.style.setProperty('--d', `${st.d}px`);
        playBtn.style.left = `${st.W / 2 - st.d * 0.5 - 6}px`;
        playBtn.style.top = `${st.V / 2 + 0.36 * st.H}px`;
      };

      const frame = (now: number) => {
        const dt = Math.min(0.05, (now - st.last) / 1000 || 0.016);
        st.last = now;

        st.s = reduce
          ? st.T
          : st.s + (st.T - st.s) * (1 - Math.exp(-(st.drag ? 18 : 5.2) * dt));
        if (Math.abs(st.T - st.s) < 0.0001) st.s = st.T;
        if (Math.abs(st.s) > 24) {
          const n = Math.floor(st.s / 6) * 6;
          st.s -= n;
          st.T -= n;
        }

        const i = mod(Math.round(st.s), 6);
        if (i !== st.active) {
          st.active = i;
          updateCaption(i, Math.sign(st.T - st.s) || 1);
          callbacksRef.current.onActiveChange(i);
        }

        st.onCover =
          !st.isOpen &&
          !st.isIntroActive &&
          Math.abs(st.mx - st.W / 2) < 0.55 * st.d &&
          Math.abs(st.my - st.V / 2) < 0.55 * st.H &&
          Math.abs(st.T - st.s) < 0.3;

        const k = 1 - Math.exp(-7 * dt);
        st.ty +=
          ((st.onCover
            ? ((st.mx - st.W / 2) / (0.55 * st.d)) * 9
            : ((st.mx - st.W / 2) / st.W) * 5) -
            st.ty) *
          k;
        st.tx +=
          ((st.onCover ? -((st.my - st.V / 2) / (st.H / 2)) * 6 : 0) - st.tx) * k;

        if (!st.isOpen || Math.abs(st.T - st.s) >= 0.001) {
          st.tapes.forEach((t) => {
            const r = mod(t.v - st.s + 9, 18) - 9;
            t.r = r;
            const B =
              Math.abs(r) < 1
                ? (r + Math.sin(Math.PI * r) / Math.PI) / 2
                : Math.sign(r) * 0.5;
            const x = r * (st.ws + st.gap) + (st.d - st.ws + 1.6 * st.gap) * B;
            if (Math.abs(x) > st.W / 2 + 1.5 * st.d) {
              t.el.style.visibility = 'hidden';
              return;
            }
            t.el.style.visibility = 'visible';
            const o = smoothstep(Math.max(0, 1 - Math.abs(r)));
            const target = st.hover === t.v && Math.abs(r) > 0.5 ? 1 : 0;
            t.lift = reduce
              ? target
              : t.lift + (target - t.lift) * (1 - Math.exp(-12 * dt));
            t.el.style.transform =
              `translate3d(${x}px,${-o * 0.025 * st.H - t.lift * 0.045 * st.H}px,${
                o * 0.2 * st.H
              }px) rotateZ(${-4.5 * o}deg) rotateX(${st.tx * o}deg) rotateY(${
                (-90 + st.ty) * o
              }deg)`;
            t.el.style.zIndex = String(Math.round(100 - Math.abs(r) * 4));
            (t.el.children[0] as HTMLElement).style.setProperty('--shade', String(o * 0.55));
            (t.el.children[1] as HTMLElement).style.setProperty(
              '--shade',
              String((1 - o) * 0.5)
            );
          });
        }

        playBtn.style.transform = `scale(${
          st.isOpen ? 0 : smoothstep(Math.max(0, 1 - Math.abs(st.T - st.s) * 3))
        })`;

        st.cx += (st.mx - st.cx) * (1 - Math.exp(-16 * dt));
        st.cy += (st.my - st.cy) * (1 - Math.exp(-16 * dt));
        cursor.style.transform = `translate3d(${st.cx}px,${st.cy}px,0)`;
        const hoveredEl =
          st.mx >= 0 && st.my >= 0 ? document.elementFromPoint(st.mx, st.my) : null;
        const hideForInput = Boolean(hoveredEl?.closest('input,textarea,select,iframe'));
        cursor.className =
          'cursor ' +
          (hideForInput || st.isIntroActive
            ? 'is-hidden'
            : st.onCover
              ? 'open'
              : st.hover >= 0 && !st.isOpen
                ? 'spine'
                : hoveredEl?.closest('button,a,label')
                  ? 'btn'
                  : '');

        raf = requestAnimationFrame(frame);
      };

      const onPointerMove = (e: PointerEvent) => {
        st.mx = e.clientX;
        st.my = e.clientY;
        if (st.down) {
          const dx = st.mx - st.x0;
          if (Math.abs(dx) > 5) st.drag = true;
          if (st.drag) st.T = st.t0 - dx / (st.ws + st.gap);
        }
      };

      const onShelfPointerDown = (e: PointerEvent) => {
        if (st.isOpen) return;
        st.down = true;
        st.drag = false;
        st.x0 = e.clientX;
        st.t0 = st.T;
      };

      const onPointerUp = () => {
        if (st.drag) {
          st.T = Math.round(st.T);
          st.suppress = true;
          setTimeout(() => {
            st.suppress = false;
          }, 50);
        }
        st.down = false;
        st.drag = false;
      };

      const onPointerCancel = () => {
        st.down = false;
        st.drag = false;
        st.T = Math.round(st.T);
      };

      const onWheel = (e: WheelEvent) => {
        if (st.isOpen || st.isIntroActive) return;
        e.preventDefault();
        st.T +=
          ((Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) /
            (st.ws + st.gap)) *
          0.5;
        if (wheelTimer) clearTimeout(wheelTimer);
        wheelTimer = setTimeout(() => {
          st.T = Math.round(st.T);
        }, 160);
      };

      window.addEventListener('resize', computeSize);
      window.addEventListener('pointermove', onPointerMove);
      shelf.addEventListener('pointerdown', onShelfPointerDown);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerCancel);
      window.addEventListener('wheel', onWheel, { passive: false });

      computeSize();
      st.active = 0;
      updateCaption(0, 1);
      raf = requestAnimationFrame(frame);

      return () => {
        cancelAnimationFrame(raf);
        if (wheelTimer) clearTimeout(wheelTimer);
        window.removeEventListener('resize', computeSize);
        window.removeEventListener('pointermove', onPointerMove);
        shelf.removeEventListener('pointerdown', onShelfPointerDown);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerCancel);
        window.removeEventListener('wheel', onWheel);
      };
    }, [updateCaption]);

    // Sync active index externally if chapter switched inside detail view
    useEffect(() => {
      const st = stateRef.current;
      if (st.active >= 0 && activeIndex !== st.active) {
        const delta = shortestChapterDelta(st.T, activeIndex, CHAPTERS.length);
        st.T = Math.round(st.T + delta);
      }
    }, [activeIndex]);

    return (
      <>
        <section ref={shelfRef} className="shelf" aria-label="Research chapter bookshelf">
          <div ref={stageRef} className="stage" />
        </section>

        <button
          ref={playRef}
          type="button"
          className="play"
          aria-label="Open chapter"
          onClick={() => {
            stateRef.current.T = Math.round(stateRef.current.T);
            onOpenChapter();
          }}
        >
          <i />
        </button>

        <div className="caption" aria-live="polite">
          <div ref={captionTitleRef} className="mask title" />
          <div ref={captionSubRef} className="mask lbl sub" />
          <div ref={captionYearRef} className="mask year" />
        </div>

        <button
          type="button"
          className="arrow prev"
          aria-label="Previous chapter"
          onClick={() => {
            if (!isOpen) stateRef.current.T = Math.round(stateRef.current.T) - 1;
          }}
        >
          <svg
            width="18"
            height="10"
            viewBox="0 0 18 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M5 1L1 5L5 9M1 5H17" />
          </svg>
        </button>

        <button
          type="button"
          className="arrow next"
          aria-label="Next chapter"
          onClick={() => {
            if (!isOpen) stateRef.current.T = Math.round(stateRef.current.T) + 1;
          }}
        >
          <svg
            width="18"
            height="10"
            viewBox="0 0 18 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M13 1L17 5L13 9M17 5H1" />
          </svg>
        </button>

        <div ref={cursorRef} className="cursor" aria-hidden="true">
          <div className="ring" />
          <div className="dot" />
          <label>
            OPEN
            <br />
            CHAPTER
          </label>
        </div>

        <div ref={probeRef} className="probe" aria-hidden="true" />
      </>
    );
  }
);
