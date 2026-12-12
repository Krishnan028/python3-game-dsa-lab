import React from 'react';
import { CheckCircle2, Moon, Sun } from 'lucide-react';
import { ALL_DSA_ITEMS } from '../data/dsaSheet';
import { ALL_PROBLEMS, LAB_MODULES } from '../data/modules';
import { ModuleId, NavTab } from '../types/lab';

interface TopHeaderProps {
  activeTab: NavTab;
  activeModuleId: ModuleId;
  practicedIds: Set<string>;
  completedDsaIds: Set<string>;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onSelectModule: (id: ModuleId) => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  activeTab,
  activeModuleId,
  practicedIds,
  completedDsaIds,
  theme,
  onToggleTheme,
  onSelectModule
}) => {
  const showModuleRail = activeTab === 'modules' || activeTab === 'lab';

  return (
    <header className="top-header">
      <div className="top-header-inner">
        <div className="brand-row">
          <div className="brand-left">
            <div className="brand-logo" aria-hidden="true">
              Py3
            </div>
            <div className="brand-titles">
              <h1 className="brand-title">Python 3 Game &amp; DSA Lab</h1>
              <p className="brand-subtitle">Mobile — Infosys SP &amp; DSE</p>
            </div>
          </div>

          <div className="header-actions">
            <span className="progress-pill" aria-label="Progress summary">
              {activeTab === 'dsa'
                ? `${completedDsaIds.size}/${ALL_DSA_ITEMS.length} DSA`
                : `${practicedIds.size}/${ALL_PROBLEMS.length} Labs`}
            </span>
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
            </button>
          </div>
        </div>

        {showModuleRail && (
          <nav className="module-pill-rail" aria-label="Module quick switcher">
            {LAB_MODULES.map((mod) => {
              const isSelected = activeTab === 'lab' && activeModuleId === mod.id;
              const modDone = mod.problems.every((p) => practicedIds.has(p.id));
              return (
                <button
                  key={mod.id}
                  type="button"
                  className={`module-pill ${isSelected ? 'active' : ''}`}
                  onClick={() => onSelectModule(mod.id)}
                >
                  <span>{mod.shortName}</span>
                  {modDone && (
                    <span className="module-pill-dot" aria-label="Completed">
                      <CheckCircle2 size={14} />
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
};
