import { useState } from 'react';
import { SURVEY_CHARTS, type SurveyChartItem } from '../../data/researchData';
import { computePieSlices } from '../../utils/researchLogic';
import { VideoSlotCard } from '../VideoSlotCard';

function EditorialDonutChart({ chart }: { chart: SurveyChartItem }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const slices = computePieSlices(chart.segments, 90, 90, 76, 40);

  return (
    <div className="py-5 border-b border-[rgba(20,20,20,0.16)] last:border-b-0 last:pb-1 flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[10.5px] font-semibold tracking-[0.09em] uppercase text-[#1F3FB0]">
          Figure {chart.figure}
        </span>
        <span className="text-[10.5px] font-semibold tracking-[0.09em] uppercase text-[#6D6A63] tabular-nums">
          {chart.responses}
        </span>
      </div>

      <div>
        <h3 className="font-['Newsreader',Georgia,serif] text-[20px] leading-snug font-normal m-0 text-[#141414]">
          {chart.questionEn}
        </h3>
        <p className="text-[12.5px] text-[#6D6A63] italic mt-1 mb-0">{chart.questionVi}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-6 items-center pt-1">
        <svg
          viewBox="0 0 180 180"
          className="w-[170px] h-[170px] mx-auto sm:mx-0 shrink-0"
          role="img"
          aria-label={`Donut chart for ${chart.questionEn}`}
        >
          {slices.map((slice, idx) => {
            const isActive = hoveredIdx === idx;
            const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
            return (
              <path
                key={slice.label}
                d={slice.pathData}
                fill={slice.color}
                stroke="#F4F2ED"
                strokeWidth="1.5"
                opacity={isDimmed ? 0.38 : 1}
                transform={isActive ? 'scale(1.03)' : 'scale(1)'}
                style={{
                  transformOrigin: '90px 90px',
                  transition: 'opacity 180ms ease, transform 200ms ease',
                }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            );
          })}
          <text
            x="90"
            y="86"
            textAnchor="middle"
            fill="#141414"
            fontSize="18"
            fontFamily="Newsreader, Georgia, serif"
          >
            {hoveredIdx !== null ? slices[hoveredIdx]?.percentLabel : '43'}
          </text>
          <text
            x="90"
            y="102"
            textAnchor="middle"
            fill="#6D6A63"
            fontSize="8.5"
            fontFamily="Inter Tight, sans-serif"
            letterSpacing="1"
          >
            {hoveredIdx !== null ? 'SHARE' : 'RESPONSES'}
          </text>
        </svg>

        <ul className="list-none p-0 m-0 flex flex-col tabular-nums">
          {slices.map((slice, idx) => {
            const isActive = hoveredIdx === idx;
            return (
              <li
                key={slice.label}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`flex items-center justify-between gap-3 py-2 border-b border-[rgba(20,20,20,0.12)] text-[13px] transition-opacity ${
                  hoveredIdx !== null && !isActive ? 'opacity-50' : 'opacity-100'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-2.5 h-2.5 shrink-0 inline-block"
                    style={{ backgroundColor: slice.color }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{slice.label}</span>
                </span>
                <span className="font-semibold text-[#141414] shrink-0">
                  {slice.percentLabel}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="editorial-prose text-[15px] leading-relaxed text-[#141414]/90 m-0">
        {chart.interpretation}
      </p>
    </div>
  );
}

export function FindingsChapter() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [showAll, setShowAll] = useState<boolean>(false);

  const visibleCharts = showAll ? SURVEY_CHARTS : [SURVEY_CHARTS[selectedIndex]];

  return (
    <>
      <div className="mask">
        <div className="rise chapter-section">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="chapter-kicker">Survey Charts &amp; Interpretation</span>
            <button
              type="button"
              className="editorial-btn"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? 'Single Chart View' : 'View All 6 Charts'}
            </button>
          </div>

          {!showAll && (
            <div className="flex flex-wrap gap-1.5 pt-1" role="tablist" aria-label="Survey figures">
              {SURVEY_CHARTS.map((chart, idx) => {
                const isSel = selectedIndex === idx;
                return (
                  <button
                    key={chart.id}
                    type="button"
                    role="tab"
                    aria-selected={isSel}
                    onClick={() => setSelectedIndex(idx)}
                    className={`px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.06em] uppercase border whitespace-nowrap transition-colors ${
                      isSel
                        ? 'bg-[#1F3FB0] border-[#1F3FB0] text-white'
                        : 'border-[rgba(20,20,20,0.28)] text-[#141414] hover:border-[#141414]'
                    }`}
                  >
                    {chart.shortLabel}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-col">
            {visibleCharts.map((chart) => (
              <EditorialDonutChart key={chart.id} chart={chart} />
            ))}
          </div>
        </div>
      </div>

      <div className="mask">
        <div className="rise chapter-section pb-4 border-b border-[rgba(20,20,20,0.18)]">
          <span className="chapter-kicker">Interview Video</span>

          <VideoSlotCard
            testId="interview-video-slot"
            storageKey="group4_interview_video_url"
            localVideoPath="./videos/trang-4-interview/interview.mp4"
            folderGuide="public/videos/trang-4-interview/interview.mp4"
            defaultUrl="https://www.youtube.com/embed/6RGo590Fm6c"
            title="Group 4 — E-Waste Research Student Interview Video"
            caption="Phỏng vấn sâu sinh viên: Nhận thức & thói quen xử lý rác thải điện tử"
          />
        </div>
      </div>
    </>
  );
}
