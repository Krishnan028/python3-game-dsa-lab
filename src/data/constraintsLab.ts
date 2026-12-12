import { LabModule, LabPreset, TraceStep } from '../types/lab';

interface BirthdayInput {
  n: number;
  k: number;
}

interface BitwiseInput {
  arr: number[];
}

interface LockerInput {
  k: number;
  d: number;
  g: number;
}

const BIRTHDAY_PYTHON = `import sys

MOD = 10000

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n, k = data[0], data[1]
    if k == 0 or n == 0:
        print(0)
        return

    # dp[v] = count of valid arrays of current length ending with value v
    dp = [1] * (n + 1)
    dp[0] = 0

    for _ in range(2, k + 1):
        nxt = [0] * (n + 1)
        for v in range(1, n + 1):
            ways = dp[v]
            if ways:
                # Jump only through multiples of v: v, 2v, 3v, ... <= n
                for mult in range(v, n + 1, v):
                    nxt[mult] = (nxt[mult] + ways) % MOD
        dp = nxt

    print(sum(dp[1:]) % MOD)

if __name__ == "__main__":
    solve()`;

const BITWISE_PYTHON = `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n = data[0]
    arr = data[1:1 + n]
    if n == 0:
        print(0)
        return

    # dp[i] = longest valid subsequence ending at index i
    dp = [1] * n
    for i in range(n):
        for j in range(i):
            if (arr[j] & arr[i]) * 2 < (arr[j] | arr[i]):
                if dp[j] + 1 > dp[i]:
                    dp[i] = dp[j] + 1

    print(max(dp))

if __name__ == "__main__":
    solve()`;

const LOCKER_PYTHON = `import sys

MOD = 10**9 + 7

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    k, d, g = data[0], data[1], data[2]
    if k == 0 or d == 0:
        print(0)
        return

    # dp[digit] = valid codes of current length ending with 'digit'
    dp = [1] * d
    for _ in range(2, k + 1):
        nxt = [0] * d
        for cur in range(d):
            ways = 0
            for prev in range(d):
                if abs(cur - prev) >= g:
                    ways = (ways + dp[prev]) % MOD
            nxt[cur] = ways
        dp = nxt

    print(sum(dp) % MOD)

if __name__ == "__main__":
    solve()`;

function buildBirthdayTrace(preset: LabPreset): TraceStep[] {
  const { n, k } = preset.payload as BirthdayInput;
  const MOD = 10000;
  let dp: number[] = Array.from({ length: n + 1 }, (_, i) => (i === 0 ? 0 : 1));
  const steps: TraceStep[] = [];

  steps.push({
    title: 'Length 1: Every Value 1..N is Valid',
    explanation: `For array length 1, every number 1..${n} forms 1 valid sequence: [1], [2], ..., [${n}]. Notice the Infosys trap: Modulo here is ${MOD}, NOT 10⁹+7!`,
    variables: [
      { label: 'N, K', value: `N=${n}, K=${k}` },
      { label: 'Length', value: '1' },
      { label: 'Total ways', value: String(n), highlight: true },
      { label: 'MOD', value: '10000', highlight: true }
    ],
    visual: {
      kind: 'birthday',
      n,
      k,
      currentLength: 1,
      activeValue: null,
      highlightedMultiples: [],
      dp: [...dp],
      nextDp: Array(n + 1).fill(0),
      modValue: MOD
    },
    isFinal: k === 1,
    finalAnswer: k === 1 ? String(n % MOD) : undefined
  });

  for (let len = 2; len <= k; len++) {
    const nxt = Array(n + 1).fill(0);
    for (let v = 1; v <= n; v++) {
      const ways = dp[v];
      const mults: number[] = [];
      if (ways > 0) {
        for (let m = v; m <= n; m += v) {
          nxt[m] = (nxt[m] + ways) % MOD;
          mults.push(m);
        }
      }
      steps.push({
        title: `Length ${len}: Push Multiples of v = ${v}`,
        explanation:
          ways > 0
            ? `There are ${ways} sequence(s) of length ${len - 1} ending in ${v}. Any next value divisible by ${v} is valid → add ${ways} to multiples [${mults.join(', ')}].`
            : `dp[${v}] is 0, so no multiples need updating.`,
        variables: [
          { label: 'Length', value: `${len} / ${k}` },
          { label: 'Ending v', value: String(v), highlight: true },
          { label: 'dp[v] ways', value: String(ways) },
          { label: 'Multiples', value: mults.length ? mults.join(', ') : 'none' }
        ],
        visual: {
          kind: 'birthday',
          n,
          k,
          currentLength: len,
          activeValue: v,
          highlightedMultiples: mults,
          dp: [...dp],
          nextDp: [...nxt],
          modValue: MOD
        }
      });
    }
    dp = nxt;
  }

  const total = dp.slice(1).reduce((a, b) => (a + b) % MOD, 0);
  if (k >= 2) {
    steps.push({
      title: `Final Answer (Length ${k}, mod 10000)`,
      explanation: `Sum dp[1..${n}] = ${dp.slice(1).join(' + ')} ≡ ${total} (mod 10000).`,
      variables: [
        { label: `dp[1..${n}]`, value: `[${dp.slice(1).join(', ')}]` },
        { label: 'Answer', value: String(total), highlight: true }
      ],
      visual: {
        kind: 'birthday',
        n,
        k,
        currentLength: k,
        activeValue: null,
        highlightedMultiples: [],
        dp: [...dp],
        nextDp: [...dp],
        modValue: MOD
      },
      isFinal: true,
      finalAnswer: String(total)
    });
  }

  return steps;
}

