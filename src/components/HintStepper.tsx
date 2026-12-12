import React from 'react';
import { Lightbulb, RotateCcw, Sparkles } from 'lucide-react';
import { LabProblem } from '../types/lab';
import { CodeBlock } from './CodeBlock';

interface HintStepperProps {
  problem: LabProblem;
  revealedLevel: number;
  onRevealNext: () => void;
  onReset: () => void;
}

export const HintStepper: React.FC<HintStepperProps> = ({
  problem,
  revealedLevel,
  onRevealNext,
  onReset
}) => {
  const { hints, pythonCode } = problem;

  const buttonLabel =
    revealedLevel === 0
      ? 'Tap for Hint 1: Core Idea'
      : revealedLevel === 1
        ? 'Tap for Hint 2: State & Formula'
        : revealedLevel === 2
          ? 'Tap for Hint 3: Full Python 3 Code'
          : 'All 3 Hints Unlocked';

  return (
    <div>
      <div className="hint-progress-row">
        <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)' }}>
          Progress: {revealedLevel} / 3 hints revealed
        </span>
        <div className="hint-dots" aria-hidden="true">
          {[1, 2, 3].map((step) => (
            <span
              key={step}
              className={`hint-dot ${revealedLevel >= step ? 'revealed' : ''}`}
            />
          ))}
        </div>
      </div>

      <div className="btn-row">
        <button
          type="button"
          className="btn btn-primary btn-grow"
          disabled={revealedLevel >= 3}
          onClick={onRevealNext}
        >
          {revealedLevel < 3 ? <Lightbulb size={18} /> : <Sparkles size={18} />}
          <span>{buttonLabel}</span>
        </button>

        {revealedLevel > 0 && (
          <button
            type="button"
            className="btn btn-secondary btn-compact"
            onClick={onReset}
            aria-label="Reset hints"
          >
            <RotateCcw size={16} />
            <span>Reset</span>
          </button>
        )}
      </div>

      {revealedLevel === 0 && (
        <p style={{ margin: '10px 0 0', fontSize: 13.5, color: 'var(--text-soft)' }}>
          Try thinking for 20 seconds first, then tap once to unlock the intuition before seeing any formula or code.
        </p>
      )}

      {revealedLevel >= 1 && (
        <div className="hint-card">
          <h4>{hints.idea.title}</h4>
          <p style={{ margin: '0 0 8px' }}>{hints.idea.body}</p>
          <div className="callout-warn" style={{ fontSize: 13 }}>
            <strong>Quick Check:</strong> {hints.idea.checkQuestion}
          </div>
        </div>
      )}

      {revealedLevel >= 2 && (
        <div className="hint-card">
          <h4>{hints.formula.title}</h4>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            <li>
              <strong>State:</strong> {hints.formula.stateDefinition}
            </li>
            <li style={{ marginTop: 6 }}>
              <strong>Transition:</strong> <code>{hints.formula.transition}</code>
            </li>
            <li style={{ marginTop: 6 }}>
              <strong>Base &amp; Edge Rules:</strong> {hints.formula.baseAndModulo}
            </li>
          </ul>
        </div>
      )}

      {revealedLevel >= 3 && (
        <div className="hint-card">
          <h4>Hint 3 — Full Python 3 Code</h4>
          <p style={{ margin: '0 0 6px', fontSize: 13.5 }}>{hints.codeIntro}</p>
          <CodeBlock code={pythonCode} label="Python 3 · Solution" />
        </div>
      )}
    </div>
  );
};
