import { DsaDifficulty, DsaItem, DsaTopic } from '../types/lab';

type RawEntry =
  | string
  | {
      slug: string;
      title?: string;
      url?: string | null;
      highlight?: boolean;
      note?: string;
    };

const UPPER_TOKENS = new Set([
  'ii',
  'iii',
  'iv',
  'bst',
  'lru',
  'lfu',
  '1d',
  '2d',
  '3sum',
  '4sum',
  'o1'
]);

const EXACT_TITLE_MAP: Record<string, string> = {
  '3sum': '3Sum',
  '3sum-closest': '3Sum Closest',
  '4sum': '4Sum',
  '24-game': '24 Game',
  'insert-delete-getrandom-o1': 'Insert Delete GetRandom O(1)',
  'insert-delete-getrandom-o1-duplicates-allowed': 'Insert Delete GetRandom O(1) - Duplicates Allowed',
  'powx-n': 'Pow(x, n)',
  'sqrtx': 'Sqrt(x)',
  'implement-strstr': 'Implement strStr()',
  'string-to-integer-atoi': 'String to Integer (atoi)',
  'the-kth-factor-of-n': 'The kth Factor of n',
  'lru-cache': 'LRU Cache',
  'lfu-cache': 'LFU Cache',
  'all-oone-data-structure': "All O'one Data Structure",
  'encode-and-decode-tinyurl': 'Encode and Decode TinyURL',
  'kth-largest-element-in-an-array': 'Kth Largest Element in an Array',
  'kth-smallest-element-in-a-bst': 'Kth Smallest Element in a BST',
  'kth-smallest-element-in-a-sorted-matrix': 'Kth Smallest Element in a Sorted Matrix',
  'k-th-smallest-prime-fraction': 'K-th Smallest Prime Fraction',
  'k-diff-pairs-in-an-array': 'K-diff Pairs in an Array',
  'pascals-triangle': "Pascal's Triangle"
};

