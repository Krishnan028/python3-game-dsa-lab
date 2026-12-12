import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ClipboardCheck, LayoutGrid, ListChecks } from 'lucide-react';
import { ALL_DSA_ITEMS } from './data/dsaSheet';
import { LAB_MODULES } from './data/modules';
import { ModuleId, NavTab } from './types/lab';
import { TopHeader } from './components/TopHeader';
import { BottomNav } from './components/BottomNav';
import { ModulesHome } from './components/ModulesHome';
import { LabView } from './components/LabView';
import { DsaTrackerView } from './components/DsaTrackerView';
import { TestDayCard } from './components/TestDayCard';

const STORAGE_KEY = 'py3_gamedsa_lab_state_v2';
const LEGACY_STORAGE_KEY = 'py3_gamelab_state_v1';

interface PersistedState {
  theme: 'light' | 'dark';
  practicedIds: string[];
  completedDsaIds: string[];
  hintLevels: Record<string, number>;
  checkedIds: string[];
}

function loadState(): PersistedState {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        practicedIds: Array.isArray(parsed.practicedIds) ? parsed.practicedIds : [],
        completedDsaIds: Array.isArray(parsed.completedDsaIds) ? parsed.completedDsaIds : [],
        hintLevels: parsed.hintLevels && typeof parsed.hintLevels === 'object' ? parsed.hintLevels : {},
        checkedIds: Array.isArray(parsed.checkedIds) ? parsed.checkedIds : []
      };
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return {
    theme: 'light',
    practicedIds: [],
    completedDsaIds: [],
    hintLevels: {},
    checkedIds: []
  };
}

export function App() {
  const initial = useMemo(() => loadState(), []);
  const [theme, setTheme] = useState<'light' | 'dark'>(initial.theme);
  const [activeTab, setActiveTab] = useState<NavTab>('modules');
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>('rounds');
  const [selectedProblemByModule, setSelectedProblemByModule] = useState<Record<string, string>>({});
  const [practicedIds, setPracticedIds] = useState<Set<string>>(new Set(initial.practicedIds));
  const [completedDsaIds, setCompletedDsaIds] = useState<Set<string>>(
    new Set(initial.completedDsaIds)
  );
  const [hintLevels, setHintLevels] = useState<Record<string, number>>(initial.hintLevels);
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set(initial.checkedIds));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        theme,
        practicedIds: Array.from(practicedIds),
        completedDsaIds: Array.from(completedDsaIds),
        hintLevels,
        checkedIds: Array.from(checkedIds)
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write errors
    }
  }, [theme, practicedIds, completedDsaIds, hintLevels, checkedIds]);

  const activeModule = useMemo(
    () => LAB_MODULES.find((m) => m.id === activeModuleId) ?? LAB_MODULES[0],
    [activeModuleId]
  );

  const activeProblem = useMemo(() => {
    const savedId = selectedProblemByModule[activeModule.id];
    return activeModule.problems.find((p) => p.id === savedId) ?? activeModule.problems[0];
  }, [activeModule, selectedProblemByModule]);

  const openLab = (moduleId: ModuleId, problemId?: string) => {
    setActiveModuleId(moduleId);
    if (problemId) {
      setSelectedProblemByModule((prev) => ({ ...prev, [moduleId]: problemId }));
    }
    setActiveTab('lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const togglePracticed = (problemId: string) => {
    setPracticedIds((prev) => {
      const next = new Set(prev);
      if (next.has(problemId)) {
        next.delete(problemId);
      } else {
        next.add(problemId);
      }
      return next;
    });
  };

  const toggleDsaItem = (itemId: string) => {
    setCompletedDsaIds((prev) => {
      const next = new Set(prev);
      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }
      return next;
    });
  };

  const revealNextHint = (problemId: string) => {
    setHintLevels((prev) => ({
      ...prev,
      [problemId]: Math.min(3, (prev[problemId] ?? 0) + 1)
    }));
  };

  const resetHint = (problemId: string) => {
    setHintLevels((prev) => ({ ...prev, [problemId]: 0 }));
  };

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="app-shell">
      <TopHeader
        activeTab={activeTab}
        activeModuleId={activeModuleId}
        practicedIds={practicedIds}
        completedDsaIds={completedDsaIds}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onSelectModule={(id) => openLab(id)}
      />

      <main className="main-container">
        <aside className="desktop-sidebar" aria-label="Desktop module navigation">
          <button
            type="button"
            className={`sidebar-nav-btn ${activeTab === 'modules' ? 'active' : ''}`}
            onClick={() => setActiveTab('modules')}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <LayoutGrid size={17} />
              <span>All Modules</span>
            </span>
          </button>

          {LAB_MODULES.map((mod) => {
            const done = mod.problems.every((p) => practicedIds.has(p.id));
            return (
              <button
                key={mod.id}
                type="button"
                className={`sidebar-nav-btn ${
                  activeTab === 'lab' && activeModuleId === mod.id ? 'active' : ''
                }`}
                onClick={() => openLab(mod.id)}
              >
                <span>
                  {mod.shortName} · {mod.title.split(' ')[0]}
                </span>
                {done && <CheckCircle2 size={16} color="var(--success)" />}
              </button>
            );
          })}

          <button
            type="button"
            className={`sidebar-nav-btn ${activeTab === 'dsa' ? 'active' : ''}`}
            onClick={() => setActiveTab('dsa')}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <ListChecks size={17} />
              <span>DSA Sheet ({completedDsaIds.size}/{ALL_DSA_ITEMS.length})</span>
            </span>
          </button>

          <button
            type="button"
            className={`sidebar-nav-btn ${activeTab === 'testday' ? 'active' : ''}`}
            onClick={() => setActiveTab('testday')}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <ClipboardCheck size={17} />
              <span>Quick Test-Day Card</span>
            </span>
          </button>
        </aside>

        {activeTab === 'modules' && (
          <ModulesHome
            practicedIds={practicedIds}
            completedDsaIds={completedDsaIds}
            onOpenLab={openLab}
            onOpenDsa={() => {
              setActiveTab('dsa');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenTestDay={() => {
              setActiveTab('testday');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'lab' && (
          <LabView
            module={activeModule}
            problem={activeProblem}
            onSelectProblem={(pid) =>
              setSelectedProblemByModule((prev) => ({ ...prev, [activeModule.id]: pid }))
            }
            practicedIds={practicedIds}
            onTogglePracticed={togglePracticed}
            hintLevel={hintLevels[activeProblem.id] ?? 0}
            onRevealNextHint={revealNextHint}
            onResetHint={resetHint}
            openSectionTrigger={null}
          />
        )}

        {activeTab === 'dsa' && (
          <DsaTrackerView
            completedDsaIds={completedDsaIds}
            onToggleDsaItem={toggleDsaItem}
            onJumpToGameLab={openLab}
          />
        )}

        {activeTab === 'testday' && (
          <TestDayCard
            checkedIds={checkedIds}
            onToggleCheck={toggleCheck}
            onResetChecks={() => setCheckedIds(new Set())}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        onSelectModules={() => {
          setActiveTab('modules');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectLab={() => {
          setActiveTab('lab');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectDsa={() => {
          setActiveTab('dsa');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectTestDay={() => {
          setActiveTab('testday');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}

export default App;
