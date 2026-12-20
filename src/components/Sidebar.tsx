import {
  BookOpen,
  ClipboardCheck,
  FileSpreadsheet,
  History,
  Home,
  LayoutDashboard,
  Library,
  PlayCircle,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { NavTab } from '../types';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  completionPercent: number;
  completedCount: number;
  totalSubTopics: number;
  onOpenHistory: () => void;
  onOpenSettings: () => void;
  onViewWelcome: () => void;
}

const NAV_ITEMS: { id: NavTab; label: string; shortMeta: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Study Dashboard', shortMeta: 'Overview', icon: LayoutDashboard },
  { id: 'syllabus', label: 'Syllabus Mastery', shortMeta: 'Elements 1–11', icon: BookOpen },
  { id: 'video', label: '12-Hour Video Course', shortMeta: 'Urdu/Hindi Lecture', icon: PlayCircle },
  { id: 'exam', label: 'GIC1/IG1 Exam Simulator', shortMeta: 'Open-Book Tasks', icon: ClipboardCheck },
  { id: 'risk', label: 'GIC2/IG2 Risk Builder', shortMeta: '5×5 Matrix', icon: FileSpreadsheet },
  { id: 'vault', label: 'Quick Reference Vault', shortMeta: 'Limits & Acronyms', icon: Library },
];

export function Sidebar({
  activeTab,
  onSelectTab,
  mobileOpen,
  onCloseMobile,
  completionPercent,
  completedCount,
  totalSubTopics,
  onOpenHistory,
  onOpenSettings,
  onViewWelcome,
}: SidebarProps) {
  const handleSelect = (tab: NavTab) => {
    onSelectTab(tab);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex h-full flex-col bg-[#0F172A] text-white">
      <div className="flex items-center justify-between px-5 py-5 border-b border-slate-800">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-sky-400 rounded-md"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0284C7] text-white">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="font-display text-sm font-bold tracking-tight text-white whitespace-nowrap">
              NEBOSH IGC
            </div>
            <div className="text-xs text-slate-400 whitespace-nowrap">Mastery Studio</div>
          </div>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden rounded-md p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label="Main navigation" className="flex-1 space-y-1 px-3 py-5 overflow-y-auto">
        <div className="px-3 pb-2 text-xs font-medium text-slate-400">Study Modules</div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-sky-400 ${
                isActive
                  ? 'bg-[#1E3A8A] text-white'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#38BDF8]' : 'text-slate-400'}`}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium leading-tight truncate">{item.label}</div>
                <div
                  className={`text-xs leading-tight mt-0.5 truncate ${
                    isActive ? 'text-sky-200' : 'text-slate-400'
                  }`}
                >
                  {item.shortMeta}
                </div>
              </div>
            </button>
          );
        })}
      </nav>

      <div className="border-t border-slate-800 p-4 space-y-2.5">
        <div className="px-1">
          <div className="flex items-baseline justify-between text-xs mb-1.5">
            <span className="text-slate-300 font-medium">Exam Readiness</span>
            <span className="font-mono tabular-nums text-sky-300 font-semibold">
              {completionPercent}%
            </span>
          </div>
          <div
            className="h-2 w-full rounded-full bg-slate-800 overflow-hidden"
            role="progressbar"
            aria-valuenow={completionPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Overall exam readiness"
          >
            <div
              className="h-full rounded-full bg-[#0EA5E9] transition-all duration-300"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-slate-400 font-mono tabular-nums">
            {completedCount} of {totalSubTopics} sub-topics done
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onOpenHistory();
            onCloseMobile();
          }}
          className="w-full flex items-center gap-2 rounded-lg border border-sky-500/40 bg-sky-500/15 hover:bg-sky-500/25 px-3 py-2 text-xs font-semibold text-sky-100 transition-colors cursor-pointer"
        >
          <History className="h-3.5 w-3.5 text-sky-300 shrink-0" />
          My History & Logs
        </button>

        <button
          type="button"
          onClick={() => {
            onOpenSettings();
            onCloseMobile();
          }}
          className="w-full flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-800/60 hover:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
        >
          <Settings className="h-3.5 w-3.5 text-sky-400 shrink-0" />
          Stats, Backup & Settings
        </button>

        <button
          type="button"
          onClick={() => {
            onViewWelcome();
            onCloseMobile();
          }}
          className="w-full flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer"
        >
          <Home className="h-3.5 w-3.5 text-slate-400 shrink-0" />
          View Welcome / About Page
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-[264px] lg:flex-col lg:z-30">
        {navContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            aria-hidden="true"
            onClick={onCloseMobile}
          />
          <aside className="relative flex w-[272px] max-w-[85vw] flex-col shadow-xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
