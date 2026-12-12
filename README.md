# Python 3 Game & DSA Lab (Mobile — Infosys SP & DSE)

[![Live on GitHub Pages](https://img.shields.io/badge/Live_App-GitHub_Pages-1d4ed8?style=for-the-badge)](https://krishnan028.github.io/python3-game-dsa-lab/)
[![Deploy to GitHub Pages](https://github.com/Krishnan028/python3-game-dsa-lab/actions/workflows/deploy.yml/badge.svg)](https://github.com/Krishnan028/python3-game-dsa-lab/actions/workflows/deploy.yml)

**Live App:** [https://krishnan028.github.io/python3-game-dsa-lab/](https://krishnan028.github.io/python3-game-dsa-lab/)  
**Repository:** [https://github.com/Krishnan028/python3-game-dsa-lab](https://github.com/Krishnan028/python3-game-dsa-lab)

A mobile-first interactive Python 3 learning lab designed for beginners returning to coding who study primarily on a smartphone (`360px–430px`) to master **practical game, state-space, and core DSA patterns** tested in **Infosys Specialist Programmer (SP)** and **Digital Specialist Engineer (DSE)** coding assessments.

> **Mobile Tip:** Open [https://krishnan028.github.io/python3-game-dsa-lab/](https://krishnan028.github.io/python3-game-dsa-lab/) on your phone and tap **Add to Home Screen** (Chrome on Android or Safari on iOS) for an app-like full-screen study experience.

---

## Mobile-First Layout & Ergonomics

- **Small-Screen First (`360px–430px`)**: Built around one-handed mobile browsing, scaling up smoothly to tablet (`>= 640px`) and desktop (`>= 1024px`) with a sticky desktop sidebar.
- **Thumb-Friendly Navigation**: Sticky bottom navigation bar (`Modules`, `Game Lab`, `DSA Sheet`, `Test Day`) plus a horizontally scrollable top module pill rail (`44px–54px` minimum tap targets across buttons, accordions, checkboxes, and filter pills).
- **Zero Horizontal Page Overflow**: `overflow-x: clip` page containment with scroll-contained `<pre><code>` blocks and wrap-friendly DP/matrix visualizers.
- **Compact-by-Default Collapsibles**: Detailed sections (`Rules`, `Brute vs. Optimal`, `Step Tracer`, `3-Level Hints`, `Python 3 Code`, and the 18 DSA topic cards) start collapsed so you never scroll through walls of text.
- **Offline-Friendly Local Persistence**: Lab mastery, revealed hint progress, DSA sheet completion checkboxes, Pre-Submit Checklist state, and Light/Dark theme preference persist automatically in `localStorage`.

---

## Core Modules & Interactive Features

### 1. Practical Game & State-Space Modules (5 Modules · 7 Labs)

| Module | Interactive Lab | Core Pattern | Key Python 3 Technique |
| --- | --- | --- | --- |
| **1. Turn-Based Round Games** | **Office Coffee Machine** | Resource rounds & early stop | `Counter`, sorted levels, `//` and `%` instead of $10^9$ loops |
| **2. Boss / Quest Progression Games** | **RPG Monster Defeat** | Order-dependent progression | Sort by required `power` ascending + greedy `exp` tracking |
| **3. Grid & Path-Choice Games** | **Grid Path (Strictly Increasing)** | Row-by-row path counting | Rolling 1D DP with strict `>` checks & `mod 10^9 + 7` |
| **4. Scheduling & Cooldown Games** | **Freelance Gigs with Rest Days** | Interval DP with cooldown `R` | Sort by `start`, `end + R + 1`, `bisect_left`, bottom-up DP |
| **5. Constraint & Counting Games** | **5A: Unique Birthday Gift** | Divisibility transition DP | Harmonic multiples loop & `mod 10000` |
| **5. Constraint & Counting Games** | **5B: Bitwise Subsequence** | `(a & b) * 2 < (a \| b)` LIS DP | Index DP with live binary AND/OR inspector |
| **5. Constraint & Counting Games** | **5C: Secret Locker Codes** | Adjacency gap transition DP | Last-digit DP `\|cur - prev\| >= G` & `mod 10^9 + 7` |

### 2. Topic & Difficulty Practice Tracker (18 Topics · 319 Items)

Integrated from *Leetcode DSA Complete Sheet.pdf* with difficulty tiers (`Easy`, `Medium`, `Hard`, `Medium / Hard`), topic pills, status filter (`All Status` / `To Do` / `Completed`), search bar, direct LeetCode links (`318` linked items + `1` text-only concept drill), local checkboxes, and a **Pattern & Hint** modal sheet containing copyable Python 3 starter snippets and direct jumps to matching Game Labs:

| Topic | Tiers | Count | Topic | Tiers | Count |
| --- | --- | ---: | --- | --- | ---: |
| **Arrays** | Easy, Medium, Hard | 43 | **BFS** | Medium, Hard | 9 |
| **Dynamic Programming** | Easy, Medium, Hard | 35 | **Two Pointer** | Medium / Hard | 5 |
| **Strings** | Easy, Medium, Hard | 22 | **Backtracking** | Medium, Hard | 10 |
| **Maths** | Easy, Medium, Hard | 20 | **Stack** | Easy, Medium | 13 |
| **Greedy** | Medium, Hard | 11 | **Design** | Medium / Hard | 7 |
| **DFS** | Medium, Hard | 17 | **Graph** | Easy, Medium | 16 |
| **Tree** | Easy, Medium, Hard | 41 | **Linked List** | Easy, Medium, Hard | 27 |
| **Hash Table** | Easy, Medium | 4 | **Heap** | Medium, Hard | 17 |
| **Binary Search** | Easy, Medium, Hard | 18 | **Sliding Window** | Medium / Hard | 4 |

### 3. Mobile Study Tools
- **One-Tap Sample Presets + Prev/Next Step Tracer**: Tap any preset (including $10^9$ traps and edge cases) and step forward/backward (`Prev Step`, `Next Step`, `Reset`, `End`) while watching live variables, tank bars, grids, binary bit masks, and DP arrays update.
- **3-Tap Progressive Hints**: Reveal **Hint 1 (Core Idea)** → **Hint 2 (State & Formula)** → **Hint 3 (Full Python 3 Code)** with one-tap **Copy Code**.
- **Quick Test-Day Card**: Fast reminders on checking modulo (`10000` vs `10^9 + 7`) and constraints first, preferring bottom-up DP/math over slow loops or deep recursion, handling edge cases, and tapping through a 15-second pre-submit checklist.

---

## Project Structure

```text
python3-game-lab/
├── .github/workflows/deploy.yml   # Node 24 native GitHub Pages CI/CD pipeline
├── scripts/verify_all.ts          # Executes Python 3 solutions, tracers & DSA sheet checks
├── src/
│   ├── components/                # Mobile-first UI (Accordion, StepTracer, DsaTrackerView, etc.)
│   ├── data/                      # Lab modules, Step Tracer builders, DSA sheet & pattern cards
│   ├── styles/index.css           # 360px-first CSS, overflow containment & light/dark tokens
│   ├── types/lab.ts               # TypeScript definitions for tracers, labs & DSA tracker
│   ├── App.tsx                    # Navigation state, theme & localStorage persistence
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts                 # Relative base: './' for GitHub Pages compatibility
```

---

## Setup & Run Locally

### Prerequisites
- **Node.js** `v18+` (verified on `v22.18.0`) and **npm**
- **Python 3** (optional — only needed to run `npm run verify:labs` against the Python 3 solutions)

### Commands

1. Clone and enter the repository:
   ```bash
   git clone https://github.com/Krishnan028/python3-game-dsa-lab.git
   cd python3-game-dsa-lab
   ```
   *(Or on your local machine: `cd E:\Infosis\python3-game-lab`.)*
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   - **Test on a phone over Wi-Fi**: run `npm run dev -- --host` and open your computer's local IP on port `5173`.
   - **Test mobile layout in Desktop Chrome/Edge**: Open DevTools (`F12`) → Device Toolbar (`Ctrl+Shift+M`) → select `390 x 844` (or `360 x 740`).

---

## Verification & Automated Deployment

- **Run full verification suite (`74` automated checks)**:
  ```bash
  npm run verify:labs
  ```
  Executes every embedded Python 3 solution under `python`, compares stdout against every Step Tracer's final output across all 21 presets + 8 boundary edge cases, and validates all 18 DSA topics, 319 unique items, LeetCode URLs, and Pattern Card links.
- **Typecheck and build for production**:
  ```bash
  npm run build
  ```
- **Preview the production build locally**:
  ```bash
  npm run preview
  ```
- **Automated GitHub Pages Deployment**:
  Every push to `main` triggers [deploy.yml](file:///E:/Infosis/python3-game-lab/.github/workflows/deploy.yml) using Node 24-compatible official actions (`actions/checkout@v7`, `actions/setup-node@v7`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`), building with relative paths (`base: './'` in `vite.config.ts`) and publishing live to [https://krishnan028.github.io/python3-game-dsa-lab/](https://krishnan028.github.io/python3-game-dsa-lab/).
