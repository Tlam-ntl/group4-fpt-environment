import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { parseVideoEmbedUrl, type VideoEmbedResult } from '../../utils/researchLogic';

const VIDEO_URL_STORAGE_KEY = 'fptu-ewaste-doc-video-url-v1';

export function ProductsChapter() {
  const [urlInput, setUrlInput] = useState<string>(() => {
    try {
      return localStorage.getItem(VIDEO_URL_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [activeEmbed, setActiveEmbed] = useState<VideoEmbedResult | null>(() => {
    try {
      const saved = localStorage.getItem(VIDEO_URL_STORAGE_KEY);
      if (saved) {
        const parsed = parseVideoEmbedUrl(saved);
        return parsed.kind === 'invalid' ? null : parsed;
      }
    } catch {
      // Ignore storage error
    }
    return null;
  });
  const [localVideoUrl, setLocalVideoUrl] = useState<string>('');
  const [localVideoName, setLocalVideoName] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    return () => {
      if (localVideoUrl) {
        URL.revokeObjectURL(localVideoUrl);
      }
    };
  }, [localVideoUrl]);

  const handleEmbedSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = parseVideoEmbedUrl(urlInput);
    if (parsed.kind === 'invalid') {
      setErrorMsg(parsed.error || 'Invalid video URL.');
      return;
    }
    setErrorMsg('');
    if (localVideoUrl) {
      URL.revokeObjectURL(localVideoUrl);
      setLocalVideoUrl('');
      setLocalVideoName('');
    }
    setActiveEmbed(parsed);
    try {
      localStorage.setItem(VIDEO_URL_STORAGE_KEY, urlInput.trim());
    } catch {
      // Ignore storage error
    }
  };

  const handleLocalFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localVideoUrl) {
      URL.revokeObjectURL(localVideoUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    setLocalVideoUrl(objectUrl);
    setLocalVideoName(file.name);
    setActiveEmbed(null);
    setErrorMsg('');
  };

  const handleClear = () => {
    if (localVideoUrl) {
      URL.revokeObjectURL(localVideoUrl);
    }
    setLocalVideoUrl('');
    setLocalVideoName('');
    setActiveEmbed(null);
    setUrlInput('');
    setErrorMsg('');
    try {
      localStorage.removeItem(VIDEO_URL_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <>
      <div className="mask">
        <div className="rise chapter-section">
          <span className="chapter-kicker">Final Research Report</span>
          <p className="editorial-prose">
            The final report consolidates Group 4&apos;s campus observation, 43 quantitative survey
            responses, 5 bilingual qualitative interviews, and actionable e-waste collection
            recommendations tailored for FPT University students.
          </p>
          <ul className="member-list">
            <li>
              <span>Final Report — Executive Synthesis</span>
              <small>Chapters 01–05 Compiled</small>
            </li>
            <li>
              <span>Empirical Dataset &amp; Bilingual Protocol</span>
              <small>43 Survey · 5 Interviews</small>
            </li>
            <li>
              <span>Documentary Video Deliverable</span>
              <small>Group 4 Audiovisual Cut</small>
            </li>
          </ul>
        </div>
      </div>

      <div className="mask">
        <div className="rise chapter-section">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="chapter-kicker">Documentary Video Slot</span>
            {(activeEmbed || localVideoUrl) && (
              <button type="button" className="editorial-btn" onClick={handleClear}>
                Clear Video
              </button>
            )}
          </div>

          <form onSubmit={handleEmbedSubmit} className="flex flex-col sm:flex-row gap-2">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Paste YouTube, Vimeo, Google Drive, or MP4 link..."
              aria-label="Documentary video URL"
              className="editorial-input flex-1"
            />
            <button type="submit" className="editorial-btn primary">
              Embed Video
            </button>
            <label className="editorial-btn cursor-pointer">
              Upload Video File
              <input
                type="file"
                accept="video/*"
                className="sr-only"
                onChange={handleLocalFile}
              />
            </label>
          </form>

          {errorMsg && (
            <p className="text-[12px] text-[#9A3412] m-0" role="alert">
              {errorMsg}
            </p>
          )}

          <div
            className="border border-[rgba(20,20,20,0.22)] bg-[#EDEBE6]/60 p-3"
            data-testid="documentary-video-slot"
          >
            {localVideoUrl ? (
              <div>
                <video
                  src={localVideoUrl}
                  controls
                  className="w-full aspect-video bg-[#141414] block"
                />
                <div className="text-[11px] text-[#6D6A63] mt-2">
                  Local Video Loaded · {localVideoName}
                </div>
              </div>
            ) : activeEmbed ? (
              <div>
                {activeEmbed.kind === 'video' ? (
                  <video
                    src={activeEmbed.embedUrl}
                    controls
                    className="w-full aspect-video bg-[#141414] block"
                  />
                ) : (
                  <iframe
                    src={activeEmbed.embedUrl}
                    title="Group 4 Documentary Video"
                    className="w-full aspect-video border-0 bg-[#141414] block"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  />
                )}
                <div className="text-[11px] text-[#6D6A63] mt-2">
                  Embedded Source · {activeEmbed.provider}
                </div>
              </div>
            ) : (
              <div className="aspect-video border border-dashed border-[rgba(20,20,20,0.3)] bg-[#F4F2ED] flex flex-col items-center justify-center text-center p-6 gap-2">
                <div className="w-11 h-11 rounded-full border border-[#1F3FB0] flex items-center justify-center text-[#1F3FB0]">
                  <span className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[10px] border-l-[#1F3FB0] ml-1" />
                </div>
                <p className="font-['Newsreader',Georgia,serif] text-[20px] text-[#141414] m-0">
                  Documentary Screening Slot Ready
                </p>
                <p className="text-[12.5px] text-[#6D6A63] max-w-[44ch] m-0 leading-relaxed">
                  Paste your YouTube, Vimeo, or Google Drive link above—or load a local MP4/WebM
                  export—to embed the Group 4 documentary directly inside Chapter 06.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
