import { LabModule, LabPreset, TraceStep } from '../types/lab';

interface GridInput {
  grid: number[][];
}

const MOD = 1_000_000_007;

const PYTHON_CODE = `import sys

MOD = 10**9 + 7

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    r, c = data[0], data[1]
    grid = []
    idx = 2
    for _ in range(r):
        grid.append(data[idx:idx + c])
        idx += c

    # Base case: any cell in row 0 has 1 valid path starting at it
    dp = [1] * c

    for row in range(1, r):
        nxt = [0] * c
        for nc in range(c):
            ways = 0
            for pc in range(c):
                if grid[row][nc] > grid[row - 1][pc]:
                    ways = (ways + dp[pc]) % MOD
            nxt[nc] = ways
        dp = nxt

    print(sum(dp) % MOD)

if __name__ == "__main__":
    solve()`;

function cloneDp(dp: number[][]): number[][] {
  return dp.map((row) => [...row]);
}

function buildGridTrace(preset: LabPreset): TraceStep[] {
  const { grid } = preset.payload as GridInput;
  const r = grid.length;
  const c = grid[0].length;
  const dp: number[][] = Array.from({ length: r }, (_, rowIdx) =>
    Array.from({ length: c }, () => (rowIdx === 0 ? 1 : 0))
  );

  const steps: TraceStep[] = [];

  steps.push({
    title: 'Base Case: Initialize Row 0',
    explanation: `You can start your path at any cell in row 0, so every cell in row 0 starts with 1 path. We will move row-by-row downward keeping counts modulo 10⁹ + 7.`,
    variables: [
      { label: 'Grid size', value: `${r} × ${c}` },
      { label: 'Row 0 dp', value: `[${dp[0].join(', ')}]`, highlight: true },
      { label: 'MOD', value: '1000000007' }
    ],
    visual: {
      kind: 'grid',
      grid,
      dp: cloneDp(dp),
      activeRow: 0,
      activeCol: null,
      parentChecks: [],
      totalPaths: null
    }
  });

  for (let row = 1; row < r; row++) {
    for (let nc = 0; nc < c; nc++) {
      const curVal = grid[row][nc];
      let ways = 0;
      const parentChecks: { col: number; val: number; ways: number; valid: boolean }[] = [];

      for (let pc = 0; pc < c; pc++) {
        const prevVal = grid[row - 1][pc];
        const valid = curVal > prevVal;
        if (valid) {
          ways = (ways + dp[row - 1][pc]) % MOD;
        }
        parentChecks.push({
          col: pc,
          val: prevVal,
          ways: dp[row - 1][pc],
          valid
        });
      }

      dp[row][nc] = ways;
      const validStr = parentChecks
        .filter((p) => p.valid)
        .map((p) => `${p.ways}`)
        .join(' + ');

      steps.push({
        title: `Row ${row}, Col ${nc} (Value ${curVal})`,
        explanation:
          validStr.length > 0
            ? `Cell (${row},${nc}) has value ${curVal}. Checking row ${row - 1}: strictly smaller parents contribute ${validStr} = ${ways} path(s).`
            : `Cell (${row},${nc}) has value ${curVal}. No cell in row ${row - 1} is strictly smaller (< ${curVal}), so 0 paths reach here.`,
        variables: [
          { label: 'Target cell', value: `(${row}, ${nc}) = ${curVal}` },
          { label: 'dp[row][nc]', value: String(ways), highlight: true },
          { label: `Row ${row} so far`, value: `[${dp[row].join(', ')}]` }
        ],
        visual: {
          kind: 'grid',
          grid,
          dp: cloneDp(dp),
          activeRow: row,
          activeCol: nc,
          parentChecks,
          totalPaths: null
        }
      });
    }
  }

  const totalPaths = dp[r - 1].reduce((acc, v) => (acc + v) % MOD, 0);

  steps.push({
    title: 'Sum Last Row (mod 10⁹ + 7)',
    explanation: `All paths reaching row ${r - 1} are stored in dp[${r - 1}] = [${dp[r - 1].join(', ')}]. Their sum modulo 10⁹ + 7 is ${totalPaths}.`,
    variables: [
      { label: 'Final row dp', value: `[${dp[r - 1].join(', ')}]` },
      { label: 'Total paths', value: String(totalPaths), highlight: true }
    ],
    visual: {
      kind: 'grid',
      grid,
      dp: cloneDp(dp),
      activeRow: r - 1,
      activeCol: null,
      parentChecks: [],
      totalPaths
    },
    isFinal: true,
    finalAnswer: String(totalPaths)
  });

  return steps;
}

