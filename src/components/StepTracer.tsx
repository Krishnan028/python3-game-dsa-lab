import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FastForward,
  RotateCcw,
  Terminal,
  Trophy
} from 'lucide-react';
import { LabProblem, TraceVisual } from '../types/lab';

interface StepTracerProps {
  problem: LabProblem;
}

const TraceVisualizer: React.FC<{ visual: TraceVisual }> = ({ visual }) => {
  switch (visual.kind) {
    case 'coffee': {
      const tankPct =
        visual.kTotal > 0 ? Math.max(0, Math.min(100, (visual.kRemaining / visual.kTotal) * 100)) : 0;
      return (
        <div className="vis-box">
          <div className="vis-formula">{visual.formulaText}</div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 12,
              fontWeight: 700,
              marginBottom: 4
            }}
          >
            <span>Tank Remaining</span>
            <span>
              {visual.kRemaining} / {visual.kTotal} cups
            </span>
          </div>
          <div className="tank-bar-bg">
            <div className="tank-bar-fill" style={{ width: `${tankPct}%` }} />
          </div>
          <div className="vis-cards-grid">
            {visual.people.map((p) => (
              <div
                key={p.id}
                className={`vis-mini-card ${
                  p.status === 'done' ? 'win' : p.status === 'bonus' ? 'active' : ''
                }`}
              >
                <div style={{ fontWeight: 800 }}>Eng #{p.id}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                  {p.received} / {p.want}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-soft)', fontWeight: 700 }}>
                  {p.status === 'done'
                    ? 'Satisfied'
                    : p.status === 'bonus'
                      ? '+1 partial cup'
                      : 'Active'}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'monster': {
      return (
        <div className="vis-box">
          <div className="vis-formula">
            Hero EXP: {visual.heroExp} (started at {visual.initialExp}) · Defeated:{' '}
            {visual.defeatedCount}/{visual.monsters.length}
          </div>
          <div className="vis-cards-grid">
            {visual.monsters.map((m, idx) => (
              <div
                key={m.id}
                className={`vis-mini-card ${
                  m.status === 'active-win' || m.status === 'defeated'
                    ? 'win'
                    : m.status === 'blocked'
                      ? 'blocked'
                      : ''
                }`}
              >
                <div style={{ fontWeight: 800 }}>
                  Boss #{idx + 1} (orig #{m.id})
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                  Need {m.power} · +{m.bonus}
                </div>
                <div style={{ fontSize: 11, fontWeight: 700 }}>
                  {m.status === 'active-win'
                    ? 'Defeated now!'
                    : m.status === 'defeated'
                      ? 'Defeated'
                      : m.status === 'blocked'
                        ? 'Too strong!'
                        : 'Waiting'}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'grid': {
      const cols = visual.grid[0]?.length ?? 2;
      const parentCheckMap = new Map(visual.parentChecks.map((p) => [p.col, p]));
      return (
        <div className="vis-box">
          <div className="vis-formula">
            Rule: next cell &gt; previous cell · MOD 10⁹ + 7
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {visual.grid.map((rowVals, rIdx) => (
              <div
                key={rIdx}
                className="matrix-grid"
                style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
              >
                {rowVals.map((val, cIdx) => {
                  const isActive = visual.activeRow === rIdx && visual.activeCol === cIdx;
                  const parentCheck =
                    visual.activeCol !== null && rIdx === visual.activeRow - 1
                      ? parentCheckMap.get(cIdx)
                      : undefined;
                  const cellClass = isActive
                    ? 'active'
                    : parentCheck
                      ? parentCheck.valid
                        ? 'parent-ok'
                        : 'parent-no'
                      : '';
                  return (
                    <div key={cIdx} className={`matrix-cell ${cellClass}`}>
                      <span className="matrix-val">val: {val}</span>
                      <span className="matrix-dp">dp: {visual.dp[rIdx][cIdx]}</span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          {visual.parentChecks.length > 0 && (
            <div style={{ marginTop: 8, fontSize: 12, color: 'var(--text-muted)' }}>
              <strong>Parent check from row {visual.activeRow - 1}:</strong>{' '}
              {visual.parentChecks
                .map((p) => `${p.val}${p.valid ? '✓ (+' + p.ways + ')' : '✗'}`)
                .join(' · ')}
            </div>
          )}
        </div>
      );
    }

    case 'gigs': {
      return (
        <div className="vis-box">
          <div className="vis-formula">
            {visual.choiceText}
            {visual.minNextStart !== null ? ` · Need start ≥ ${visual.minNextStart}` : ''}
          </div>
          <div className="vis-cards-grid">
            {visual.gigs.map((g, idx) => (
              <div
                key={g.id}
                className={`vis-mini-card ${
                  g.status === 'current'
                    ? 'active'
                    : g.status === 'target'
                      ? 'win'
                      : ''
                }`}
              >
                <div style={{ fontWeight: 800 }}>
                  i={idx} · [{g.start}..{g.end}]
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                  Pay: {g.pay}
                </div>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-soft)' }}>
                  {g.status === 'current'
                    ? 'Evaluating'
                    : g.status === 'target'
                      ? 'bisect_left target'
                      : g.status === 'done'
                        ? 'Computed'
                        : 'Pending'}
                </div>
              </div>
            ))}
          </div>
          <div className="dp-strip" aria-label="DP array state">
            {visual.dp.map((val, idx) => (
              <div
                key={idx}
                className={`dp-cell ${
                  visual.activeIndex === idx
                    ? 'active'
                    : visual.jumpTargetIdx === idx
                      ? 'target'
                      : ''
                }`}
              >
                <span className="dp-idx">dp[{idx}]</span>
                <span className="dp-num">{val === null ? '—' : val}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'birthday': {
      const multSet = new Set(visual.highlightedMultiples);
      return (
        <div className="vis-box">
          <div className="vis-formula">
            Length {visual.currentLength}/{visual.k} · MOD {visual.modValue}
            {visual.activeValue ? ` · Pushing multiples of v=${visual.activeValue}` : ''}
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-soft)' }}>
            Previous layer dp[1..{visual.n}]
          </div>
          <div className="dp-strip">
            {visual.dp.slice(1).map((val, idx) => {
              const v = idx + 1;
              return (
                <div
                  key={v}
                  className={`dp-cell ${visual.activeValue === v ? 'active' : ''}`}
                >
                  <span className="dp-idx">v={v}</span>
                  <span className="dp-num">{val}</span>
                </div>
              );
            })}
          </div>
          {visual.currentLength >= 2 && !visual.activeValue ? null : visual.currentLength >= 2 ? (
            <>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--text-soft)',
                  marginTop: 10
                }}
              >
                Building next layer nxt[1..{visual.n}]
              </div>
              <div className="dp-strip">
                {visual.nextDp.slice(1).map((val, idx) => {
                  const m = idx + 1;
                  return (
                    <div
                      key={m}
                      className={`dp-cell ${multSet.has(m) ? 'target' : ''}`}
                    >
                      <span className="dp-idx">m={m}</span>
                      <span className="dp-num">{val}</span>
                    </div>
                  );
                })}
              </div>
            </>
          ) : null}
        </div>
      );
    }

    case 'bitwise': {
      return (
        <div className="vis-box">
          <div className="vis-formula">
            Rule: (a[j] &amp; a[i]) * 2 &lt; (a[j] | a[i])
          </div>
          <div className="dp-strip">
            {visual.arr.map((num, idx) => (
              <div
                key={idx}
                className={`dp-cell ${
                  visual.activeI === idx
                    ? 'active'
                    : visual.activeJ === idx
                      ? 'target'
                      : ''
                }`}
              >
                <span className="dp-idx">
                  [{idx}]={num}
                </span>
                <span className="dp-num">dp:{visual.dp[idx]}</span>
              </div>
            ))}
          </div>
          {visual.pairCheck && (
            <div className="bit-inspector">
              <div>
                a[j={visual.activeJ}] = {visual.pairCheck.aJ} (0b{visual.pairCheck.binJ})
              </div>
              <div>
                a[i={visual.activeI}] = {visual.pairCheck.aI} (0b{visual.pairCheck.binI})
              </div>
              <div style={{ marginTop: 6, fontWeight: 700 }}>
                AND = {visual.pairCheck.andVal} → ×2 = {visual.pairCheck.lhs} | OR ={' '}
                {visual.pairCheck.orVal} →{' '}
                <span
                  style={{
                    color: visual.pairCheck.valid ? 'var(--success)' : 'var(--danger)'
                  }}
                >
                  {visual.pairCheck.lhs} &lt; {visual.pairCheck.rhs}{' '}
                  {visual.pairCheck.valid ? '✓ VALID' : '✗ NO'}
                </span>
              </div>
            </div>
          )}
        </div>
      );
    }

    case 'locker': {
      const prevSet = new Set(visual.validPrevs);
      return (
        <div className="vis-box">
          <div className="vis-formula">
            Length {visual.currentLength}/{visual.k} · |cur - prev| ≥ {visual.g} · MOD 10⁹+7
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-soft)' }}>
            Previous layer dp[0..{visual.d - 1}]
          </div>
          <div className="dp-strip">
            {visual.dp.map((val, digit) => (
              <div
                key={digit}
                className={`dp-cell ${prevSet.has(digit) ? 'target' : ''}`}
              >
                <span className="dp-idx">prev={digit}</span>
                <span className="dp-num">{val}</span>
              </div>
            ))}
          </div>
          {visual.currentLength >= 2 && visual.activeDigit !== null && (
            <>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--text-soft)',
                  marginTop: 10
                }}
              >
                Building length {visual.currentLength} nxt[0..{visual.d - 1}]
              </div>
              <div className="dp-strip">
                {visual.nextDp.map((val, digit) => (
                  <div
                    key={digit}
                    className={`dp-cell ${visual.activeDigit === digit ? 'active' : ''}`}
                  >
                    <span className="dp-idx">cur={digit}</span>
                    <span className="dp-num">{val}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      );
    }
  }
};

export const StepTracer: React.FC<StepTracerProps> = ({ problem }) => {
  const [presetId, setPresetId] = useState(problem.presets[0].id);
  const [stepIndex, setStepIndex] = useState(0);

  const activePreset = useMemo(
    () => problem.presets.find((p) => p.id === presetId) ?? problem.presets[0],
    [problem, presetId]
  );

  const steps = useMemo(() => problem.buildTrace(activePreset), [problem, activePreset]);
  const safeIndex = Math.min(stepIndex, Math.max(0, steps.length - 1));
  const currentStep = steps[safeIndex];
  const progressPct = steps.length > 1 ? ((safeIndex + 1) / steps.length) * 100 : 100;

  const selectPreset = (id: string) => {
    setPresetId(id);
    setStepIndex(0);
  };

  return (
    <div>
      <div style={{ marginTop: 10, fontSize: 13, fontWeight: 700, color: 'var(--text-soft)' }}>
        1. Tap a Sample Preset
      </div>
      <div className="preset-grid">
        {problem.presets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={`preset-btn ${preset.id === activePreset.id ? 'active' : ''}`}
            onClick={() => selectPreset(preset.id)}
          >
            <span className="preset-main">
              <span className="preset-label">{preset.label}</span>
              <span className="preset-sub">{preset.subtitle}</span>
            </span>
            <span className="preset-out">out: {preset.expectedOutput}</span>
          </button>
        ))}
      </div>

      <div
        className="info-box"
        style={{
          marginTop: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          flexWrap: 'wrap'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
          <Terminal size={14} />
          <strong>Stdin:</strong>{' '}
          <code style={{ fontFamily: 'var(--font-mono)' }}>
            {activePreset.stdin.trim().replace(/\n/g, ' | ')}
          </code>
        </div>
      </div>

      <div className="step-progress-bar-wrap">
        <div className="step-progress-track" aria-hidden="true">
          <div className="step-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="step-counter">
          Step {safeIndex + 1} / {steps.length}
        </span>
      </div>

      <div className="tracer-controls">
        <button
          type="button"
          className="btn btn-secondary btn-grow"
          disabled={safeIndex === 0}
          onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
        >
          <ChevronLeft size={18} />
          <span>Prev Step</span>
        </button>

        <button
          type="button"
          className="btn btn-primary btn-grow"
          disabled={safeIndex >= steps.length - 1}
          onClick={() => setStepIndex((i) => Math.min(steps.length - 1, i + 1))}
        >
          <span>Next Step</span>
          <ChevronRight size={18} />
        </button>

        <button
          type="button"
          className="btn btn-secondary btn-compact"
          disabled={safeIndex === 0}
          onClick={() => setStepIndex(0)}
          aria-label="Reset tracer to step 1"
        >
          <RotateCcw size={16} />
          <span>Reset</span>
        </button>

        <button
          type="button"
          className="btn btn-secondary btn-compact"
          disabled={safeIndex >= steps.length - 1}
          onClick={() => setStepIndex(steps.length - 1)}
          aria-label="Jump to final step"
        >
          <FastForward size={16} />
          <span>End</span>
        </button>
      </div>

      <div className="tracer-stage">
        <h4 className="tracer-step-title">{currentStep.title}</h4>

        <div className="vars-grid">
          {currentStep.variables.map((v) => (
            <div key={v.label} className={`var-chip ${v.highlight ? 'highlight' : ''}`}>
              <span className="var-label">{v.label}</span>
              <span className="var-val">{v.value}</span>
            </div>
          ))}
        </div>

        <TraceVisualizer visual={currentStep.visual} />

        <p className="tracer-explanation">{currentStep.explanation}</p>

        {currentStep.isFinal && currentStep.finalAnswer !== undefined && (
          <div className="final-banner">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Trophy size={18} />
              <span>Final Output Verified</span>
            </span>
            <span className="final-output-pill">{currentStep.finalAnswer}</span>
          </div>
        )}
      </div>
    </div>
  );
};