function formatTitle(slug: string): string {
  if (EXACT_TITLE_MAP[slug]) return EXACT_TITLE_MAP[slug];
  return slug
    .split('-')
    .map((part) => {
      if (UPPER_TOKENS.has(part)) return part.toUpperCase();
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(' ');
}

function buildItems(
  topicId: string,
  topicName: string,
  difficulty: DsaDifficulty,
  entries: RawEntry[]
): DsaItem[] {
  return entries.map((entry, idx) => {
    if (typeof entry === 'string') {
      const slug = entry;
      return {
        id: `${topicId}__${difficulty.toLowerCase().replace(/[^a-z]+/g, '-')}__${slug}__${idx}`,
        topicId,
        topicName,
        difficulty,
        title: formatTitle(slug),
        slug,
        url: `https://leetcode.com/problems/${slug}/`
      };
    }

    const url =
      entry.url === undefined ? `https://leetcode.com/problems/${entry.slug}/` : entry.url;
    return {
      id: `${topicId}__${difficulty.toLowerCase().replace(/[^a-z]+/g, '-')}__${entry.slug}__${idx}`,
      topicId,
      topicName,
      difficulty,
      title: entry.title ?? formatTitle(entry.slug),
      slug: entry.slug,
      url,
      highlight: entry.highlight,
      note: entry.note
    };
  });
}

export const DSA_TOPICS: DsaTopic[] = [
  {
    id: 'arrays',
    name: 'Arrays',
    tiers: ['Easy', 'Medium', 'Hard'],
    items: [
      ...buildItems('arrays', 'Arrays', 'Easy', [
        'two-sum',
        'best-time-to-buy-and-sell-stock',
        'plus-one',
        'move-zeroes',
        'best-time-to-buy-and-sell-stock-ii',
        'running-sum-of-1d-array',
        'find-pivot-index',
        'majority-element',
        'fibonacci-number',
        'squares-of-a-sorted-array',
        'pascals-triangle',
        'remove-duplicates-from-sorted-array'
      ]),
      ...buildItems('arrays', 'Arrays', 'Medium', [
        'merge-intervals',
        '3sum',
        { slug: 'product-of-array-except-self', highlight: true },
        'insert-delete-getrandom-o1',
        'subarray-sum-equals-k',
        'next-permutation',
        'spiral-matrix',
        'container-with-most-water',
        'rotate-image',
        'word-search',
        '3sum-closest',
        'game-of-life',
        'pairs-of-songs-with-total-durations-divisible-by-60',
        '4sum',
        'find-the-duplicate-number',
        'combination-sum',
        'jump-game-ii',
        'maximum-points-you-can-obtain-from-cards',
        'maximum-area-of-a-piece-of-cake-after-horizontal-and-vertical-cuts',
        'max-area-of-island',
        'find-all-duplicates-in-an-array',
        'k-diff-pairs-in-an-array',
        'subsets',
        'invalid-transactions',
        'jump-game',
        'subarray-sums-divisible-by-k'
      ]),
      ...buildItems('arrays', 'Arrays', 'Hard', [
        'first-missing-positive',
        'largest-rectangle-in-histogram',
        'insert-delete-getrandom-o1-duplicates-allowed',
        'best-time-to-buy-and-sell-stock-iii',
        'max-value-of-equation'
      ])
    ]
  },
  {
    id: 'dp',
    name: 'Dynamic Programming',
    tiers: ['Easy', 'Medium', 'Hard'],
    items: [
      ...buildItems('dp', 'Dynamic Programming', 'Easy', [
        'maximum-subarray',
        'climbing-stairs',
        'divisor-game',
        'counting-bits'
      ]),
      ...buildItems('dp', 'Dynamic Programming', 'Medium', [
        'decode-ways',
        'word-break',
        'delete-and-earn',
        'maximal-square',
        'coin-change',
        'maximum-product-subarray',
        'maximum-length-of-repeated-subarray',
        'palindromic-substrings',
        'house-robber',
        'continuous-subarray-sum',
        'knight-dialer',
        'longest-increasing-subsequence',
        'unique-paths',
        'count-square-submatrices-with-all-ones',
        'range-sum-query-2d-immutable',
        'longest-arithmetic-subsequence'
      ]),
      ...buildItems('dp', 'Dynamic Programming', 'Hard', [
        'trapping-rain-water',
        'word-break-ii',
        'regular-expression-matching',
        'maximal-rectangle',
        'longest-valid-parentheses',
        'edit-distance',
        'minimum-difficulty-of-a-job-schedule',
        'frog-jump',
        'best-time-to-buy-and-sell-stock-iv',
        'burst-balloons',
        'minimum-cost-to-merge-stones',
        'minimum-insertion-steps-to-make-a-string-palindrome',
        'super-egg-drop',
        'count-different-palindromic-subsequences',
        'minimum-cost-to-cut-a-stick'
      ])
    ]
  },
  {
    id: 'strings',
    name: 'Strings',
    tiers: ['Easy', 'Medium', 'Hard'],
    items: [
      ...buildItems('strings', 'Strings', 'Easy', [
        'add-strings',
        'longest-common-prefix',
        'valid-palindrome-ii',
        'roman-to-integer',
        'implement-strstr'
      ]),
      ...buildItems('strings', 'Strings', 'Medium', [
        'longest-substring-without-repeating-characters',
        'minimum-remove-to-make-valid-parentheses',
        'longest-palindromic-substring',
        'group-anagrams',
        'generate-parentheses',
        'basic-calculator-ii',
        'integer-to-roman',
        'reverse-words-in-a-string',
        'simplify-path',
        'zigzag-conversion'
      ]),
      ...buildItems('strings', 'Strings', 'Hard', [
        'text-justification',
        'integer-to-english-words',
        'minimum-window-substring',
        'valid-number',
        'distinct-subsequences',
        'smallest-range-covering-elements-from-k-lists',
        'substring-with-concatenation-of-all-words'
      ])
    ]
  },
  {
    id: 'maths',
    name: 'Maths',
    tiers: ['Easy', 'Medium', 'Hard'],
    items: [
      ...buildItems('maths', 'Maths', 'Easy', [
        'reverse-integer',
        'add-binary',
        'palindrome-number',
        'minimum-moves-to-equal-array-elements',
        'happy-number',
        'excel-sheet-column-title',
        'missing-number',
        'maximum-product-of-three-numbers',
        'power-of-two'
      ]),
      ...buildItems('maths', 'Maths', 'Medium', [
        'encode-and-decode-tinyurl',
        { slug: 'string-to-integer-atoi', highlight: true },
        'multiply-strings',
        { slug: 'angle-between-hands-of-a-clock', highlight: true },
        { slug: 'integer-break', highlight: true },
        { slug: 'valid-square', highlight: true },
        { slug: 'the-kth-factor-of-n', highlight: true }
      ]),
      ...buildItems('maths', 'Maths', 'Hard', [
        'basic-calculator',
        'max-points-on-a-line',
        'permutation-sequence',
        'number-of-digit-one'
      ])
    ]
  },
  {
    id: 'greedy',
    name: 'Greedy',
    tiers: ['Medium', 'Hard'],
    pdfNote: 'PDF Easy note: "THAT WOULD BE TOO EASY FOR YOU, LETS DO MEDIUM"',
    items: [
      ...buildItems('greedy', 'Greedy', 'Medium', [
        'task-scheduler',
        'gas-station',
        'minimum-deletion-cost-to-avoid-repeating-letters',
        'maximum-number-of-events-that-can-be-attended',
        'minimum-deletions-to-make-character-frequencies-unique',
        'remove-k-digits',
        'restore-the-array-from-adjacent-pairs',
        'non-overlapping-intervals'
      ]),
      ...buildItems('greedy', 'Greedy', 'Hard', [
        'candy',
        'minimum-number-of-taps-to-open-to-water-a-garden',
        'create-maximum-number'
      ])
    ]
  },
  {
    id: 'dfs',
    name: 'DFS',
    tiers: ['Medium', 'Hard'],
    items: [
      ...buildItems('dfs', 'DFS', 'Medium', [
        'letter-combinations-of-a-phone-number',
        'course-schedule-ii',
        'decode-string',
        'number-of-provinces',
        'clone-graph',
        'shortest-bridge',
        'all-paths-from-source-to-target',
        'surrounded-regions',
        'house-robber-iii'
      ]),
      ...buildItems('dfs', 'DFS', 'Hard', [
        'critical-connections-in-a-network',
        'remove-invalid-parentheses',
        'longest-increasing-path-in-a-matrix',
        'concatenated-words',
        'making-a-large-island',
        'contain-virus',
        '24-game',
        'remove-boxes'
      ])
    ]
  },
  {
    id: 'tree',
    name: 'Tree',
    tiers: ['Easy', 'Medium', 'Hard'],
    items: [
      ...buildItems('tree', 'Tree', 'Easy', [
        'diameter-of-binary-tree',
        'invert-binary-tree',
        'subtree-of-another-tree',
        'range-sum-of-bst',
        'symmetric-tree',
        'convert-sorted-array-to-binary-search-tree',
        'merge-two-binary-trees',
        'maximum-depth-of-binary-tree',
        'binary-tree-paths',
        'same-tree',
        'lowest-common-ancestor-of-a-binary-search-tree',
        'path-sum',
        'minimum-absolute-difference-in-bst',
        'sum-of-left-leaves',
        'balanced-binary-tree',
        { slug: 'binary-tree-inorder-traversal', note: 'USING STACK TOO' }
      ]),
      ...buildItems('tree', 'Tree', 'Medium', [
        'count-good-nodes-in-binary-tree',
        'lowest-common-ancestor-of-a-binary-tree',
        'binary-tree-right-side-view',
        'all-nodes-distance-k-in-binary-tree',
        'validate-binary-search-tree',
        'binary-tree-zigzag-level-order-traversal',
        'binary-search-tree-iterator',
        'binary-tree-level-order-traversal',
        'path-sum-iii',
        'construct-binary-tree-from-preorder-and-postorder-traversal',
        'unique-binary-search-trees',
        'recover-binary-search-tree',
        'populating-next-right-pointers-in-each-node',
        'flatten-binary-tree-to-linked-list',
        'maximum-width-of-binary-tree',
        'unique-binary-search-trees-ii',
        'kth-smallest-element-in-a-bst',
        'redundant-connection'
      ]),
      ...buildItems('tree', 'Tree', 'Hard', [
        'serialize-and-deserialize-binary-tree',
        'binary-tree-maximum-path-sum',
        'vertical-order-traversal-of-a-binary-tree',
        'binary-tree-cameras',
        'sum-of-distances-in-tree',
        'number-of-ways-to-reconstruct-a-tree',
        'redundant-connection-ii'
      ])
    ]
  },
  {
    id: 'hash_table',
    name: 'Hash Table',
    tiers: ['Easy', 'Medium'],
    items: [
      ...buildItems('hash_table', 'Hash Table', 'Easy', [
        { slug: 'verifying-an-alien-dictionary', highlight: true },
        'design-hashmap'
      ]),
      ...buildItems('hash_table', 'Hash Table', 'Medium', [
        { slug: 'top-k-frequent-elements', highlight: true },
        'design-twitter'
      ])
    ]
  },
  {
    id: 'binary_search',
    name: 'Binary Search',
    tiers: ['Easy', 'Medium', 'Hard'],
    items: [
      ...buildItems('binary_search', 'Binary Search', 'Easy', [
        { slug: 'sqrtx', highlight: true },
        { slug: 'binary-search', highlight: true },
        { slug: 'count-negative-numbers-in-a-sorted-matrix', highlight: true },
        { slug: 'peak-index-in-a-mountain-array', highlight: true }
      ]),
      ...buildItems('binary_search', 'Binary Search', 'Medium', [
        'time-based-key-value-store',
        'search-in-rotated-sorted-array',
        { slug: 'powx-n', highlight: true },
        { slug: 'find-first-and-last-position-of-element-in-sorted-array', highlight: true },
        { slug: 'find-peak-element', highlight: true },
        { slug: 'search-a-2d-matrix', highlight: true },
        'divide-two-integers',
        'capacity-to-ship-packages-within-d-days',
        'minimum-limit-of-balls-in-a-bag'
      ]),
      ...buildItems('binary_search', 'Binary Search', 'Hard', [
        'median-of-two-sorted-arrays',
        'count-of-smaller-numbers-after-self',
        'max-sum-of-rectangle-no-larger-than-k',
        'split-array-largest-sum',
        'shortest-subarray-with-sum-at-least-k'
      ])
    ]
  },
  {
    id: 'bfs',
    name: 'BFS',
    tiers: ['Medium', 'Hard'],
    items: [
      ...buildItems('bfs', 'BFS', 'Medium', [
        'number-of-islands',
        'rotting-oranges',
        'snakes-and-ladders',
        'is-graph-bipartite',
        'minimum-jumps-to-reach-home'
      ]),
      ...buildItems('bfs', 'BFS', 'Hard', [
        'word-ladder',
        'word-ladder-ii',
        'cut-off-trees-for-golf-event',
        'reachable-nodes-in-subdivided-graph'
      ])
    ]
  },
  {
    id: 'two_pointer',
    name: 'Two Pointer',
    tiers: ['Medium / Hard'],
    items: [
      ...buildItems('two_pointer', 'Two Pointer', 'Medium / Hard', [
        'partition-labels',
        'sort-colors',
        'longest-repeating-character-replacement',
        'maximum-number-of-visible-points',
        'subarrays-with-k-different-integers'
      ])
    ]
  },
  {
    id: 'backtracking',
    name: 'Backtracking',
    tiers: ['Medium', 'Hard'],
    items: [
      ...buildItems('backtracking', 'Backtracking', 'Medium', [
        'palindrome-partitioning',
        'combination-sum-ii',
        'combinations',
        'permutations-ii',
        'subsets-ii',
        'beautiful-arrangement'
      ]),
      ...buildItems('backtracking', 'Backtracking', 'Hard', [
        'word-search-ii',
        'sudoku-solver',
        'n-queens',
        'unique-paths-iii'
      ])
    ]
  },
  {
    id: 'stack',
    name: 'Stack',
    tiers: ['Easy', 'Medium'],
    items: [
      ...buildItems('stack', 'Stack', 'Easy', [
        'min-stack',
        'next-greater-element-i',
        'backspace-string-compare',
        'implement-queue-using-stacks',
        {
          slug: 'pre-post-inorder-traversals-of-binary-tree',
          title: 'Pre, Post, Inorder Traversals of Binary Tree',
          url: null,
          note: 'Concept Drill (Text-only in PDF)'
        },
        'implement-stack-using-queues'
      ]),
      ...buildItems('stack', 'Stack', 'Medium', [
        'remove-all-adjacent-duplicates-in-string-ii',
        'daily-temperatures',
        'flatten-nested-list-iterator',
        'online-stock-span',
        'minimum-cost-tree-from-leaf-values',
        'sum-of-subarray-minimums',
        'evaluate-reverse-polish-notation'
      ])
    ]
  },
  {
    id: 'design',
    name: 'Design',
    tiers: ['Medium / Hard'],
    items: [
      ...buildItems('design', 'Design', 'Medium / Hard', [
        'lru-cache',
        'find-median-from-data-stream',
        'design-underground-system',
        'lfu-cache',
        'tweet-counts-per-frequency',
        'all-oone-data-structure',
        'design-browser-history'
      ])
    ]
  },
  {
    id: 'graph',
    name: 'Graph',
    tiers: ['Easy', 'Medium'],
    items: [
      ...buildItems('graph', 'Graph', 'Easy', [
        'employee-importance',
        'find-the-town-judge'
      ]),
      ...buildItems('graph', 'Graph', 'Medium', [
        'evaluate-division',
        'accounts-merge',
        'network-delay-time',
        'find-eventual-safe-states',
        'keys-and-rooms',
        'possible-bipartition',
        'most-stones-removed-with-same-row-or-column',
        'regions-cut-by-slashes',
        'satisfiability-of-equality-equations',
        'as-far-from-land-as-possible',
        'number-of-closed-islands',
        'number-of-operations-to-make-network-connected',
        'find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance',
        'time-needed-to-inform-all-employees'
      ])
    ]
  },
  {
    id: 'linked_list',
    name: 'Linked List',
    tiers: ['Easy', 'Medium', 'Hard'],
    items: [
      ...buildItems('linked_list', 'Linked List', 'Easy', [
        { slug: 'delete-node-in-a-linked-list', highlight: true },
        { slug: 'middle-of-the-linked-list', highlight: true },
        'convert-binary-number-in-a-linked-list-to-integer',
        'design-hashset',
        'design-hashmap',
        { slug: 'reverse-linked-list', highlight: true },
        { slug: 'merge-two-sorted-lists', highlight: true },
        { slug: 'remove-duplicates-from-sorted-list', highlight: true },
        { slug: 'intersection-of-two-linked-lists', highlight: true },
        { slug: 'linked-list-cycle', highlight: true },
        { slug: 'palindrome-linked-list', highlight: true },
        { slug: 'remove-linked-list-elements', highlight: true }
      ]),
      ...buildItems('linked_list', 'Linked List', 'Medium', [
        { slug: 'add-two-numbers', highlight: true },
        { slug: 'copy-list-with-random-pointer', highlight: true },
        { slug: 'add-two-numbers-ii', highlight: true },
        { slug: 'reverse-linked-list-ii', highlight: true },
        { slug: 'reorder-list', highlight: true },
        { slug: 'remove-nth-node-from-end-of-list', highlight: true },
        { slug: 'flatten-a-multilevel-doubly-linked-list', highlight: true },
        { slug: 'partition-list', highlight: true },
        { slug: 'remove-duplicates-from-sorted-list-ii', highlight: true },
        { slug: 'odd-even-linked-list', highlight: true },
        { slug: 'sort-list', highlight: true },
        { slug: 'swap-nodes-in-pairs', highlight: true },
        { slug: 'rotate-list', highlight: true }
      ]),
      ...buildItems('linked_list', 'Linked List', 'Hard', [
        { slug: 'merge-k-sorted-lists', highlight: true },
        { slug: 'reverse-nodes-in-k-group', highlight: true }
      ])
    ]
  },
  {
    id: 'heap',
    name: 'Heap',
    tiers: ['Medium', 'Hard'],
    items: [
      ...buildItems('heap', 'Heap', 'Medium', [
        'k-closest-points-to-origin',
        'kth-largest-element-in-an-array',
        'reorganize-string',
        'furthest-building-you-can-reach',
        'kth-smallest-element-in-a-sorted-matrix',
        'cheapest-flights-within-k-stops',
        'find-the-most-competitive-subsequence',
        'ugly-number-ii'
      ]),
      ...buildItems('heap', 'Heap', 'Hard', [
        'merge-k-sorted-lists',
        'sliding-window-maximum',
        'the-skyline-problem',
        'trapping-rain-water-ii',
        'minimum-number-of-refueling-stops',
        'swim-in-rising-water',
        'shortest-path-to-get-all-keys',
        'minimum-cost-to-hire-k-workers',
        'k-th-smallest-prime-fraction'
      ])
    ]
  },
  {
    id: 'sliding_window',
    name: 'Sliding Window',
    tiers: ['Medium / Hard'],
    items: [
      ...buildItems('sliding_window', 'Sliding Window', 'Medium / Hard', [
        'longest-substring-with-at-least-k-repeating-characters',
        'max-consecutive-ones-iii',
        'grumpy-bookstore-owner',
        'sliding-window-median'
      ])
    ]
  }
];

export const ALL_DSA_ITEMS: DsaItem[] = DSA_TOPICS.flatMap((t) => t.items);