function toBin(x: number, bits = 4): string {
  return x.toString(2).padStart(bits, '0');
}

function buildBitwiseTrace(preset: LabPreset): TraceStep[] {
  const { arr } = preset.payload as BitwiseInput;
  const n = arr.length;
  const maxBits = Math.max(4, ...arr.map((x) => x.toString(2).length));
  const dp = Array(n).fill(1);
  const steps: TraceStep[] = [];

  steps.push({
    title: 'Initialize dp[i] = 1 for Each Element',
    explanation: `Every element alone is a valid length-1 subsequence. For each i, we inspect earlier indices j < i and check whether (arr[j] & arr[i]) * 2 < (arr[j] | arr[i]).`,
    variables: [
      { label: 'Array', value: `[${arr.join(', ')}]` },
      { label: 'dp[]', value: `[${dp.join(', ')}]`, highlight: true }
    ],
    visual: {
      kind: 'bitwise',
      arr,
      dp: [...dp],
      activeI: null,
      activeJ: null,
      pairCheck: null
    }
  });

  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      const andVal = arr[j] & arr[i];
      const orVal = arr[j] | arr[i];
      const lhs = andVal * 2;
      const rhs = orVal;
      const valid = lhs < rhs;
      const before = dp[i];
      if (valid && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
      }

      steps.push({
        title: `Check Pair j=${j} (${arr[j]}) → i=${i} (${arr[i]})`,
        explanation: valid
          ? `(${arr[j]} & ${arr[i]}) * 2 = ${andVal} * 2 = ${lhs} < (${arr[j]} | ${arr[i]}) = ${rhs} ✓ Valid! dp[${i}] becomes max(${before}, dp[${j}]+1 = ${dp[j] + 1}) = ${dp[i]}.`
          : `(${arr[j]} & ${arr[i]}) * 2 = ${andVal} * 2 = ${lhs} is NOT < (${arr[j]} | ${arr[i]}) = ${rhs} ✗ Skipped.`,
        variables: [
          { label: 'Pair', value: `${arr[j]} → ${arr[i]}` },
          { label: '2 × (a & b)', value: String(lhs), highlight: valid },
          { label: 'a | b', value: String(rhs), highlight: valid },
          { label: `dp[${i}]`, value: String(dp[i]), highlight: true }
        ],
        visual: {
          kind: 'bitwise',
          arr,
          dp: [...dp],
          activeI: i,
          activeJ: j,
          pairCheck: {
            aJ: arr[j],
            aI: arr[i],
            binJ: toBin(arr[j], maxBits),
            binI: toBin(arr[i], maxBits),
            andVal,
            orVal,
            lhs,
            rhs,
            valid
          }
        }
      });
    }
  }

  const best = Math.max(...dp);
  steps.push({
    title: 'Max Over dp[]',
    explanation: `Longest valid subsequence lengths ending at each index: [${dp.join(', ')}]. Maximum length = ${best}.`,
    variables: [
      { label: 'Final dp[]', value: `[${dp.join(', ')}]` },
      { label: 'Longest length', value: String(best), highlight: true }
    ],
    visual: {
      kind: 'bitwise',
      arr,
      dp: [...dp],
      activeI: null,
      activeJ: null,
      pairCheck: null
    },
    isFinal: true,
    finalAnswer: String(best)
  });

  return steps;
}

