import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FilePlus2,
  Info,
  Lightbulb,
  Loader2,
  Pencil,
  Plus,
  Printer,
  ShieldAlert,
  Sparkles,
  Trash2,
  UserX,
  X,
} from 'lucide-react';
import {
  buildTopThreePriorityActionsFromHazards,
  COMMUNICATION_CHANNEL_OPTIONS,
  countWords,
  detectPossiblePersonalNames,
  evaluateIg2LiveChecks,
  getRiskBand,
  HIERARCHY_CONTROLS,
  IG2_HAZARD_CATEGORIES,
  LIKELIHOOD_LABELS,
  REVIEW_TRIGGER_OPTIONS,
  SEVERITY_LABELS,
  VERIFICATION_METHOD_OPTIONS,
  WHO_HARMED_PRESETS,
} from '../data/ig2Data';
import { IG2_SAMPLE_TEMPLATES } from '../data/ig2Templates';
import { ROMAN_URDU_IG2_PARTS } from '../data/romanUrduMentorData';
import {
  auditIg2AssessmentLocal,
  buildIg2RomanUrduFeedback,
} from '../services/localGraderService';
import type {
  AppProgressState,
  HierarchyControlType,
  Ig2PriorityAction,
  InstructorLanguage,
  LearnerMode,
  RiskAssessmentDoc,
  RiskHazardRow,
} from '../types';
import { Ig2OfficialReport } from './Ig2OfficialReport';
import { MentorNoteBox } from './MentorNoteBox';

interface RiskAssessmentBuilderProps {
  progress: AppProgressState;
  learnerMode: LearnerMode;
  instructorLanguage: InstructorLanguage;
  onSaveDoc: (doc: RiskAssessmentDoc) => void;
  onDeleteDoc: (docId: string) => void;
  onSelectDoc: (docId: string) => void;
}

type WizardStep = 1 | 2 | 3 | 4;

const STEP_META: Array<{ id: WizardStep; short: string; title: string; maxPts: number }> = [
  { id: 1, short: 'Part 1', title: 'Background & Methodology', maxPts: 10 },
  { id: 2, short: 'Part 2', title: 'Risk Table (10+ Hazards)', maxPts: 25 },
  { id: 3, short: 'Part 3', title: 'Top 3 Priority Actions', maxPts: 15 },
  { id: 4, short: 'Part 4', title: 'Review, Communicate & Check', maxPts: 10 },
];

const TIMESCALE_PRESETS = ['Immediate (24–48 hrs)', 'Within 7 days', 'Within 14 days', 'Within 1 month', 'Within 3 months', 'Ongoing'];

