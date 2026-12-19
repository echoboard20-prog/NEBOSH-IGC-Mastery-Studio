import { useMemo, useState } from 'react';
import { Flame, Gauge, Search, BookA, Scale, ShieldAlert } from 'lucide-react';
import {
  ACRONYMS_VAULT,
  FIRE_CLASSES_VAULT,
  LEGAL_LIMITS_VAULT,
  SAFETY_SIGNS_VAULT,
} from '../data/vaultData';
import { ROMAN_URDU_VAULT_TABS } from '../data/romanUrduMentorData';
import { MentorNoteBox } from './MentorNoteBox';
import { SafetySignGraphic } from './SafetySignGraphic';
import type { InstructorLanguage, LearnerMode } from '../types';

interface VaultViewProps {
  learnerMode: LearnerMode;
  instructorLanguage: InstructorLanguage;
}

type VaultSubTab = 'limits' | 'acronyms' | 'signs' | 'fire' | 'checker';

export function VaultView({ learnerMode, instructorLanguage }: VaultViewProps) {
  const [subTab, setSubTab] = useState<VaultSubTab>('limits');
  const [search, setSearch] = useState('');
  const [limitCategory, setLimitCategory] = useState<string>('ALL');

  // Interactive exposure checker state
  const [noiseInput, setNoiseInput] = useState('86');
  const [havInput, setHavInput] = useState('3.2');
  const [wbvInput, setWbvInput] = useState('0.7');
  const [rcdMaInput, setRcdMaInput] = useState('30');
  const [rcdMsInput, setRcdMsInput] = useState('25');

  const limitCategories = useMemo(
    () => ['ALL', ...Array.from(new Set(LEGAL_LIMITS_VAULT.map((l) => l.category)))],
    []
  );

  const filteredLimits = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LEGAL_LIMITS_VAULT.filter((item) => {
      if (limitCategory !== 'ALL' && item.category !== limitCategory) return false;
      if (!q) return true;
      return (
        item.category.toLowerCase().includes(q) ||
        item.parameter.toLowerCase().includes(q) ||
        item.limitValue.toLowerCase().includes(q) ||
        item.actionRequired.toLowerCase().includes(q)
      );
    });
  }, [search, limitCategory]);

  const filteredAcronyms = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ACRONYMS_VAULT.filter(
      (item) =>
        !q ||
        item.acronym.toLowerCase().includes(q) ||
        item.expansion.toLowerCase().includes(q) ||
        item.beginnerMeaning.toLowerCase().includes(q) ||
        item.proUsage.toLowerCase().includes(q)
    );
  }, [search]);

  const filteredSigns = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SAFETY_SIGNS_VAULT.filter(
      (s) =>
        !q ||
        s.category.toLowerCase().includes(q) ||
        s.shape.toLowerCase().includes(q) ||
        s.colourScheme.toLowerCase().includes(q) ||
        s.meaning.toLowerCase().includes(q) ||
        s.examples.some((ex) => ex.toLowerCase().includes(q))
    );
  }, [search]);

  const evaluateNoise = (val: number) => {
    if (Number.isNaN(val)) return { label: 'Enter a number', cls: 'text-slate-500', note: '' };
    if (val >= 87) return { label: 'ABOVE ELV (87 dB)', cls: 'text-red-700', note: 'Illegal at the ear even with PPE. Immediate reduction required.' };
    if (val >= 85) return { label: 'ABOVE UPPER EAV (85 dB)', cls: 'text-amber-700', note: 'Mandatory Hearing Protection Zone, signage, EN 352 wear, audiometry.' };
    if (val >= 80) return { label: 'ABOVE LOWER EAV (80 dB)', cls: 'text-[#0284C7]', note: 'Risk assessment, training, hearing protection available on request.' };
    return { label: 'BELOW LEAV (< 80 dB)', cls: 'text-emerald-700', note: 'Below statutory action thresholds.' };
  };

  const evaluateHav = (val: number) => {
    if (Number.isNaN(val)) return { label: 'Enter a number', cls: 'text-slate-500', note: '' };
    if (val >= 5.0) return { label: 'AT / ABOVE ELV (5.0 m/s²)', cls: 'text-red-700', note: 'Maximum daily exposure exceeded. Stop/reduce trigger time immediately.' };
    if (val >= 2.5) return { label: 'AT / ABOVE EAV (2.5 m/s²)', cls: 'text-amber-700', note: 'Implement technical controls, rotation, and health surveillance.' };
    return { label: 'BELOW EAV (< 2.5 m/s²)', cls: 'text-emerald-700', note: 'Continue routine tool maintenance and low-vibration procurement.' };
  };

  const evaluateWbv = (val: number) => {
    if (Number.isNaN(val)) return { label: 'Enter a number', cls: 'text-slate-500', note: '' };
    if (val >= 1.15) return { label: 'AT / ABOVE ELV (1.15 m/s²)', cls: 'text-red-700', note: 'Maximum daily spinal vibration exceeded. Immediate intervention required.' };
    if (val >= 0.5) return { label: 'AT / ABOVE EAV (0.5 m/s²)', cls: 'text-amber-700', note: 'Maintain seats/haul roads, rotate drivers, monitor health.' };
    return { label: 'BELOW EAV (< 0.5 m/s²)', cls: 'text-emerald-700', note: 'Below action value threshold.' };
  };

  const evaluateRcd = (ma: number, ms: number) => {
    if (Number.isNaN(ma) || Number.isNaN(ms)) return { label: 'Enter ratings', cls: 'text-slate-500', note: '' };
    if (ma <= 30 && ms <= 30) {
      return { label: 'COMPLIANT (≤ 30 mA / ≤ 30 ms)', cls: 'text-emerald-700', note: 'Meets standard personnel electric shock protection rating.' };
    }
    return { label: 'INSUFFICIENT FOR PERSONNEL', cls: 'text-red-700', note: 'Does not meet the 30 mA / 30 ms standard for preventing fatal fibrillation.' };
  };

  const nEval = evaluateNoise(parseFloat(noiseInput));
  const hEval = evaluateHav(parseFloat(havInput));
  const wEval = evaluateWbv(parseFloat(wbvInput));
  const rEval = evaluateRcd(parseFloat(rcdMaInput), parseFloat(rcdMsInput));

  return (
    <div className="space-y-6">
      {/* Sub-navigation & Search */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
        <div
          role="tablist"
          aria-label="Quick reference sections"
          className="inline-flex flex-wrap items-center rounded-lg bg-slate-100 p-1 border border-slate-200 self-start gap-1"
        >
          {(
            [
              { id: 'limits', label: 'Limits & Numbers', icon: Scale },
              { id: 'acronyms', label: 'Acronyms', icon: BookA },
              { id: 'signs', label: 'Safety Signs', icon: ShieldAlert },
              { id: 'fire', label: 'Fire Classes', icon: Flame },
              { id: 'checker', label: 'Threshold Checker', icon: Gauge },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={subTab === t.id}
                onClick={() => {
                  setSubTab(t.id);
                  setSearch('');
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subTab === t.id
                    ? 'bg-white text-[#0F172A] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {(subTab === 'limits' || subTab === 'acronyms' || subTab === 'signs') && (
          <div className="relative flex-1 max-w-sm">
            <Search
              className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                subTab === 'limits'
                  ? 'Filter noise, LOLER, 110V, LEV...'
                  : subTab === 'acronyms'
                  ? 'Filter PDCA, SREDIM, ERICPD, TILE...'
                  : 'Filter red circle, mandatory, triangle...'
              }
              aria-label="Filter reference entries"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:border-[#0284C7] focus:outline-none"
            />
          </div>
        )}
      </div>

      <MentorNoteBox
        language={instructorLanguage}
        title={`Ustad / HSE Mentor Note (Roman Urdu) · ${
          subTab === 'limits'
            ? 'Legal Limits & Numbers'
            : subTab === 'acronyms'
            ? 'Acronyms'
            : subTab === 'signs'
            ? 'ISO 7010 Signs'
            : subTab === 'fire'
            ? 'Fire Classes'
            : 'Threshold Checker'
        }`}
        note={ROMAN_URDU_VAULT_TABS[subTab]}
      />

      {/* LEGAL LIMITS CARDS + TABLE */}
      {subTab === 'limits' && (
        <div className="space-y-4">
          {/* Quick Headline Cheat-Sheet Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { label: 'Noise Triggers', value: '80 / 85 / 87', sub: 'dB(A) LEP,d' },
              { label: 'HAV / WBV Limits', value: '2.5·5 / 0.5·1.15', sub: 'm/s² A(8)' },
              { label: 'RCD Personnel', value: '30 mA / 30 ms', sub: 'Shock trip' },
              { label: 'LOLER Intervals', value: '6 / 12 mo', sub: 'People / Goods' },
              { label: '110V CTE Fault', value: '55 V AC', sub: 'Max to earth' },
            ].map((card) => (
              <div key={card.label} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="text-xs text-slate-500">{card.label}</div>
                <div className="font-mono text-base font-bold tabular-nums text-[#0284C7] mt-1">
                  {card.value}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">{card.sub}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  Statutory Exposure Limits & Inspection Intervals
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Covers Noise, Vibration, RCDs, LOLER 6/12 months, LEV 14 months, 110V CTE, and Legionella
                </p>
              </div>
              <select
                value={limitCategory}
                onChange={(e) => setLimitCategory(e.target.value)}
                aria-label="Filter by limit category"
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
              >
                {limitCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'ALL' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <th className="px-6 py-3">Category</th>
                    <th className="px-4 py-3">Parameter</th>
                    <th className="px-4 py-3 whitespace-nowrap">Limit / Threshold</th>
                    <th className="px-4 py-3">Unit / Reference</th>
                    <th className="px-6 py-3">Mandatory Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredLimits.map((lim) => (
                    <tr key={lim.id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-3.5 font-medium text-[#0F172A] whitespace-nowrap">
                        {lim.category}
                        <span className="block text-xs text-slate-500 font-normal">
                          Element {lim.elementNumber}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-slate-800 font-medium">{lim.parameter}</td>
                      <td className="px-4 py-3.5 font-mono font-bold tabular-nums text-[#0284C7] whitespace-nowrap">
                        {lim.limitValue}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap">
                        {lim.unit}
                      </td>
                      <td className="px-6 py-3.5 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md">
                        {lim.actionRequired}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ACRONYMS GRID */}
      {subTab === 'acronyms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredAcronyms.map((item) => (
            <div
              key={item.acronym}
              className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <span className="font-mono text-lg font-bold text-[#0F172A]">{item.acronym}</span>
                  <span className="text-xs text-slate-500 whitespace-nowrap">
                    {item.unit} · {item.element}
                  </span>
                </div>
                <div className="text-xs font-semibold text-[#0284C7] mb-2.5">{item.expansion}</div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {learnerMode === 'beginner' ? item.beginnerMeaning : item.proUsage}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SAFETY SIGNS VISUAL GUIDE */}
      {subTab === 'signs' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                ISO 7010 Safety Signs Visual Guide
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Instant memory trick: Circle = behaviour (Red = Stop, Blue = Must) · Triangle = Hazard · Square = Safe/Fire location
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-slate-500">
              {filteredSigns.length} categories
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredSigns.map((sign) => (
              <div
                key={sign.id}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="shrink-0 flex items-center justify-center rounded-lg bg-slate-50 p-2 border border-slate-100">
                    <SafetySignGraphic category={sign.category} className="h-16 w-16" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-[#0F172A]">
                      {sign.category}
                    </h3>
                    <div className="text-xs font-semibold text-[#0284C7] mt-0.5">{sign.shape}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{sign.colourScheme}</div>
                  </div>
                </div>

                <p className="text-sm font-medium text-slate-800 leading-relaxed">{sign.meaning}</p>

                <div className="text-xs text-slate-600">
                  <span className="font-semibold text-[#0F172A]">Common examples: </span>
                  {sign.examples.join(' · ')}
                </div>

                <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-700 leading-relaxed mt-auto">
                  <strong className="text-[#0F172A]">Memory tip:</strong> {sign.examTip}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FIRE CLASSES MATRIX */}
      {subTab === 'fire' && (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              EN 2 Fire Classes & Extinguisher Selection Guide
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Never use water on Class B, C, D, F, or live Electrical fires.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-6 py-3">Class</th>
                  <th className="px-4 py-3">Fuel Type</th>
                  <th className="px-4 py-3">Use (Recommended)</th>
                  <th className="px-4 py-3">Do NOT Use</th>
                  <th className="px-6 py-3">Mechanism / Exam Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {FIRE_CLASSES_VAULT.map((fc) => (
                  <tr key={fc.classCode} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-3 w-3 rounded-xs shrink-0"
                          style={{ backgroundColor: fc.colourHex }}
                          aria-hidden="true"
                        />
                        <div>
                          <div className="font-display font-bold text-[#0F172A]">{fc.classCode}</div>
                          <div className="text-xs text-slate-500">{fc.colourBand} band</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-slate-700 text-xs sm:text-sm max-w-[220px]">
                      {fc.fuelType}
                    </td>
                    <td className="px-4 py-4 text-emerald-800 text-xs sm:text-sm">
                      {fc.recommended.join(', ')}
                    </td>
                    <td className="px-4 py-4 text-red-700 text-xs sm:text-sm">
                      {fc.prohibited.join(', ')}
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-xs sm:text-sm max-w-xs">
                      {fc.examNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* INTERACTIVE THRESHOLD CHECKER */}
      {subTab === 'checker' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#0F172A]">Daily Noise (LEP,d)</h3>
              <span className="font-mono text-xs text-slate-500">Element 5</span>
            </div>
            <label className="block text-xs text-slate-600">
              Measured exposure in dB(A)
              <input
                type="number"
                step="0.5"
                value={noiseInput}
                onChange={(e) => setNoiseInput(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
              />
            </label>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5">
              <div className={`font-mono text-xs font-bold ${nEval.cls}`}>{nEval.label}</div>
              <p className="text-xs text-slate-600 mt-1">{nEval.note}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#0F172A]">Hand-Arm Vibration A(8)</h3>
              <span className="font-mono text-xs text-slate-500">Element 5</span>
            </div>
            <label className="block text-xs text-slate-600">
              Daily exposure in m/s² (EAV 2.5 / ELV 5.0)
              <input
                type="number"
                step="0.1"
                value={havInput}
                onChange={(e) => setHavInput(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
              />
            </label>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5">
              <div className={`font-mono text-xs font-bold ${hEval.cls}`}>{hEval.label}</div>
              <p className="text-xs text-slate-600 mt-1">{hEval.note}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#0F172A]">Whole-Body Vibration A(8)</h3>
              <span className="font-mono text-xs text-slate-500">Element 5</span>
            </div>
            <label className="block text-xs text-slate-600">
              Daily exposure in m/s² (EAV 0.5 / ELV 1.15)
              <input
                type="number"
                step="0.05"
                value={wbvInput}
                onChange={(e) => setWbvInput(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
              />
            </label>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5">
              <div className={`font-mono text-xs font-bold ${wEval.cls}`}>{wEval.label}</div>
              <p className="text-xs text-slate-600 mt-1">{wEval.note}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#0F172A]">RCD Protection Check</h3>
              <span className="font-mono text-xs text-slate-500">Element 11</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs text-slate-600">
                Sensitivity (mA)
                <input
                  type="number"
                  value={rcdMaInput}
                  onChange={(e) => setRcdMaInput(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
                />
              </label>
              <label className="block text-xs text-slate-600">
                Trip Time (ms)
                <input
                  type="number"
                  value={rcdMsInput}
                  onChange={(e) => setRcdMsInput(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
                />
              </label>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5">
              <div className={`font-mono text-xs font-bold ${rEval.cls}`}>{rEval.label}</div>
              <p className="text-xs text-slate-600 mt-1">{rEval.note}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
