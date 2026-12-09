import { RESEARCH_TOPIC } from '../../data/researchData';

export function IssueChapter() {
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
          <span className="chapter-kicker">Introduction</span>
          <p className="editorial-prose">{RESEARCH_TOPIC.introduction}</p>
        </div>
      </div>
    </>
  );
}
