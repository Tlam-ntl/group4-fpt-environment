import { INTERVIEW_QUESTIONS, RESEARCH_METHODS_OVERVIEW } from '../../data/researchData';

export function MethodsChapter() {
  return (
    <>
      <div className="mask">
        <div className="rise chapter-section">
          <span className="chapter-kicker">Survey Scope &amp; Sample</span>
          <ul className="member-list">
            <li>
              <span>Target Population</span>
              <small>{RESEARCH_METHODS_OVERVIEW.scope}</small>
            </li>
            <li>
              <span>Sample Size &amp; Design</span>
              <small>{RESEARCH_METHODS_OVERVIEW.sampleSize}</small>
            </li>
            <li>
              <span>Survey Distribution</span>
              <small>86% Peer Network · 7% Official Web · 7% TikTok</small>
            </li>
          </ul>

          <div className="pt-4 flex flex-col gap-2">
            <span className="chapter-kicker">Explanation of Data Collection</span>
            <p className="editorial-prose">{RESEARCH_METHODS_OVERVIEW.collectionExplanation}</p>
          </div>
        </div>
      </div>

      <div className="mask">
        <div className="rise chapter-section">
          <span className="chapter-kicker">Bilingual Interview Questions (EN / VI)</span>
          <ol className="list-none p-0 m-0 flex flex-col">
            {INTERVIEW_QUESTIONS.map((q) => (
              <li
                key={q.number}
                className="py-3.5 border-b border-[rgba(20,20,20,0.18)] flex flex-col gap-1.5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[11px] font-semibold tracking-[0.09em] text-[#1F3FB0] uppercase">
                    {q.number}
                  </span>
                  {q.purpose && <span className="text-[11px] text-[#6D6A63] text-right">{q.purpose}</span>}
                </div>
                <p className="font-['Newsreader',Georgia,serif] text-[16px] leading-snug text-[#141414] m-0">
                  {q.en}
                </p>
                <p className="text-[13px] leading-relaxed text-[#6D6A63] italic m-0">
                  {q.vi}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
