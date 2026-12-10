import { useCallback, useEffect, useRef, useState } from 'react';
import { CHAPTERS } from './data/researchData';
import { BookshelfStage, type BookshelfStageHandle } from './components/BookshelfStage';
import { ChapterDetail } from './components/ChapterDetail';
import { IntroOverlay } from './components/IntroOverlay';

function shouldSkipIntroOnLoad(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

export default function App() {
  const [introDone, setIntroDone] = useState<boolean>(shouldSkipIntroOnLoad);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const shelfRef = useRef<BookshelfStageHandle | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const indicatorRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const syncIndicator = useCallback((idx: number) => {
    const btn = tabRefs.current[idx];
    const indicator = indicatorRef.current;
    if (!btn || !indicator) return;
    indicator.style.width = `${btn.offsetWidth}px`;
    indicator.style.transform = `translateX(${btn.offsetLeft}px)`;
  }, []);

  useEffect(() => {
    syncIndicator(activeIndex);
  }, [activeIndex, syncIndicator]);

  useEffect(() => {
    const onResize = () => syncIndicator(activeIndex);
    window.addEventListener('resize', onResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncIndicator(activeIndex));
    }
    return () => window.removeEventListener('resize', onResize);
  }, [activeIndex, syncIndicator]);

  const handleOpenChapter = useCallback(() => {
    if (!introDone || isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setIsOpen(true);
  }, [introDone, isOpen]);

  const handleRequestClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleCloseComplete = useCallback(() => {
    previousFocusRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!introDone) return;
      if (e.key === 'Escape' && isOpen) {
        handleRequestClose();
        return;
      }
      if (isOpen) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        shelfRef.current?.step(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        shelfRef.current?.step(1);
      } else if (e.key === 'Enter' && document.activeElement === document.body) {
        handleOpenChapter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [introDone, isOpen, handleOpenChapter, handleRequestClose]);

  const getCoverRect = useCallback(() => {
    return shelfRef.current?.getCoverRect() ?? null;
  }, []);

  return (
    <>
      <header className="top">
        <button
          type="button"
          className="box lbl back"
          onClick={() => shelfRef.current?.resetHome()}
        >
          INDEX / 01—06
        </button>
        <div className="logo">
          <b>Group 4</b>
          <small>RESEARCH PROJECT</small>
        </div>
        <div className="lbl career">SIX CHAPTERS / ONE PROJECT</div>
      </header>

      <nav className="tabs" aria-label="Research chapters">
        <div ref={indicatorRef} className="indicator" />
        {CHAPTERS.map((chapter, i) => (
          <button
            key={chapter.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            className={`lbl ${activeIndex === i ? 'sel' : ''}`}
            aria-current={activeIndex === i ? 'true' : 'false'}
            onClick={() => {
              shelfRef.current?.goToChapter(i);
            }}
          >
            {chapter.tabLabel}
          </button>
        ))}
      </nav>

      <BookshelfStage
        ref={shelfRef}
        activeIndex={activeIndex}
        isOpen={isOpen}
        isIntroActive={!introDone}
        onActiveChange={setActiveIndex}
        onOpenChapter={handleOpenChapter}
      />

      <footer className="footer lbl">
        <span>FPT UNIVERSITY / GROUP 4</span>
        <span>EXPLORE THE SIX CHAPTERS</span>
      </footer>

      <div className="grain" aria-hidden="true" />

      <ChapterDetail
        isOpen={isOpen}
        chapter={CHAPTERS[activeIndex]}
        getCoverRect={getCoverRect}
        onRequestClose={handleRequestClose}
        onCloseComplete={handleCloseComplete}
        onSelectChapter={(idx) => {
          setActiveIndex(idx);
          shelfRef.current?.goToChapter(idx);
        }}
      />

      {!introDone && <IntroOverlay onOpenComplete={() => setIntroDone(true)} />}
    </>
  );
}
