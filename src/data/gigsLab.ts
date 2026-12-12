import { LabModule, LabPreset, TraceStep } from '../types/lab';

interface GigsInput {
  r: number;
  gigs: [number, number, number][];
}

const PYTHON_CODE = `from bisect import bisect_left
import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n, r = data[0], data[1]
    gigs = []
    idx = 2
    for _ in range(n):
        s, e, p = data[idx], data[idx + 1], data[idx + 2]
        gigs.append((s, e, p))
        idx += 3

    # Sort by start day ascending so starts[] is sorted for bisect_left
    gigs.sort(key=lambda g: g[0])
    starts = [g[0] for g in gigs]

    # Bottom-up DP: dp[i] = max pay using gigs[i:]
    dp = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        _, end, pay = gigs[i]
        # Next gig must start at day >= end + R + 1
        nxt_idx = bisect_left(starts, end + r + 1)
        take = pay + dp[nxt_idx]
        skip = dp[i + 1]
        dp[i] = max(skip, take)

    print(dp[0])

if __name__ == "__main__":
    solve()`;

function bisectLeft(arr: number[], target: number): number {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] < target) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }
  return lo;
}

function buildGigsTrace(preset: LabPreset): TraceStep[] {
  const { r: cooldownR, gigs: raw } = preset.payload as GigsInput;
  const gigs = [...raw]
    .map(([start, end, pay], idx) => ({ id: idx + 1, start, end, pay }))
    .sort((a, b) => (a.start !== b.start ? a.start - b.start : a.end - b.end));
  const n = gigs.length;
  const starts = gigs.map((g) => g.start);
  const dp: (number | null)[] = Array.from({ length: n + 1 }, (_, i) => (i === n ? 0 : null));
  const steps: TraceStep[] = [];

  steps.push({
    title: 'Sort by Start Day & Set dp[N] = 0',
    explanation: `Sort all ${n} gigs by start day: starts = [${starts.join(', ')}]. Cooldown R = ${cooldownR}, meaning after finishing on day end, your next gig can only start on day >= end + ${cooldownR} + 1. Base case dp[${n}] = 0.`,
    variables: [
      { label: 'Cooldown R', value: String(cooldownR) },
      { label: 'starts[]', value: `[${starts.join(', ')}]` },
      { label: `dp[${n}]`, value: '0', highlight: true }
    ],
    visual: {
      kind: 'gigs',
      cooldownR,
      activeIndex: null,
      jumpTargetIdx: null,
      minNextStart: null,
      gigs: gigs.map((g) => ({ ...g, status: 'pending' })),
      dp: [...dp],
      choiceText: 'Ready to fill dp[] right-to-left (bottom-up).'
    }
  });

  for (let i = n - 1; i >= 0; i--) {
    const gig = gigs[i];
    const minNextStart = gig.end + cooldownR + 1;
    const nxtIdx = bisectLeft(starts, minNextStart);
    const take = gig.pay + (dp[nxtIdx] ?? 0);
    const skip = dp[i + 1] ?? 0;
    const best = Math.max(skip, take);
    dp[i] = best;

    const chosenVerb = take >= skip ? 'TAKE' : 'SKIP';
    const targetDesc =
      nxtIdx < n
        ? `bisect_left(${minNextStart}) → index ${nxtIdx} (start=${starts[nxtIdx]}, dp[${nxtIdx}]=${dp[nxtIdx]})`
        : `bisect_left(${minNextStart}) → ${n} (no gig starts >= ${minNextStart}, dp[${n}]=0)`;

    steps.push({
      title: `Decide Gig i=${i} [${gig.start}..${gig.end}] ($${gig.pay})`,
      explanation: `If we take gig ${i} (ends day ${gig.end}), we need next start >= ${gig.end} + ${cooldownR} + 1 = ${minNextStart}. ${targetDesc}. Take = ${gig.pay} + ${dp[nxtIdx]} = ${take} vs Skip = dp[${i + 1}] = ${skip} → ${chosenVerb} (dp[${i}] = ${best}).`,
      variables: [
        { label: 'end + R + 1', value: String(minNextStart), highlight: true },
        { label: 'nxt_idx', value: String(nxtIdx) },
        { label: 'Take vs Skip', value: `${take} vs ${skip}`, highlight: true },
        { label: `dp[${i}]`, value: String(best), highlight: true }
      ],
      visual: {
        kind: 'gigs',
        cooldownR,
        activeIndex: i,
        jumpTargetIdx: nxtIdx,
        minNextStart,
        gigs: gigs.map((g, idx) => ({
          ...g,
          status:
            idx === i
              ? 'current'
              : idx === nxtIdx
                ? 'target'
                : idx > i
                  ? 'done'
                  : 'pending'
        })),
        dp: [...dp],
        choiceText: `${chosenVerb}: max(skip=${skip}, take=${gig.pay}+${dp[nxtIdx]}=${take}) = ${best}`
      },
      isFinal: i === 0,
      finalAnswer: i === 0 ? String(best) : undefined
    });
  }

  return steps;
}

