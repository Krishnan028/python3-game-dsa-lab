import { LabModule, LabPreset, TraceStep } from '../types/lab';

interface CoffeeInput {
  k: number;
  want: number[];
}

const PYTHON_CODE = `from collections import Counter
import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n, k = data[0], data[1]
    want = data[2:2 + n]

    freq = Counter(want)
    active = n
    prev = 0
    full_rounds = 0
    total_served = 0

    for level in sorted(freq):
        if k == 0 or active == 0:
            break
        delta = level - prev
        if delta > 0:
            need = active * delta
            if k >= need:
                # Serve all 'delta' full rounds in one O(1) jump
                full_rounds += delta
                total_served += need
                k -= need
                prev = level
            else:
                # Early stop: use // and % instead of a cup-by-cup loop!
                full_rounds += k // active
                partial = k % active
                total_served += k
                k = 0
                print(full_rounds, total_served, partial)
                return
        active -= freq[level]

    print(full_rounds, total_served, 0)

if __name__ == "__main__":
    solve()`;

function makePeopleState(
  want: number[],
  baseRounds: number,
  bonusCount: number,
  doneThreshold: number
) {
  let remainingBonus = bonusCount;
  return want.map((w, idx) => {
    const base = Math.min(w, baseRounds);
    let extra = 0;
    let status: 'done' | 'active' | 'bonus' = 'active';
    if (w <= doneThreshold) {
      status = 'done';
    } else if (remainingBonus > 0 && base < w) {
      extra = 1;
      remainingBonus -= 1;
      status = 'bonus';
    }
    return {
      id: idx,
      want: w,
      received: base + extra,
      status
    };
  });
}

