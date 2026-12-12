import { LabModule, LabPreset, TraceStep } from '../types/lab';

interface MonsterInput {
  exp: number;
  monsters: [number, number][];
}

const PYTHON_CODE = `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n, exp = data[0], data[1]
    monsters = []
    idx = 2
    for _ in range(n):
        power = data[idx]
        bonus = data[idx + 1]
        monsters.append((power, bonus))
        idx += 2

    # Greedy order: weakest required power first!
    monsters.sort(key=lambda m: (m[0], -m[1]))

    defeated = 0
    for power, bonus in monsters:
        if exp >= power:
            exp += bonus
            defeated += 1
        else:
            break

    print(defeated, exp)

if __name__ == "__main__":
    solve()`;

function buildMonsterTrace(preset: LabPreset): TraceStep[] {
  const { exp: initExp, monsters: raw } = preset.payload as MonsterInput;
  const sorted = [...raw]
    .map(([power, bonus], idx) => ({ id: idx + 1, power, bonus }))
    .sort((a, b) => (a.power !== b.power ? a.power - b.power : b.bonus - a.bonus));

  const steps: TraceStep[] = [];
  let exp = initExp;
  let defeated = 0;

  const statuses: ('pending' | 'active-win' | 'defeated' | 'blocked')[] = sorted.map(
    () => 'pending'
  );

  steps.push({
    title: 'Sort Monsters by Required Power',
    explanation: `You start with exp = ${initExp}. Because every defeated monster adds a non-negative bonus, fighting the lowest-power monsters first unlocks stronger ones later! Sorted powers: [${sorted.map((m) => m.power).join(', ')}].`,
    variables: [
      { label: 'Hero exp', value: String(exp), highlight: true },
      { label: 'Defeated', value: '0' },
      { label: 'Total monsters', value: String(sorted.length) }
    ],
    visual: {
      kind: 'monster',
      heroExp: exp,
      initialExp: initExp,
      defeatedCount: 0,
      activeIndex: null,
      monsters: sorted.map((m, i) => ({ ...m, status: statuses[i] }))
    }
  });

  for (let i = 0; i < sorted.length; i++) {
    const m = sorted[i];
    if (exp >= m.power) {
      const prevExp = exp;
      exp += m.bonus;
      defeated += 1;
      statuses[i] = 'active-win';

      steps.push({
        title: `Defeat Boss #${i + 1} (Need ${m.power})`,
        explanation: `Hero exp (${prevExp}) >= ${m.power}! You win the fight and gain +${m.bonus} bonus exp, boosting your exp to ${exp}.`,
        variables: [
          { label: 'Check', value: `${prevExp} >= ${m.power} ✓`, highlight: true },
          { label: 'Hero exp', value: `${prevExp} + ${m.bonus} = ${exp}`, highlight: true },
          { label: 'Defeated', value: String(defeated) }
        ],
        visual: {
          kind: 'monster',
          heroExp: exp,
          initialExp: initExp,
          defeatedCount: defeated,
          activeIndex: i,
          monsters: sorted.map((item, idx) => ({ ...item, status: statuses[idx] }))
        },
        isFinal: i === sorted.length - 1,
        finalAnswer: i === sorted.length - 1 ? `${defeated} ${exp}` : undefined
      });

      statuses[i] = 'defeated';
    } else {
      for (let j = i; j < sorted.length; j++) {
        statuses[j] = 'blocked';
      }
      steps.push({
        title: `Blocked at Boss #${i + 1} (Need ${m.power})`,
        explanation: `Hero exp (${exp}) < ${m.power}. Since monsters are sorted by power ascending, every remaining monster also requires at least ${m.power} exp. Stop early!`,
        variables: [
          { label: 'Check', value: `${exp} < ${m.power} ✗`, highlight: true },
          { label: 'Final exp', value: String(exp) },
          { label: 'Defeated', value: String(defeated), highlight: true }
        ],
        visual: {
          kind: 'monster',
          heroExp: exp,
          initialExp: initExp,
          defeatedCount: defeated,
          activeIndex: i,
          monsters: sorted.map((item, idx) => ({ ...item, status: statuses[idx] }))
        },
        isFinal: true,
        finalAnswer: `${defeated} ${exp}`
      });
      return steps;
    }
  }

  return steps;
}

