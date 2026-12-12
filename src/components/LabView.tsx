import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Code2,
  Gauge,
  HelpCircle,
  Play,
  SlidersHorizontal
} from 'lucide-react';
import { LabModule, LabProblem } from '../types/lab';
import { Accordion } from './Accordion';
import { CodeBlock } from './CodeBlock';
import { HintStepper } from './HintStepper';
import { StepTracer } from './StepTracer';

export type AccordionKey = 'rules' | 'compare' | 'tracer' | 'hints' | 'code';

interface LabViewProps {
  module: LabModule;
  problem: LabProblem;
  onSelectProblem: (problemId: string) => void;
  practicedIds: Set<string>;
  onTogglePracticed: (problemId: string) => void;
  hintLevel: number;
  onRevealNextHint: (problemId: string) => void;
  onResetHint: (problemId: string) => void;
  openSectionTrigger: { key: AccordionKey; seq: number } | null;
}

export const LabView: React.FC<LabViewProps> = ({
  module,
  problem,
  onSelectProblem,
  practicedIds,
  onTogglePracticed,
  hintLevel,
  onRevealNextHint,
  onResetHint,
  openSectionTrigger
}) => {
  const [openMap, setOpenMap] = useState<Record<AccordionKey, boolean>>({
    rules: false,
    compare: false,
    tracer: false,
    hints: false,
    code: false
  });

  // Reset accordions to compact collapsed state when switching problems
  useEffect(() => {
    setOpenMap({
      rules: false,
      compare: false,
      tracer: false,
      hints: false,
      code: false
    });
  }, [problem.id]);

  // Allow bottom nav "Tracer" or CTA to open & scroll directly to Step Tracer
  useEffect(() => {
    if (!openSectionTrigger) return;
    setOpenMap((prev) => ({ ...prev, [openSectionTrigger.key]: true }));
    window.setTimeout(() => {
      const el = document.getElementById(`accordion-${openSectionTrigger.key}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, [openSectionTrigger]);

  const toggle = (key: AccordionKey) => {
    setOpenMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isPracticed = practicedIds.has(problem.id);

  return (
    <div className="content-column">
      {module.problems.length > 1 && (
        <div className="subproblem-rail" role="tablist" aria-label="Module challenges">
          {module.problems.map((p, idx) => {
            const done = practicedIds.has(p.id);
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={p.id === problem.id}
                className={`sub-pill ${p.id === problem.id ? 'active' : ''}`}
                onClick={() => onSelectProblem(p.id)}
              >
                <span>
                  5{String.fromCharCode(65 + idx)}: {p.shortLabel}
                </span>
                {done && <CheckCircle2 size={15} color="var(--success)" />}
              </button>
            );
          })}
        </div>
      )}

      <article className="card hero-card">
        <div className="badge-row">
          <span className="badge">{module.numberLabel}</span>
          <span className="badge neutral">{problem.badge}</span>
          <span className="badge warn">{problem.difficulty}</span>
          {isPracticed && <span className="badge success">Practiced</span>}
        </div>
        <h2 className="card-title">{problem.title}</h2>
        <p className="card-desc">{problem.oneLiner}</p>

        <div className="btn-row">
          <button
            type="button"
            className="btn btn-primary btn-grow"
            onClick={() => {
              setOpenMap((prev) => ({ ...prev, tracer: true }));
              window.setTimeout(() => {
                document
                  .getElementById('accordion-tracer')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 60);
            }}
          >
            <Play size={17} />
            <span>Open Step Tracer</span>
          </button>

          <button
            type="button"
            className={`btn ${isPracticed ? 'btn-success' : 'btn-secondary'} btn-grow`}
            onClick={() => onTogglePracticed(problem.id)}
          >
            <CheckCircle2 size={17} />
            <span>{isPracticed ? 'Practiced ✓' : 'Mark Practiced'}</span>
          </button>
        </div>
      </article>

      <Accordion
        id="accordion-rules"
        title="Rules"
        subtitle="Story, input/output, constraints & beginner trap"
        icon={<BookOpen size={18} />}
        isOpen={openMap.rules}
        onToggle={() => toggle('rules')}
      >
        <div className="info-stack">
          <p style={{ margin: 0, fontSize: 14.5 }}>{problem.rules.summary}</p>
          <div className="info-box">
            <h4>Input &amp; Output</h4>
            <ul>
              {problem.rules.inputFormat.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li>
                <strong>Output:</strong> {problem.rules.outputFormat}
              </li>
            </ul>
          </div>
          <div className="info-box">
            <h4>Constraints</h4>
            <ul>
              {problem.rules.constraints.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div className="callout-warn">
            <strong>Beginner Gotcha:</strong> {problem.rules.beginnerGotcha}
          </div>
        </div>
      </Accordion>

      <Accordion
        id="accordion-compare"
        title="Brute vs. Optimal"
        subtitle={`${problem.comparison.bruteTime} vs ${problem.comparison.optimalTime}`}
        icon={<Gauge size={18} />}
        isOpen={openMap.compare}
        onToggle={() => toggle('compare')}
      >
        <div className="compare-grid">
          <div className="callout-danger">
            <div className="badge-row" style={{ marginBottom: 4 }}>
              <span className="badge neutral">{problem.comparison.bruteTime}</span>
            </div>
            <strong>{problem.comparison.bruteTitle}</strong>
            <p style={{ margin: '6px 0' }}>{problem.comparison.bruteDescription}</p>
            <p style={{ margin: 0, fontSize: 13 }}>
              <strong>Why it fails:</strong> {problem.comparison.bruteWhyFails}
            </p>
          </div>

          <div className="callout-success">
            <div className="badge-row" style={{ marginBottom: 4 }}>
              <span className="badge success">{problem.comparison.optimalTime}</span>
              <span className="badge neutral">Space: {problem.comparison.optimalSpace}</span>
            </div>
            <strong>{problem.comparison.optimalTitle}</strong>
            <p style={{ margin: '6px 0' }}>{problem.comparison.optimalDescription}</p>
            <p style={{ margin: 0, fontSize: 13 }}>
              <strong>Takeaway:</strong> {problem.comparison.keyTakeaway}
            </p>
          </div>
        </div>
      </Accordion>

      <Accordion
        id="accordion-tracer"
        title="Step Tracer"
        subtitle={`${problem.presets.length} sample presets · Prev/Next live state`}
        icon={<SlidersHorizontal size={18} />}
        isOpen={openMap.tracer}
        onToggle={() => toggle('tracer')}
      >
        <StepTracer key={problem.id} problem={problem} />
      </Accordion>

      <Accordion
        id="accordion-hints"
        title="3-Level Hints"
        subtitle={`${hintLevel}/3 revealed · Idea → Formula → Code`}
        icon={<HelpCircle size={18} />}
        isOpen={openMap.hints}
        onToggle={() => toggle('hints')}
      >
        <HintStepper
          problem={problem}
          revealedLevel={hintLevel}
          onRevealNext={() => onRevealNextHint(problem.id)}
          onReset={() => onResetHint(problem.id)}
        />
      </Accordion>

      <Accordion
        id="accordion-code"
        title="Python 3 Code"
        subtitle="Exam-ready solution + one-tap Copy Code"
        icon={<Code2 size={18} />}
        isOpen={openMap.code}
        onToggle={() => toggle('code')}
      >
        <p style={{ margin: '10px 0 0', fontSize: 13.5, color: 'var(--text-muted)' }}>
          Copy directly into your mobile Python app (Pydroid 3 / Termux / online IDE) or test notes.
        </p>
        <CodeBlock code={problem.pythonCode} label="Python 3 · Optimal Solution" />
      </Accordion>
    </div>
  );
};
