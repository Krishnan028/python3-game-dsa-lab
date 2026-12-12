import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  ListChecks,
  Sparkles
} from 'lucide-react';
import { ALL_DSA_ITEMS } from '../data/dsaSheet';
import { ALL_PROBLEMS, LAB_MODULES } from '../data/modules';
import { ModuleId } from '../types/lab';

interface ModulesHomeProps {
  practicedIds: Set<string>;
  completedDsaIds: Set<string>;
  onOpenLab: (moduleId: ModuleId, problemId?: string) => void;
  onOpenDsa: () => void;
  onOpenTestDay: () => void;
}

export const ModulesHome: React.FC<ModulesHomeProps> = ({
  practicedIds,
  completedDsaIds,
  onOpenLab,
  onOpenDsa,
  onOpenTestDay
}) => {
  const totalCount = ALL_PROBLEMS.length;
  const doneCount = practicedIds.size;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <div className="content-column">
      <section className="card hero-card">
        <div className="badge-row">
          <span className="badge">
            <Sparkles size={13} />
            <span>Infosys SP &amp; DSE</span>
          </span>
          <span className="badge success">
            {doneCount}/{totalCount} Game Labs ({pct}%)
          </span>
          <span className="badge neutral">
            {completedDsaIds.size}/{ALL_DSA_ITEMS.length} DSA Sheet
          </span>
        </div>
        <h2 className="card-title">Welcome Back to Python 3!</h2>
        <p className="card-desc">
          Built for one-handed phone study. Master Infosys SP &amp; DSE game/state-space labs with interactive step tracers, then drill all 18 topics from the DSA Complete Sheet.
        </p>

        <div className="step-progress-bar-wrap" style={{ marginTop: 12 }}>
          <div className="step-progress-track">
            <div className="step-progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <span className="step-counter">{pct}%</span>
        </div>

        <div className="btn-row">
          <button
            type="button"
            className="btn btn-primary btn-grow"
            onClick={() => onOpenLab('rounds')}
          >
            <Flame size={17} />
            <span>Start Game Lab 1</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-grow"
            onClick={onOpenDsa}
          >
            <ListChecks size={17} />
            <span>DSA Sheet (18 Topics)</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-grow"
            onClick={onOpenTestDay}
          >
            <ClipboardCheck size={17} />
            <span>Quick Test-Day Card</span>
          </button>
        </div>
      </section>

      <div className="modules-grid">
        {LAB_MODULES.map((mod) => {
          const completedInMod = mod.problems.filter((p) => practicedIds.has(p.id)).length;
          return (
            <article key={mod.id} className="card">
              <div className="badge-row">
                <span className="badge">{mod.numberLabel}</span>
                <span className="badge neutral">{mod.examFrequency}</span>
                {completedInMod === mod.problems.length && (
                  <span className="badge success">
                    <CheckCircle2 size={12} />
                    <span>Done</span>
                  </span>
                )}
              </div>
              <h3 className="card-title" style={{ fontSize: 18 }}>
                {mod.title}
              </h3>
              <p className="card-desc">{mod.tagline}</p>

              <div className="btn-row">
                {mod.problems.map((p) => {
                  const pDone = practicedIds.has(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      className={`btn ${pDone ? 'btn-success' : 'btn-secondary'} btn-grow`}
                      onClick={() => onOpenLab(mod.id, p.id)}
                    >
                      <span>{p.shortLabel}</span>
                      {pDone ? <CheckCircle2 size={16} /> : <ArrowRight size={16} />}
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