export const monsterModule: LabModule = {
  id: 'bosses',
  numberLabel: 'Module 2',
  shortName: '2. Bosses',
  title: 'Boss / Quest Progression Games',
  tagline: 'Pick the optimal fight order with sorting + greedy state tracking.',
  examFrequency: 'Classic Infosys SP Problem',
  problems: [
    {
      id: 'rpg-monster-defeat',
      moduleId: 'bosses',
      title: 'RPG Monster Defeat',
      shortLabel: 'RPG Monsters',
      badge: 'Sort + Greedy',
      difficulty: 'Beginner Friendly',
      oneLiner:
        'Choose what order to battle monsters when each requires minimum exp and grants a bonus.',
      rules: {
        summary:
          'You enter an RPG dungeon with initial experience exp. There are N monsters; monster i requires your current exp to be at least power[i] to defeat, and rewards you with +bonus[i] exp afterward. You may fight monsters in any order (each at most once).',
        inputFormat: [
          'Line 1: N (monsters) and initial exp',
          'Next N lines: power[i] and bonus[i] for each monster'
        ],
        outputFormat: 'Print 2 numbers: maximum monsters defeated and your final exp.',
        constraints: ['1 ≤ N ≤ 10⁵', '0 ≤ exp, power[i], bonus[i] ≤ 10⁹'],
        beginnerGotcha:
          'Do NOT fight monsters in the input order, and do NOT sort by highest bonus first! A high-bonus boss might require power 500 that you can only unlock by beating small monsters first.'
      },
      comparison: {
        bruteTitle: 'Brute Force (Try Permutations / Repeated Scans)',
        bruteDescription:
          'Test all N! battle orders or scan the entire array repeatedly looking for any beatable monster.',
        bruteTime: 'O(N!) or O(N²)',
        bruteWhyFails:
          'Trying orders explodes exponentially, and repeated linear scans hit 10¹⁰ steps when N = 10⁵.',
        optimalTitle: 'Optimal (Sort by Power + Greedy)',
        optimalDescription:
          'Sort all monsters by power[i] ascending. Walk once from weakest to strongest: defeat while exp >= power, else break.',
        optimalTime: 'O(N log N)',
        optimalSpace: 'O(N)',
        keyTakeaway:
          'Because bonus[i] ≥ 0, beating any affordable monster never lowers your exp—so unlocking thresholds in ascending order is always optimal.'
      },
      hints: {
        idea: {
          title: 'Hint 1 — Core Idea',
          body: 'Since bonuses are never negative, defeating an easy monster can ONLY help you afford harder monsters later. So which monster should you always check next?',
          checkQuestion:
            'If you currently have exp = 100 and two monsters need power 100 (+20) and power 120 (+50), why must you beat the 100-power monster first?'
        },
        formula: {
          title: 'Hint 2 — State & Greedy Rule',
          stateDefinition:
            'Store pairs (power, bonus) in a list and sort ascending: monsters.sort(key=lambda m: (m[0], -m[1])).',
          transition:
            'For (p, b) in monsters: if exp >= p -> exp += b, defeated += 1; else -> break immediately.',
          baseAndModulo:
            'Stop on the very first monster you cannot beat—every monster after it in sorted order has power >= p > exp!'
        },
        codeIntro:
          'Sorting a list of tuples in Python 3 is Timsort O(N log N) and naturally fast even for N = 10⁵.'
      },
      pythonCode: PYTHON_CODE,
      presets: [
        {
          id: 'monster-reordered',
          label: 'Order Matters (3/3)',
          subtitle: 'exp=100, unsorted bosses',
          stdin: '3 100\n120 50\n100 20\n150 100\n',
          expectedOutput: '3 270',
          payload: {
            exp: 100,
            monsters: [
              [120, 50],
              [100, 20],
              [150, 100]
            ]
          }
        },
        {
          id: 'monster-partial',
          label: 'Early Wall (2/3)',
          subtitle: 'exp=50, blocked at 90',
          stdin: '3 50\n90 40\n30 10\n55 20\n',
          expectedOutput: '2 80',
          payload: {
            exp: 50,
            monsters: [
              [90, 40],
              [30, 10],
              [55, 20]
            ]
          }
        },
        {
          id: 'monster-zero',
          label: 'Zero Wins Edge Case',
          subtitle: 'exp=10, all > 10',
          stdin: '2 10\n15 100\n20 50\n',
          expectedOutput: '0 10',
          payload: {
            exp: 10,
            monsters: [
              [15, 100],
              [20, 50]
            ]
          }
        }
      ],
      buildTrace: buildMonsterTrace
    }
  ]
};