export const gridModule: LabModule = {
  id: 'grid',
  numberLabel: 'Module 3',
  shortName: '3. Grid',
  title: 'Grid & Path-Choice Games',
  tagline: 'Move row-by-row under strict > rules with modulo 10⁹ + 7 DP.',
  examFrequency: 'Core Infosys SP Grid Pattern',
  problems: [
    {
      id: 'grid-path-increasing',
      moduleId: 'grid',
      title: 'Grid Path (Strictly Increasing)',
      shortLabel: 'Grid Path',
      badge: '2D DP · mod 10⁹+7',
      difficulty: 'SP & DSE Core',
      oneLiner:
        'Count all valid row-by-row paths down a grid where every next cell must be strictly greater.',
      rules: {
        summary:
          'You are given an R × C integer grid. Start at any cell in row 0. At each step from row r to row r+1, you may jump to any column nc as long as grid[r+1][nc] > grid[r][pc] (strictly greater). Return total valid paths to the bottom row modulo 10⁹ + 7.',
        inputFormat: [
          'Line 1: R (rows) and C (columns)',
          'Next R lines: C integers per row'
        ],
        outputFormat: 'Single integer: total valid paths modulo 1000000007.',
        constraints: ['1 ≤ R ≤ 10⁵, 1 ≤ C ≤ 10', '1 ≤ grid[r][c] ≤ 10⁹'],
        beginnerGotcha:
          'Strictly greater means > (NOT >=). Equal values block movement! Also keep only the previous row in memory (rolling array) and apply % MOD inside every addition.'
      },
      comparison: {
        bruteTitle: 'Brute Force (Recursive Path Exploration)',
        bruteDescription:
          'Try every possible branch from row 0 down to row R-1 with DFS/recursion.',
        bruteTime: 'O(C^R) → exponential',
        bruteWhyFails:
          'With R = 100 rows and C = 2 columns, 2¹⁰⁰ paths take forever. Plus Python hits RecursionError past 1000 rows.',
        optimalTitle: 'Optimal (Row-by-Row Rolling DP)',
        optimalDescription:
          'Track dp[c] = number of paths ending at column c of the current row. Build next row from previous row and sum at the end.',
        optimalTime: 'O(R × C²)',
        optimalSpace: 'O(C)',
        keyTakeaway:
          'Notice how replacing "ways += dp[pc]" with "best = max(best, dp[pc] + val)" solves the Maximum Path Sum variation with the exact same loop!'
      },
      hints: {
        idea: {
          title: 'Hint 1 — Core Idea',
          body: 'To know how many paths reach cell (r, nc), you do NOT care how the path arrived at row r-1—only how many paths reached each parent cell (r-1, pc) that is smaller than grid[r][nc]!',
          checkQuestion:
            'If 3 paths reach (1, 0) with value 5, and 1 path reaches (1, 1) with value 3, how many paths reach (2, 0) with value 6?'
        },
        formula: {
          title: 'Hint 2 — State & Transition',
          stateDefinition: 'dp[c] = valid paths ending at column c of the current row.',
          transition:
            'nxt[nc] = sum(dp[pc] for pc in range(C) if grid[row][nc] > grid[row - 1][pc]) % MOD.',
          baseAndModulo:
            'Base row 0: dp = [1] * C. Always set MOD = 10**9 + 7 and take % MOD at every addition.'
        },
        codeIntro:
          'This rolling-row DP uses O(C) memory, works cleanly for R = 10⁵ without recursion, and handles dead-end rows automatically.'
      },
      pythonCode: PYTHON_CODE,
      presets: [
        {
          id: 'grid-classic',
          label: '4×2 Classic',
          subtitle: '8 valid paths',
          stdin: '4 2\n1 3\n2 4\n5 3\n6 8\n',
          expectedOutput: '8',
          payload: {
            grid: [
              [1, 3],
              [2, 4],
              [5, 3],
              [6, 8]
            ]
          }
        },
        {
          id: 'grid-3x3',
          label: '3×3 Branching',
          subtitle: '18 valid paths',
          stdin: '3 3\n2 5 1\n4 3 6\n7 5 8\n',
          expectedOutput: '18',
          payload: {
            grid: [
              [2, 5, 1],
              [4, 3, 6],
              [7, 5, 8]
            ]
          }
        },
        {
          id: 'grid-deadend',
          label: 'Dead-End Trap',
          subtitle: 'Equal/smaller row blocks all',
          stdin: '3 2\n5 6\n4 5\n7 8\n',
          expectedOutput: '0',
          payload: {
            grid: [
              [5, 6],
              [4, 5],
              [7, 8]
            ]
          }
        }
      ],
      buildTrace: buildGridTrace
    }
  ]
};
