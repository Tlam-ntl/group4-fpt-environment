import type { ChapterMeta } from '../data/researchData';

interface BookCoverProps {
  chapter: ChapterMeta;
  className?: string;
}

export function BookCover({ chapter, className = 'poster' }: BookCoverProps) {
  const num = chapter.year.slice(0, 2);
  return (
    <div
      className={className}
      style={{
        backgroundColor: chapter.bg,
        color: chapter.color,
      }}
    >
      <span className="book-kicker">RESEARCH PROJECT</span>
      <span className="book-number">{num}</span>
      <span className="book-name">{chapter.title}</span>
      <span className="book-bottom">GROUP 4 / VOL. {num}</span>
    </div>
  );
}
