import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FilterX,
  Lightbulb,
  Search,
  Sparkles,
  X
} from 'lucide-react';
import { ALL_DSA_ITEMS, DSA_TOPICS } from '../data/dsaSheet';
import { getPatternForDsaItem } from '../data/dsaPatterns';
import { DsaDifficulty, DsaItem, DsaTopic, ModuleId } from '../types/lab';
import { CodeBlock } from './CodeBlock';

type StatusFilter = 'all' | 'todo' | 'done';
type DifficultyFilter = 'All' | DsaDifficulty;

const DIFFICULTY_OPTIONS: DifficultyFilter[] = [
  'All',
  'Easy',
  'Medium',
  'Hard',
  'Medium / Hard'
];

interface DsaTrackerViewProps {
  completedDsaIds: Set<string>;
  onToggleDsaItem: (itemId: string) => void;
  onJumpToGameLab: (moduleId: ModuleId, problemId?: string) => void;
}

function difficultyBadgeClass(diff: DsaDifficulty): string {
  if (diff === 'Easy') return 'badge success';
  if (diff === 'Hard') return 'badge danger';
  return 'badge warn';
}

function formatTierSummary(topic: DsaTopic): string {
  const counts = new Map<DsaDifficulty, number>();
  for (const item of topic.items) {
    counts.set(item.difficulty, (counts.get(item.difficulty) ?? 0) + 1);
  }
  return topic.tiers
    .map((tier) => {
      const short =
        tier === 'Easy' ? 'E' : tier === 'Medium' ? 'M' : tier === 'Hard' ? 'H' : 'M/H';
      return `${short}:${counts.get(tier) ?? 0}`;
    })
    .join(' · ');
}

