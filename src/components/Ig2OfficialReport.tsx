import { ArrowLeft, Download, Printer } from 'lucide-react';
import { getRiskBand } from '../data/ig2Data';
import type { RiskAssessmentDoc } from '../types';

interface Ig2OfficialReportProps {
  doc: RiskAssessmentDoc;
  onBack: () => void;
  onExportCsv: () => void;
}

export function Ig2OfficialReport({ doc, onBack, onExportCsv }: Ig2OfficialReportProps) {
  const uniqueCategories = new Set(doc.hazards.map((h) => h.category)).size;
  const actions = doc.priorityActions ?? [];

  return (
    <div className="space-y-5">
      {/* Non-print Action Header */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-white px-3 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to 4-Step Builder
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onExportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] hover:bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            Print / Save Official PDF
          </button>
        </div>
      </div>

      {/* Printable Official 4-Part NEBOSH GIC2 / IG2 Report */}
      <article className="bg-white border border-slate-300 rounded-xl shadow-xs p-6 sm:p-8 space-y-8 text-[#0F172A] print:border-0 print:shadow-none print:p-0">
        {/* Document Title Header */}
        <header className="border-b-2 border-[#0F172A] pb-5 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                NEBOSH Unit GIC2 / IG2 · Practical Risk Assessment Report
              </p>
              <h1 className="text-2xl font-bold text-[#0F172A] mt-1">{doc.title}</h1>
              <p className="text-sm text-slate-600 mt-0.5">{doc.organisation}</p>
            </div>
            <div className="text-left sm:text-right text-xs space-y-1 font-mono tabular-nums text-slate-700">
              <p>
                <strong>Assessment Date:</strong> {doc.assessmentDate || 'Not set'}
              </p>
              <p>
                <strong>Planned Review:</strong> {doc.reviewDate || 'Not set'}
              </p>
              <p>
                <strong>Hazards:</strong> {doc.hazards.length} · <strong>Categories:</strong>{' '}
                {uniqueCategories}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs border-t border-slate-200">
            <div>
              <span className="text-slate-500 block">Assessor Role</span>
              <span className="font-semibold">{doc.assessorName || 'H&S Assessor (Role)'}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Industry / Sector</span>
              <span className="font-semibold">{doc.industry || 'Not specified'}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Workforce Size</span>
              <span className="font-semibold">{doc.workforceSize || 'Not specified'}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Shift Pattern</span>
              <span className="font-semibold">{doc.shiftPatterns || 'Not specified'}</span>
            </div>
          </div>
        </header>

        {/* PART 1 */}
        <section className="space-y-3 break-inside-avoid">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white bg-[#1E3A8A] px-3 py-1.5 rounded-sm">
            Part 1 — Background & Risk Assessment Methodology
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
            <div className="border border-slate-200 rounded-lg p-3.5 space-y-1.5">
              <h3 className="font-bold text-[#0F172A]">Organisation Profile & Site Activities</h3>
              <p className="text-slate-700 whitespace-pre-line">
                {doc.siteDescription || 'No organisation profile entered yet.'}
              </p>
              {doc.siteActivities && (
                <p className="text-slate-700 pt-1">
                  <strong>Main Activities:</strong> {doc.siteActivities}
                </p>
              )}
            </div>
            <div className="border border-slate-200 rounded-lg p-3.5 space-y-1.5">
              <h3 className="font-bold text-[#0F172A]">Methodology & Standards Referenced</h3>
              <p className="text-slate-700 whitespace-pre-line">
                {doc.methodology || 'No methodology narrative entered yet.'}
              </p>
              {doc.standardsReferenced && (
                <p className="text-slate-700 pt-1">
                  <strong>Standards:</strong> {doc.standardsReferenced}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* PART 2 */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white bg-[#1E3A8A] px-3 py-1.5 rounded-sm">
            Part 2 — Risk Assessment Register ({doc.hazards.length} Hazards)
          </h2>
          {doc.hazards.length === 0 ? (
            <p className="text-xs text-slate-500 border border-slate-200 rounded-lg p-4">
              No hazards have been added to this assessment yet.
            </p>
          ) : (
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-[11px] leading-snug border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-[#0F172A] border-b border-slate-300 text-left">
                    <th className="p-2 border-r border-slate-200 w-8">#</th>
                    <th className="p-2 border-r border-slate-200 min-w-[130px]">Category (El.)</th>
                    <th className="p-2 border-r border-slate-200 min-w-[170px]">Hazard & Who Harmed</th>
                    <th className="p-2 border-r border-slate-200 min-w-[130px]">Existing Controls</th>
                    <th className="p-2 border-r border-slate-200 text-center w-16">Initial L×S</th>
                    <th className="p-2 border-r border-slate-200 min-w-[190px]">
                      Additional Controls & Hierarchy
                    </th>
                    <th className="p-2 border-r border-slate-200 text-center w-16">Res. L×S</th>
                    <th className="p-2 min-w-[115px]">Role & Timescale</th>
                  </tr>
                </thead>
                <tbody>
                  {doc.hazards.map((h, i) => {
                    const initScore = h.initialLikelihood * h.initialSeverity;
                    const resScore = h.residualLikelihood * h.residualSeverity;
                    const initBand = getRiskBand(initScore);
                    const resBand = getRiskBand(resScore);
                    const hierarchy =
                      h.hierarchyControls && h.hierarchyControls.length > 0
                        ? h.hierarchyControls
                        : h.ericpdTypes;
                    return (
                      <tr key={h.id} className="border-b border-slate-200 align-top break-inside-avoid">
                        <td className="p-2 border-r border-slate-200 font-mono tabular-nums font-semibold">
                          {i + 1}
                        </td>
                        <td className="p-2 border-r border-slate-200">
                          <span className="font-semibold text-[#0F172A] block">{h.category}</span>
                          <span className="text-slate-500">Element {h.elementNumber}</span>
                        </td>
                        <td className="p-2 border-r border-slate-200 space-y-1">
                          <p className="text-slate-900">{h.hazard}</p>
                          <p className="text-slate-600">
                            <strong>Who:</strong> {h.whoHarmed || '—'}
                          </p>
                        </td>
                        <td className="p-2 border-r border-slate-200 text-slate-700">
                          {h.existingControls || 'None stated'}
                        </td>
                        <td className="p-2 border-r border-slate-200 text-center">
                          <span
                            className={`inline-block rounded px-1.5 py-0.5 font-mono tabular-nums font-bold ${initBand.bg}`}
                          >
                            {h.initialLikelihood}×{h.initialSeverity}={initScore}
                          </span>
                          <span className="block text-[10px] text-slate-600 mt-0.5">
                            {initBand.label}
                          </span>
                        </td>
                        <td className="p-2 border-r border-slate-200 space-y-1">
                          <p className="text-slate-900">{h.additionalControls || '—'}</p>
                          {hierarchy.length > 0 && (
                            <p className="text-[10px] font-semibold text-[#1E3A8A]">
                              [{hierarchy.join(' → ')}]
                            </p>
                          )}
                        </td>
                        <td className="p-2 border-r border-slate-200 text-center">
                          <span
                            className={`inline-block rounded px-1.5 py-0.5 font-mono tabular-nums font-bold ${resBand.bg}`}
                          >
                            {h.residualLikelihood}×{h.residualSeverity}={resScore}
                          </span>
                          <span className="block text-[10px] text-slate-600 mt-0.5">
                            {resBand.label}
                          </span>
                        </td>
                        <td className="p-2 space-y-0.5">
                          <p className="font-semibold text-[#0F172A]">
                            {h.actionOwner || 'Unassigned Role'}
                          </p>
                          <p className="font-mono tabular-nums text-slate-600">
                            {h.timescaleLabel || h.targetDate}
                          </p>
                          <p className="text-[10px] text-slate-500">{h.priority}</p>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* PART 3 */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white bg-[#1E3A8A] px-3 py-1.5 rounded-sm">
            Part 3 — Prioritisation & Justification (Top 3 Actions)
          </h2>
          {actions.length === 0 ? (
            <p className="text-xs text-slate-500 border border-slate-200 rounded-lg p-4">
              No priority action justifications completed yet.
            </p>
          ) : (
            <div className="space-y-3">
              {actions.map((pa, idx) => (
                <div
                  key={pa.id}
                  className="border border-slate-300 rounded-lg p-4 space-y-2.5 text-xs break-inside-avoid"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                    <h3 className="font-bold text-sm text-[#0F172A]">
                      Priority Action {idx + 1}: {pa.actionTitle || 'Untitled Action'}
                    </h3>
                    <span className="font-mono tabular-nums text-slate-600">
                      {pa.responsibleRole || 'Role'} · Due: {pa.targetTimescale || 'TBD'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <strong className="text-[#1E3A8A] block">Moral Argument</strong>
                      <p className="text-slate-700 mt-0.5">{pa.moralArgument || '—'}</p>
                    </div>
                    <div>
                      <strong className="text-[#1E3A8A] block">
                        Legal Argument (ILO / Standards)
                      </strong>
                      <p className="text-slate-700 mt-0.5">{pa.legalArgument || '—'}</p>
                    </div>
                    <div>
                      <strong className="text-[#1E3A8A] block">Financial Argument</strong>
                      <p className="text-slate-700 mt-0.5">{pa.financialArgument || '—'}</p>
                    </div>
                    <div>
                      <strong className="text-[#1E3A8A] block">
                        Likelihood × Severity Justification
                      </strong>
                      <p className="text-slate-700 mt-0.5">
                        {pa.likelihoodSeverityJustification || '—'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* PART 4 */}
        <section className="space-y-3 break-inside-avoid">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white bg-[#1E3A8A] px-3 py-1.5 rounded-sm">
            Part 4 — Review, Communicate & Check
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="border border-slate-200 rounded-lg p-3.5 space-y-1.5">
              <h3 className="font-bold text-[#0F172A]">Planned Review</h3>
              <p className="font-mono tabular-nums">
                <strong>Date:</strong> {doc.reviewDate || 'Not set'}
              </p>
              <ul className="list-disc pl-4 text-slate-700 space-y-0.5">
                {(doc.reviewTriggers ?? []).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              {doc.reviewNotes && <p className="text-slate-700 pt-1">{doc.reviewNotes}</p>}
            </div>

            <div className="border border-slate-200 rounded-lg p-3.5 space-y-1.5">
              <h3 className="font-bold text-[#0F172A]">Communication Channels</h3>
              <ul className="list-disc pl-4 text-slate-700 space-y-0.5">
                {(doc.communicationChannels ?? []).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              {doc.communicationNotes && (
                <p className="text-slate-700 pt-1">{doc.communicationNotes}</p>
              )}
            </div>

            <div className="border border-slate-200 rounded-lg p-3.5 space-y-1.5">
              <h3 className="font-bold text-[#0F172A]">Follow-Up & Verification</h3>
              <p>
                <strong>Owner Role:</strong> {doc.followUpOwnerRole || 'Not specified'}
              </p>
              <ul className="list-disc pl-4 text-slate-700 space-y-0.5">
                {(doc.verificationMethods ?? []).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              {doc.verificationNotes && (
                <p className="text-slate-700 pt-1">{doc.verificationNotes}</p>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-300 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-600">
            <div>
              <p className="font-semibold text-[#0F172A]">Assessor Declaration (Role)</p>
              <div className="border-b border-slate-400 h-7 mt-1" />
            </div>
            <div>
              <p className="font-semibold text-[#0F172A]">Senior Management Sign-Off</p>
              <div className="border-b border-slate-400 h-7 mt-1" />
            </div>
            <div>
              <p className="font-semibold text-[#0F172A]">Date Approved</p>
              <div className="border-b border-slate-400 h-7 mt-1" />
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
