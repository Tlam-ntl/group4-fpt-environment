import { useEffect, useRef } from 'react';
import { CHAPTERS, type ChapterMeta } from '../data/researchData';
import { BookCover } from './BookCover';
import { TeamChapter } from './chapters/TeamChapter';
import { IssueChapter } from './chapters/IssueChapter';
import { MethodsChapter } from './chapters/MethodsChapter';
import { FindingsChapter } from './chapters/FindingsChapter';
import { ConclusionChapter } from './chapters/ConclusionChapter';
import { ProductsChapter } from './chapters/ProductsChapter';

interface ChapterDetailProps {
  isOpen: boolean;
  chapter: ChapterMeta;
  getCoverRect: () => DOMRect | null;
  onCloseComplete: () => void;
  onRequestClose: () => void;
  onSelectChapter: (index: number) => void;
}

const EASE = 'cubic-bezier(.2,.8,.2,1)';

function clipped(r: DOMRect, w: number, h: number): string {
  return (
    'inset(' +
    Math.max(0, r.top) +
    'px ' +
    Math.max(0, w - r.right) +
    'px ' +
    Math.max(0, h - r.bottom) +
    'px ' +
    Math.max(0, r.left) +
    'px round 3px)'
  );
}

export function ChapterDetail({
  isOpen,
  chapter,
  getCoverRect,
  onCloseComplete,
  onRequestClose,
  onSelectChapter,
}: ChapterDetailProps) {
  const detailRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);
  const lastChapterIdRef = useRef(chapter.id);
  const closingAnimRef = useRef<Animation | null>(null);

  const runRiseAnimations = () => {
    const el = detailRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    const rises = Array.from(el.querySelectorAll<HTMLElement>('.rise'));
    rises.forEach((node, i) => {
      node.getAnimations().forEach((a) => a.cancel());
      node.animate([{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }], {
        duration: reduce ? 1 : 900,
        delay: reduce ? 0 : 420 + i * 65,
        easing: EASE,
        fill: 'both',
      });
    });
  };

  useEffect(() => {
    const el = detailRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

    if (isOpen && !wasOpenRef.current) {
      wasOpenRef.current = true;
      closingAnimRef.current?.cancel();
      el.scrollTop = 0;
      el.style.visibility = 'visible';
      el.setAttribute('aria-hidden', 'false');

      const r = getCoverRect();
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (r) {
        el.style.transformOrigin = `${r.left + r.width / 2}px ${r.top + r.height / 2}px`;
        el.animate(
          [
            { clipPath: clipped(r, w, h), transform: 'rotate(-4.5deg)' },
            { clipPath: 'inset(0px 0px 0px 0px round 0px)', transform: 'rotate(0deg)' },
          ],
          {
            duration: reduce ? 1 : 1050,
            easing: 'cubic-bezier(.76,0,.18,1)',
            fill: 'both',
          }
        );
      } else {
        el.style.clipPath = 'inset(0px 0px 0px 0px)';
        el.style.transform = 'rotate(0deg)';
      }

      runRiseAnimations();
      closeBtnRef.current?.focus();
    } else if (isOpen && lastChapterIdRef.current !== chapter.id) {
      el.scrollTop = 0;
      runRiseAnimations();
    } else if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      const r = getCoverRect();
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (r) {
        const anim = el.animate(
          [
            { clipPath: 'inset(0px 0px 0px 0px)', transform: 'rotate(0deg)' },
            { clipPath: clipped(r, w, h), transform: 'rotate(-4.5deg)' },
          ],
          {
            duration: reduce ? 1 : 850,
            easing: 'cubic-bezier(.76,0,.18,1)',
            fill: 'both',
          }
        );
        closingAnimRef.current = anim;
        anim.onfinish = () => {
          el.style.visibility = 'hidden';
          el.setAttribute('aria-hidden', 'true');
          el.getAnimations({ subtree: true }).forEach((a) => a.cancel());
          onCloseComplete();
        };
      } else {
        el.style.visibility = 'hidden';
        el.setAttribute('aria-hidden', 'true');
        onCloseComplete();
      }
    }

    lastChapterIdRef.current = chapter.id;
  }, [isOpen, chapter.id, getCoverRect, onCloseComplete]);

  const prevIndex = (chapter.index - 1 + CHAPTERS.length) % CHAPTERS.length;
  const nextIndex = (chapter.index + 1) % CHAPTERS.length;

  const renderChapterContent = () => {
    switch (chapter.id) {
      case '0':
        return <TeamChapter />;
      case '1':
        return <IssueChapter />;
      case '2':
        return <MethodsChapter />;
      case '3':
        return <FindingsChapter />;
      case '4':
        return <ConclusionChapter />;
      case '5':
        return <ProductsChapter />;
      default:
        return null;
    }
  };

  return (
    <div
      ref={detailRef}
      className="detail"
      role="dialog"
      aria-modal="true"
      aria-label={`${chapter.title} chapter overview`}
      aria-hidden={!isOpen}
    >
      <button
        ref={closeBtnRef}
        type="button"
        className="close box lbl"
        onClick={onRequestClose}
      >
        CLOSE / INDEX
      </button>

      <div className="top">
        <div className="logo">
          <b>Group 4</b>
          <small>RESEARCH PROJECT</small>
        </div>
      </div>

      <div className="info">
        <div className="mask">
          <div className="rise lbl sub dsub">
            {chapter.romaji} / {chapter.kanji}
          </div>
        </div>
        <div className="mask">
          <h1 className="rise">{chapter.title}</h1>
        </div>
        {chapter.synopsis && (
          <div className="mask">
            <p className="rise synopsis">{chapter.synopsis}</p>
          </div>
        )}

        {renderChapterContent()}

        {chapter.credit && (
          <div className="mask">
            <div className="rise credit">{chapter.credit}</div>
          </div>
        )}

        <div className="mask">
          <div className="rise detail-nav-row">
            <button type="button" className="watch lbl" onClick={onRequestClose}>
              BACK TO THE SHELF
            </button>
            <button
              type="button"
              className="editorial-btn"
              onClick={() => onSelectChapter(prevIndex)}
            >
              Prev: {CHAPTERS[prevIndex].tabLabel}
            </button>
            <button
              type="button"
              className="editorial-btn"
              onClick={() => onSelectChapter(nextIndex)}
            >
              Next: {CHAPTERS[nextIndex].tabLabel}
            </button>
          </div>
        </div>
      </div>

      <BookCover chapter={chapter} className="poster" />
    </div>
  );
}
