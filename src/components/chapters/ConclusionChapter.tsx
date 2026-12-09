import { useEffect, useState } from 'react';
import {
  DEFAULT_CONTRIBUTION_LOG,
  RECOMMENDATIONS,
  REFERENCES,
  RESEARCH_MATERIALS,
} from '../../data/researchData';
import { updateContributionEntry, type ContributionEntry } from '../../utils/researchLogic';

const CONTRIBUTION_STORAGE_KEY = 'fptu-ewaste-contribution-log-v1';

export function ConclusionChapter() {
  const [entries, setEntries] = useState<ContributionEntry[]>(() => {
    try {
      const saved = localStorage.getItem(CONTRIBUTION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === DEFAULT_CONTRIBUTION_LOG.length) {
          return parsed;
        }
      }
    } catch {
      // Fallback to default rows
    }
    return DEFAULT_CONTRIBUTION_LOG;
  });

  useEffect(() => {
    try {
      localStorage.setItem(CONTRIBUTION_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage write failure
    }
  }, [entries]);

  const handleUpdate = (
    id: string,
    patch: Partial<Pick<ContributionEntry, 'tasks' | 'deliverable' | 'status'>>
  ) => {
    setEntries((prev) => updateContributionEntry(prev, id, patch));
  };

  return (
    <>
      <div className="mask">
        <div className="rise chapter-section">
          <span className="chapter-kicker">Recommendations for FPT University</span>
          <ol className="list-none p-0 m-0 flex flex-col">
            {RECOMMENDATIONS.map((rec, idx) => (
              <li
                key={rec.title}
                className="py-3 border-b border-[rgba(20,20,20,0.18)] last:border-b-0 last:pb-0 flex flex-col gap-1"
              >
                <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#1F3FB0]">
                  0{idx + 1}. {rec.title}
                </span>
                <p className="editorial-prose text-[15px]">{rec.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mask">
        <div className="rise chapter-section">
          <span className="chapter-kicker">Contribution Log</span>

          <div className="overflow-x-auto">
            <table className="hairline-table">
              <thead>
                <tr>
                  <th className="w-[30%]">Member</th>
                  <th className="w-[70%]">Contribution Log</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry.id}>
                    <td>
                      <div className="font-medium text-[#141414]">{entry.name}</div>
                      <div className="text-[11px] text-[#6D6A63]">{entry.role}</div>
                    </td>
                    <td>
                      <textarea
                        rows={3}
                        value={entry.tasks}
                        onChange={(e) => handleUpdate(entry.id, { tasks: e.target.value })}
                        placeholder="Nhập nhiệm vụ / đóng góp..."
                        aria-label={`Contribution log for ${entry.name}`}
                        className="editorial-input resize-y min-h-[68px] leading-snug"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="mask">
        <div className="rise chapter-section">
          <span className="chapter-kicker">Research Materials &amp; References</span>
          <ul className="member-list">
            {RESEARCH_MATERIALS.map((mat) => (
              <li key={mat}>
                <span>{mat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
