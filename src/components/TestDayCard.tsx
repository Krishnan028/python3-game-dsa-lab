import React from 'react';
import { Check, ClipboardCheck, RotateCcw, ShieldAlert } from 'lucide-react';
import { PRE_SUBMIT_CHECKLIST, TEST_DAY_SECTIONS } from '../data/testDayCard';

interface TestDayCardProps {
  checkedIds: Set<string>;
  onToggleCheck: (id: string) => void;
  onResetChecks: () => void;
}

export const TestDayCard: React.FC<TestDayCardProps> = ({
  checkedIds,
  onToggleCheck,
  onResetChecks
}) => {
  return (
    <div className="content-column">
      <section className="card hero-card">
        <div className="badge-row">
          <span className="badge warn">
            <ShieldAlert size={13} />
            <span>Exam-Day Cheat Sheet</span>
          </span>
          <span className="badge success">
            {checkedIds.size}/{PRE_SUBMIT_CHECKLIST.length} Checked
          </span>
        </div>
        <h2 className="card-title">Quick Test-Day Card</h2>
        <p className="card-desc">
          Read this 30-second card right before coding an Infosys SP or DSE round. It catches the exact traps that cost points.
        </p>
      </section>

      {TEST_DAY_SECTIONS.map((sec) => (
        <article key={sec.id} className="card">
          <div className="badge-row">
            <span className="badge">{sec.badge}</span>
          </div>
          <h3 className="card-title" style={{ fontSize: 18 }}>
            {sec.title}
          </h3>
          <div className="info-stack">
            {sec.points.map((pt) => (
              <div key={pt.heading} className="info-box">
                <strong style={{ display: 'block', marginBottom: 4 }}>{pt.heading}</strong>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-muted)' }}>
                  {pt.detail}
                </p>
                {pt.codeSnippet && (
                  <pre
                    className="code-pre"
                    style={{
                      marginTop: 8,
                      borderRadius: 10,
                      background: 'var(--code-bg)',
                      fontSize: 12
                    }}
                  >
                    <code>{pt.codeSnippet}</code>
                  </pre>
                )}
              </div>
            ))}
          </div>
        </article>
      ))}

      <section className="card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            flexWrap: 'wrap',
            marginBottom: 10
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ClipboardCheck size={20} color="var(--primary)" />
            <h3 className="card-title" style={{ fontSize: 18, margin: 0 }}>
              15-Second Pre-Submit Checklist
            </h3>
          </div>
          {checkedIds.size > 0 && (
            <button
              type="button"
              className="btn btn-secondary btn-compact"
              onClick={onResetChecks}
            >
              <RotateCcw size={15} />
              <span>Reset</span>
            </button>
          )}
        </div>

        <div className="info-stack">
          {PRE_SUBMIT_CHECKLIST.map((item) => {
            const checked = checkedIds.has(item.id);
            return (
              <button
                key={item.id}
                type="button"
                role="checkbox"
                aria-checked={checked}
                className={`check-item ${checked ? 'checked' : ''}`}
                onClick={() => onToggleCheck(item.id)}
              >
                <span className="check-box" aria-hidden="true">
                  {checked && <Check size={15} strokeWidth={3} />}
                </span>
                <span>
                  <strong style={{ display: 'block', fontSize: 14 }}>{item.label}</strong>
                  <span style={{ display: 'block', fontSize: 12.5, color: 'var(--text-soft)' }}>
                    {item.tip}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
