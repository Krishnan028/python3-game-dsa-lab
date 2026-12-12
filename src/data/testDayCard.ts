export interface TestDaySection {
  id: string;
  badge: string;
  title: string;
  points: {
    heading: string;
    detail: string;
    codeSnippet?: string;
  }[];
}

export interface ChecklistItem {
  id: string;
  label: string;
  tip: string;
}

export const TEST_DAY_SECTIONS: TestDaySection[] = [
  {
    id: 'constraints-modulo',
    badge: 'Rule #1',
    title: 'Check Constraints & Modulo First',
    points: [
      {
        heading: 'Spot the exact MOD constant!',
        detail:
          'Infosys SP loves switching between 10**9 + 7 (Grid Path, Locker Codes) and 10000 (Unique Birthday Gift). Read the Output section before coding.',
        codeSnippet: 'MOD = 10**9 + 7   # or MOD = 10000 — check every time!'
      },
      {
        heading: 'Let N tell you the Big-O target',
        detail:
          'N ≤ 1000 allows O(N²). N ≤ 10⁵ demands O(N log N) or O(N). Values up to 10⁹ or 10¹⁴ demand O(1) math (// and %) or sorting + greedy/bisect.'
      },
      {
        heading: 'Fast stdin parsing in Python 3',
        detail:
          'Reading all tokens once avoids slow input() overhead and blank-line crashes on Infosys judge test cases.',
        codeSnippet: 'data = list(map(int, sys.stdin.read().split()))'
      }
    ]
  },
  {
    id: 'dp-math-vs-loops',
    badge: 'Rule #2',
    title: 'Prefer Bottom-Up DP & Math Over Slow Loops',
    points: [
      {
        heading: 'Never simulate 10⁹ turns one-by-one',
        detail:
          'When each round uses uniform amounts, replace while k > 0 with block multiplication, full = k // active, and rem = k % active.'
      },
      {
        heading: 'Skip deep recursion (1000-frame limit)',
        detail:
          'Python hits RecursionError near depth 1000. Convert recurrence relations into iterative bottom-up for-loops (dp = [0] * (n + 1)).',
        codeSnippet: 'for i in range(n - 1, -1, -1):\n    dp[i] = max(dp[i + 1], pay + dp[nxt])'
      },
      {
        heading: 'Use bisect_left for cooldown jumps',
        detail:
          'After sorting intervals by start time, bisect_left(starts, end + R + 1) replaces an O(N) scan with O(log N).'
      }
    ]
  },
  {
    id: 'edge-cases',
    badge: 'Rule #3',
    title: 'Edge Cases & Python Pitfalls',
    points: [
      {
        heading: 'Boundary values: 0, 1, and impossible',
        detail:
          'Check K = 0, N = 0 or 1, zero-demand entries (want[i] == 0), impossible grid rows (dp all 0s), and all-equal inputs.'
      },
      {
        heading: 'Bitwise operator precedence trap',
        detail:
          'In Python, * binds tighter than & and |. Always wrap (a & b) * 2 and (a | b) in parentheses!'
      },
      {
        heading: 'Apply % MOD inside the loop',
        detail:
          'Python integers do not overflow, but multiplying/summing massive un-modded integers across 10⁵ steps slows down execution.'
      }
    ]
  }
];

export const PRE_SUBMIT_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk-mod',
    label: 'Verified exact modulo (10**9 + 7 vs 10000 vs none)',
    tip: 'Applied % MOD at every addition/multiplication step'
  },
  {
    id: 'chk-io',
    label: 'Used sys.stdin.read().split() and empty-input guard',
    tip: 'Handles extra spaces or newlines cleanly'
  },
  {
    id: 'chk-loops',
    label: 'Zero cup-by-cup loops on 10⁹ inputs & no deep recursion',
    tip: 'Used //, %, sorting, bisect_left, or bottom-up DP'
  },
  {
    id: 'chk-edge',
    label: 'Tested N=1, K=0, strictly > ties, and impossible cases',
    tip: 'Checked off-by-one like end + R + 1'
  }
];