function buildCoffeeTrace(preset: LabPreset): TraceStep[] {
  const { k: initialK, want } = preset.payload as CoffeeInput;
  const n = want.length;
  const freq = new Map<number, number>();
  for (const w of want) {
    freq.set(w, (freq.get(w) ?? 0) + 1);
  }
  const levels = Array.from(freq.keys()).sort((a, b) => a - b);

  let k = initialK;
  let active = n;
  let prev = 0;
  let fullRounds = 0;
  let totalServed = 0;
  const steps: TraceStep[] = [];

  steps.push({
    title: 'Setup: Count Demand Levels',
    explanation: `We start with K = ${initialK} cups in the machine and ${n} engineers. Grouping demands into sorted levels [${levels.join(', ')}] lets us jump whole rounds at once instead of counting 1 cup at a time.`,
    variables: [
      { label: 'K left', value: String(k), highlight: true },
      { label: 'Active people', value: String(active) },
      { label: 'Full rounds', value: '0' },
      { label: 'Total served', value: '0' }
    ],
    visual: {
      kind: 'coffee',
      kTotal: initialK,
      kRemaining: k,
      fullRounds: 0,
      totalServed: 0,
      partialCups: 0,
      activeCount: active,
      currentLevel: null,
      prevLevel: 0,
      delta: 0,
      needForBlock: 0,
      formulaText: `Sorted unique levels: [${levels.join(', ')}]`,
      people: makePeopleState(want, 0, 0, 0)
    }
  });

  let stoppedEarly = false;

  for (const level of levels) {
    if (k === 0 || active === 0) break;
    const delta = level - prev;
    if (delta > 0) {
      const need = active * delta;
      if (k >= need) {
        fullRounds += delta;
        totalServed += need;
        k -= need;
        prev = level;
        const finishedHere = freq.get(level) ?? 0;

        steps.push({
          title: `Batch Jump to Level ${level}`,
          explanation: `All ${active} active engineers need at least ${delta} more round(s). Total cups for this block = ${active} × ${delta} = ${need}. Since K >= ${need}, we serve all ${delta} rounds in one step! Then ${finishedHere} engineer(s) reach their limit.`,
          variables: [
            { label: 'delta', value: `${level} - ${level - delta} = ${delta}` },
            { label: 'need', value: `${active} × ${delta} = ${need}` },
            { label: 'K left', value: String(k), highlight: true },
            { label: 'Full rounds', value: String(fullRounds), highlight: true }
          ],
          visual: {
            kind: 'coffee',
            kTotal: initialK,
            kRemaining: k,
            fullRounds,
            totalServed,
            partialCups: 0,
            activeCount: active - finishedHere,
            currentLevel: level,
            prevLevel: level - delta,
            delta,
            needForBlock: need,
            formulaText: `K (${k + need}) >= need (${need}) → Jump +${delta} rounds!`,
            people: makePeopleState(want, fullRounds, 0, level)
          }
        });

        active -= finishedHere;
      } else {
        const extraFull = Math.floor(k / active);
        const partial = k % active;
        const kBefore = k;
        fullRounds += extraFull;
        totalServed += k;
        k = 0;
        stoppedEarly = true;

        steps.push({
          title: 'Early Stop with // and %',
          explanation: `To reach level ${level}, we would need ${active} × ${delta} = ${need} cups, but only K = ${kBefore} cups remain! Instead of looping cup-by-cup, compute ${kBefore} // ${active} = ${extraFull} full round(s) and ${kBefore} % ${active} = ${partial} leftover cup(s) for the partial round.`,
          variables: [
            { label: 'K // active', value: `${kBefore} // ${active} = ${extraFull}`, highlight: true },
            { label: 'K % active', value: `${kBefore} % ${active} = ${partial}`, highlight: true },
            { label: 'Full rounds', value: String(fullRounds) },
            { label: 'Total served', value: String(totalServed) }
          ],
          visual: {
            kind: 'coffee',
            kTotal: initialK,
            kRemaining: 0,
            fullRounds,
            totalServed,
            partialCups: partial,
            activeCount: active,
            currentLevel: level,
            prevLevel: prev,
            delta,
            needForBlock: need,
            formulaText: `${kBefore} // ${active} = ${extraFull} rounds, ${kBefore} % ${active} = ${partial} extra cup(s)`,
            people: makePeopleState(want, fullRounds, partial, prev)
          },
          isFinal: true,
          finalAnswer: `${fullRounds} ${totalServed} ${partial}`
        });
        break;
      }
    } else {
      const zeroFinished = freq.get(level) ?? 0;
      active -= zeroFinished;
    }
  }

  if (!stoppedEarly) {
    steps.push({
      title: 'All Engineers Satisfied!',
      explanation: `Everyone received all desired cups before the machine ran dry. ${k} cup(s) still remain unused in the tank, and partial cups = 0.`,
      variables: [
        { label: 'Full rounds', value: String(fullRounds), highlight: true },
        { label: 'Total served', value: String(totalServed), highlight: true },
        { label: 'Partial cups', value: '0' },
        { label: 'K leftover', value: String(k) }
      ],
      visual: {
        kind: 'coffee',
        kTotal: initialK,
        kRemaining: k,
        fullRounds,
        totalServed,
        partialCups: 0,
        activeCount: active,
        currentLevel: null,
        prevLevel: prev,
        delta: 0,
        needForBlock: 0,
        formulaText: `Done! All demands met with ${k} cup(s) to spare.`,
        people: makePeopleState(want, fullRounds, 0, prev)
      },
      isFinal: true,
      finalAnswer: `${fullRounds} ${totalServed} 0`
    });
  }

  return steps;
}

