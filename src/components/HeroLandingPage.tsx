import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  HeartHandshake,
  Layers,
  Lock,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import heroSafetyImg from '../assets/images/hero_safety_engineering_1797707988628.jpg';
import { STUDIO_PASSCODE } from '../services/storageService';

interface HeroLandingPageProps {
  alreadyUnlocked: boolean;
  onUnlockSuccess: () => void;
  onReturnToStudio: () => void;
}

const FEATURES = [
  {
    icon: BookOpen,
    title: 'All 11 Elements (Zero-Jargon + Pro Mode)',
    description:
      'Plain-English analogies and everyday workplace examples side-by-side with strict NEBOSH terminology across every GIC1 and GIC2 sub-topic.',
  },
  {
    icon: Layers,
    title: 'Interactive Flashcards & Legal Limits Vault',
    description:
      'Instant recall drills for PDCA, SMART, SREDIM, TILE, ERICPD, noise and vibration limits, RCD thresholds, LOLER/LEV intervals, and ISO 7010 safety signs.',
  },
  {
    icon: ClipboardCheck,
    title: 'GIC1 / IG1 Scenario Exam Simulator',
    description:
      'Three built-in 100-mark case studies, Command Word coaching, evidence highlighter, notes scratchpad, strict AI examiner grading, and closing interview prep.',
  },
  {
    icon: FileSpreadsheet,
    title: 'GIC2 / IG2 Practical Risk Assessment Builder',
    description:
      'Guided 4-part official template with all 20 hazard categories, interactive 5×5 matrix, Hierarchy of Control checks, and live 60-point referral protection.',
  },
];

