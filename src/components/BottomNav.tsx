import React from 'react';
import { ClipboardCheck, Code2, LayoutGrid, ListChecks } from 'lucide-react';
import { NavTab } from '../types/lab';

interface BottomNavProps {
  activeTab: NavTab;
  onSelectModules: () => void;
  onSelectLab: () => void;
  onSelectDsa: () => void;
  onSelectTestDay: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectModules,
  onSelectLab,
  onSelectDsa,
  onSelectTestDay
}) => {
  return (
    <nav className="bottom-nav" aria-label="Primary mobile navigation">
      <div className="bottom-nav-inner">
        <button
          type="button"
          className={`bottom-nav-btn ${activeTab === 'modules' ? 'active' : ''}`}
          onClick={onSelectModules}
        >
          <LayoutGrid size={20} />
          <span>Modules</span>
        </button>

        <button
          type="button"
          className={`bottom-nav-btn ${activeTab === 'lab' ? 'active' : ''}`}
          onClick={onSelectLab}
        >
          <Code2 size={20} />
          <span>Game Lab</span>
        </button>

        <button
          type="button"
          className={`bottom-nav-btn ${activeTab === 'dsa' ? 'active' : ''}`}
          onClick={onSelectDsa}
        >
          <ListChecks size={20} />
          <span>DSA Sheet</span>
        </button>

        <button
          type="button"
          className={`bottom-nav-btn ${activeTab === 'testday' ? 'active' : ''}`}
          onClick={onSelectTestDay}
        >
          <ClipboardCheck size={20} />
          <span>Test Day</span>
        </button>
      </div>
    </nav>
  );
};