export const coffeeModule: LabModule = {
  id: 'rounds',
  numberLabel: 'Module 1',
  shortName: '1. Rounds',
  title: 'Turn-Based Round Games',
  tagline: 'Skip billions of turns in O(1) chunks using // and % remainder math.',
  examFrequency: 'Very Common in DSE & SP Warm-ups',
  problems: [
    {
      id: 'office-coffee-machine',
      moduleId: 'rounds',
      title: 'Office Coffee Machine',
      shortLabel: 'Coffee Machine',
      badge: '// and % Math',
      difficulty: 'Beginner Friendly',
      oneLiner:
        'Serve rounds of coffee from a limited tank up to 10⁹+ cups without slow cup-by-cup loops.',
      rules: {
        summary:
          'An office coffee machine starts with K cups. N engineers sit in order 0 to N-1, and engineer i wants want[i] cups today. Each round goes left-to-right giving 1 cup to every engineer who still wants coffee. Serving stops immediately when K cups run out OR everyone is full.',
        inputFormat: [
          'Line 1: N (number of engineers) and K (total cups in tank)',
          'Line 2: N integers want[0..N-1] (cups each engineer wants)'
        ],
        outputFormat:
          'Print 3 numbers: full_rounds total_served partial_cups (extra cups given in the final incomplete round, 0 if none).',
        constraints: [
          '1 ≤ N ≤ 10⁵',
          '0 ≤ K ≤ 10¹⁴ (too big for cup-by-cup simulation!)',
          '0 ≤ want[i] ≤ 10⁹'
        ],
        beginnerGotcha:
          'Do NOT write "while k > 0:" subtracting 1 cup per loop! When K = 10⁹, Python loops ~10⁸ ops/sec and times out (TLE). Always leap whole layers using multiplication, //, and %.'
      },
      comparison: {
        bruteTitle: 'Brute Force (Cup-by-Cup Loop)',
        bruteDescription:
          'Loop round after round: visit every engineer, give 1 cup if want[i] > 0, and decrement K by 1 until K == 0.',
        bruteTime: 'O(K) → up to 10¹⁴ steps',
        bruteWhyFails:
          'Even 10⁸ iterations in Python takes several seconds. For K = 10⁹ or 10¹⁴, Infosys judges immediately return Time Limit Exceeded (TLE).',
        optimalTitle: 'Optimal (Demand Levels + // & %)',
        optimalDescription:
          'Group demands by unique height using Counter and sort levels. Multiply active × delta to jump entire uniform blocks in O(1). When K < need, split with K // active and K % active.',
        optimalTime: 'O(N log N)',
        optimalSpace: 'O(N)',
        keyTakeaway:
          'Whenever every active player consumes 1 unit per round, K // active gives complete rounds and K % active gives exact partial progress.'
      },
      hints: {
        idea: {
          title: 'Hint 1 — Core Idea',
          body: 'Imagine all active engineers have water bottles of different heights. Before the shortest bottle fills up, EVERY active engineer gets the exact same number of cups per round!',
          checkQuestion:
            'If 4 active people all need at least 3 more cups, how many cups does 3 full rounds consume? Just 4 × 3 = 12!'
        },
        formula: {
          title: 'Hint 2 — State & Formula',
          stateDefinition:
            'Count frequencies with Counter(want). Track active = N, prev = 0 (rounds served so far). Iterate level in sorted(freq).',
          transition:
            'delta = level - prev; need = active * delta. If k >= need: full_rounds += delta, k -= need. Else STOP: extra_full = k // active, partial = k % active.',
          baseAndModulo:
            'No modulo here, but Python ints handle 10¹⁴ cleanly! Watch out for want[i] == 0: skip delta == 0 and subtract freq[0] from active right away.'
        },
        codeIntro:
          'Here is the complete O(N log N) Python 3 solution. Notice how Counter + sorted(freq) turns a 10⁹-cup loop into just a few integer divisions.'
      },
      pythonCode: PYTHON_CODE,
      presets: [
        {
          id: 'coffee-standard',
          label: 'Early Stop (K=12)',
          subtitle: 'want=[2, 5, 3, 5], K=12',
          stdin: '4 12\n2 5 3 5\n',
          expectedOutput: '3 12 1',
          payload: { k: 12, want: [2, 5, 3, 5] }
        },
        {
          id: 'coffee-billion',
          label: '10⁹ Trap (K=10⁹+7)',
          subtitle: 'want=[10⁹, 3, 10⁹]',
          stdin: '3 1000000007\n1000000000 3 1000000000\n',
          expectedOutput: '500000002 1000000007 0',
          payload: { k: 1000000007, want: [1000000000, 3, 1000000000] }
        },
        {
          id: 'coffee-surplus',
          label: 'Surplus Tank (K=10)',
          subtitle: 'want=[2, 0, 1, 2], K=10',
          stdin: '4 10\n2 0 1 2\n',
          expectedOutput: '2 5 0',
          payload: { k: 10, want: [2, 0, 1, 2] }
        }
      ],
      buildTrace: buildCoffeeTrace
    }
  ]
};
