import { DsaItem, DsaPatternCard } from '../types/lab';

export const DSA_PATTERNS: Record<string, DsaPatternCard> = {
  arrays: {
    id: 'arrays',
    title: 'Arrays — Prefix Sum, Sorting & Hashing',
    whenToUse: 'Subarray sums, pair sums, intervals, or in-place array scanning.',
    ideaHint:
      'Before writing a nested O(N²) loop, ask: can a dictionary of seen values/prefix sums or sorting in O(N log N) answer it in one pass?',
    pythonSnippet: `seen = {0: 1}
prefix = 0
ans = 0
for x in nums:
    prefix += x
    ans += seen.get(prefix - k, 0)
    seen[prefix] = seen.get(prefix, 0) + 1`,
    gotcha: 'Initialize seen = {0: 1} for prefix-sum count problems so subarrays starting at index 0 are counted!',
    relatedLab: {
      moduleId: 'bosses',
      problemId: 'rpg-monster-defeat',
      label: 'Practice Sort + Greedy in Module 2 (RPG Monsters)'
    }
  },
  intervals: {
    id: 'intervals',
    title: 'Intervals & Scheduling — Sort + Greedy / DP',
    whenToUse: 'Overlapping intervals, merging meetings, non-overlapping events, or cooldown gaps.',
    ideaHint:
      'Sort intervals by start (for merging or DP + bisect_left) or by end time (for maximum non-overlapping count).',
    pythonSnippet: `intervals.sort(key=lambda x: x[0])
merged = []
for s, e in intervals:
    if not merged or s > merged[-1][1]:
        merged.append([s, e])
    else:
        merged[-1][1] = max(merged[-1][1], e)`,
    gotcha: 'When intervals carry weights/profits or rest days R, pure greedy fails—use bisect_left + bottom-up DP!',
    relatedLab: {
      moduleId: 'cooldown',
      problemId: 'freelance-gigs-rest',
      label: 'Open Module 4: Freelance Gigs with Rest Days'
    }
  },
  dp: {
    id: 'dp',
    title: 'Dynamic Programming — Bottom-Up State Transitions',
    whenToUse: 'Counting ways, min/max cost, grid paths, knapsack/coin choices, or optimal subsequences.',
    ideaHint:
      'Define what dp[state] means in 1 plain sentence, write the transition from smaller subproblems, and loop iteratively to avoid Python RecursionError.',
    pythonSnippet: `dp = [0] * (n + 1)
dp[0] = 1
for i in range(1, n + 1):
    for step in choices:
        if i - step >= 0:
            dp[i] += dp[i - step]`,
    gotcha: 'Check the modulo value first (10**9 + 7 vs 10000) and apply % MOD inside every update!',
    relatedLab: {
      moduleId: 'constraints',
      problemId: 'unique-birthday-gift',
      label: 'Practice Bottom-Up DP in Module 5 (Unique Birthday Gift)'
    }
  },
  dp_grid: {
    id: 'dp_grid',
    title: '2D Grid DP — Row-by-Row / Cell-by-Cell',
    whenToUse: 'Unique paths, maximal square, min path sum, or matrix transitions.',
    ideaHint:
      'Each cell (r, c) only depends on previously computed rows/columns—you can often keep just a 1D rolling row.',
    pythonSnippet: `dp = [0] * cols
dp[0] = 1
for r in range(rows):
    for c in range(cols):
        if c > 0:
            dp[c] += dp[c - 1]`,
    gotcha: 'Watch strictly greater (>) vs >= conditions and blocked obstacles when resetting dp[c] = 0.',
    relatedLab: {
      moduleId: 'grid',
      problemId: 'grid-path-increasing',
      label: 'Open Module 3: Grid Path (Strictly Increasing)'
    }
  },
  dp_subseq: {
    id: 'dp_subseq',
    title: 'Subsequence DP — LIS Template',
    whenToUse: 'Longest increasing / arithmetic / constrained subsequence problems.',
    ideaHint:
      'Let dp[i] = best answer ending at index i. Compare each earlier index j < i and update dp[i] = max(dp[i], dp[j] + 1).',
    pythonSnippet: `dp = [1] * len(nums)
for i in range(len(nums)):
    for j in range(i):
        if nums[j] < nums[i]:
            dp[i] = max(dp[i], dp[j] + 1)
ans = max(dp, default=0)`,
    gotcha: 'Subsequences may skip items (not contiguous). Always return max(dp), not dp[-1]!',
    relatedLab: {
      moduleId: 'constraints',
      problemId: 'bitwise-subsequence',
      label: 'Open Module 5B: Bitwise Subsequence'
    }
  },
  strings: {
    id: 'strings',
    title: 'Strings — Frequency Maps, Palindromes & Parsing',
    whenToUse: 'Anagrams, palindromes, parentheses balance, or string-to-number parsing.',
    ideaHint:
      'Remember Python strings are immutable! Build output in a list of characters and finish with "".join(out) for O(N) performance.',
    pythonSnippet: `from collections import Counter
freq = Counter(s)
out = []
for ch in s:
    if freq[ch] > 0:
        out.append(ch)
return "".join(out)`,
    gotcha: 'Doing s += ch inside a loop can become O(N²). Always collect parts in a list and join once.'
  },
  maths: {
    id: 'maths',
    title: 'Maths — Divmod (//, %), Primes & Overflow-Safe Digits',
    whenToUse: 'Large turn counts up to 10⁹, digit reversal, binary math, factors, or modular arithmetic.',
    ideaHint:
      'Replace billion-step loops with // (floor division) and % (modulo), or iterate factors up to int(n**0.5) + 1.',
    pythonSnippet: `full_cycles, remainder = divmod(total, batch_size)
# Or extract digits cleanly:
while n > 0:
    digit = n % 10
    n //= 10`,
    gotcha: 'In Python, -7 // 3 is -3 (rounds toward negative infinity), unlike C++/Java truncation toward zero.',
    relatedLab: {
      moduleId: 'rounds',
      problemId: 'office-coffee-machine',
      label: 'Open Module 1: Office Coffee Machine (// and %)'
    }
  },
  greedy: {
    id: 'greedy',
    title: 'Greedy — Sort First & Commit Local Best',
    whenToUse: 'Task scheduling, gas station, candy distribution, or choosing fight/action orders.',
    ideaHint:
      'Sort by the limiting constraint (power needed, end time, or frequency) and track running state greedily.',
    pythonSnippet: `items.sort(key=lambda x: x[0])
state = start_val
for need, gain in items:
    if state < need:
        break
    state += gain`,
    gotcha: 'Test your greedy idea with a quick counterexample—if local best hurts future reachability, switch to DP!',
    relatedLab: {
      moduleId: 'bosses',
      problemId: 'rpg-monster-defeat',
      label: 'Open Module 2: RPG Monster Defeat'
    }
  },
  dfs: {
    id: 'dfs',
    title: 'DFS — Recursion / Explicit Stack & Visited Set',
    whenToUse: 'Connected components, graph cloning, path finding, cycle detection, or grid flood-fill.',
    ideaHint:
      'Mark visited immediately when entering a node so cycles never cause infinite loops. Use an explicit stack if depth > 900.',
    pythonSnippet: `def dfs(node, seen, adj):
    seen.add(node)
    for nxt in adj[node]:
        if nxt not in seen:
            dfs(nxt, seen, adj)`,
    gotcha: 'Python recursion limit defaults to 1000! Either use an iterative stack or call sys.setrecursionlimit(10**6).'
  },
  tree: {
    id: 'tree',
    title: 'Binary Trees & BST — Postorder Return Values & Stack Traversals',
    whenToUse: 'Tree height, diameter, LCA, BST validation, or level-by-level traversal.',
    ideaHint:
      'Most tree problems become 8 lines when a helper returns a value upward (like height or valid flag) while updating a global/nonlocal best.',
    pythonSnippet: `# Iterative Inorder Traversal using a Stack
stack, res = [], []
cur = root
while cur or stack:
    while cur:
        stack.append(cur)
        cur = cur.left
    cur = stack.pop()
    res.append(cur.val)
    cur = cur.right`,
    gotcha: 'For BST validation, checking left.val < node.val < right.val is NOT enough—pass (low, high) bounds down!'
  },
  hash_table: {
    id: 'hash_table',
    title: 'Hash Table — O(1) Lookups, Counting & Grouping',
    whenToUse: 'Two-sum style lookups, frequency counts, anagram grouping, or custom O(1) structures.',
    ideaHint:
      'Use dict, collections.Counter, or defaultdict(list) to turn O(N) inner searches into O(1) lookups.',
    pythonSnippet: `from collections import Counter, defaultdict
counts = Counter(nums)
top_k = [num for num, _ in counts.most_common(k)]`,
    gotcha: 'Dictionaries cannot use lists as keys—convert lists/coords to tuple(key) before hashing!'
  },
  binary_search: {
    id: 'binary_search',
    title: 'Binary Search — Sorted Search & Search on Answer',
    whenToUse: 'Sorted arrays, rotated arrays, first/last position, or "minimum capacity to finish in D days".',
    ideaHint:
      'Whenever feasibility is monotonic (False, False, ..., True, True), binary search the answer space [lo, hi], or use bisect_left on sorted starts!',
    pythonSnippet: `from bisect import bisect_left
idx = bisect_left(arr, target)

# Binary search on monotonic condition:
lo, hi = min_ans, max_ans
while lo < hi:
    mid = (lo + hi) // 2
    if can_do(mid):
        hi = mid
    else:
        lo = mid + 1`,
    gotcha: 'Pick lo <= hi (exact match) vs lo < hi (first True boundary) consistently to avoid infinite loops.',
    relatedLab: {
      moduleId: 'cooldown',
      problemId: 'freelance-gigs-rest',
      label: 'See bisect_left in Module 4 (Freelance Gigs)'
    }
  },
  bfs: {
    id: 'bfs',
    title: 'BFS — Shortest Unweighted Steps via collections.deque',
    whenToUse: 'Shortest path in grid/graph, rotting oranges, word ladder, or minimum moves.',
    ideaHint:
      'Use deque([start]) and mark visited WHEN PUSHING to the queue (not when popping!) so duplicate states never flood memory.',
    pythonSnippet: `from collections import deque
q = deque([(sr, sc, 0)])
seen = {(sr, sc)}
while q:
    r, c, dist = q.popleft()
    for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
        nr, nc = r + dr, c + dc
        if (nr, nc) not in seen:
            seen.add((nr, nc))
            q.append((nr, nc, dist + 1))`,
    gotcha: 'Never use list.pop(0) for BFS—that is O(N) per pop! Always use collections.deque.popleft().'
  },
  two_pointer: {
    id: 'two_pointer',
    title: 'Two Pointer — Converging or Partitioning Pointers',
    whenToUse: 'Sorted pair/triplet sums, Dutch National Flag 3-way sort, or partitioning labels.',
    ideaHint:
      'Keep left = 0, right = len(arr) - 1 (or slow/fast pointers) and advance whichever pointer brings you closer to the target.',
    pythonSnippet: `left, right = 0, len(nums) - 1
while left < right:
    s = nums[left] + nums[right]
    if s == target:
        return [left, right]
    elif s < target:
        left += 1
    else:
        right -= 1`,
    gotcha: 'Remember to skip duplicate elements when finding unique triplets/quadruplets like 3Sum/4Sum!'
  },
  backtracking: {
    id: 'backtracking',
    title: 'Backtracking — Choose, Explore, Undo',
    whenToUse: 'Subsets, permutations, combinations, N-Queens, Sudoku, or word search.',
    ideaHint:
      'Append a choice to path, recurse to the next index/step, then pop() to restore state cleanly.',
    pythonSnippet: `def backtrack(start, path, res):
    res.append(path[:])  # copy slice!
    for i in range(start, len(nums)):
        path.append(nums[i])
        backtrack(i + 1, path, res)
        path.pop()`,
    gotcha: 'Always append path[:] (a shallow copy), NOT path itself, otherwise all results mutate to empty lists!'
  },
  stack: {
    id: 'stack',
    title: 'Stack — Monotonic Stack, Next Greater & Brackets',
    whenToUse: 'Matching brackets, daily temperatures, next greater element, histogram area, or RPN math.',
    ideaHint:
      'Keep stack indices sorted by increasing or decreasing values; pop while the new element resolves older waiting items.',
    pythonSnippet: `stack = []  # store indices
ans = [0] * len(temps)
for i, t in enumerate(temps):
    while stack and temps[stack[-1]] < t:
        prev = stack.pop()
        ans[prev] = i - prev
    stack.append(i)`,
    gotcha: 'Store indices (not just values) on monotonic stacks so you can compute distances or spans easily.'
  },
  design: {
    id: 'design',
    title: 'Design — Combine Hash Maps + Doubly Linked Lists / Heaps',
    whenToUse: 'LRU/LFU Cache, running median stream, browser history, or O(1) random set.',
    ideaHint:
      'In Python 3, OrderedDict or dict + doubly linked list gives O(1) LRU eviction, while two heaps give O(log N) streaming median.',
    pythonSnippet: `from collections import OrderedDict
class LRUCache:
    def __init__(self, cap):
        self.cap = cap
        self.cache = OrderedDict()
    def get(self, key):
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]`,
    gotcha: 'In dict + list O(1) delete designs, swap the deleted item with the LAST list element before pop().'
  },
  graph: {
    id: 'graph',
    title: 'Graph — Adjacency Lists, Union-Find (DSU) & Topological Sort',
    whenToUse: 'Network connectivity, accounts merge, prerequisites, shortest weighted hops, or bipartition.',
    ideaHint:
      'Use defaultdict(list) for adjacency graphs, Kahn’s BFS in-degree for topological order, and Disjoint Set Union for dynamic merging.',
    pythonSnippet: `parent = list(range(n))
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x`,
    gotcha: 'Remember undirected edges must be added to BOTH adj[u].append(v) and adj[v].append(u)!'
  },
  linked_list: {
    id: 'linked_list',
    title: 'Linked List — Dummy Head & Fast/Slow Pointers',
    whenToUse: 'Reversing lists, cycle detection, finding middle, merging sorted lists, or nth-from-end.',
    ideaHint:
      'Create dummy = ListNode(0, head) whenever the head node itself might change or be deleted—it eliminates edge-case branches!',
    pythonSnippet: `prev, cur = None, head
while cur:
    nxt = cur.next
    cur.next = prev
    prev = cur
    cur = nxt
return prev`,
    gotcha: 'Always save cur.next BEFORE reassigning cur.next = prev so you never lose the rest of the list!'
  },
  heap: {
    id: 'heap',
    title: 'Heap (Priority Queue) — heapq Top-K & Multi-Way Merge',
    whenToUse: 'Kth largest/smallest, merge K lists, Dijkstra shortest paths, or greedy event scheduling.',
    ideaHint:
      'Python’s heapq is a MIN-heap. Push negative values (-val) to simulate a max-heap, or keep heap size <= K for O(N log K).',
    pythonSnippet: `import heapq
min_heap = []
for x in nums:
    heapq.heappush(min_heap, x)
    if len(min_heap) > k:
        heapq.heappop(min_heap)
return min_heap[0]`,
    gotcha: 'When pushing tuples (priority, item) where item isn’t comparable (like ListNode), add a tie-breaker index: (priority, idx, item)!'
  },
  sliding_window: {
    id: 'sliding_window',
    title: 'Sliding Window — Expand Right, Shrink Left',
    whenToUse: 'Longest/shortest contiguous subarray or substring meeting a frequency/sum rule.',
    ideaHint:
      'Advance right pointer each step to add nums[right]; while window violates the constraint, shrink from left += 1.',
    pythonSnippet: `left = 0
zeros = 0
best = 0
for right, val in enumerate(nums):
    if val == 0:
        zeros += 1
    while zeros > k:
        if nums[left] == 0:
            zeros -= 1
        left += 1
    best = max(best, right - left + 1)`,
    gotcha: 'Sliding window only works when expanding right makes the window monotonically more invalid (no negative numbers!).'
  }
};

