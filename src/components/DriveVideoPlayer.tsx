import { parseDriveLinksFile } from '../utils/researchLogic';

interface DriveVideoPlayerProps {
  testId: string;
  rawLinksContent: string;
  titlePrefix: string;
}

export function DriveVideoPlayer({
  testId,
  rawLinksContent,
  titlePrefix,
}: DriveVideoPlayerProps) {
  const videos = parseDriveLinksFile(rawLinksContent);

  if (videos.length === 0) {
    return (
      <div
        className="border border-[rgba(20,20,20,0.22)] bg-[#EDEBE6]/60 p-3"
        data-testid={testId}
      >
        <div className="relative w-full aspect-video bg-[#141414] flex items-center justify-center overflow-hidden">
          <span className="font-['Newsreader',Georgia,serif] italic text-[14px] text-[#9A968E]">
            {titlePrefix}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4" data-testid={testId}>
      {videos.map((video, idx) => (
        <div
          key={video.fileId}
          className="border border-[rgba(20,20,20,0.22)] bg-[#EDEBE6]/60 p-3"
        >
          <div className="relative w-full aspect-video bg-[#141414] overflow-hidden">
            <iframe
              src={video.embedUrl}
              title={videos.length > 1 ? `${titlePrefix} ${idx + 1}` : titlePrefix}
              className="w-full h-full border-0 block"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          </div>
        </div>
      ))}
    </div>
  );
}