function createEmptyHazard(): RiskHazardRow {
  return {
    id: `haz-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    elementNumber: 8,
    category: 'Working at Height',
    hazard: '',
    whoHarmed: 'Full-time workers, Contractors',
    existingControls: '',
    initialLikelihood: 3,
    initialSeverity: 4,
    additionalControls: '',
    ericpdTypes: ['Isolate', 'Control'],
    hierarchyControls: ['Engineering', 'Administrative'],
    residualLikelihood: 1,
    residualSeverity: 4,
    actionOwner: 'Maintenance Supervisor',
    targetDate: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
    timescaleLabel: 'Within 14 days',
    priority: 'Short-term',
  };
}

function createEmptyPriorityAction(index: number): Ig2PriorityAction {
  return {
    id: `pa-${Date.now()}-${index}`,
    hazardId: '',
    actionTitle: '',
    responsibleRole: '',
    targetTimescale: '',
    moralArgument: '',
    legalArgument: '',
    financialArgument: '',
    likelihoodSeverityJustification: '',
  };
}

/** Interactive 5×5 Color-Coded Risk Rating Matrix */
function RiskMatrixPicker({
  label,
  likelihood,
  severity,
  onSelect,
}: {
  label: string;
  likelihood: number;
  severity: number;
  onSelect: (l: number, s: number) => void;
}) {
  const score = likelihood * severity;
  const band = getRiskBand(score);
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-[#0F172A]">{label}</span>
        <span
          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded font-mono tabular-nums text-xs font-bold ${band.bg}`}
        >
          {likelihood} × {severity} = {score} · {band.label}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[10px]">
          <thead>
            <tr>
              <th className="p-1 text-slate-500 text-left font-medium w-16">L ↓ / S →</th>
              {[1, 2, 3, 4, 5].map((s) => (
                <th key={s} className="p-1 text-center font-semibold text-slate-600">
                  {s}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[5, 4, 3, 2, 1].map((l) => (
              <tr key={l}>
                <td className="p-1 text-slate-600 font-semibold whitespace-nowrap">
                  {l} <span className="hidden sm:inline font-normal text-slate-400">{LIKELIHOOD_LABELS[l].slice(0, 6)}</span>
                </td>
                {[1, 2, 3, 4, 5].map((s) => {
                  const val = l * s;
                  const cellBand = getRiskBand(val);
                  const selected = l === likelihood && s === severity;
                  return (
                    <td key={s} className="p-0.5">
                      <button
                        type="button"
                        onClick={() => onSelect(l, s)}
                        title={`L${l} (${LIKELIHOOD_LABELS[l]}) × S${s} (${SEVERITY_LABELS[s]}) = ${val} (${cellBand.label})`}
                        className={`w-full h-7 rounded font-mono tabular-nums font-bold border transition-transform ${
                          selected
                            ? `${cellBand.bg} border-[#0F172A] ring-2 ring-[#0F172A]/40 scale-[1.03]`
                            : `${cellBand.cell} hover:brightness-95`
                        }`}
                      >
                        {val}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-500">
        <span>
          L={likelihood} ({LIKELIHOOD_LABELS[likelihood]}) · S={severity} ({SEVERITY_LABELS[severity]})
        </span>
        <div className="flex items-center gap-2">
          <span className="text-emerald-700 font-semibold">1–4 Low</span>
          <span className="text-sky-700 font-semibold">5–9 Med</span>
          <span className="text-amber-700 font-semibold">10–16 High</span>
          <span className="text-rose-700 font-semibold">17–25 V.High</span>
        </div>
      </div>
    </div>
  );
}

export function RiskAssessmentBuilder({
  progress,
  learnerMode,
  instructorLanguage,
  onSaveDoc,
  onDeleteDoc,
  onSelectDoc,
}: RiskAssessmentBuilderProps) {
  const activeDoc =
    progress.riskAssessments.find((d) => d.id === progress.activeRiskDocId) ??
    progress.riskAssessments[0];

  const [step, setStep] = useState<WizardStep>(1);
  const [reportMode, setReportMode] = useState(false);
  const [editingHazard, setEditingHazard] = useState<RiskHazardRow | null>(null);
  const [showAuditModal, setShowAuditModal] = useState(false);
  const [auditing, setAuditing] = useState(false);
  const [auditError, setAuditError] = useState<string | null>(null);

  const liveChecks = useMemo(() => evaluateIg2LiveChecks(activeDoc), [activeDoc]);

  // Personal-name checks specifically scoped to Part 1 & owner roles
  const part1NameHits = useMemo(
    () =>
      detectPossiblePersonalNames(
        `${activeDoc.siteDescription ?? ''} | ${activeDoc.siteActivities ?? ''} | ${activeDoc.methodology ?? ''}`
      ),
    [activeDoc.siteDescription, activeDoc.siteActivities, activeDoc.methodology]
  );

  const updateDoc = (patch: Partial<RiskAssessmentDoc>) => {
    onSaveDoc({ ...activeDoc, ...patch, updatedAt: new Date().toISOString() });
  };

  const handleCreateNewDoc = () => {
    const today = new Date().toISOString().slice(0, 10);
    const nextYear = new Date(Date.now() + 365 * 86400000).toISOString().slice(0, 10);
    const doc: RiskAssessmentDoc = {
      id: `ra-${Date.now()}`,
      title: 'Untitled GIC2 / IG2 Risk Assessment',
      organisation: '',
      siteDescription: '',
      assessorName: 'Health & Safety Officer (Role)',
      assessmentDate: today,
      reviewDate: nextYear,
      updatedAt: new Date().toISOString(),
      industry: '',
      workforceSize: '',
      shiftPatterns: '',
      siteActivities: '',
      methodology: '',
      standardsReferenced: 'ILO C155, ILO R164, ISO 45001, HSE Guidance',
      hazards: [],
      priorityActions: [
        createEmptyPriorityAction(1),
        createEmptyPriorityAction(2),
        createEmptyPriorityAction(3),
      ],
      reviewTriggers: [REVIEW_TRIGGER_OPTIONS[0], REVIEW_TRIGGER_OPTIONS[1]],
      communicationChannels: [COMMUNICATION_CHANNEL_OPTIONS[0], COMMUNICATION_CHANNEL_OPTIONS[2]],
      verificationMethods: [VERIFICATION_METHOD_OPTIONS[0], VERIFICATION_METHOD_OPTIONS[2]],
    };
    onSaveDoc(doc);
    setStep(1);
    setReportMode(false);
    setAuditError(null);
  };

  const handleExportCsv = () => {
    const headers = [
      'Element',
      'Category',
      'Hazard & How Harm Occurs',
      'Who Harmed',
      'Existing Controls',
      'Initial L',
      'Initial S',
      'Initial Rating',
      'Additional Controls',
      'Hierarchy of Control',
      'Residual L',
      'Residual S',
      'Residual Rating',
      'Responsible Role',
      'Timescale',
      'Priority',
    ];
    const esc = (v: string | number) => `"${String(v).replaceAll('"', '""')}"`;
    const rows = activeDoc.hazards.map((h) => [
      `El. ${h.elementNumber}`,
      h.category,
      h.hazard,
      h.whoHarmed,
      h.existingControls,
      h.initialLikelihood,
      h.initialSeverity,
      `${h.initialLikelihood * h.initialSeverity} (${getRiskBand(h.initialLikelihood * h.initialSeverity).label})`,
      h.additionalControls,
      (h.hierarchyControls ?? h.ericpdTypes).join(' -> '),
      h.residualLikelihood,
      h.residualSeverity,
      `${h.residualLikelihood * h.residualSeverity} (${getRiskBand(h.residualLikelihood * h.residualSeverity).label})`,
      h.actionOwner,
      h.timescaleLabel || h.targetDate,
      h.priority,
    ]);
    const csv = [headers, ...rows].map((r) => r.map(esc).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeDoc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'ig2-risk-assessment'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveHazard = () => {
    if (!editingHazard || !editingHazard.hazard.trim()) return;
    const exists = activeDoc.hazards.some((h) => h.id === editingHazard.id);
    const hazards = exists
      ? activeDoc.hazards.map((h) => (h.id === editingHazard.id ? editingHazard : h))
      : [...activeDoc.hazards, editingHazard];
    updateDoc({ hazards });
    setEditingHazard(null);
  };

  const handleDeleteHazard = (id: string) => {
    updateDoc({ hazards: activeDoc.hazards.filter((h) => h.id !== id) });
  };

  const handleToggleHierarchy = (type: HierarchyControlType) => {
    if (!editingHazard) return;
    const current = editingHazard.hierarchyControls ?? [];
    const next = current.includes(type)
      ? current.filter((c) => c !== type)
      : [...current, type];
    // Preserve official order Elimination -> Substitution -> Engineering -> Administrative -> PPE
    const ordered = HIERARCHY_CONTROLS.map((h) => h.type).filter((t) => next.includes(t));
    setEditingHazard({ ...editingHazard, hierarchyControls: ordered });
  };

  const handleToggleWhoPreset = (preset: string) => {
    if (!editingHazard) return;
    const parts = editingHazard.whoHarmed
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const exists = parts.some((p) => p.toLowerCase() === preset.toLowerCase());
    const next = exists
      ? parts.filter((p) => p.toLowerCase() !== preset.toLowerCase())
      : [...parts, preset];
    setEditingHazard({ ...editingHazard, whoHarmed: next.join(', ') });
  };

  // Ensure Part 3 always exposes 3 slots in UI
  const priorityActions: Ig2PriorityAction[] = useMemo(() => {
    const existing = activeDoc.priorityActions ?? [];
    const out = [...existing];
    while (out.length < 3) {
      out.push(createEmptyPriorityAction(out.length + 1));
    }
    return out.slice(0, 3);
  }, [activeDoc.priorityActions]);

  const updatePriorityAction = (idx: number, patch: Partial<Ig2PriorityAction>) => {
    const next = priorityActions.map((pa, i) => (i === idx ? { ...pa, ...patch } : pa));
    updateDoc({ priorityActions: next });
  };

  const handleAutoFillTop3 = () => {
    if (activeDoc.hazards.length === 0) return;
    const generated = buildTopThreePriorityActionsFromHazards(activeDoc.hazards);
    while (generated.length < 3) {
      generated.push(createEmptyPriorityAction(generated.length + 1));
    }
    updateDoc({ priorityActions: generated.slice(0, 3) });
  };

  const toggleDocArrayItem = (
    field: 'reviewTriggers' | 'communicationChannels' | 'verificationMethods',
    item: string
  ) => {
    const current = activeDoc[field] ?? [];
    const next = current.includes(item) ? current.filter((x) => x !== item) : [...current, item];
    updateDoc({ [field]: next });
  };

  const handleRunLocalAudit = () => {
    setAuditing(false);
    setAuditError(null);
    const result = auditIg2AssessmentLocal(activeDoc, learnerMode, instructorLanguage);
    updateDoc({ lastAiAudit: result });
    setShowAuditModal(true);
  };

  const handleLoadSampleTemplate = (templateId: string) => {
    const tpl = IG2_SAMPLE_TEMPLATES.find((t) => t.id === templateId);
    if (!tpl) return;
    const newDoc = tpl.build();
    onSaveDoc(newDoc);
    setStep(1);
    setReportMode(false);
    setAuditError(null);
    setShowAuditModal(false);
  };

  const lastSavedTime = useMemo(() => {
    const d = new Date(activeDoc.updatedAt);
    if (Number.isNaN(d.getTime())) return 'Saved locally';
    return `Auto-saved ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  }, [activeDoc.updatedAt]);

  if (reportMode) {
    return (
      <Ig2OfficialReport
        doc={activeDoc}
        onBack={() => setReportMode(false)}
        onExportCsv={handleExportCsv}
      />
    );
  }

  const estScore = liveChecks.estimatedRubricScore;
  const estPct = Math.min(100, (estScore / 60) * 100);
  const passingEstimate = estScore >= 36;
  const editorOwnerNames = editingHazard ? detectPossiblePersonalNames(editingHazard.actionOwner) : [];
  const editorPpeOnly =
    editingHazard !== null &&
    (editingHazard.hierarchyControls?.length ?? 0) === 1 &&
    editingHazard.hierarchyControls?.[0] === 'PPE';

  return (
    <div className="space-y-5">
      {/* Top Action Toolbar */}
      <section className="no-print bg-white border border-slate-200 rounded-xl shadow-xs p-4 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          <select
            value={activeDoc.id}
            onChange={(e) => onSelectDoc(e.target.value)}
            aria-label="Select saved risk assessment draft"
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-[#0F172A] max-w-[260px] sm:max-w-[320px] truncate focus:border-[#0284C7] focus:bg-white focus:outline-none"
          >
            {progress.riskAssessments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title} ({d.hazards.length} hazards)
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleCreateNewDoc}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-white px-3 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FilePlus2 className="w-3.5 h-3.5" />
            Blank Draft
          </button>

          <select
            value=""
            onChange={(e) => {
              if (e.target.value) {
                handleLoadSampleTemplate(e.target.value);
              }
            }}
            aria-label="Load Distinction-grade sample template"
            className="rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 px-3 py-2 text-xs font-semibold text-[#0284C7] cursor-pointer focus:border-[#0284C7] focus:outline-none"
          >
            <option value="">+ Load Sample Template…</option>
            {IG2_SAMPLE_TEMPLATES.map((tpl) => (
              <option key={tpl.id} value={tpl.id}>
                {tpl.label}
              </option>
            ))}
          </select>

          {progress.riskAssessments.length > 1 && (
            <button
              type="button"
              onClick={() => onDeleteDoc(activeDoc.id)}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 hover:bg-rose-50 px-2.5 py-2 text-xs font-semibold text-rose-700 whitespace-nowrap shrink-0"
              title="Delete current draft"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}

          <span className="text-[11px] text-slate-500 font-medium whitespace-nowrap">
            {lastSavedTime}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            CSV
          </button>

          <button
            type="button"
            onClick={() => setReportMode(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5 text-[#1E3A8A]" />
            Print / Official Report
          </button>

          <button
            type="button"
            onClick={handleRunLocalAudit}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Run 60-Point Rubric Audit
          </button>
        </div>
      </section>

      {/* Live NEBOSH Referral & 60-Point Rubric Checker Bar */}
      <section className="no-print bg-white border border-slate-200 rounded-xl shadow-xs p-4 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="space-y-1 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <ClipboardCheck className="w-4 h-4 text-[#0284C7]" />
              <span className="font-bold text-[#0F172A] uppercase tracking-wider text-[11px]">
                Live 2026 GIC2 / IG2 Rubric Checker
              </span>
              <span className="text-slate-300">·</span>
              <span
                className={`font-mono tabular-nums font-bold ${
                  passingEstimate ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                Est. {estScore}/60
              </span>
              <span className="text-slate-500">
                (Pass mark: <strong className="font-mono tabular-nums">36/60</strong>)
              </span>
            </div>
            <div className="relative h-2 w-full max-w-md rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  passingEstimate ? 'bg-emerald-600' : 'bg-[#0284C7]'
                }`}
                style={{ width: `${estPct}%` }}
              />
              {/* 36/60 = 60% pass mark tick */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-[#0F172A]"
                style={{ left: '60%' }}
                title="Pass mark: 36 / 60"
              />
            </div>
          </div>

          {activeDoc.lastAiAudit && !showAuditModal && (
            <button
              type="button"
              onClick={() => setShowAuditModal(true)}
              className="text-xs font-semibold text-[#0284C7] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Last Audit ({activeDoc.lastAiAudit.totalScore}/60 ·{' '}
              {activeDoc.lastAiAudit.predictedOutcome})
            </button>
          )}
        </div>

        {/* 4 Core Real-Time Referral Checks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          <div
            className={`rounded-lg border px-3 py-2 flex items-center gap-2 ${
              liveChecks.hasTenHazards
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            {liveChecks.hasTenHazards ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            )}
            <div className="min-w-0">
              <p className="font-semibold truncate">10+ Distinct Hazards</p>
              <p className="font-mono tabular-nums text-[11px] opacity-85">
                {liveChecks.hazardCount} / 10 entered
              </p>
            </div>
          </div>

          <div
            className={`rounded-lg border px-3 py-2 flex items-center gap-2 ${
              liveChecks.hasFiveCategories
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            {liveChecks.hasFiveCategories ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            )}
            <div className="min-w-0">
              <p className="font-semibold truncate">5+ Hazard Categories</p>
              <p className="font-mono tabular-nums text-[11px] opacity-85">
                {liveChecks.categoryCount} / 5 covered
              </p>
            </div>
          </div>

          <div
            className={`rounded-lg border px-3 py-2 flex items-center gap-2 ${
              liveChecks.hasNoTrivialHazards
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            {liveChecks.hasNoTrivialHazards ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <div className="min-w-0">
              <p className="font-semibold truncate">Zero Trivial Hazards</p>
              <p className="text-[11px] opacity-85 truncate">
                {liveChecks.hasNoTrivialHazards
                  ? 'No trivial terms flagged'
                  : `Flagged: ${liveChecks.trivialMatches.map((m) => m.term).join(', ')}`}
              </p>
            </div>
          </div>

          <div
            className={`rounded-lg border px-3 py-2 flex items-center gap-2 ${
              liveChecks.hasRealisticVariation && !liveChecks.allFiveByFive
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            {liveChecks.hasRealisticVariation && !liveChecks.allFiveByFive ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            )}
            <div className="min-w-0">
              <p className="font-semibold truncate">Realistic L×S Spread</p>
              <p className="text-[11px] opacity-85 truncate">
                {liveChecks.allFiveByFive
                  ? 'Warning: all rated 5×5 = 25!'
                  : `${liveChecks.distinctRatingsCount} distinct score(s)`}
              </p>
            </div>
          </div>
        </div>

        {/* Global Personal Name Warning */}
        {liveChecks.personalNameWarnings.length > 0 && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-900 flex items-start gap-2">
            <UserX className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <p>
              <strong>Anonymisation Warning:</strong> Possible personal name(s) detected (
              <span className="font-semibold">{liveChecks.personalNameWarnings.join(', ')}</span>).
              NEBOSH IG2 requires <strong>job titles</strong> (e.g., “Warehouse Supervisor”) instead
              of real people’s names to protect privacy and avoid referral.
            </p>
          </div>
        )}
      </section>

      {/* AI Examiner Pre-Submission Audit Panel */}
      {showAuditModal && (
        <section className="no-print bg-white border border-sky-200 rounded-xl shadow-xs p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                NEBOSH 2026 GIC2 / IG2 Offline Pre-Submission Audit
              </p>
              <h3 className="text-lg font-bold text-[#0F172A]">
                Smart 60-Point Rubric & Referral Review
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShowAuditModal(false)}
              className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              aria-label="Close audit panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {auditing ? (
            <div className="py-8 flex flex-col items-center justify-center gap-2 text-slate-600">
              <Loader2 className="w-6 h-6 animate-spin text-[#0284C7]" />
              <p className="text-sm font-medium">
                Checking all 4 parts against the 2026 60-point NEBOSH rubric & referral rules...
              </p>
            </div>
          ) : auditError ? (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Audit Check Issue</p>
                <p className="mt-0.5">{auditError}</p>
              </div>
            </div>
          ) : activeDoc.lastAiAudit ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-slate-50 border border-slate-200 p-4">
                <div>
                  <p className="text-xs text-slate-500">Predicted Outcome (Pass Mark: 36/60)</p>
                  <p
                    className={`text-2xl font-bold mt-0.5 ${
                      activeDoc.lastAiAudit.predictedOutcome === 'Pass'
                        ? 'text-emerald-700'
                        : 'text-rose-700'
                    }`}
                  >
                    {activeDoc.lastAiAudit.predictedOutcome === 'Pass'
                      ? 'PASS PROJECTED'
                      : 'REFERRAL RISK'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono tabular-nums text-3xl font-bold text-[#0F172A]">
                    {activeDoc.lastAiAudit.totalScore} / {activeDoc.lastAiAudit.maxScore}
                  </p>
                  <p className="text-xs text-slate-500">
                    Audited {new Date(activeDoc.lastAiAudit.auditedAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {activeDoc.lastAiAudit.summaryFeedback}
              </p>

              {/* Section Scores */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeDoc.lastAiAudit.sectionScores.map((sec, idx) => (
                  <div key={idx} className="rounded-lg border border-slate-200 p-3 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold text-[#0F172A]">
                      <span>{sec.part}</span>
                      <span className="font-mono tabular-nums text-[#0284C7]">
                        {sec.score}/{sec.maxScore}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-[#1E3A8A]"
                        style={{
                          width: `${Math.min(100, (sec.score / Math.max(1, sec.maxScore)) * 100)}%`,
                        }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">{sec.comment}</p>
                  </div>
                ))}
              </div>

              {/* Referral Risks */}
              {activeDoc.lastAiAudit.referralRisks.length > 0 && (
                <div className="rounded-lg border border-rose-200 bg-rose-50 p-3.5 space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-rose-600" />
                    Referral Risks Flagged ({activeDoc.lastAiAudit.referralRisks.length})
                  </h4>
                  <ul className="list-disc pl-5 text-xs text-rose-950 space-y-1">
                    {activeDoc.lastAiAudit.referralRisks.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    Key Strengths
                  </h4>
                  <ul className="list-disc pl-5 text-xs text-slate-800 space-y-1">
                    {activeDoc.lastAiAudit.strengths.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    Priority Fixes Before Export
                  </h4>
                  <ul className="list-disc pl-5 text-xs text-slate-800 space-y-1">
                    {activeDoc.lastAiAudit.priorityFixes.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {instructorLanguage === 'roman-urdu' && (
                <MentorNoteBox
                  language={instructorLanguage}
                  title="Roman Urdu Examiner Mentor Feedback"
                  note={
                    activeDoc.lastAiAudit.romanUrduFeedback ||
                    buildIg2RomanUrduFeedback(activeDoc, activeDoc.lastAiAudit)
                  }
                />
              )}
            </div>
          ) : null}
        </section>
      )}

      {/* 4-Step Official Wizard Navigation */}
      <nav className="no-print grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {STEP_META.map((item) => {
          const active = step === item.id;
          let statusLabel = '';
          let done = false;
          if (item.id === 1) {
            done = liveChecks.part1ProfileWords >= 120 && liveChecks.part1MethodWords >= 120;
            statusLabel = `${liveChecks.part1ProfileWords}w / ${liveChecks.part1MethodWords}w`;
          } else if (item.id === 2) {
            done = liveChecks.hasTenHazards && liveChecks.hasFiveCategories;
            statusLabel = `${liveChecks.hazardCount} hazards · ${liveChecks.categoryCount} cats`;
          } else if (item.id === 3) {
            done = liveChecks.part3CompleteCount === 3;
            statusLabel = `${liveChecks.part3CompleteCount}/3 justified`;
          } else {
            done = liveChecks.part4Complete;
            statusLabel = done ? 'Complete' : 'Needs details';
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setStep(item.id)}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                active
                  ? 'bg-[#0F172A] border-[#0F172A] text-white'
                  : 'bg-white border-slate-200 text-[#0F172A] hover:border-sky-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                <span className={active ? 'text-sky-300' : 'text-[#0284C7]'}>{item.short}</span>
                <span className={`font-mono tabular-nums ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                  {item.maxPts} pts
                </span>
              </div>
              <p className="text-xs sm:text-sm font-bold mt-1 leading-snug">{item.title}</p>
              <div className="mt-1.5 flex items-center gap-1 text-[11px]">
                {done && (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-emerald-300' : 'text-emerald-600'}`}
                  />
                )}
                <span className={active ? 'text-slate-300' : 'text-slate-500'}>{statusLabel}</span>
              </div>
            </button>
          );
        })}
      </nav>

      {/* ================= STEP 1: BACKGROUND & METHODOLOGY ================= */}
      {step === 1 && (
        <section className="bg-white border border-slate-200 rounded-xl shadow-xs p-5 sm:p-6 space-y-5">
          <div className="pb-3 border-b border-slate-100">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Part 1 — Background & Risk Assessment Methodology
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Give the examiner a crisp picture of your workplace and how you carried out the
              assessment. Always use <strong>job titles</strong> instead of real personal names.
            </p>
          </div>

          <MentorNoteBox
            language={instructorLanguage}
            title="Ustad / HSE Mentor Note — Part 1 (Roman Urdu)"
            note={ROMAN_URDU_IG2_PARTS[1]}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="space-y-1 text-xs">
              <span className="font-bold text-[#0F172A]">Assessment Title</span>
              <input
                type="text"
                value={activeDoc.title}
                onChange={(e) => updateDoc({ title: e.target.value })}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-bold text-[#0F172A]">Organisation Name (may be anonymised)</span>
              <input
                type="text"
                value={activeDoc.organisation}
                onChange={(e) => updateDoc({ organisation: e.target.value })}
                placeholder="e.g., Northport Logistics & Assembly Ltd."
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-bold text-[#0F172A]">Industry / Sector</span>
              <input
                type="text"
                value={activeDoc.industry ?? ''}
                onChange={(e) => updateDoc({ industry: e.target.value })}
                placeholder="e.g., Warehousing, Metal Fabrication, Construction"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-bold text-[#0F172A]">Workforce Size & Vulnerable Groups</span>
              <input
                type="text"
                value={activeDoc.workforceSize ?? ''}
                onChange={(e) => updateDoc({ workforceSize: e.target.value })}
                placeholder="e.g., 42 staff (including 3 agency pickers & 1 apprentice)"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-bold text-[#0F172A]">Shift Patterns & Operating Hours</span>
              <input
                type="text"
                value={activeDoc.shiftPatterns ?? ''}
                onChange={(e) => updateDoc({ shiftPatterns: e.target.value })}
                placeholder="e.g., Mon–Sat, 2 shifts (06:00–14:00, 14:00–22:00)"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-bold text-[#0F172A]">Assessor Role Title & Date</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={activeDoc.assessorName}
                  onChange={(e) => updateDoc({ assessorName: e.target.value })}
                  placeholder="e.g., Site H&S Advisor (Role)"
                  className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
                <input
                  type="date"
                  value={activeDoc.assessmentDate}
                  onChange={(e) => updateDoc({ assessmentDate: e.target.value })}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-2 text-xs font-mono text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>
            </label>
          </div>

          {/* Organisation Profile (~150-200 words) */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label htmlFor="ig2-profile" className="font-bold text-[#0F172A]">
                Organisation Profile & Site Activities
              </label>
              <span
                className={`font-mono tabular-nums font-semibold ${
                  liveChecks.part1ProfileWords >= 150 && liveChecks.part1ProfileWords <= 220
                    ? 'text-emerald-700'
                    : 'text-slate-500'
                }`}
              >
                {liveChecks.part1ProfileWords} words (Target: ~150–200 words)
              </span>
            </div>
            {learnerMode === 'beginner' && (
              <p className="text-[11px] text-[#0284C7] bg-sky-50 border border-sky-200 rounded-lg px-3 py-2 flex items-start gap-2">
                <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                Include: what the company produces/stores, building layout, who works there (plus
                visitors/contractors), shift hours, and who holds H&S responsibility by job title.
              </p>
            )}
            <textarea
              id="ig2-profile"
              rows={5}
              value={activeDoc.siteDescription}
              onChange={(e) => updateDoc({ siteDescription: e.target.value })}
              placeholder="Describe the organisation, industry, premises layout, key equipment/activities, workforce numbers, shift patterns, and H&S management roles (using job titles, NOT personal names)..."
              className="w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-100"
            />
          </div>

          {/* Risk Assessment Methodology (~200 words) */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label htmlFor="ig2-methodology" className="font-bold text-[#0F172A]">
                Risk Assessment Methodology
              </label>
              <span
                className={`font-mono tabular-nums font-semibold ${
                  liveChecks.part1MethodWords >= 170 && liveChecks.part1MethodWords <= 250
                    ? 'text-emerald-700'
                    : 'text-slate-500'
                }`}
              >
                {liveChecks.part1MethodWords} words (Target: ~200 words)
              </span>
            </div>
            {learnerMode === 'beginner' && (
              <p className="text-[11px] text-[#0284C7] bg-sky-50 border border-sky-200 rounded-lg px-3 py-2 flex items-start gap-2">
                <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                Explain HOW you did the assessment: physical inspection walkaround, talking to
                frontline workers & reps, reviewing accident logs / SDS / LOLER or LEV records,
                checking ILO/HSE standards, and scoring using the 5×5 Likelihood × Severity matrix.
              </p>
            )}
            <textarea
              id="ig2-methodology"
              rows={5}
              value={activeDoc.methodology ?? ''}
              onChange={(e) => updateDoc({ methodology: e.target.value })}
              placeholder="Outline your inspection walkaround, worker consultation interviews, document reviews (SDS, accident logs, maintenance certs), standards referenced (ILO C155, HSE guidance), and 5×5 L×S risk matrix criteria..."
              className="w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-100"
            />
          </div>

          <label className="block space-y-1 text-xs">
            <span className="font-bold text-[#0F172A]">Key Standards & Sources Referenced</span>
            <input
              type="text"
              value={activeDoc.standardsReferenced ?? ''}
              onChange={(e) => updateDoc({ standardsReferenced: e.target.value })}
              placeholder="e.g., ILO Convention C155, Recommendation R164, ISO 45001, HSE L23, HSG136, Manufacturers' manuals, SDS"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
            />
          </label>

          {part1NameHits.length > 0 && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900 flex items-start gap-2">
              <UserX className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>
                <strong>Personal Name Alert (Part 1):</strong> Check “
                <strong>{part1NameHits.join(', ')}</strong>” — replace any real personal names with
                job titles (e.g., “Maintenance Manager”, “Night Shift Supervisor”).
              </span>
            </div>
          )}

          <div className="flex justify-end pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] hover:bg-[#1E3A8A] px-5 py-2.5 text-xs font-semibold text-white"
            >
              Next: Part 2 Risk Table
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* ================= STEP 2: RISK ASSESSMENT TABLE (10+ HAZARDS) ================= */}
      {step === 2 && (
        <section className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl shadow-xs p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-[#0F172A]">
                  Part 2 — Risk Assessment Table (Target: 10+ Hazards · 5+ Categories)
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Covers all 20 official NEBOSH GIC2 categories across Elements 5–11. Rate risk
                  realistically using the 5×5 matrix and apply the Hierarchy of Control.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingHazard(createEmptyHazard())}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" />
                Add Hazard Row
              </button>
            </div>

            <MentorNoteBox
              language={instructorLanguage}
              title="Ustad / HSE Mentor Note — Part 2 (Roman Urdu)"
              note={ROMAN_URDU_IG2_PARTS[2]}
            />

            {liveChecks.allFiveByFive && (
              <div className="rounded-lg border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs text-rose-900 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Examiner Warning:</strong> Every hazard is currently rated{' '}
                  <strong className="font-mono">5 × 5 = 25</strong>. NEBOSH examiners expect
                  realistic differentiation across Low, Medium, High, and Very High risks — avoid
                  blanket maximum scores!
                </span>
              </div>
            )}

            {/* Hazard Rows Table */}
            {activeDoc.hazards.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 py-10 px-4 text-center space-y-2">
                <p className="text-sm font-semibold text-[#0F172A]">No hazards added yet</p>
                <p className="text-xs text-slate-500">
                  Click “Add Hazard Row” above to begin building at least 10 distinct workplace
                  hazards spanning 5 or more categories.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-left text-[#0F172A]">
                      <th className="p-2.5 w-8">#</th>
                      <th className="p-2.5 min-w-[140px]">Category (El.)</th>
                      <th className="p-2.5 min-w-[200px]">Hazard & Who Harmed</th>
                      <th className="p-2.5 text-center w-24">Initial L×S</th>
                      <th className="p-2.5 min-w-[200px]">Additional Controls & Hierarchy</th>
                      <th className="p-2.5 text-center w-24">Residual L×S</th>
                      <th className="p-2.5 min-w-[125px]">Role & Due</th>
                      <th className="p-2.5 w-20 text-right">Edit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeDoc.hazards.map((h, i) => {
                      const initScore = h.initialLikelihood * h.initialSeverity;
                      const resScore = h.residualLikelihood * h.residualSeverity;
                      const initBand = getRiskBand(initScore);
                      const resBand = getRiskBand(resScore);
                      const isTrivial = liveChecks.trivialMatches.some((m) => m.hazardId === h.id);
                      const hierarchy =
                        h.hierarchyControls && h.hierarchyControls.length > 0
                          ? h.hierarchyControls
                          : h.ericpdTypes;
                      return (
                        <tr
                          key={h.id}
                          className={`border-b border-slate-100 align-top ${
                            isTrivial ? 'bg-rose-50/50' : 'hover:bg-slate-50/80'
                          }`}
                        >
                          <td className="p-2.5 font-mono tabular-nums font-bold text-slate-500">
                            {i + 1}
                          </td>
                          <td className="p-2.5">
                            <p className="font-semibold text-[#0F172A]">{h.category}</p>
                            <p className="text-[11px] text-slate-500">Element {h.elementNumber}</p>
                          </td>
                          <td className="p-2.5 space-y-1">
                            <p className="text-slate-900 leading-snug">{h.hazard}</p>
                            <p className="text-[11px] text-slate-500">Who: {h.whoHarmed}</p>
                            {isTrivial && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-700">
                                <ShieldAlert className="w-3 h-3" /> Trivial hazard warning
                              </span>
                            )}
                          </td>
                          <td className="p-2.5 text-center">
                            <span
                              className={`inline-block rounded px-2 py-0.5 font-mono tabular-nums font-bold text-[11px] ${initBand.bg}`}
                            >
                              {h.initialLikelihood}×{h.initialSeverity}={initScore}
                            </span>
                            <p className="text-[10px] text-slate-500 mt-0.5">{initBand.label}</p>
                          </td>
                          <td className="p-2.5 space-y-1">
                            <p className="text-slate-800 leading-snug line-clamp-3">
                              {h.additionalControls}
                            </p>
                            {hierarchy.length > 0 && (
                              <p className="text-[10px] font-semibold text-[#1E3A8A]">
                                {hierarchy.join(' → ')}
                              </p>
                            )}
                          </td>
                          <td className="p-2.5 text-center">
                            <span
                              className={`inline-block rounded px-2 py-0.5 font-mono tabular-nums font-bold text-[11px] ${resBand.bg}`}
                            >
                              {h.residualLikelihood}×{h.residualSeverity}={resScore}
                            </span>
                            <p className="text-[10px] text-slate-500 mt-0.5">{resBand.label}</p>
                          </td>
                          <td className="p-2.5">
                            <p className="font-semibold text-[#0F172A]">{h.actionOwner}</p>
                            <p className="text-[11px] font-mono tabular-nums text-slate-500">
                              {h.timescaleLabel || h.targetDate}
                            </p>
                          </td>
                          <td className="p-2.5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() =>
                                setEditingHazard({
                                  ...h,
                                  hierarchyControls: h.hierarchyControls ?? [],
                                })
                              }
                              className="p-1.5 text-slate-500 hover:text-[#0284C7]"
                              title="Edit hazard"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteHazard(h.id)}
                              className="p-1.5 text-slate-500 hover:text-rose-600"
                              title="Delete hazard"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ArrowLeft className="w-4 h-4" />
                Part 1: Background
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] hover:bg-[#1E3A8A] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Next: Part 3 Top 3 Actions
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Add / Edit Hazard Modal */}
          {editingHazard && (
            <div className="fixed inset-0 z-50 bg-[#0F172A]/60 backdrop-blur-[1px] flex items-center justify-center p-4 overflow-y-auto">
              <div className="bg-white border border-slate-200 rounded-xl shadow-xl w-full max-w-4xl max-h-[92vh] overflow-y-auto">
                <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-5 py-3.5 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                      Part 2 Hazard Row Builder
                    </p>
                    <h3 className="text-base font-bold text-[#0F172A]">
                      {activeDoc.hazards.some((h) => h.id === editingHazard.id)
                        ? 'Edit Hazard & Controls'
                        : 'Add New Workplace Hazard'}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingHazard(null)}
                    className="p-1 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-5 space-y-5">
                  {/* Category dropdown (all 20 NEBOSH GIC2 categories) */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <label className="md:col-span-7 space-y-1 text-xs">
                      <span className="font-bold text-[#0F172A]">
                        Hazard Category (20 Official GIC2 Categories · Elements 5–11)
                      </span>
                      <select
                        value={editingHazard.category}
                        onChange={(e) => {
                          const opt = IG2_HAZARD_CATEGORIES.find((c) => c.label === e.target.value);
                          setEditingHazard({
                            ...editingHazard,
                            category: e.target.value,
                            elementNumber: opt?.elementNumber ?? editingHazard.elementNumber,
                          });
                        }}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                      >
                        {IG2_HAZARD_CATEGORIES.map((c) => (
                          <option key={c.id} value={c.label}>
                            El. {c.elementNumber} — {c.label}
                          </option>
                        ))}
                      </select>
                      <p className="text-[11px] text-slate-500 flex items-center gap-1">
                        <Info className="w-3 h-3 text-[#0284C7] shrink-0" />
                        {IG2_HAZARD_CATEGORIES.find((c) => c.label === editingHazard.category)?.hint}
                      </p>
                    </label>

                    <label className="md:col-span-5 space-y-1 text-xs">
                      <span className="font-bold text-[#0F172A]">Action Priority</span>
                      <select
                        value={editingHazard.priority}
                        onChange={(e) =>
                          setEditingHazard({
                            ...editingHazard,
                            priority: e.target.value as RiskHazardRow['priority'],
                          })
                        }
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                      >
                        <option value="Immediate">Immediate</option>
                        <option value="Short-term">Short-term</option>
                        <option value="Medium-term">Medium-term</option>
                        <option value="Ongoing">Ongoing</option>
                      </select>
                    </label>
                  </div>

                  {/* Hazard & Harm */}
                  <label className="block space-y-1 text-xs">
                    <span className="font-bold text-[#0F172A]">
                      Hazard & How Harm Occurs (Source + Event + Injury / Ill-Health)
                    </span>
                    <textarea
                      rows={2}
                      value={editingHazard.hazard}
                      onChange={(e) =>
                        setEditingHazard({ ...editingHazard, hazard: e.target.value })
                      }
                      placeholder="e.g., Forklift reversing through shared doorway without segregation — risk of crushing/fatal impact to pedestrians collecting delivery notes."
                      className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
                    />
                  </label>

                  {/* Who Might Be Harmed */}
                  <div className="space-y-1.5 text-xs">
                    <span className="font-bold text-[#0F172A] block">Who Might Be Harmed</span>
                    <div className="flex flex-wrap gap-1.5">
                      {WHO_HARMED_PRESETS.map((preset) => {
                        const selected = editingHazard.whoHarmed
                          .toLowerCase()
                          .includes(preset.toLowerCase());
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => handleToggleWhoPreset(preset)}
                            className={`px-2 py-1 rounded-md border text-[11px] font-medium transition-colors ${
                              selected
                                ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-300'
                            }`}
                          >
                            {preset}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      type="text"
                      value={editingHazard.whoHarmed}
                      onChange={(e) =>
                        setEditingHazard({ ...editingHazard, whoHarmed: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {/* Existing Controls */}
                  <label className="block space-y-1 text-xs">
                    <span className="font-bold text-[#0F172A]">Existing Control Measures</span>
                    <textarea
                      rows={2}
                      value={editingHazard.existingControls}
                      onChange={(e) =>
                        setEditingHazard({ ...editingHazard, existingControls: e.target.value })
                      }
                      placeholder="Describe controls currently in place on site (and any weaknesses or gaps)..."
                      className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
                    />
                  </label>

                  {/* Interactive 5x5 Matrices (Initial & Residual) */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <RiskMatrixPicker
                      label="Initial Risk Rating (L × S)"
                      likelihood={editingHazard.initialLikelihood}
                      severity={editingHazard.initialSeverity}
                      onSelect={(l, s) =>
                        setEditingHazard({
                          ...editingHazard,
                          initialLikelihood: l,
                          initialSeverity: s,
                        })
                      }
                    />
                    <RiskMatrixPicker
                      label="Residual Risk Rating (After Controls)"
                      likelihood={editingHazard.residualLikelihood}
                      severity={editingHazard.residualSeverity}
                      onSelect={(l, s) =>
                        setEditingHazard({
                          ...editingHazard,
                          residualLikelihood: l,
                          residualSeverity: s,
                        })
                      }
                    />
                  </div>

                  {editingHazard.residualLikelihood * editingHazard.residualSeverity >
                    editingHazard.initialLikelihood * editingHazard.initialSeverity && (
                    <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
                      <strong>Check Residual Risk:</strong> Residual risk is currently HIGHER than
                      initial risk. Additional controls should reduce likelihood and/or severity.
                    </div>
                  )}

                  {/* Hierarchy of Control Selector */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                      <span className="font-bold text-[#0F172A]">
                        Hierarchy of Control (Select in order: Most → Least Effective)
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Elimination → Substitution → Engineering → Administrative → PPE
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {HIERARCHY_CONTROLS.map((hc, idx) => {
                        const checked = (editingHazard.hierarchyControls ?? []).includes(hc.type);
                        return (
                          <button
                            key={hc.type}
                            type="button"
                            onClick={() => handleToggleHierarchy(hc.type)}
                            title={hc.example}
                            className={`rounded-lg border p-2 text-left transition-colors ${
                              checked
                                ? 'bg-[#0284C7] border-[#0284C7] text-white'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-300'
                            }`}
                          >
                            <span
                              className={`text-[10px] font-mono font-bold block ${
                                checked ? 'text-sky-100' : 'text-slate-400'
                              }`}
                            >
                              {idx + 1}. {hc.type}
                            </span>
                            <span
                              className={`text-[10px] leading-tight block mt-0.5 ${
                                checked ? 'text-white' : 'text-slate-500'
                              }`}
                            >
                              {hc.shortDesc}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {editorPpeOnly && (
                      <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5">
                        <strong>Hierarchy Warning:</strong> Relying solely on PPE loses marks in
                        NEBOSH IG2. Add higher-tier controls (Elimination, Substitution,
                        Engineering, or Administrative) first.
                      </p>
                    )}

                    <textarea
                      rows={3}
                      value={editingHazard.additionalControls}
                      onChange={(e) =>
                        setEditingHazard({ ...editingHazard, additionalControls: e.target.value })
                      }
                      placeholder="Write specific, actionable control measures citing technical standards where relevant (e.g., 110V CTE, RCD 30mA/30ms, LEV 14-month exam, EN 352 earmuffs >85 dB(A))..."
                      className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
                    />
                  </div>

                  {/* Owner Job Title & Target Timescale */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <label className="space-y-1">
                      <span className="font-bold text-[#0F172A]">Responsible Job Title</span>
                      <input
                        type="text"
                        value={editingHazard.actionOwner}
                        onChange={(e) =>
                          setEditingHazard({ ...editingHazard, actionOwner: e.target.value })
                        }
                        placeholder="e.g., Warehouse Operations Manager"
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                      />
                      {editorOwnerNames.length > 0 && (
                        <span className="text-[10px] text-rose-700 block">
                          Avoid personal names ({editorOwnerNames.join(', ')}) — use job title!
                        </span>
                      )}
                    </label>

                    <label className="space-y-1">
                      <span className="font-bold text-[#0F172A]">Target Timescale</span>
                      <select
                        value={editingHazard.timescaleLabel ?? 'Within 14 days'}
                        onChange={(e) =>
                          setEditingHazard({ ...editingHazard, timescaleLabel: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                      >
                        {TIMESCALE_PRESETS.map((ts) => (
                          <option key={ts} value={ts}>
                            {ts}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="space-y-1">
                      <span className="font-bold text-[#0F172A]">Target Date</span>
                      <input
                        type="date"
                        value={editingHazard.targetDate}
                        onChange={(e) =>
                          setEditingHazard({ ...editingHazard, targetDate: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-mono text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                      />
                    </label>
                  </div>
                </div>

                <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 px-5 py-3 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingHazard(null)}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveHazard}
                    disabled={!editingHazard.hazard.trim()}
                    className="rounded-lg bg-[#0F172A] hover:bg-[#1E3A8A] disabled:opacity-50 px-5 py-2 text-xs font-semibold text-white"
                  >
                    Save Hazard Row
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ================= STEP 3: ACTION PRIORITISATION & JUSTIFICATION (TOP 3) ================= */}
      {step === 3 && (
        <section className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl shadow-xs p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-[#0F172A]">
                  Part 3 — Action Prioritisation & Justification (Top 3 Actions)
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Select your 3 most urgent actions and justify EACH with Moral, Legal (ILO /
                  international standards), Financial, and Likelihood × Severity arguments.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAutoFillTop3}
                disabled={activeDoc.hazards.length === 0}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 hover:bg-sky-100 disabled:opacity-50 px-3.5 py-2 text-xs font-semibold text-[#0284C7] whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Pull Top 3 Highest-Risk Hazards
              </button>
            </div>

            <MentorNoteBox
              language={instructorLanguage}
              title="Ustad / HSE Mentor Note — Part 3 (Roman Urdu)"
              note={ROMAN_URDU_IG2_PARTS[3]}
            />

            <div className="space-y-5">
              {priorityActions.map((pa, idx) => (
                <div
                  key={pa.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
                    <span className="text-sm font-bold text-[#1E3A8A]">
                      Priority Action #{idx + 1}
                    </span>
                    <select
                      value={pa.hazardId}
                      onChange={(e) => {
                        const hz = activeDoc.hazards.find((h) => h.id === e.target.value);
                        if (hz) {
                          updatePriorityAction(idx, {
                            hazardId: hz.id,
                            actionTitle:
                              hz.additionalControls.slice(0, 140) || `Control ${hz.category} risk`,
                            responsibleRole: hz.actionOwner,
                            targetTimescale: hz.timescaleLabel || hz.targetDate,
                          });
                        } else {
                          updatePriorityAction(idx, { hazardId: '' });
                        }
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-[#0F172A] max-w-xs"
                    >
                      <option value="">Link to hazard row from Part 2...</option>
                      {activeDoc.hazards.map((h) => (
                        <option key={h.id} value={h.id}>
                          [{h.initialLikelihood * h.initialSeverity}] {h.category} —{' '}
                          {h.hazard.slice(0, 40)}...
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
                    <label className="md:col-span-6 space-y-1">
                      <span className="font-bold text-[#0F172A]">Action Summary</span>
                      <input
                        type="text"
                        value={pa.actionTitle}
                        onChange={(e) => updatePriorityAction(idx, { actionTitle: e.target.value })}
                        placeholder="e.g., Install fixed steel pedestrian barriers & side door in dispatch bay"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
                      />
                    </label>
                    <label className="md:col-span-3 space-y-1">
                      <span className="font-bold text-[#0F172A]">Responsible Job Title</span>
                      <input
                        type="text"
                        value={pa.responsibleRole}
                        onChange={(e) =>
                          updatePriorityAction(idx, { responsibleRole: e.target.value })
                        }
                        placeholder="e.g., Operations Manager"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
                      />
                    </label>
                    <label className="md:col-span-3 space-y-1">
                      <span className="font-bold text-[#0F172A]">Target Timescale</span>
                      <input
                        type="text"
                        value={pa.targetTimescale}
                        onChange={(e) =>
                          updatePriorityAction(idx, { targetTimescale: e.target.value })
                        }
                        placeholder="e.g., Immediate / 14 days"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <label className="space-y-1">
                      <div className="flex justify-between">
                        <span className="font-bold text-[#0F172A]">Moral Argument</span>
                        <span className="font-mono text-[10px] text-slate-500">
                          {countWords(pa.moralArgument)} words
                        </span>
                      </div>
                      <textarea
                        rows={3}
                        value={pa.moralArgument}
                        onChange={(e) =>
                          updatePriorityAction(idx, { moralArgument: e.target.value })
                        }
                        placeholder="Explain the human impact: risk of fatal/life-changing injury, suffering, family hardship, mental trauma, and worker morale..."
                        className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs leading-relaxed text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
                      />
                    </label>

                    <label className="space-y-1">
                      <div className="flex justify-between">
                        <span className="font-bold text-[#0F172A]">
                          Legal Argument (ILO / International Standards)
                        </span>
                        <span className="font-mono text-[10px] text-slate-500">
                          {countWords(pa.legalArgument)} words
                        </span>
                      </div>
                      <textarea
                        rows={3}
                        value={pa.legalArgument}
                        onChange={(e) =>
                          updatePriorityAction(idx, { legalArgument: e.target.value })
                        }
                        placeholder="Cite ILO Convention C155 (Art. 16), Recommendation R164, national legislation, risk of Prohibition/Improvement Notices, prosecution, fines, or civil claims..."
                        className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs leading-relaxed text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
                      />
                    </label>

                    <label className="space-y-1">
                      <div className="flex justify-between">
                        <span className="font-bold text-[#0F172A]">Financial Argument</span>
                        <span className="font-mono text-[10px] text-slate-500">
                          {countWords(pa.financialArgument)} words
                        </span>
                      </div>
                      <textarea
                        rows={3}
                        value={pa.financialArgument}
                        onChange={(e) =>
                          updatePriorityAction(idx, { financialArgument: e.target.value })
                        }
                        placeholder="Compare control cost against insured/uninsured losses: downtime, sick pay, investigation time, fines, higher premiums, lost contracts, damaged reputation..."
                        className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs leading-relaxed text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
                      />
                    </label>

                    <label className="space-y-1">
                      <div className="flex justify-between">
                        <span className="font-bold text-[#0F172A]">
                          Likelihood × Severity Justification
                        </span>
                        <span className="font-mono text-[10px] text-slate-500">
                          {countWords(pa.likelihoodSeverityJustification)} words
                        </span>
                      </div>
                      <textarea
                        rows={3}
                        value={pa.likelihoodSeverityJustification}
                        onChange={(e) =>
                          updatePriorityAction(idx, {
                            likelihoodSeverityJustification: e.target.value,
                          })
                        }
                        placeholder="Justify why this L×S rating fits site frequency & worst foreseeable harm, and how quickly the action reduces residual risk..."
                        className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs leading-relaxed text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ArrowLeft className="w-4 h-4" />
                Part 2: Risk Table
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] hover:bg-[#1E3A8A] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Next: Part 4 Review & Check
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ================= STEP 4: REVIEW, COMMUNICATE & CHECK ================= */}
      {step === 4 && (
        <section className="bg-white border border-slate-200 rounded-xl shadow-xs p-5 sm:p-6 space-y-6">
          <div className="pb-3 border-b border-slate-100">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Part 4 — Review, Communicate & Check
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Show how you will keep this risk assessment alive, share findings with every worker,
              and verify that all controls actually happen on time.
            </p>
          </div>

          <MentorNoteBox
            language={instructorLanguage}
            title="Ustad / HSE Mentor Note — Part 4 (Roman Urdu)"
            note={ROMAN_URDU_IG2_PARTS[4]}
          />

          {/* 4.1 Planned Review */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#1E3A8A]">1. Planned Review Date & Triggers</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <label className="space-y-1">
                <span className="font-bold text-[#0F172A]">Planned Annual Review Date</span>
                <input
                  type="date"
                  value={activeDoc.reviewDate}
                  onChange={(e) => updateDoc({ reviewDate: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-mono text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="space-y-1">
                <span className="font-bold text-[#0F172A]">
                  Follow-Up Responsible Role (Job Title)
                </span>
                <input
                  type="text"
                  value={activeDoc.followUpOwnerRole ?? ''}
                  onChange={(e) => updateDoc({ followUpOwnerRole: e.target.value })}
                  placeholder="e.g., Health & Safety Manager / Operations Director"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {REVIEW_TRIGGER_OPTIONS.map((opt) => {
                const checked = (activeDoc.reviewTriggers ?? []).includes(opt);
                return (
                  <label
                    key={opt}
                    className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-xs cursor-pointer ${
                      checked
                        ? 'bg-sky-50 border-sky-200 text-[#0F172A]'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleDocArrayItem('reviewTriggers', opt)}
                      className="mt-0.5 accent-[#0284C7]"
                    />
                    <span>{opt}</span>
                  </label>
                );
              })}
            </div>

            <textarea
              rows={2}
              value={activeDoc.reviewNotes ?? ''}
              onChange={(e) => updateDoc({ reviewNotes: e.target.value })}
              placeholder="Explain why you selected this review date and how early reviews will be triggered..."
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-xs text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
            />
          </div>

          {/* 4.2 Communication Channels */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-[#1E3A8A]">2. Worker Communication Channels</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {COMMUNICATION_CHANNEL_OPTIONS.map((opt) => {
                const checked = (activeDoc.communicationChannels ?? []).includes(opt);
                return (
                  <label
                    key={opt}
                    className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-xs cursor-pointer ${
                      checked
                        ? 'bg-sky-50 border-sky-200 text-[#0F172A]'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleDocArrayItem('communicationChannels', opt)}
                      className="mt-0.5 accent-[#0284C7]"
                    />
                    <span>{opt}</span>
                  </label>
                );
              })}
            </div>
            <textarea
              rows={2}
              value={activeDoc.communicationNotes ?? ''}
              onChange={(e) => updateDoc({ communicationNotes: e.target.value })}
              placeholder="Include how non-native speakers, night shifts, agency staff, and visiting contractors will receive the findings..."
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-xs text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
            />
          </div>

          {/* 4.3 Follow-Up Verification */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-[#1E3A8A]">3. Follow-Up Verification Methods</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {VERIFICATION_METHOD_OPTIONS.map((opt) => {
                const checked = (activeDoc.verificationMethods ?? []).includes(opt);
                return (
                  <label
                    key={opt}
                    className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-xs cursor-pointer ${
                      checked
                        ? 'bg-sky-50 border-sky-200 text-[#0F172A]'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleDocArrayItem('verificationMethods', opt)}
                      className="mt-0.5 accent-[#0284C7]"
                    />
                    <span>{opt}</span>
                  </label>
                );
              })}
            </div>
            <textarea
              rows={2}
              value={activeDoc.verificationNotes ?? ''}
              onChange={(e) => updateDoc({ verificationNotes: e.target.value })}
              placeholder="Explain how overdue actions will be escalated to senior leadership and checked for long-term effectiveness..."
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-xs text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="w-4 h-4" />
              Part 3: Top 3 Actions
            </button>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleRunLocalAudit}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Run 60-Point Audit (/60)
              </button>
              <button
                type="button"
                onClick={() => setReportMode(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] hover:bg-[#1E3A8A] px-5 py-2.5 text-xs font-semibold text-white"
              >
                <Printer className="w-4 h-4" />
                Open Official Report & Print
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