const SLUG_OVERRIDES: Record<string, string> = {
  'merge-intervals': 'intervals',
  'non-overlapping-intervals': 'intervals',
  'maximum-number-of-events-that-can-be-attended': 'intervals',
  'unique-paths': 'dp_grid',
  'maximal-square': 'dp_grid',
  'maximal-rectangle': 'dp_grid',
  'count-square-submatrices-with-all-ones': 'dp_grid',
  'range-sum-query-2d-immutable': 'dp_grid',
  'longest-increasing-subsequence': 'dp_subseq',
  'longest-arithmetic-subsequence': 'dp_subseq',
  'knight-dialer': 'dp',
  'house-robber': 'dp',
  'coin-change': 'dp',
  'max-area-of-island': 'dfs',
  'word-search': 'backtracking',
  'subsets': 'backtracking',
  'combination-sum': 'backtracking',
  'sliding-window-maximum': 'sliding_window',
  'longest-substring-without-repeating-characters': 'sliding_window',
  'minimum-window-substring': 'sliding_window'
};

export function getPatternForDsaItem(item: DsaItem): DsaPatternCard {
  const overrideKey = SLUG_OVERRIDES[item.slug];
  if (overrideKey && DSA_PATTERNS[overrideKey]) {
    return DSA_PATTERNS[overrideKey];
  }
  return DSA_PATTERNS[item.topicId] ?? DSA_PATTERNS.arrays;
}