export const DsaTrackerView: React.FC<DsaTrackerViewProps> = ({
  completedDsaIds,
  onToggleDsaItem,
  onJumpToGameLab
}) => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedTopicIds, setExpandedTopicIds] = useState<Set<string>>(new Set());
  const [activePatternItem, setActivePatternItem] = useState<DsaItem | null>(null);

  const totalItems = ALL_DSA_ITEMS.length;
  const completedCount = ALL_DSA_ITEMS.filter((it) => completedDsaIds.has(it.id)).length;
  const pct = totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0;

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const hasFilters =
    selectedTopicId !== 'all' ||
    difficultyFilter !== 'All' ||
    statusFilter !== 'all' ||
    trimmedQuery.length > 0;

  const filteredTopics = useMemo(() => {
    return DSA_TOPICS.filter((topic) => selectedTopicId === 'all' || topic.id === selectedTopicId)
      .map((topic) => {
        const items = topic.items.filter((item) => {
          if (difficultyFilter !== 'All' && item.difficulty !== difficultyFilter) return false;
          const isDone = completedDsaIds.has(item.id);
          if (statusFilter === 'done' && !isDone) return false;
          if (statusFilter === 'todo' && isDone) return false;
          if (
            trimmedQuery &&
            !item.title.toLowerCase().includes(trimmedQuery) &&
            !item.slug.toLowerCase().includes(trimmedQuery) &&
            !topic.name.toLowerCase().includes(trimmedQuery)
          ) {
            return false;
          }
          return true;
        });
        return { ...topic, filteredItems: items };
      })
      .filter((t) => t.filteredItems.length > 0);
  }, [selectedTopicId, difficultyFilter, statusFilter, trimmedQuery, completedDsaIds]);

  // Auto-expand when user picks a specific topic or searches, keep compact by default otherwise
  useEffect(() => {
    if (selectedTopicId !== 'all') {
      setExpandedTopicIds(new Set([selectedTopicId]));
    } else if (trimmedQuery.length > 0) {
      setExpandedTopicIds(new Set(filteredTopics.slice(0, 5).map((t) => t.id)));
    }
  }, [selectedTopicId, trimmedQuery]);

  const toggleTopicAccordion = (topicId: string) => {
    setExpandedTopicIds((prev) => {
      const next = new Set(prev);
      if (next.has(topicId)) {
        next.delete(topicId);
      } else {
        next.add(topicId);
      }
      return next;
    });
  };

  const resetFilters = () => {
    setSelectedTopicId('all');
    setDifficultyFilter('All');
    setStatusFilter('all');
    setSearchQuery('');
    setExpandedTopicIds(new Set());
  };

  const activePattern = activePatternItem ? getPatternForDsaItem(activePatternItem) : null;

  return (
    <div className="content-column">
      <section className="card hero-card">
        <div className="badge-row">
          <span className="badge">
            <Sparkles size={13} />
            <span>LeetCode DSA Complete Sheet</span>
          </span>
          <span className="badge success">
            {completedCount}/{totalItems} Solved ({pct}%)
          </span>
        </div>
        <h2 className="card-title">Topic &amp; Difficulty Practice Tracker</h2>
        <p className="card-desc">
          All 18 topics and difficulty tiers from the DSA sheet. Tap any topic to expand, open direct LeetCode links, check off solved items, or inspect Python 3 patterns.
        </p>

        <div className="step-progress-bar-wrap" style={{ marginTop: 12 }}>
          <div className="step-progress-track" aria-hidden="true">
            <div className="step-progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <span className="step-counter">{pct}%</span>
        </div>
      </section>

      <section className="card" aria-label="DSA Sheet filters">
        <div className="search-wrap">
          <Search size={17} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            className="search-input"
            placeholder="Search problem (e.g., two sum, lru, tree)..."
            aria-label="Search DSA problems"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div style={{ marginTop: 10, fontSize: 12, fontWeight: 700, color: 'var(--text-soft)' }}>
          Topic ({DSA_TOPICS.length})
        </div>
        <div className="module-pill-rail" role="tablist" aria-label="Filter by DSA topic">
          <button
            type="button"
            role="tab"
            aria-selected={selectedTopicId === 'all'}
            className={`module-pill ${selectedTopicId === 'all' ? 'active' : ''}`}
            onClick={() => {
              setSelectedTopicId('all');
              setExpandedTopicIds(new Set());
            }}
          >
            All Topics ({totalItems})
          </button>
          {DSA_TOPICS.map((topic) => (
            <button
              key={topic.id}
              type="button"
              role="tab"
              aria-selected={selectedTopicId === topic.id}
              className={`module-pill ${selectedTopicId === topic.id ? 'active' : ''}`}
              onClick={() => setSelectedTopicId(topic.id)}
            >
              {topic.name} ({topic.items.length})
            </button>
          ))}
        </div>

        <div style={{ marginTop: 10, fontSize: 12, fontWeight: 700, color: 'var(--text-soft)' }}>
          Difficulty Tier
        </div>
        <div className="filter-pill-wrap" role="group" aria-label="Filter by difficulty">
          {DIFFICULTY_OPTIONS.map((tier) => (
            <button
              key={tier}
              type="button"
              className={`filter-pill ${difficultyFilter === tier ? 'active' : ''}`}
              onClick={() => setDifficultyFilter(tier)}
            >
              {tier}
            </button>
          ))}
        </div>

        <div
          style={{
            marginTop: 10,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8
          }}
        >
          <div className="filter-pill-wrap" role="group" aria-label="Filter by completion status">
            {(['all', 'todo', 'done'] as StatusFilter[]).map((st) => (
              <button
                key={st}
                type="button"
                className={`filter-pill ${statusFilter === st ? 'active' : ''}`}
                onClick={() => setStatusFilter(st)}
              >
                {st === 'all' ? 'All Status' : st === 'todo' ? 'To Do' : 'Completed'}
              </button>
            ))}
          </div>

          {hasFilters && (
            <button
              type="button"
              className="btn btn-secondary btn-compact"
              onClick={resetFilters}
            >
              <FilterX size={15} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </section>

      {filteredTopics.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 24 }}>
          <p style={{ margin: '0 0 12px', color: 'var(--text-muted)', fontWeight: 600 }}>
            No DSA problems match your current filters.
          </p>
          <button type="button" className="btn btn-primary" onClick={resetFilters}>
            Clear All Filters
          </button>
        </div>
      ) : (
        filteredTopics.map((topic) => {
          const isOpen = expandedTopicIds.has(topic.id);
          const doneInTopic = topic.items.filter((it) => completedDsaIds.has(it.id)).length;

          return (
            <section key={topic.id} className="accordion" aria-label={topic.name}>
              <button
                type="button"
                className="accordion-trigger"
                aria-expanded={isOpen}
                onClick={() => toggleTopicAccordion(topic.id)}
              >
                <span className="accordion-left">
                  <span className="accordion-icon" style={{ fontWeight: 800, fontSize: 13 }}>
                    {doneInTopic}/{topic.items.length}
                  </span>
                  <span className="accordion-titles">
                    <span className="accordion-title">{topic.name}</span>
                    <span className="accordion-sub">
                      {formatTierSummary(topic)} · Showing {topic.filteredItems.length}
                    </span>
                  </span>
                </span>
                <span className="accordion-right">
                  <span className="accordion-state-pill">{isOpen ? 'Hide' : 'Open'}</span>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </span>
              </button>

              {isOpen && (
                <div className="accordion-body">
                  {topic.pdfNote && (
                    <div className="callout-warn" style={{ marginTop: 10, fontSize: 13 }}>
                      <strong>Sheet Note:</strong> {topic.pdfNote}
                    </div>
                  )}

                  {topic.tiers.map((tier) => {
                    const tierItems = topic.filteredItems.filter((it) => it.difficulty === tier);
                    if (tierItems.length === 0) return null;
                    return (
                      <div key={tier} style={{ marginTop: 12 }}>
                        <div className="dsa-tier-header">
                          <span className={difficultyBadgeClass(tier)}>{tier}</span>
                          <span style={{ fontSize: 12, color: 'var(--text-soft)', fontWeight: 700 }}>
                            {tierItems.length} problem{tierItems.length === 1 ? '' : 's'}
                          </span>
                        </div>

                        <div className="dsa-items-stack">
                          {tierItems.map((item) => {
                            const done = completedDsaIds.has(item.id);
                            return (
                              <div
                                key={item.id}
                                className={`dsa-item-card ${done ? 'done' : ''}`}
                              >
                                <div className="dsa-item-top">
                                  <button
                                    type="button"
                                    role="checkbox"
                                    aria-checked={done}
                                    aria-label={`Mark ${item.title} as completed`}
                                    className={`dsa-check-btn ${done ? 'checked' : ''}`}
                                    onClick={() => onToggleDsaItem(item.id)}
                                  >
                                    <span className="check-box" aria-hidden="true">
                                      {done && <Check size={15} strokeWidth={3} />}
                                    </span>
                                  </button>

                                  <div className="dsa-item-info">
                                    <div className="dsa-item-title">{item.title}</div>
                                    <div className="badge-row" style={{ marginTop: 4, marginBottom: 0 }}>
                                      <span className={difficultyBadgeClass(item.difficulty)}>
                                        {item.difficulty}
                                      </span>
                                      {item.highlight && (
                                        <span className="badge">PDF Core Pick</span>
                                      )}
                                      {item.note && (
                                        <span className="badge neutral">{item.note}</span>
                                      )}
                                    </div>
                                  </div>
                                </div>

                                <div className="dsa-item-actions">
                                  {item.url ? (
                                    <a
                                      href={item.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="btn btn-secondary btn-compact btn-grow link-btn"
                                    >
                                      <span>LeetCode</span>
                                      <ExternalLink size={15} />
                                    </a>
                                  ) : (
                                    <span className="badge neutral" style={{ minHeight: 44, padding: '0 12px' }}>
                                      No URL in PDF · Practice Drill
                                    </span>
                                  )}

                                  <button
                                    type="button"
                                    className="btn btn-primary btn-compact btn-grow"
                                    onClick={() => setActivePatternItem(item)}
                                  >
                                    <Lightbulb size={15} />
                                    <span>Pattern &amp; Hint</span>
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })
      )}

      {activePatternItem && activePattern && (
        <div
          className="sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Pattern and Hint for ${activePatternItem.title}`}
          onClick={() => setActivePatternItem(null)}
        >
          <div className="sheet-card" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-header">
              <div style={{ minWidth: 0 }}>
                <div className="badge-row" style={{ marginBottom: 4 }}>
                  <span className="badge">{activePatternItem.topicName}</span>
                  <span className={difficultyBadgeClass(activePatternItem.difficulty)}>
                    {activePatternItem.difficulty}
                  </span>
                </div>
                <h3 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>
                  {activePatternItem.title}
                </h3>
              </div>

              <button
                type="button"
                className="icon-btn"
                onClick={() => setActivePatternItem(null)}
                aria-label="Close pattern card"
              >
                <X size={19} />
              </button>
            </div>

            <div className="sheet-body">
              <div className="info-box">
                <h4>{activePattern.title}</h4>
                <p style={{ margin: '0 0 6px' }}>
                  <strong>When to recognize:</strong> {activePattern.whenToUse}
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Idea Hint:</strong> {activePattern.ideaHint}
                </p>
              </div>

              <CodeBlock
                code={activePattern.pythonSnippet}
                label="Python 3 · Pattern Template"
              />

              <div className="callout-warn" style={{ marginTop: 10 }}>
                <strong>Python 3 Gotcha:</strong> {activePattern.gotcha}
              </div>

              <div className="btn-row">
                {activePattern.relatedLab && (
                  <button
                    type="button"
                    className="btn btn-primary btn-grow"
                    onClick={() => {
                      const target = activePattern.relatedLab!;
                      setActivePatternItem(null);
                      onJumpToGameLab(target.moduleId, target.problemId);
                    }}
                  >
                    <span>{activePattern.relatedLab.label}</span>
                    <ArrowRight size={17} />
                  </button>
                )}

                {activePatternItem.url && (
                  <a
                    href={activePatternItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-grow link-btn"
                  >
                    <span>Open on LeetCode</span>
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
