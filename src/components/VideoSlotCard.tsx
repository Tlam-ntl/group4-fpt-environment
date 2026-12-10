import { useEffect, useState, type ChangeEvent } from 'react';
import { parseVideoEmbedUrl } from '../utils/researchLogic';

interface VideoSlotCardProps {
  testId: string;
  storageKey: string;
  localVideoPath: string;
  folderGuide: string;
  defaultUrl: string;
  title: string;
  caption: string;
}

export function VideoSlotCard({
  testId,
  storageKey,
  localVideoPath,
  folderGuide,
  defaultUrl,
  title,
  caption,
}: VideoSlotCardProps) {
  const [videoUrl, setVideoUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(storageKey) || defaultUrl;
    } catch {
      return defaultUrl;
    }
  });
  const [inputVal, setInputVal] = useState<string>(videoUrl);
  const [showUrlEditor, setShowUrlEditor] = useState<boolean>(false);
  const [inputError, setInputError] = useState<string>('');

  useEffect(() => {
    let hasCustomSaved = false;
    try {
      hasCustomSaved = Boolean(localStorage.getItem(storageKey));
    } catch {
      hasCustomSaved = false;
    }
    if (hasCustomSaved) return;

    let cancelled = false;
    fetch(localVideoPath, { method: 'HEAD' })
      .then((res) => {
        if (cancelled || !res.ok) return;
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        if (contentType && !contentType.includes('text/html')) {
          setVideoUrl(localVideoPath);
          setInputVal(localVideoPath);
        }
      })
      .catch(() => {
        // Ignore missing local folder file and retain default URL
      });

    return () => {
      cancelled = true;
    };
  }, [localVideoPath, storageKey]);

  const parsedVideo = parseVideoEmbedUrl(videoUrl);

  const handleSaveUrl = () => {
    const parsed = parseVideoEmbedUrl(inputVal);
    if (parsed.kind === 'invalid') {
      setInputError(parsed.error || 'Link video không hợp lệ.');
      return;
    }
    setVideoUrl(parsed.embedUrl);
    try {
      localStorage.setItem(storageKey, parsed.embedUrl);
    } catch {
      // ignore
    }
    setInputError('');
    setShowUrlEditor(false);
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setVideoUrl(objectUrl);
      setInputVal(objectUrl);
      setInputError('');
      setShowUrlEditor(false);
    }
  };

  return (
    <div
      className="border border-[rgba(20,20,20,0.22)] bg-[#EDEBE6]/60 p-3"
      data-testid={testId}
    >
      <div className="relative w-full aspect-video bg-[#141414] overflow-hidden">
        {parsedVideo.kind === 'video' ? (
          <video
            src={parsedVideo.embedUrl}
            controls
            className="w-full h-full object-contain block"
          />
        ) : (
          <iframe
            src={parsedVideo.embedUrl}
            title={title}
            className="w-full h-full border-0 block"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between text-[11px] text-[#6D6A63] mt-2 gap-2">
        <span className="font-['Newsreader',Georgia,serif] italic text-[13px] text-[#141414]">
          {caption}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowUrlEditor((v) => !v)}
            className="text-[10px] uppercase tracking-wider text-[#1F3FB0] hover:underline cursor-pointer"
          >
            {showUrlEditor ? 'Đóng' : 'Đổi link video'}
          </button>
          <span className="font-semibold tracking-[0.08em] uppercase text-[#1F3FB0]">
            GROUP 4 / FPT UNIVERSITY
          </span>
        </div>
      </div>

      {showUrlEditor && (
        <div className="mt-3 pt-3 border-t border-[rgba(20,20,20,0.15)] flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => {
                setInputVal(e.target.value);
                setInputError('');
              }}
              placeholder="Dán link YouTube, Google Drive, hoặc MP4..."
              className="flex-1 min-w-[200px] px-2.5 py-1 text-[12px] bg-white border border-[rgba(20,20,20,0.25)] text-[#141414] focus:outline-none focus:border-[#1F3FB0]"
            />
            <button
              type="button"
              onClick={handleSaveUrl}
              className="editorial-btn text-[11px] py-1"
            >
              Lưu link
            </button>
            <label className="editorial-btn text-[11px] py-1 cursor-pointer">
              Tải file
              <input
                type="file"
                accept="video/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
          <div className="text-[11px] text-[#6D6A63]">
            Thư mục lưu file video: <code className="text-[#141414]">{folderGuide}</code>
          </div>
          {inputError && <span className="text-[11px] text-red-600">{inputError}</span>}
        </div>
      )}
    </div>
  );
}