function buildLockerTrace(preset: LabPreset): TraceStep[] {
  const { k, d, g } = preset.payload as LockerInput;
  const MOD = 1_000_000_007;
  let dp = Array(d).fill(1);
  const steps: TraceStep[] = [];

  steps.push({
    title: 'Length 1: Digits 0..' + (d - 1),
    explanation: `Each of the ${d} digits (0 to ${d - 1}) forms 1 valid code of length 1. Next digits must jump by at least G = ${g}: |cur - prev| >= ${g}.`,
    variables: [
      { label: 'K, D, G', value: `K=${k}, D=${d}, G=${g}` },
      { label: 'Length 1 dp', value: `[${dp.join(', ')}]`, highlight: true },
      { label: 'MOD', value: '10⁹ + 7' }
    ],
    visual: {
      kind: 'locker',
      k,
      d,
      g,
      currentLength: 1,
      activeDigit: null,
      validPrevs: [],
      dp: [...dp],
      nextDp: Array(d).fill(0),
      modValue: MOD
    },
    isFinal: k === 1,
    finalAnswer: k === 1 ? String(d % MOD) : undefined
  });

  for (let len = 2; len <= k; len++) {
    const nxt = Array(d).fill(0);
    for (let cur = 0; cur < d; cur++) {
      const validPrevs: number[] = [];
      let ways = 0;
      for (let prev = 0; prev < d; prev++) {
        if (Math.abs(cur - prev) >= g) {
          validPrevs.push(prev);
          ways = (ways + dp[prev]) % MOD;
        }
      }
      nxt[cur] = ways;

      steps.push({
        title: `Length ${len}: End on Digit ${cur}`,
        explanation:
          validPrevs.length > 0
            ? `Digits prev where |${cur} - prev| >= ${g}: [${validPrevs.join(', ')}]. Summing dp[prev] gives ${ways} code(s) ending in ${cur}.`
            : `No digit prev in 0..${d - 1} satisfies |${cur} - prev| >= ${g}, so nxt[${cur}] = 0.`,
        variables: [
          { label: 'Length', value: `${len} / ${k}` },
          { label: 'Current digit', value: String(cur), highlight: true },
          { label: 'Valid prevs', value: validPrevs.length ? validPrevs.join(', ') : 'none' },
          { label: `nxt[${cur}]`, value: String(ways), highlight: true }
        ],
        visual: {
          kind: 'locker',
          k,
          d,
          g,
          currentLength: len,
          activeDigit: cur,
          validPrevs,
          dp: [...dp],
          nextDp: [...nxt],
          modValue: MOD
        }
      });
    }
    dp = nxt;
  }

  const total = dp.reduce((a, b) => (a + b) % MOD, 0);
  if (k >= 2) {
    steps.push({
      title: `Sum All End Digits (mod 10⁹ + 7)`,
      explanation: `Valid length-${k} locker codes ending on digits 0..${d - 1}: [${dp.join(', ')}]. Total = ${total}.`,
      variables: [
        { label: 'Final dp[]', value: `[${dp.join(', ')}]` },
        { label: 'Total codes', value: String(total), highlight: true }
      ],
      visual: {
        kind: 'locker',
        k,
        d,
        g,
        currentLength: k,
        activeDigit: null,
        validPrevs: [],
        dp: [...dp],
        nextDp: [...dp],
        modValue: MOD
      },
      isFinal: true,
      finalAnswer: String(total)
    });
  }

  return steps;
}

