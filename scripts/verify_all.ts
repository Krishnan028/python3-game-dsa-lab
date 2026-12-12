import { execFileSync } from 'node:child_process';
import { ALL_DSA_ITEMS, DSA_TOPICS } from '../src/data/dsaSheet';
import { getPatternForDsaItem } from '../src/data/dsaPatterns';
import { LAB_MODULES } from '../src/data/modules';

let passed = 0;
let failed = 0;

function assertEq(actual: string, expected: string, label: string) {
  if (actual === expected) {
    passed++;
    console.log(`  PASS: ${label} -> ${actual}`);
  } else {
    failed++;
    console.error(`  FAIL: ${label} -> got "${actual}", expected "${expected}"`);
  }
}

for (const mod of LAB_MODULES) {
  for (const problem of mod.problems) {
    console.log(`\n[${mod.shortName}] ${problem.title}`);
    for (const preset of problem.presets) {
      const pyOut = execFileSync('python', ['-c', problem.pythonCode], {
        input: preset.stdin,
        encoding: 'utf8'
      }).trim();
      assertEq(pyOut, preset.expectedOutput, `Python3 [${preset.label}]`);

      const steps = problem.buildTrace(preset);
      const last = steps[steps.length - 1];
      if (!last || !last.isFinal || last.finalAnswer === undefined) {
        failed++;
        console.error(`  FAIL: Tracer [${preset.label}] missing finalAnswer`);
      } else {
        assertEq(last.finalAnswer, preset.expectedOutput, `Tracer [${preset.label}]`);
      }
    }
  }
}

console.log('\n[Edge Cases] Python 3 boundary checks');
const edgeCases: { problemId: string; label: string; stdin: string; expected: string }[] = [
  { problemId: 'office-coffee-machine', label: 'K=0 empty tank', stdin: '3 0\n5 5 5\n', expected: '0 0 0' },
  { problemId: 'office-coffee-machine', label: 'All zeros', stdin: '3 10\n0 0 0\n', expected: '0 0 0' },
  { problemId: 'rpg-monster-defeat', label: 'Single boss win', stdin: '1 50\n50 25\n', expected: '1 75' },
  { problemId: 'grid-path-increasing', label: '1x3 single row', stdin: '1 3\n10 20 30\n', expected: '3' },
  { problemId: 'freelance-gigs-rest', label: 'Single gig', stdin: '1 5\n2 4 99\n', expected: '99' },
  { problemId: 'unique-birthday-gift', label: 'K=1 boundary', stdin: '7\n1\n', expected: '7' },
  { problemId: 'bitwise-subsequence', label: 'Single item', stdin: '1\n42\n', expected: '1' },
  { problemId: 'secret-locker-codes', label: 'K=1 length', stdin: '1 5 3\n', expected: '5' }
];

const byId = new Map(LAB_MODULES.flatMap((m) => m.problems).map((p) => [p.id, p]));
for (const edge of edgeCases) {
  const prob = byId.get(edge.problemId);
  if (!prob) {
    failed++;
    console.error(`  FAIL: missing problem ${edge.problemId}`);
    continue;
  }
  const pyOut = execFileSync('python', ['-c', prob.pythonCode], {
    input: edge.stdin,
    encoding: 'utf8'
  }).trim();
  assertEq(pyOut, edge.expected, `${edge.problemId} [${edge.label}]`);
}

console.log('\n[DSA Sheet] Verifying 18 topics, difficulty tiers, links, and pattern mappings');
const expectedTopics = [
  { name: 'Arrays', count: 43 },
  { name: 'Dynamic Programming', count: 35 },
  { name: 'Strings', count: 22 },
  { name: 'Maths', count: 20 },
  { name: 'Greedy', count: 11 },
  { name: 'DFS', count: 17 },
  { name: 'Tree', count: 41 },
  { name: 'Hash Table', count: 4 },
  { name: 'Binary Search', count: 18 },
  { name: 'BFS', count: 9 },
  { name: 'Two Pointer', count: 5 },
  { name: 'Backtracking', count: 10 },
  { name: 'Stack', count: 13 },
  { name: 'Design', count: 7 },
  { name: 'Graph', count: 16 },
  { name: 'Linked List', count: 27 },
  { name: 'Heap', count: 17 },
  { name: 'Sliding Window', count: 4 }
];

if (DSA_TOPICS.length === expectedTopics.length) {
  passed++;
  console.log(`  PASS: Topic count -> ${DSA_TOPICS.length}`);
} else {
  failed++;
  console.error(`  FAIL: Topic count -> got ${DSA_TOPICS.length}, expected ${expectedTopics.length}`);
}

for (const exp of expectedTopics) {
  const topic = DSA_TOPICS.find((t) => t.name === exp.name);
  if (!topic) {
    failed++;
    console.error(`  FAIL: Missing topic ${exp.name}`);
  } else if (topic.items.length !== exp.count) {
    failed++;
    console.error(`  FAIL: Topic ${exp.name} count -> got ${topic.items.length}, expected ${exp.count}`);
  } else {
    passed++;
    console.log(`  PASS: Topic ${exp.name} -> ${topic.items.length} items`);
  }
}

const uniqueIds = new Set(ALL_DSA_ITEMS.map((i) => i.id));
assertEq(String(uniqueIds.size), String(ALL_DSA_ITEMS.length), 'Unique DSA item IDs');
assertEq(String(ALL_DSA_ITEMS.length), '319', 'Total DSA Sheet items');

const textOnlyItems = ALL_DSA_ITEMS.filter((i) => i.url === null);
assertEq(String(textOnlyItems.length), '1', 'Text-only PDF item without URL');

const badUrls = ALL_DSA_ITEMS.filter(
  (i) => i.url !== null && !/^https:\/\/leetcode\.com\/problems\/[a-z0-9-]+\/$/.test(i.url)
);
assertEq(String(badUrls.length), '0', 'All LeetCode URLs well-formed');

const validModuleIds = new Set(LAB_MODULES.map((m) => m.id));
const badPatterns = ALL_DSA_ITEMS.filter((i) => {
  const pat = getPatternForDsaItem(i);
  if (!pat || !pat.pythonSnippet) return true;
  if (pat.relatedLab && !validModuleIds.has(pat.relatedLab.moduleId)) return true;
  return false;
});
assertEq(String(badPatterns.length), '0', 'All DSA items resolve to Pattern Card & valid Lab');

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) {
  process.exit(1);
}