export const gigsModule: LabModule = {
  id: 'cooldown',
  numberLabel: 'Module 4',
  shortName: '4. Cooldown',
  title: 'Scheduling & Cooldown / Rest-Day Games',
  tagline: 'Jump past rest periods R using sorting, bisect_left, and bottom-up DP.',
  examFrequency: 'High-Value Infosys SP DP Pattern',
  problems: [
    {
      id: 'freelance-gigs-rest',
      moduleId: 'cooldown',
      title: 'Freelance Gigs with Rest Days',
      shortLabel: 'Gigs + Cooldown',
      badge: 'bisect_left + DP',
      difficulty: 'SP & DSE Core',
      oneLiner:
        'Pick non-overlapping paid gigs [start, end, pay] where every completed gig forces R mandatory rest days.',
      rules: {
        summary:
          'You are offered N freelance gigs, each given as [start, end, pay]. After finishing a gig on day end, you must take R full rest days—meaning your next gig cannot start earlier than day end + R + 1. Find the maximum total pay.',
        inputFormat: [
          'Line 1: N (number of gigs) and R (rest days required after each gig)',
          'Next N lines: start end pay for each gig'
        ],
        outputFormat: 'Single integer: maximum possible total pay.',
        constraints: ['1 ≤ N ≤ 10⁵', '0 ≤ R ≤ 10⁹', '1 ≤ start ≤ end ≤ 10⁹', '1 ≤ pay ≤ 10⁹'],
        beginnerGotcha:
          'Off-by-one trap! Finishing on day 3 with R = 2 rest days blocks day 4 and day 5, so the earliest next start is 3 + 2 + 1 = 6 (NOT 3 + 2). Also, greedy earliest-end or highest-pay fails when a medium gig bridges two payouts.'
      },
      comparison: {
        bruteTitle: 'Brute Force (Linear Scan Next Gig / Recursion)',
        bruteDescription:
          'For each gig i, loop through all remaining j > i to find compatible starts, or recurse with memoization.',
        bruteTime: 'O(N²) or RecursionError',
        bruteWhyFails:
          'O(N²) scans 10¹⁰ pairs at N = 10⁵ (TLE), and top-down recursion exceeds Python’s 1000-frame stack limit.',
        optimalTitle: 'Optimal (Sort by Start + bisect_left + Bottom-Up DP)',
        optimalDescription:
          'Sort by start day, store starts[], and fill dp[n-1..0] bottom-up. Binary search the next valid gig in O(log N) via bisect_left(starts, end + R + 1).',
        optimalTime: 'O(N log N)',
        optimalSpace: 'O(N)',
        keyTakeaway:
          'Sorting by start + backward DP lets you ask "what is the first start >= target?" using Python’s built-in bisect_left—zero binary search bugs!'
      },
      hints: {
        idea: {
          title: 'Hint 1 — Core Idea',
          body: 'At any gig i (in sorted start-day order), you only ever have 2 choices: SKIP it and move to i+1, or TAKE it and jump forward to the first gig starting at or after end + R + 1.',
          checkQuestion:
            'If a gig ends on day 6 and rest R = 2, what is the earliest day your next gig can start?'
        },
        formula: {
          title: 'Hint 2 — State & Formula',
          stateDefinition:
            'Sort gigs by start day. Let dp[i] = max pay obtainable using gigs[i:]. Base case dp[N] = 0.',
          transition:
            'nxt = bisect_left(starts, end_i + R + 1); dp[i] = max(dp[i + 1], pay_i + dp[nxt]).',
          baseAndModulo:
            'Loop i from N - 1 down to 0 so dp[i + 1] and dp[nxt] are already computed! Answer is dp[0].'
        },
        codeIntro:
          'Python’s standard library bisect_left finds the exact next compatible gig in O(log N) with zero manual while-loop index bugs.'
      },
      pythonCode: PYTHON_CODE,
      presets: [
        {
          id: 'gigs-cooldown',
          label: 'Cooldown R=2',
          subtitle: 'Skip [4..6] vs chain [1..3]+[6..8]',
          stdin: '4 2\n1 3 50\n4 6 60\n6 8 90\n9 10 40\n',
          expectedOutput: '140',
          payload: {
            r: 2,
            gigs: [
              [1, 3, 50],
              [4, 6, 60],
              [6, 8, 90],
              [9, 10, 40]
            ]
          }
        },
        {
          id: 'gigs-greedy-trap',
          label: 'Greedy Fails (R=1)',
          subtitle: 'Big [2..6] + [8..9] beats small chain',
          stdin: '4 1\n1 2 20\n3 4 25\n2 6 100\n8 9 30\n',
          expectedOutput: '130',
          payload: {
            r: 1,
            gigs: [
              [1, 2, 20],
              [3, 4, 25],
              [2, 6, 100],
              [8, 9, 30]
            ]
          }
        },
        {
          id: 'gigs-huge-rest',
          label: 'Huge Rest (R=10)',
          subtitle: 'Only 1 gig fits in schedule',
          stdin: '3 10\n1 3 40\n5 7 75\n8 10 60\n',
          expectedOutput: '75',
          payload: {
            r: 10,
            gigs: [
              [1, 3, 40],
              [5, 7, 75],
              [8, 10, 60]
            ]
          }
        }
      ],
      buildTrace: buildGigsTrace
    }
  ]
};