export const constraintsModule: LabModule = {
  id: 'constraints',
  numberLabel: 'Module 5',
  shortName: '5. Constraints',
  title: 'Constraint & Counting Games',
  tagline: 'Count valid sequences & codes under divisibility, bit, or adjacency rules.',
  examFrequency: 'Most Repeated Infosys SP/DSE Category',
  problems: [
    {
      id: 'unique-birthday-gift',
      moduleId: 'constraints',
      title: 'Unique Birthday Gift',
      shortLabel: 'Birthday Gift',
      badge: 'mod 10000 DP',
      difficulty: 'SP & DSE Core',
      oneLiner:
        'Count length-K arrays using 1..N where each next element is divisible by the previous (mod 10000).',
      rules: {
        summary:
          'You want to build an array of length K using integers from 1 to N such that every consecutive pair satisfies a[i] % a[i-1] == 0 (the next number is a multiple of the previous number). Return total valid arrays modulo 10000.',
        inputFormat: ['Line 1: N (max integer value)', 'Line 2: K (desired array length)'],
        outputFormat: 'Single integer: count of valid arrays modulo 10000.',
        constraints: ['1 ≤ N ≤ 2000', '1 ≤ K ≤ 2000', 'Output modulo 10000 (NOT 10⁹ + 7!)'],
        beginnerGotcha:
          'Infosys famously uses MOD = 10000 on Unique Birthday Gift instead of 10⁹ + 7! Reading the modulo carefully saves an entire problem.'
      },
      comparison: {
        bruteTitle: 'Brute Force (Check All N^K Arrays or O(K × N²) Pairs)',
        bruteDescription:
          'Generate sequences recursively or loop all pairs (u, v) checking v % u == 0.',
        bruteTime: 'O(N^K) or O(K × N²)',
        bruteWhyFails:
          'Checking all N² pairs for K = 2000 reaches 8 × 10⁹ operations and exceeds the time limit.',
        optimalTitle: 'Optimal (Harmonic Multiple Push DP)',
        optimalDescription:
          'Instead of checking every pair (u, v), loop v = 1..N and jump only across multiples mult = v, 2v, 3v, ... <= N.',
        optimalTime: 'O(K × N log N)',
        optimalSpace: 'O(N)',
        keyTakeaway:
          'By the harmonic series N/1 + N/2 + ... + N/N ≈ N ln N, pushing forward to multiples is vastly faster than checking divisibility on every pair!'
      },
      hints: {
        idea: {
          title: 'Hint 1 — Core Idea',
          body: 'To extend an array of length L-1 ending in value v, which next values are legal? Only multiples of v (v, 2v, 3v, ... ≤ N)!',
          checkQuestion:
            'If N = 6 and our sequence currently ends with v = 2, which 3 numbers can follow it?'
        },
        formula: {
          title: 'Hint 2 — State & Formula',
          stateDefinition:
            'dp[v] = count of valid sequences of current length ending with value v (1 ≤ v ≤ N).',
          transition:
            'For mult in range(v, N + 1, v): nxt[mult] = (nxt[mult] + dp[v]) % 10000.',
          baseAndModulo:
            'Length 1: dp[1..N] = 1. Remember MOD = 10000! Final answer: sum(dp[1:]) % 10000.'
        },
        codeIntro:
          'Notice range(v, n + 1, v) cleanly steps by v in Python 3—no modulo check inside the inner loop needed.'
      },
      pythonCode: BIRTHDAY_PYTHON,
      presets: [
        {
          id: 'bday-2-4',
          label: 'N=4, K=2',
          subtitle: '8 arrays (beginner trace)',
          stdin: '4\n2\n',
          expectedOutput: '8',
          payload: { n: 4, k: 2 }
        },
        {
          id: 'bday-6-3',
          label: 'N=6, K=3',
          subtitle: '25 arrays across 3 layers',
          stdin: '6\n3\n',
          expectedOutput: '25',
          payload: { n: 6, k: 3 }
        },
        {
          id: 'bday-5-4',
          label: 'N=5, K=4',
          subtitle: '23 arrays · primes vs 4',
          stdin: '5\n4\n',
          expectedOutput: '23',
          payload: { n: 5, k: 4 }
        }
      ],
      buildTrace: buildBirthdayTrace
    },
    {
      id: 'bitwise-subsequence',
      moduleId: 'constraints',
      title: 'Bitwise Subsequence',
      shortLabel: 'Bitwise Subseq',
      badge: 'Bitwise DP',
      difficulty: 'SP Challenge',
      oneLiner:
        'Find the longest subsequence where adjacent items satisfy (a & b) * 2 < (a | b).',
      rules: {
        summary:
          'Given an integer array A of length N, pick the longest subsequence S (keep relative order, skipping items allowed) such that every adjacent pair satisfies (S[t-1] & S[t]) * 2 < (S[t-1] | S[t]).',
        inputFormat: ['Line 1: N (array length)', 'Line 2: N integers A[0..N-1]'],
        outputFormat: 'Single integer: maximum length of a valid subsequence.',
        constraints: ['1 ≤ N ≤ 1000', '0 ≤ A[i] ≤ 10⁹'],
        beginnerGotcha:
          'Subsequence does NOT mean contiguous subarray—you can skip elements! Also wrap (a & b) in parentheses before * 2 because in Python, * binds tighter than & (a & b * 2 means a & (b * 2) — classic bug!).'
      },
      comparison: {
        bruteTitle: 'Brute Force (Generate All 2^N Subsequences)',
        bruteDescription: 'Try including/excluding every index recursively and validate pairs.',
        bruteTime: 'O(2^N)',
        bruteWhyFails: 'Even for N = 40, 2⁴⁰ > 10¹² branches cause immediate TLE.',
        optimalTitle: 'Optimal (LIS-Style Index DP)',
        optimalDescription:
          'Define dp[i] = longest valid subsequence ending at index i. Check all j < i and extend dp[i] = max(dp[i], dp[j] + 1) whenever (A[j] & A[i]) * 2 < (A[j] | A[i]).',
        optimalTime: 'O(N²)',
        optimalSpace: 'O(N)',
        keyTakeaway:
          'Whenever a subsequence condition depends ONLY on the previous picked element and current element, the Longest Increasing Subsequence (LIS) DP template works directly!'
      },
      hints: {
        idea: {
          title: 'Hint 1 — Core Idea',
          body: 'This works just like Longest Increasing Subsequence (LIS), except instead of comparing A[j] < A[i], we test the bitwise inequality between A[j] and A[i].',
          checkQuestion:
            'In Python operator precedence, why MUST you write (a & b) * 2 instead of a & b * 2?'
        },
        formula: {
          title: 'Hint 2 — State & Formula',
          stateDefinition:
            'dp[i] = length of longest valid subsequence ending at index i. Initialize dp = [1] * N.',
          transition:
            'For j in range(i): if (A[j] & A[i]) * 2 < (A[j] | A[i]): dp[i] = max(dp[i], dp[j] + 1).',
          baseAndModulo: 'Return max(dp). Works cleanly when A[i] repeats (equal values fail the check unless 0, wait: even 0 & 0 * 2 = 0 is NOT < 0!).'
        },
        codeIntro:
          'Watch the parentheses around (arr[j] & arr[i]) and (arr[j] | arr[i])—one of the highest-impact Python bitwise habits.'
      },
      pythonCode: BITWISE_PYTHON,
      presets: [
        {
          id: 'bit-classic',
          label: '[15, 6, 5, 12, 1]',
          subtitle: 'Length 4 chain',
          stdin: '5\n15 6 5 12 1\n',
          expectedOutput: '4',
          payload: { arr: [15, 6, 5, 12, 1] }
        },
        {
          id: 'bit-pow2',
          label: 'Powers of 2',
          subtitle: '[1, 2, 4, 8] → 0 < OR',
          stdin: '4\n1 2 4 8\n',
          expectedOutput: '4',
          payload: { arr: [1, 2, 4, 8] }
        },
        {
          id: 'bit-equal',
          label: 'Identical Trap',
          subtitle: '[7, 7, 7, 7] → only 1',
          stdin: '4\n7 7 7 7\n',
          expectedOutput: '1',
          payload: { arr: [7, 7, 7, 7] }
        }
      ],
      buildTrace: buildBitwiseTrace
    },
    {
      id: 'secret-locker-codes',
      moduleId: 'constraints',
      title: 'Secret Locker Codes',
      shortLabel: 'Locker Codes',
      badge: 'Adjacency DP · 10⁹+7',
      difficulty: 'SP & DSE Core',
      oneLiner:
        'Count length-K numeric codes from digits 0..D-1 where adjacent digits differ by at least G.',
      rules: {
        summary:
          'A digital locker accepts K-digit codes built from digits 0 to D-1 (leading zeros allowed). To prevent easy guessing, any two adjacent digits must differ by at least G: |cur - prev| ≥ G. Count total valid codes modulo 10⁹ + 7.',
        inputFormat: ['Line 1: K (code length), D (digit choices 0..D-1), G (minimum gap)'],
        outputFormat: 'Single integer: valid locker codes modulo 1000000007.',
        constraints: ['1 ≤ K ≤ 1000', '1 ≤ D ≤ 10', '0 ≤ G ≤ 10', 'MOD = 10⁹ + 7'],
        beginnerGotcha:
          'Notice leading zeros are allowed in locker codes (unless forbidden by problem text), and if G is too big for D (like D = 3, G = 3 for length ≥ 2), valid transitions can drop to 0!'
      },
      comparison: {
        bruteTitle: 'Brute Force (Check All D^K Codes)',
        bruteDescription:
          'Generate every K-digit combination and check |code[i] - code[i-1]| >= G.',
        bruteTime: 'O(D^K)',
        bruteWhyFails:
          'For D = 10 and K = 100, 10¹⁰⁰ codes cannot even be listed in the age of the universe.',
        optimalTitle: 'Optimal (Last-Digit State DP)',
        optimalDescription:
          'Only the LAST digit matters for what comes next! Keep dp[digit] = count of valid prefixes ending with digit, and transition over K steps.',
        optimalTime: 'O(K × D²)',
        optimalSpace: 'O(D)',
        keyTakeaway:
          'Whenever an adjacency constraint only checks consecutive items, compressing the history into dp[last_symbol] collapses exponential D^K into tiny O(K × D²)!'
      },
      hints: {
        idea: {
          title: 'Hint 1 — Core Idea',
          body: 'To choose the next digit at position t, do you need the whole prefix code? No! You ONLY need to know what the previous digit was.',
          checkQuestion:
            'If digits are 0..3 and minimum gap is G = 2, which previous digits can precede digit 1?'
        },
        formula: {
          title: 'Hint 2 — State & Formula',
          stateDefinition:
            'dp[cur] = number of valid codes of current length ending with digit cur (0 ≤ cur < D).',
          transition:
            'nxt[cur] = sum(dp[prev] for prev in range(D) if abs(cur - prev) >= G) % MOD.',
          baseAndModulo:
            'Length 1: dp = [1] * D. Apply MOD = 10**9 + 7 inside the loop. Answer is sum(dp) % MOD.'
        },
        codeIntro:
          'Just 15 lines of clean bottom-up DP using only O(D) space—the exact blueprint for keypad, staircase, and digit-transition problems.'
      },
      pythonCode: LOCKER_PYTHON,
      presets: [
        {
          id: 'locker-3-4-2',
          label: 'K=3, D=4, G=2',
          subtitle: '10 valid codes',
          stdin: '3 4 2\n',
          expectedOutput: '10',
          payload: { k: 3, d: 4, g: 2 }
        },
        {
          id: 'locker-4-5-3',
          label: 'K=4, D=5, G=3',
          subtitle: 'Middle digit 2 gets isolated',
          stdin: '4 5 3\n',
          expectedOutput: '16',
          payload: { k: 4, d: 5, g: 3 }
        },
        {
          id: 'locker-impossible',
          label: 'Impossible Gap',
          subtitle: 'K=2, D=3, G=3 → 0',
          stdin: '2 3 3\n',
          expectedOutput: '0',
          payload: { k: 2, d: 3, g: 3 }
        }
      ],
      buildTrace: buildLockerTrace
    }
  ]
};
