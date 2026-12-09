export function ProductsChapter() {
  return (
    <>
      <div className="mask">
        <div className="rise chapter-section pb-4 border-b border-[rgba(20,20,20,0.18)]">
          <span className="chapter-kicker">Documentary Video Slot</span>

          <div
            className="border border-[rgba(20,20,20,0.22)] bg-[#EDEBE6]/60 p-3"
            data-testid="documentary-video-slot"
          >
            <div className="relative w-full aspect-video bg-[#141414] overflow-hidden">
              <iframe
                src="https://www.youtube.com/embed/6RGo590Fm6c"
                title="Group 4 — E-Waste Research Documentary Video"
                className="w-full h-full border-0 block"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap items-center justify-between text-[11px] text-[#6D6A63] mt-2 gap-2">
              <span className="font-['Newsreader',Georgia,serif] italic text-[13px] text-[#141414]">
                Phim tài liệu phóng sự: Thực trạng &amp; tác hại của rác thải điện tử
              </span>
              <span className="font-semibold tracking-[0.08em] uppercase text-[#1F3FB0]">
                GROUP 4 / FPT UNIVERSITY
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
