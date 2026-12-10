import { useState, useEffect } from 'react';
import { RESEARCH_TOPIC } from '../../data/researchData';

const EWASTE_IMAGES = [
  {
    url: './assets/aistudio/dau-hieu-cho-thay-laptop-cu-bi-va-dap-va-giai-phap-khac-phuc-1_a938aca0.jpg',
    caption: 'Damaged laptop screen / Display e-waste',
  },
  {
    url: './assets/aistudio/day_sac_iphone_bi_dut_thumb_e887ec3009_098972d3.webp',
    caption: 'Frayed and broken charging cables',
  },
  {
    url: './assets/aistudio/images__1__f052a578.jfif',
    caption: 'Cracked monitor display hardware',
  },
  {
    url: './assets/aistudio/images__2__c8ac2817.jfif',
    caption: 'Collection of frayed mobile charging accessories',
  },
  {
    url: './assets/aistudio/images_af90959d.jfif',
    caption: 'Shattered smartphone display glass',
  },
  {
    url: './assets/aistudio/thu-gom-pin-cu-tphcm-3_ef12bd28.jpg',
    caption: 'Spent alkaline and lithium batteries collection',
  },
];

export function IssueChapter() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % EWASTE_IMAGES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + EWASTE_IMAGES.length) % EWASTE_IMAGES.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % EWASTE_IMAGES.length);
  };

  const currentItem = EWASTE_IMAGES[currentIndex];

  return (
    <>
      <div className="mask">
        <div className="rise chapter-section">
          <span className="chapter-kicker">Research Topic</span>
          <h2 className="font-['Newsreader',Georgia,serif] text-[24px] leading-tight font-normal m-0 text-[#141414]">
            {RESEARCH_TOPIC.title}
          </h2>
        </div>
      </div>

      <div className="mask">
        <div className="rise chapter-section">
          <span className="chapter-kicker">Research Question</span>
          <blockquote className="m-0">
            <p className="font-['Newsreader',Georgia,serif] italic text-[20px] leading-snug text-[#1F3FB0] m-0">
              &ldquo;{RESEARCH_TOPIC.question}&rdquo;
            </p>
          </blockquote>
        </div>
      </div>

      <div className="mask">
        <div className="rise chapter-section">
          <span className="chapter-kicker">Unwanted Devices</span>
          <div className="relative w-full aspect-[16/10] bg-[#EDEBE6] border border-[rgba(20,20,20,0.2)] overflow-hidden flex flex-col items-center justify-center">
            <img
              src={currentItem.url}
              alt={currentItem.caption}
              className="w-full h-full object-cover transition-opacity duration-700 ease-in-out"
            />
            <div className="absolute bottom-0 inset-x-0 bg-black/60 backdrop-blur-xs px-4 py-2 text-white flex items-center justify-between gap-3">
              <span className="font-['Newsreader',Georgia,serif] italic text-[13px] truncate">
                {currentItem.caption}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-5 h-5 flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/15 transition-colors"
                  aria-label="Previous image"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M7.5 2.5L4 6L7.5 9.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div className="flex items-center gap-1.5">
                  {EWASTE_IMAGES.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        currentIndex === idx ? 'bg-white w-4' : 'bg-white/50 w-2'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-5 h-5 flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/15 transition-colors"
                  aria-label="Next image"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M4.5 2.5L8 6L4.5 9.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mask">
        <div className="rise chapter-section">
          <span className="chapter-kicker">Introduction</span>
          <p className="editorial-prose pb-4 border-b border-[rgba(20,20,20,0.18)]">
            {RESEARCH_TOPIC.introduction}
          </p>
        </div>
      </div>
    </>
  );
}
