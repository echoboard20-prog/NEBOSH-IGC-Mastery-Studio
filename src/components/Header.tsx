import { BookOpen, GraduationCap, Languages, Menu, Settings, ShieldCheck } from 'lucide-react';
import type { InstructorLanguage, LearnerMode, NavTab } from '../types';

interface HeaderProps {
  activeTab: NavTab;
  learnerMode: LearnerMode;
  instructorLanguage: InstructorLanguage;
  onChangeMode: (mode: LearnerMode) => void;
  onChangeLanguage: (lang: InstructorLanguage) => void;
  onOpenMobileMenu: () => void;
  onOpenSettings: () => void;
}

const TAB_TITLES: Record<NavTab, { section: string; title: string }> = {
  dashboard: { section: 'Overview', title: 'Study Dashboard' },
  syllabus: { section: 'Elements 1–11', title: 'Syllabus Mastery' },
  video: { section: 'Urdu/Hindi Lecture', title: '12-Hour Video Masterclass' },
  exam: { section: 'Unit GIC1 / IG1', title: 'Exam Simulator' },
  risk: { section: 'Unit GIC2 / IG2', title: 'Risk Assessment Builder' },
  vault: { section: 'Reference', title: 'Quick Reference Vault' },
};

export function Header({
  activeTab,
  learnerMode,
  instructorLanguage,
  onChangeMode,
  onChangeLanguage,
  onOpenMobileMenu,
  onOpenSettings,
}: HeaderProps) {
  const info = TAB_TITLES[activeTab];

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-2 sm:gap-3 border-b border-slate-200 bg-white/95 backdrop-blur-sm px-3 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0 flex items-center gap-2 text-sm">
          <span className="hidden 2xl:inline text-slate-500 whitespace-nowrap">{info.section}</span>
          <span className="hidden 2xl:inline text-slate-300" aria-hidden="true">
            /
          </span>
          <h1 className="font-display text-sm sm:text-base lg:text-lg font-semibold tracking-tight text-[#0F172A] truncate">
            {info.title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {/* Clean Unlocked Free Access Badge */}
        <div className="hidden xl:inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-800 whitespace-nowrap shrink-0">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
          Passcode Unlocked • Free Access
        </div>

        {/* Language & Roman Urdu Mentor Switcher */}
        <div
          role="group"
          aria-label="Instructor language switcher"
          className={`inline-flex shrink-0 items-center rounded-lg p-1 border transition-colors ${
            instructorLanguage === 'roman-urdu'
              ? 'bg-sky-50 border-[#0284C7]/60'
              : 'bg-slate-100 border-slate-200'
          }`}
        >
          <button
            type="button"
            onClick={() => onChangeLanguage('en')}
            aria-pressed={instructorLanguage === 'en'}
            title="English Only"
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-[11px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              instructorLanguage === 'en'
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Languages className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>EN</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeLanguage('roman-urdu')}
            aria-pressed={instructorLanguage === 'roman-urdu'}
            title="English + Roman Urdu Instructor (Ustad Mentor)"
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              instructorLanguage === 'roman-urdu'
                ? 'bg-[#0284C7] text-white shadow-xs ring-1 ring-[#1E3A8A]/20'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {instructorLanguage === 'roman-urdu' && (
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden md:inline">
              {instructorLanguage === 'roman-urdu' ? 'Roman Urdu Mentor: ON' : 'Roman Urdu'}
            </span>
            <span className="md:hidden">
              {instructorLanguage === 'roman-urdu' ? 'UR: ON' : 'UR'}
            </span>
          </button>
        </div>

        {/* Learner Mode Toggle */}
        <div
          role="group"
          aria-label="Learner mode toggle"
          className="hidden sm:inline-flex shrink-0 items-center rounded-lg bg-slate-100 p-1 border border-slate-200"
        >
          <button
            type="button"
            onClick={() => onChangeMode('beginner')}
            aria-pressed={learnerMode === 'beginner'}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              learnerMode === 'beginner'
                ? 'bg-white text-[#0284C7] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">Beginner</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('pro')}
            aria-pressed={learnerMode === 'pro'}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              learnerMode === 'pro'
                ? 'bg-[#0F172A] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">Exam Pro</span>
          </button>
        </div>

        {/* Settings & Study Stats Button */}
        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Open Settings and Study Stats"
          title="Settings & Study Stats"
          className="inline-flex items-center justify-center h-9 w-9 sm:w-auto sm:px-2.5 gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-[#0284C7] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <Settings className="h-4 w-4 shrink-0" />
          <span className="hidden lg:inline">Settings</span>
        </button>
      </div>
    </header>
  );
}
