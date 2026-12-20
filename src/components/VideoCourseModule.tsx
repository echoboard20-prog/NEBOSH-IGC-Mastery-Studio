import { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  Lightbulb,
  NotebookPen,
  Play,
  PlayCircle,
  RotateCcw,
} from 'lucide-react';
import { MentorNoteBox } from './MentorNoteBox';
import type { AppProgressState, InstructorLanguage, LearnerMode } from '../types';

const VIDEO_ID = 'SjQAQ7znXdc';
const WATCH_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}`;

interface VideoChapter {
  id: string;
  number: number;
  timestamp: string;
  seconds: number;
  title: string;
  unitBadge: string;
  linkedElementId?: string;
}

export const VIDEO_COURSE_CHAPTERS: VideoChapter[] = [
  {
    id: 'ch-01',
    number: 1,
    timestamp: '00:00',
    seconds: 0,
    title: 'Course Overview – NEBOSH IGC, GIC1 & GIC2',
    unitBadge: 'Intro',
  },
  {
    id: 'ch-02',
    number: 2,
    timestamp: '07:01',
    seconds: 421,
    title: 'Element 1 – Why Manage Workplace Health & Safety?',
    unitBadge: 'El. 1',
    linkedElementId: 'el-1',
  },
  {
    id: 'ch-03',
    number: 3,
    timestamp: '43:46',
    seconds: 2626,
    title: 'Element 2 – Safety Management Systems, HSG65, ISO 45001 & PDCA',
    unitBadge: 'El. 2',
    linkedElementId: 'el-2',
  },
  {
    id: 'ch-04',
    number: 4,
    timestamp: '1:05:40',
    seconds: 3940,
    title: 'Element 3 (3.1–3.2) – Safety Culture & How to Improve It',
    unitBadge: 'El. 3',
    linkedElementId: 'el-3',
  },
  {
    id: 'ch-05',
    number: 5,
    timestamp: '1:37:23',
    seconds: 5843,
    title: 'Element 3.3 – Human Factors (Organisational, Job & Individual)',
    unitBadge: 'El. 3',
    linkedElementId: 'el-3',
  },
  {
    id: 'ch-06',
    number: 6,
    timestamp: '1:54:26',
    seconds: 6866,
    title: 'Element 3.4 – Risk Assessment & Selecting Controls',
    unitBadge: 'El. 3',
    linkedElementId: 'el-3',
  },
  {
    id: 'ch-07',
    number: 7,
    timestamp: '2:39:28',
    seconds: 9568,
    title: 'Element 3 (3.5–3.8) – Managing Change, Safe Systems, Permits & Emergencies',
    unitBadge: 'El. 3',
    linkedElementId: 'el-3',
  },
  {
    id: 'ch-08',
    number: 8,
    timestamp: '3:28:50',
    seconds: 12530,
    title: 'Element 4 (4.1–4.2) – Monitoring, Incident Investigation & Reporting',
    unitBadge: 'El. 4',
    linkedElementId: 'el-4',
  },
  {
    id: 'ch-09',
    number: 9,
    timestamp: '4:40:49',
    seconds: 16849,
    title: 'Element 4 (4.3–4.4) – Auditing & Reviewing Safety Performance',
    unitBadge: 'El. 4',
    linkedElementId: 'el-4',
  },
  {
    id: 'ch-10',
    number: 10,
    timestamp: '5:11:06',
    seconds: 18666,
    title: 'Element 5 (5.1–5.3) – Noise, Vibration & Radiation',
    unitBadge: 'El. 5',
    linkedElementId: 'el-5',
  },
  {
    id: 'ch-11',
    number: 11,
    timestamp: '6:08:06',
    seconds: 22086,
    title: 'Element 5 (5.4–5.6) – Mental Ill Health, Violence & Substance Abuse',
    unitBadge: 'El. 5',
    linkedElementId: 'el-5',
  },
  {
    id: 'ch-12',
    number: 12,
    timestamp: '6:43:14',
    seconds: 24194,
    title: 'Element 6 – Musculoskeletal Health, ULDs & Load Handling',
    unitBadge: 'El. 6',
    linkedElementId: 'el-6',
  },
  {
    id: 'ch-13',
    number: 13,
    timestamp: '7:40:52',
    seconds: 27652,
    title: 'Element 7 – Chemical & Biological Agents',
    unitBadge: 'El. 7',
    linkedElementId: 'el-7',
  },
  {
    id: 'ch-14',
    number: 14,
    timestamp: '8:29:37',
    seconds: 30577,
    title: 'Element 8 – General Workplace Issues',
    unitBadge: 'El. 8',
    linkedElementId: 'el-8',
  },
  {
    id: 'ch-15',
    number: 15,
    timestamp: '9:27:58',
    seconds: 34078,
    title: 'Element 9 – Work Equipment Hazards & Controls',
    unitBadge: 'El. 9',
    linkedElementId: 'el-9',
  },
  {
    id: 'ch-16',
    number: 16,
    timestamp: '10:11:35',
    seconds: 36695,
    title: 'Element 10 – Fire Safety',
    unitBadge: 'El. 10',
    linkedElementId: 'el-10',
  },
  {
    id: 'ch-17',
    number: 17,
    timestamp: '11:03:56',
    seconds: 39836,
    title: 'Element 11 – Electricity & Electrical Safety',
    unitBadge: 'El. 11',
    linkedElementId: 'el-11',
  },
];

function parseTimestampToSeconds(raw: string): number | null {
  const cleaned = raw.trim();
  if (!cleaned) return null;
  if (/^\d+$/.test(cleaned)) {
    return parseInt(cleaned, 10);
  }
  const parts = cleaned.split(':').map((p) => Number(p));
  if (parts.some((n) => Number.isNaN(n) || n < 0)) return null;
  if (parts.length === 2) {
    const [m, s] = parts;
    return m * 60 + s;
  }
  if (parts.length === 3) {
    const [h, m, s] = parts;
    return h * 3600 + m * 60 + s;
  }
  return null;
}

interface VideoCourseModuleProps {
  progress: AppProgressState;
  learnerMode: LearnerMode;
  instructorLanguage: InstructorLanguage;
  onToggleWatchedChapter: (chapterId: string) => void;
  onUpdateBookmark: (timestamp: string) => void;
  onUpdateNotes: (notes: string) => void;
  onJumpToElement: (elementId: string) => void;
}

export function VideoCourseModule({
  progress,
  learnerMode,
  instructorLanguage,
  onToggleWatchedChapter,
  onUpdateBookmark,
  onUpdateNotes,
  onJumpToElement,
}: VideoCourseModuleProps) {
  const watchedIds = progress.watchedVideoChapters ?? [];
  const bookmarkTimestamp = progress.videoBookmarkTimestamp ?? '';
  const studyNotes = progress.videoStudyNotes ?? '';

  const [activeChapterId, setActiveChapterId] = useState<string>(VIDEO_COURSE_CHAPTERS[0].id);
  const [embedUrl, setEmbedUrl] = useState<string>(`https://www.youtube.com/embed/${VIDEO_ID}`);
  const [bookmarkFeedback, setBookmarkFeedback] = useState<string | null>(null);
  const [filterMode, setFilterMode] = useState<'all' | 'remaining' | 'watched'>('all');

  const activeChapter = useMemo(
    () =>
      VIDEO_COURSE_CHAPTERS.find((c) => c.id === activeChapterId) ?? VIDEO_COURSE_CHAPTERS[0],
    [activeChapterId]
  );

  const watchedCount = VIDEO_COURSE_CHAPTERS.filter((c) => watchedIds.includes(c.id)).length;
  const totalChapters = VIDEO_COURSE_CHAPTERS.length;
  const watchedPct = Math.round((watchedCount / totalChapters) * 100);

  const filteredChapters = useMemo(() => {
    if (filterMode === 'watched') {
      return VIDEO_COURSE_CHAPTERS.filter((c) => watchedIds.includes(c.id));
    }
    if (filterMode === 'remaining') {
      return VIDEO_COURSE_CHAPTERS.filter((c) => !watchedIds.includes(c.id));
    }
    return VIDEO_COURSE_CHAPTERS;
  }, [filterMode, watchedIds]);

  const handleSelectChapter = (chapter: VideoChapter) => {
    setActiveChapterId(chapter.id);
    setEmbedUrl(`https://www.youtube.com/embed/${VIDEO_ID}?start=${chapter.seconds}&autoplay=1`);
    setBookmarkFeedback(null);
  };

  const handleJumpToBookmark = () => {
    const secs = parseTimestampToSeconds(bookmarkTimestamp);
    if (secs === null) {
      setBookmarkFeedback('Enter a valid time such as 02:15:30 or 43:46 before jumping.');
      return;
    }
    setEmbedUrl(`https://www.youtube.com/embed/${VIDEO_ID}?start=${secs}&autoplay=1`);
    // Highlight nearest matching chapter at or before this timestamp
    const nearest = [...VIDEO_COURSE_CHAPTERS]
      .reverse()
      .find((c) => c.seconds <= secs);
    if (nearest) setActiveChapterId(nearest.id);
    setBookmarkFeedback(`Jumped player to ${bookmarkTimestamp.trim()}.`);
  };

  const handleResetPlayer = () => {
    setActiveChapterId(VIDEO_COURSE_CHAPTERS[0].id);
    setEmbedUrl(`https://www.youtube.com/embed/${VIDEO_ID}`);
    setBookmarkFeedback(null);
  };

  const activeIsWatched = watchedIds.includes(activeChapter.id);

  return (
    <div className="space-y-6">
      {/* Top Overview Header Card */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-[#0284C7]">12-Hour Video Masterclass</span>
              <span aria-hidden="true">·</span>
              <span>Urdu / Hindi Full Lecture</span>
              <span aria-hidden="true">·</span>
              <span>Elements 1–11 (17 Chapters)</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
              Complete NEBOSH IGC Lecture with Instant Chapter Jumpers
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
              {learnerMode === 'beginner'
                ? 'Watch one element at a time in simple Urdu/Hindi, jot down your pause timestamp so you never lose your spot, and immediately practice the matching flashcards and study questions inside Syllabus Mastery.'
                : 'Structured 12-hour video revision mapped directly to GIC1 (Elements 1–4) and GIC2 (Elements 5–11) learning outcomes. Use timestamp jumpers for targeted exam-prep revision.'}
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-4 min-w-[210px]">
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <span className="font-medium text-slate-600">Video Progress</span>
              <span className="font-mono font-bold tabular-nums text-[#0284C7]">{watchedPct}%</span>
            </div>
            <div className="mt-2 h-2 w-full rounded-full bg-slate-200 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  watchedPct === 100 ? 'bg-emerald-600' : 'bg-[#0284C7]'
                }`}
                style={{ width: `${watchedPct}%` }}
              />
            </div>
            <div className="mt-2 font-mono text-[11px] tabular-nums text-slate-500">
              {watchedCount} of {totalChapters} chapters watched
            </div>
          </div>
        </div>
      </section>

      {/* Bilingual Study Tip Banner */}
      <div className="rounded-xl border border-sky-200 bg-gradient-to-r from-sky-50 to-blue-50/70 p-4 text-xs sm:text-sm text-[#0F172A] space-y-2">
        <div className="flex items-start gap-2.5">
          <Lightbulb className="h-4 w-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1 leading-relaxed">
            <div className="font-bold text-[#1E3A8A] text-[11px] uppercase tracking-wider">
              Study Tip · English + Roman Urdu
            </div>
            <p className="text-slate-700">
              <strong>English:</strong> Watch one element chapter, note key acronyms and legal limits
              (like 80/85/87 dB(A), PDCA, ERICPD, TILE, LOLER 6/12 mo), mark it watched, and test
              yourself in the matching Syllabus element before moving on.
            </p>
            <p className="text-slate-800">
              <strong>Roman Urdu:</strong> Ek din mein sirf 1–2 chapters dekhein! Video dekhte waqt
              apna pause time neeche Bookmark box mein save kar lein taake kal wahin se resume ho
              sake. Concept Urdu/Hindi mein samjhein magar exam keywords (PDCA, ERICPD, ILO C155,
              110V CTE) hamesha <strong>English</strong> mein yaad rakhein.
            </p>
          </div>
        </div>
      </div>

      {/* Main Split Layout: Responsive 16:9 Player + Chapters Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Video Player + Attribution + Bookmark & Notes */}
        <div className="xl:col-span-7 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            {/* Active Chapter Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#0F172A] px-4 py-3 text-white">
              <div className="flex items-center gap-2 min-w-0">
                <PlayCircle className="h-4 w-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold text-sky-300 tabular-nums shrink-0">
                  {activeChapter.timestamp}
                </span>
                <span className="text-xs sm:text-sm font-medium truncate">
                  {activeChapter.title}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleWatchedChapter(activeChapter.id)}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    activeIsWatched
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700'
                  }`}
                >
                  {activeIsWatched ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Watched
                    </>
                  ) : (
                    <>
                      <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                      Mark Watched
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleResetPlayer}
                  title="Reset video to start"
                  className="inline-flex items-center justify-center rounded-md border border-slate-700 bg-slate-800 p-1 text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Prominent Attribution Banner (Above Player) */}
            <div className="px-4 py-2.5 bg-sky-50 border-b border-sky-200 text-xs text-[#0F172A] leading-relaxed">
              <strong className="font-bold text-[#1E3A8A]">Video Credits:</strong> All rights and
              credits go to{' '}
              <strong className="font-bold text-[#0F172A]">National Academy PCR Pvt Ltd</strong> —
              Original YouTube Lecture:{' '}
              <a
                href={WATCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0284C7] hover:underline break-all inline-flex items-center gap-1"
              >
                {WATCH_URL}
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Responsive 16:9 YouTube Embed */}
            <div className="relative w-full aspect-video bg-slate-950">
              <iframe
                key={embedUrl}
                src={embedUrl}
                title={`NEBOSH IGC 12-Hour Video Masterclass - ${activeChapter.title}`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>

            {/* Prominent Attribution Banner (Below Player) & Quick Actions */}
            <div className="px-4 py-3.5 bg-sky-50/70 border-t border-sky-200 space-y-2.5">
              <p className="text-xs text-[#0F172A] leading-relaxed">
                <strong className="font-bold text-[#1E3A8A]">Video Credits:</strong> All rights and
                credits go to{' '}
                <strong className="font-bold text-[#0F172A]">National Academy PCR Pvt Ltd</strong> —
                Original YouTube Lecture:{' '}
                <a
                  href={WATCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0284C7] hover:underline break-all inline-flex items-center gap-1"
                >
                  {WATCH_URL}
                  <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              </p>
              <div className="flex flex-wrap items-center justify-end gap-2 pt-1 border-t border-sky-200/70">
                {activeChapter.linkedElementId && (
                  <button
                    type="button"
                    onClick={() => onJumpToElement(activeChapter.linkedElementId!)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white hover:bg-sky-100 px-3 py-1.5 text-xs font-semibold text-[#0284C7] transition-colors cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Open {activeChapter.unitBadge} Notes
                  </button>
                )}
                <a
                  href={`${WATCH_URL}&t=${activeChapter.seconds}s`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors"
                >
                  Open Chapter on YouTube
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Resume Timestamp Bookmark & Study Notes */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Bookmark className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  Resume Timestamp Bookmark & Study Notes
                </h3>
              </div>
              <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-md px-2 py-0.5">
                Auto-saved locally & in JSON backup
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <label className="sm:col-span-5 block text-xs font-semibold text-slate-700">
                Exact Pause Time (e.g., 02:15:30)
                <div className="mt-1.5 relative">
                  <Clock
                    className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={bookmarkTimestamp}
                    onChange={(e) => {
                      onUpdateBookmark(e.target.value);
                      if (bookmarkFeedback) setBookmarkFeedback(null);
                    }}
                    placeholder="02:15:30"
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 pl-8 pr-3 py-2 font-mono text-sm tabular-nums text-[#0F172A] focus:bg-white focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
              </label>

              <div className="sm:col-span-7 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleJumpToBookmark}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Jump Player to Saved Time
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onUpdateBookmark(activeChapter.timestamp);
                    setBookmarkFeedback(
                      `Bookmarked chapter ${activeChapter.number} (${activeChapter.timestamp}).`
                    );
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
                >
                  Save Current ({activeChapter.timestamp})
                </button>
              </div>
            </div>

            {bookmarkFeedback && (
              <p className="text-xs font-medium text-[#0284C7]">{bookmarkFeedback}</p>
            )}

            <label className="block text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5 mb-1.5">
                <NotebookPen className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                Quick Urdu / English Revision Notes
              </span>
              <textarea
                rows={5}
                value={studyNotes}
                onChange={(e) => onUpdateNotes(e.target.value)}
                placeholder="Write key timestamps, formulas, legal limits, or Roman Urdu notes while watching (e.g., '01:08:00 - Safety culture bonus issue, revise El 3.1')..."
                className="w-full rounded-lg border border-slate-300 bg-slate-50/70 p-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:border-[#0284C7] focus:outline-none leading-relaxed"
              />
            </label>

            <MentorNoteBox
              language={instructorLanguage}
              title="Ustad / HSE Mentor Note (Roman Urdu) · Video Revision Trick"
              note="Video sirf dekhna kaafi nahi! Har important legal number aur acronym yahan note karein, phir upar 'Open El. X Notes' daba kar flashcards aur study questions se pakka kar lein."
              compact
            />
          </section>
        </div>

        {/* RIGHT COLUMN: Exact Element 1–11 Chapter Jumpers */}
        <aside className="xl:col-span-5 rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  Course Chapters & Element Jumpers
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Click any timestamp to jump directly inside the player
                </p>
              </div>
              <span className="font-mono text-xs font-bold tabular-nums text-[#1E3A8A] bg-blue-50 border border-blue-200 rounded-md px-2 py-1 shrink-0">
                {watchedCount}/{totalChapters}
              </span>
            </div>

            <div className="inline-flex items-center rounded-lg bg-slate-200/70 p-1 gap-1">
              {(
                [
                  { id: 'all', label: `All (${totalChapters})` },
                  { id: 'remaining', label: `Remaining (${totalChapters - watchedCount})` },
                  { id: 'watched', label: `Watched (${watchedCount})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilterMode(f.id)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    filterMode === f.id
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-100 max-h-[680px] overflow-y-auto">
            {filteredChapters.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                {filterMode === 'watched'
                  ? 'No chapters marked watched yet. Click the check circle beside any chapter as you finish it.'
                  : 'Mashallah! You have marked every single video chapter as watched!'}
              </div>
            ) : (
              filteredChapters.map((chapter) => {
                const isActive = chapter.id === activeChapterId;
                const isWatched = watchedIds.includes(chapter.id);

                return (
                  <div
                    key={chapter.id}
                    className={`flex items-start gap-2.5 p-3.5 transition-colors ${
                      isActive
                        ? 'bg-sky-50 border-l-4 border-l-[#0284C7]'
                        : 'hover:bg-slate-50 border-l-4 border-l-transparent'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleWatchedChapter(chapter.id)}
                      aria-label={
                        isWatched
                          ? `Mark chapter ${chapter.number} as unwatched`
                          : `Mark chapter ${chapter.number} as watched`
                      }
                      aria-pressed={isWatched}
                      title={isWatched ? 'Watched / Completed' : 'Mark as Watched / Completed'}
                      className="mt-0.5 shrink-0 rounded-full p-0.5 hover:bg-slate-200/70 transition-colors cursor-pointer"
                    >
                      {isWatched ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <Circle className="h-5 w-5 text-slate-300 hover:text-[#0284C7]" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectChapter(chapter)}
                      className="flex-1 min-w-0 text-left cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span
                          className={`font-mono text-xs font-bold tabular-nums rounded px-1.5 py-0.5 ${
                            isActive
                              ? 'bg-[#0284C7] text-white'
                              : 'bg-[#0F172A]/5 text-[#1E3A8A]'
                          }`}
                        >
                          {chapter.timestamp}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          {chapter.unitBadge}
                        </span>
                        {isActive && (
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284C7]">
                            · Playing
                          </span>
                        )}
                        {isWatched && !isActive && (
                          <span className="text-[10px] font-semibold text-emerald-700">
                            · Watched
                          </span>
                        )}
                      </div>
                      <div
                        className={`text-xs sm:text-[13px] leading-snug ${
                          isActive ? 'font-bold text-[#0F172A]' : 'font-medium text-slate-800'
                        }`}
                      >
                        {chapter.number}. {chapter.title}
                      </div>
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
