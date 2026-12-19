import { useState } from 'react';
import type { LearnerMode, SyllabusElement } from '../types';

interface DiagramProps {
  type: NonNullable<SyllabusElement['diagramType']>;
  learnerMode: LearnerMode;
}

export function InteractiveDiagram({ type, learnerMode }: DiagramProps) {
  if (type === 'pdca') return <PdcaDiagram learnerMode={learnerMode} />;
  if (type === 'ericpd') return <EricpdDiagram learnerMode={learnerMode} />;
  if (type === 'exposure') return <ExposureMeterDiagram learnerMode={learnerMode} />;
  if (type === 'fireTriangle') return <FireTriangleDiagram learnerMode={learnerMode} />;
  if (type === 'manualHandling') return <TileDiagram learnerMode={learnerMode} />;
  return null;
}

function PdcaDiagram({ learnerMode }: { learnerMode: LearnerMode }) {
  const [stage, setStage] = useState<'P' | 'D' | 'C' | 'A'>('P');
  const stages = {
    P: {
      label: 'Plan',
      beginner: 'Write your safety policy, spot hazards, check the law, and set SMART goals.',
      pro: 'Establish H&S policy, identify hazards & legal obligations, assess risks, set auditable objectives (ISO 45001 Cl. 4–6).',
    },
    D: {
      label: 'Do',
      beginner: 'Assign clear jobs, train staff, share rules, and put physical safety guards in place.',
      pro: 'Define roles/competence, implement operational controls, emergency readiness, and communication systems (Cl. 7–8).',
    },
    C: {
      label: 'Check',
      beginner: 'Walk the floor, inspect tools, run audits, and investigate accidents or near misses.',
      pro: 'Execute active/reactive monitoring, internal/external audits, compliance evaluations, and incident inquiries (Cl. 9).',
    },
    A: {
      label: 'Act',
      beginner: 'Review what you found and update your safety plan so it gets stronger every year.',
      pro: 'Conduct management review, execute corrective actions, and drive continual OHSMS improvement (Cl. 10).',
    },
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h4 className="font-display text-sm font-semibold text-[#0F172A]">
          Interactive PDCA Management Cycle
        </h4>
        <span className="text-xs text-slate-500">Select a stage to inspect</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {(['P', 'D', 'C', 'A'] as const).map((key, idx) => (
          <button
            key={key}
            type="button"
            onClick={() => setStage(key)}
            className={`rounded-lg border px-3 py-2.5 text-left transition-colors cursor-pointer ${
              stage === key
                ? 'border-[#0284C7] bg-[#0284C7] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300'
            }`}
          >
            <div className={`font-mono text-xs tabular-nums ${stage === key ? 'text-sky-100' : 'text-slate-400'}`}>
              0{idx + 1}
            </div>
            <div className="font-display text-sm font-semibold mt-0.5">{stages[key].label}</div>
          </button>
        ))}
      </div>
      <p className="text-sm text-slate-700 leading-relaxed bg-white rounded-lg border border-slate-200 p-4">
        {learnerMode === 'beginner' ? stages[stage].beginner : stages[stage].pro}
      </p>
    </div>
  );
}

function EricpdDiagram({ learnerMode }: { learnerMode: LearnerMode }) {
  const [selected, setSelected] = useState(0);
  const tiers = [
    {
      letter: 'E',
      title: 'Eliminate',
      width: '100%',
      bg: 'bg-[#0F172A] text-white',
      beginner: 'Remove the hazard completely so nobody can ever be hurt (strongest fix).',
      pro: 'Inherent elimination of the hazard source prior to task commencement.',
    },
    {
      letter: 'R',
      title: 'Reduce / Substitute',
      width: '92%',
      bg: 'bg-[#1E3A8A] text-white',
      beginner: 'Swap for something less dangerous (e.g., 110V tools instead of 230V).',
      pro: 'Substitution with less hazardous processes, materials, or lower energy states.',
    },
    {
      letter: 'I',
      title: 'Isolate / Engineering',
      width: '84%',
      bg: 'bg-[#0369A1] text-white',
      beginner: 'Put a solid barrier or guard between people and the danger.',
      pro: 'Collective engineering controls: enclosures, fixed/interlocked guards, LEV.',
    },
    {
      letter: 'C',
      title: 'Control (Administrative)',
      width: '76%',
      bg: 'bg-[#0284C7] text-white',
      beginner: 'Written rules, training, warning signs, permits, and job rotation.',
      pro: 'Safe systems of work, PTW, exposure rotation, instructional signage.',
    },
    {
      letter: 'P',
      title: 'PPE',
      width: '68%',
      bg: 'bg-[#0EA5E9] text-white',
      beginner: 'Helmets, gloves, ear protection, and masks (last resort only!).',
      pro: 'Personal protective equipment — protects individual only; high failure dependency.',
    },
    {
      letter: 'D',
      title: 'Discipline',
      width: '60%',
      bg: 'bg-sky-200 text-[#0F172A]',
      beginner: 'Supervision and fair reminders so everyone follows the rules every shift.',
      pro: 'Active supervision, behavioural reinforcement, and fair enforcement protocols.',
    },
  ];

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h4 className="font-display text-sm font-semibold text-[#0F172A]">
          ERICPD Hierarchy of Control (Strongest to Weakest)
        </h4>
        <span className="text-xs text-slate-500">Select a level</span>
      </div>
      <div className="flex flex-col items-center gap-1.5 mb-4">
        {tiers.map((tier, idx) => (
          <button
            key={tier.letter}
            type="button"
            onClick={() => setSelected(idx)}
            style={{ width: tier.width }}
            className={`${tier.bg} rounded-md px-3 py-2 text-xs sm:text-sm font-medium flex items-center justify-between transition-transform duration-150 cursor-pointer ${
              selected === idx ? 'ring-2 ring-offset-2 ring-[#0284C7]' : 'hover:opacity-90'
            }`}
          >
            <span>
              <strong className="font-mono mr-2">{tier.letter}.</strong>
              {tier.title}
            </span>
            <span className="text-xs opacity-80 hidden sm:inline">
              {idx < 3 ? 'Collective' : 'Individual / Admin'}
            </span>
          </button>
        ))}
      </div>
      <p className="text-sm text-slate-700 leading-relaxed bg-white rounded-lg border border-slate-200 p-4">
        <strong className="text-[#0F172A]">{tiers[selected].title}:</strong>{' '}
        {learnerMode === 'beginner' ? tiers[selected].beginner : tiers[selected].pro}
      </p>
    </div>
  );
}

