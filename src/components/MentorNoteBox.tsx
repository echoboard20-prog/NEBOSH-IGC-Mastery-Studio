import { MessageSquareHeart } from 'lucide-react';
import type { InstructorLanguage } from '../types';

interface MentorNoteBoxProps {
  language: InstructorLanguage;
  title?: string;
  note: string;
  compact?: boolean;
}

export function MentorNoteBox({
  language,
  title = 'Ustad / HSE Mentor Note (Roman Urdu)',
  note,
  compact = false,
}: MentorNoteBoxProps) {
  if (language !== 'roman-urdu' || !note.trim()) return null;

  return (
    <div
      className={`rounded-lg border border-sky-200 bg-gradient-to-r from-sky-50 to-blue-50/60 text-[#0F172A] ${
        compact ? 'px-3 py-2 text-xs' : 'px-4 py-3 text-xs sm:text-[13px]'
      }`}
    >
      <div className="flex items-start gap-2.5">
        <MessageSquareHeart
          className={`${compact ? 'h-3.5 w-3.5 mt-0.5' : 'h-4 w-4 mt-0.5'} text-[#0284C7] shrink-0`}
          aria-hidden="true"
        />
        <div className="space-y-0.5 leading-relaxed">
          <div className="font-bold text-[#1E3A8A] text-[11px] uppercase tracking-wider">
            {title}
          </div>
          <p className="text-slate-800">{note}</p>
        </div>
      </div>
    </div>
  );
}
