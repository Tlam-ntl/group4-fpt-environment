import test from 'node:test';
import assert from 'node:assert/strict';
import {
  mod,
  smoothstep,
  shortestChapterDelta,
  parseVideoEmbedUrl,
  computePieSlices,
  updateContributionEntry,
  type ContributionEntry,
} from './researchLogic';

test('mod handles negative numbers cleanly for circular bookshelf wrapping', () => {
  assert.equal(mod(-1, 6), 5);
  assert.equal(mod(6, 6), 0);
  assert.equal(mod(7, 6), 1);
});

test('smoothstep clamps between 0 and 1', () => {
  assert.equal(smoothstep(-0.5), 0);
  assert.equal(smoothstep(0.5), 0.5);
  assert.equal(smoothstep(1.5), 1);
});

test('shortestChapterDelta selects minimal rotation across 6 chapters', () => {
  assert.equal(shortestChapterDelta(6, 1, 6), 1);
  assert.equal(shortestChapterDelta(6, 5, 6), -1);
  assert.equal(shortestChapterDelta(11, 0, 6), 1);
});

test('parseVideoEmbedUrl converts YouTube, Vimeo, and Google Drive links', () => {
  const yt = parseVideoEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  assert.equal(yt.kind, 'iframe');
  assert.equal(yt.embedUrl, 'https://www.youtube.com/embed/dQw4w9WgXcQ');

  const ytShort = parseVideoEmbedUrl('https://youtu.be/dQw4w9WgXcQ');
  assert.equal(ytShort.kind, 'iframe');
  assert.equal(ytShort.embedUrl, 'https://www.youtube.com/embed/dQw4w9WgXcQ');

  const vimeo = parseVideoEmbedUrl('https://vimeo.com/123456789');
  assert.equal(vimeo.kind, 'iframe');
  assert.equal(vimeo.embedUrl, 'https://player.vimeo.com/video/123456789');

  const drive = parseVideoEmbedUrl('https://drive.google.com/file/d/1AbCdEfGhIjK/view?usp=sharing');
  assert.equal(drive.kind, 'iframe');
  assert.equal(drive.embedUrl, 'https://drive.google.com/file/d/1AbCdEfGhIjK/preview');

  const mp4 = parseVideoEmbedUrl('https://example.com/documentary.mp4');
  assert.equal(mp4.kind, 'video');
  assert.equal(mp4.provider, 'Direct Video');

  const blobVid = parseVideoEmbedUrl('blob:http://localhost:3000/some-guid');
  assert.equal(blobVid.kind, 'video');
  assert.equal(blobVid.provider, 'Local File');

  const localFolderVid = parseVideoEmbedUrl('./videos/trang-4-interview/interview.mp4');
  assert.equal(localFolderVid.kind, 'video');
  assert.equal(localFolderVid.provider, 'Folder Video');
});

test('parseVideoEmbedUrl rejects unsafe or empty URLs', () => {
  assert.equal(parseVideoEmbedUrl('').kind, 'invalid');
  assert.equal(parseVideoEmbedUrl('javascript:alert(1)').kind, 'invalid');
  assert.equal(parseVideoEmbedUrl('not a url').kind, 'invalid');
});

test('computePieSlices generates valid SVG arc paths matching segment count', () => {
  const slices = computePieSlices([
    { label: 'Friends', value: 86.0, color: '#1F3FB0' },
    { label: 'Website', value: 7.0, color: '#323c38' },
    { label: 'TikTok', value: 7.0, color: '#8C887E' },
  ]);
  assert.equal(slices.length, 3);
  assert.equal(slices[0].percentLabel, '86.0%');
  assert.ok(slices[0].pathData.startsWith('M '));
  assert.ok(slices[0].pathData.includes(' A '));
  assert.equal(computePieSlices([]).length, 0);
});

test('updateContributionEntry updates target member without mutating others', () => {
  const initial: ContributionEntry[] = [
    { id: '1', name: 'Nguyễn Quý Kỳ An', role: 'Team Leader', tasks: '', deliverable: '', status: 'Planned' },
    { id: '2', name: 'Nguyễn Thái Lâm', role: 'Member', tasks: '', deliverable: '', status: 'Planned' },
  ];
  const updated = updateContributionEntry(initial, '1', {
    tasks: 'Coordinate survey & final editing',
    status: 'In Progress',
  });
  assert.equal(updated[0].tasks, 'Coordinate survey & final editing');
  assert.equal(updated[0].status, 'In Progress');
  assert.equal(updated[1].tasks, '');
  assert.equal(initial[0].tasks, '');
});