function ExposureMeterDiagram({ learnerMode }: { learnerMode: LearnerMode }) {
  const [noise, setNoise] = useState(84);
  const status =
    noise >= 87
      ? { label: 'Above Exposure Limit (ELV)', color: 'bg-red-600 text-white', detail: learnerMode === 'beginner' ? 'ILLEGAL level at the ear! Stop or reduce immediately and verify ear protection cuts noise below 87 dB(A).' : 'Exceeds statutory 87 dB(A) LEP,d ELV (with PPE attenuation). Immediate intervention required.' }
      : noise >= 85
      ? { label: 'Upper Action Value (UEAV)', color: 'bg-amber-600 text-white', detail: learnerMode === 'beginner' ? 'Mandatory ear protection zone, clear warning signs, noise reduction plan, and regular hearing checks.' : 'Triggers mandatory Hearing Protection Zones, EN 352 use, engineering reduction plan, and audiometry.' }
      : noise >= 80
      ? { label: 'Lower Action Value (LEAV)', color: 'bg-[#0284C7] text-white', detail: learnerMode === 'beginner' ? 'Assess noise, tell workers the risk, and hand out ear protection if anyone asks for it.' : 'Requires noise assessment, information/training, and hearing protection available on request.' }
      : { label: 'Below Action Values', color: 'bg-emerald-600 text-white', detail: learnerMode === 'beginner' ? 'Within lower safe range — keep maintaining quiet equipment and checking periodically.' : 'Below 80 dB(A) LEAV. Maintain baseline controls and reassess if machinery changes.' };

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h4 className="font-display text-sm font-semibold text-[#0F172A]">
          Interactive Noise Threshold Simulator
        </h4>
        <span className="font-mono text-sm font-semibold tabular-nums text-[#0F172A]">
          {noise} dB(A) LEP,d
        </span>
      </div>
      <input
        type="range"
        min={65}
        max={98}
        value={noise}
        onChange={(e) => setNoise(Number(e.target.value))}
        aria-label="Daily noise exposure in dB(A)"
        className="w-full accent-[#0284C7] cursor-pointer"
      />
      <div className="flex justify-between text-xs font-mono tabular-nums text-slate-500 mt-1 mb-4">
        <span>65</span>
        <span>80 LEAV</span>
        <span>85 UEAV</span>
        <span>87 ELV</span>
        <span>98</span>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <div className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold mb-2 ${status.color}`}>
          {status.label}
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">{status.detail}</p>
      </div>
    </div>
  );
}

function FireTriangleDiagram({ learnerMode }: { learnerMode: LearnerMode }) {
  const [removed, setRemoved] = useState<'none' | 'heat' | 'fuel' | 'oxygen'>('none');
  const notes = {
    none: {
      title: 'Active Combustion',
      text: learnerMode === 'beginner'
        ? 'Click any side below to remove it and see how firefighters extinguish the blaze.'
        : 'Sustained exothermic oxidation requires simultaneous Fuel, Oxidiser, and Ignition Energy.',
    },
    heat: {
      title: 'Cooling (Heat Removed)',
      text: learnerMode === 'beginner'
        ? 'Water lowers the burning wood below its ignition temperature (ideal for Class A).'
        : 'Thermal quenching via water/wet chemical lowers fuel temperature below auto-ignition point.',
    },
    fuel: {
      title: 'Starvation (Fuel Removed)',
      text: learnerMode === 'beginner'
        ? 'Shutting off a gas valve or moving cardboard stacks stops the fire having anything left to burn.'
        : 'Isolation of combustible feed (e.g., emergency gas shut-off for Class C fires, fire breaks).',
    },
    oxygen: {
      title: 'Smothering (Oxygen Removed)',
      text: learnerMode === 'beginner'
        ? 'A fire blanket, foam layer, or CO₂ cloud blocks fresh air from feeding the flames.'
        : 'Blanketing/displacement of ambient oxygen below ~16% using foam, CO₂, or fire blankets.',
    },
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h4 className="font-display text-sm font-semibold text-[#0F172A]">
          Interactive Fire Triangle
        </h4>
        {removed !== 'none' && (
          <button
            type="button"
            onClick={() => setRemoved('none')}
            className="text-xs font-medium text-[#0284C7] hover:underline cursor-pointer"
          >
            Reset triangle
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 260 200" className="w-full max-w-[260px] mx-auto" role="img" aria-label="Fire Triangle diagram">
          <polygon
            points="130,24 232,176 28,176"
            fill={removed === 'none' ? '#E0F2FE' : '#F1F5F9'}
            stroke={removed === 'none' ? '#0284C7' : '#94A3B8'}
            strokeWidth="3"
          />
          <text
            x="130"
            y="126"
            textAnchor="middle"
            className="fill-[#0F172A] text-xs font-bold"
          >
            {removed === 'none' ? 'FIRE' : 'EXTINGUISHED'}
          </text>
          <text
            x="64"
            y="95"
            transform="rotate(-56 64 95)"
            textAnchor="middle"
            className={`text-xs font-semibold ${removed === 'heat' ? 'fill-slate-300 line-through' : 'fill-[#1E3A8A]'}`}
          >
            HEAT
          </text>
          <text
            x="196"
            y="95"
            transform="rotate(56 196 95)"
            textAnchor="middle"
            className={`text-xs font-semibold ${removed === 'oxygen' ? 'fill-slate-300 line-through' : 'fill-[#1E3A8A]'}`}
          >
            OXYGEN
          </text>
          <text
            x="130"
            y="194"
            textAnchor="middle"
            className={`text-xs font-semibold ${removed === 'fuel' ? 'fill-slate-300 line-through' : 'fill-[#1E3A8A]'}`}
          >
            FUEL
          </text>
        </svg>
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {(['heat', 'fuel', 'oxygen'] as const).map((side) => (
              <button
                key={side}
                type="button"
                onClick={() => setRemoved(side)}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                  removed === side
                    ? 'border-[#0F172A] bg-[#0F172A] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-[#0284C7]'
                }`}
              >
                Remove {side}
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-3.5">
            <div className="text-xs font-semibold text-[#0F172A] mb-1">{notes[removed].title}</div>
            <p className="text-sm text-slate-700 leading-relaxed">{notes[removed].text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TileDiagram({ learnerMode }: { learnerMode: LearnerMode }) {
  const [active, setActive] = useState<'T' | 'I' | 'L' | 'E'>('T');
  const items = {
    T: {
      title: 'Task',
      beginner: 'Are you twisting, bending low, reaching far, or carrying too long?',
      pro: 'Ergonomic geometry: stooping, twisting, holding away from trunk, repetition, distance, and rest pacing.',
    },
    I: {
      title: 'Individual',
      beginner: 'Does the person have the training, fitness, and safe clothes to lift this?',
      pro: 'Operator capability, stature, prior musculoskeletal history, pregnancy, training, and clothing/PPE constraints.',
    },
    L: {
      title: 'Load',
      beginner: 'Is it heavy, slippery, sharp, hot, awkward, or sloshing around inside?',
      pro: 'Mass, dimensions, centre-of-gravity stability, grip availability, thermal/chemical exterior hazards.',
    },
    E: {
      title: 'Environment',
      beginner: 'Are there wet floors, stairs, narrow doors, dim lights, or strong winds?',
      pro: 'Spatial clearance, floor friction/gradients, steps, thermal extremes, lighting, and ventilation.',
    },
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
      <h4 className="font-display text-sm font-semibold text-[#0F172A] mb-3">
        TILE Manual Handling Assessment Framework
      </h4>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
        {(['T', 'I', 'L', 'E'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setActive(k)}
            className={`rounded-lg border px-3 py-2 text-center transition-colors cursor-pointer ${
              active === k
                ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300'
            }`}
          >
            <div className="font-mono text-lg font-bold leading-none">{k}</div>
            <div className="text-xs mt-1">{items[k].title}</div>
          </button>
        ))}
      </div>
      <p className="text-sm text-slate-700 leading-relaxed bg-white rounded-lg border border-slate-200 p-3.5">
        {learnerMode === 'beginner' ? items[active].beginner : items[active].pro}
      </p>
    </div>
  );
}