export function HeroLandingPage({
  alreadyUnlocked,
  onUnlockSuccess,
  onReturnToStudio,
}: HeroLandingPageProps) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleStartClick = () => {
    if (alreadyUnlocked) {
      onReturnToStudio();
      return;
    }
    inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => inputRef.current?.focus(), 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === STUDIO_PASSCODE) {
      setError(null);
      onUnlockSuccess();
      return;
    }
    setError('Invalid passcode. Please enter the 4-digit learner access code to continue.');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Clean Top Brand Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0284C7] text-white shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <span className="font-display text-sm font-bold text-[#0F172A] block">
                NEBOSH IGC Mastery Studio
              </span>
              <span className="text-[11px] text-slate-500 block">
                GIC1 & GIC2 · Built by Fahad Chaudhry
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleStartClick}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] hover:bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {alreadyUnlocked ? 'Return to Studio' : 'Start Mastering Now'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#0F172A] text-white">
          {/* Subtle architectural background photo overlay */}
          <img
            src={heroSafetyImg}
            alt="Modern industrial workplace safety engineering environment"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/95 via-[#0F172A]/90 to-[#1E3A8A]/85" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Hero Copy */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/15 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wide text-sky-200">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" />
                  100% FREE NEBOSH IGC (GIC1 & GIC2) COMPLETE MASTERY PLATFORM
                </div>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-white">
                  Master NEBOSH IGC From Zero to Distinction — Built for Real Learners & Future
                  HSE Leaders
                </h1>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                  A complete, structured, plain-English and exam-grade training studio covering all
                  11 Elements of Management of Health & Safety (GIC1/IG1) and Practical Risk
                  Assessment (GIC2/IG2)—complete with visual explainers, interactive flashcards, RRC
                  textbook drills, 100-mark scenario simulators, and a 60-point Risk Assessment
                  builder.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={handleStartClick}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
                  >
                    {alreadyUnlocked ? 'Return to Mastery Studio' : 'Start Mastering Now'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <div className="flex items-center gap-3 text-xs text-slate-300 font-mono tabular-nums">
                    <span>11 Elements</span>
                    <span className="text-slate-600">·</span>
                    <span>113 Flashcards</span>
                    <span className="text-slate-600">·</span>
                    <span>117 Study Qs</span>
                  </div>
                </div>
              </div>

              {/* Prominent One-Time Passcode Unlock Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-200 bg-white text-[#0F172A] shadow-2xl p-6 sm:p-7 space-y-5">
                  {alreadyUnlocked ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 shrink-0">
                          <Unlock className="h-5 w-5" />
                        </div>
                        <div>
                          <h2 className="text-base font-bold text-[#0F172A]">
                            Studio Already Unlocked
                          </h2>
                          <p className="text-xs text-slate-500">
                            Free Access Edition · All progress auto-saved
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Welcome back! This browser is already unlocked so you can jump straight back
                        into your syllabus drills, GIC1 mock exams, and GIC2 Risk Assessment drafts.
                      </p>
                      <button
                        type="button"
                        onClick={onReturnToStudio}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] px-4 py-3 text-sm font-bold text-white transition-colors cursor-pointer"
                      >
                        Return to Mastery Studio
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 border border-sky-200 text-[#0284C7] shrink-0">
                          <Lock className="h-5 w-5" />
                        </div>
                        <div>
                          <h2 className="text-base font-bold text-[#0F172A]">
                            Enter Access Passcode to Launch Studio
                          </h2>
                          <p className="text-xs text-slate-500">
                            No sign-up, email, or account required
                          </p>
                        </div>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-4">
                        <label className="block space-y-1.5 text-xs">
                          <span className="font-semibold text-[#0F172A]">
                            4-Digit Learner Passcode
                          </span>
                          <input
                            ref={inputRef}
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            autoComplete="off"
                            value={passcode}
                            onChange={(e) => {
                              setPasscode(e.target.value.replace(/\D/g, '').slice(0, 4));
                              if (error) setError(null);
                            }}
                            placeholder="••••"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3.5 text-center font-mono text-2xl font-bold tracking-[0.5em] text-[#0F172A] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-100"
                          />
                        </label>

                        {error && (
                          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs text-rose-900 flex items-start gap-2">
                            <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                            <span>{error}</span>
                          </div>
                        )}

                        <button
                          type="submit"
                          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] px-4 py-3 text-sm font-bold text-white shadow-xs transition-colors cursor-pointer"
                        >
                          <Unlock className="h-4 w-4" />
                          Unlock Mastery Studio
                        </button>
                      </form>

                      <p className="text-[11px] text-center text-slate-500 leading-relaxed">
                        Enter the 4-digit learner passcode once to unlock full access on this
                        browser. All study progress saves automatically right on your device.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Feature Highlights Grid */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-2xl space-y-2 mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              Everything Inside the Studio
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              Built to take complete beginners straight to Distinction
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 border border-sky-200 text-[#0284C7]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A]">{feat.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feat.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Why Fahad Chaudhry Built This — Founder's Story */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-16">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4 bg-[#1E3A8A] text-white p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-sky-200">
                  <HeartHandshake className="h-6 w-6" />
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold leading-snug">
                  Why I Built This — A Note from Fahad Chaudhry
                </h2>
              </div>
              <div className="space-y-1 border-t border-white/15 pt-4">
                <p className="text-sm font-bold text-white">Fahad Chaudhry</p>
                <p className="text-xs text-sky-200">Creator · NEBOSH IGC Mastery Studio</p>
              </div>
            </div>

            <div className="lg:col-span-8 p-7 sm:p-8 space-y-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              <p>
                I built <strong>NEBOSH IGC Mastery Studio</strong> first for my own exam
                preparation—and opened it completely free for anyone around the world who has the
                hunger to learn, pass, and build a career in Health, Safety & Environment (HSE)
                without expensive coaching barriers.
              </p>
              <p>
                Studying HSE shouldn’t feel buried under dense legal jargon or locked behind costly
                bootcamps. Every explainer, flashcard, textbook study drill, scenario simulator, and
                risk-assessment rubric here is structured so both complete beginners from
                non-technical backgrounds and experienced field professionals can understand every
                legal threshold, acronym, hazard control, and NEBOSH examiner rubric with 100%
                clarity.
              </p>
              <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#1E3A8A]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7]" />
                  Free for every learner
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7]" />
                  Mapped to 2026 GIC1 & GIC2
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7]" />
                  Zero accounts or paywalls
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 px-4 text-center text-xs text-slate-500">
        NEBOSH IGC Mastery Studio · Created by Fahad Chaudhry · Independent Free Study Edition
      </footer>
    </div>
  );
}
