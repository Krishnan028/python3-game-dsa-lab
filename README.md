# Python 3 Game & DSA Lab (Mobile — Infosys SP & DSE)

A mobile-first interactive Python 3 learning lab built for beginners returning to coding who want to practice **game, state-space, and core DSA programming** for **Infosys Specialist Programmer (SP)** and **Digital Specialist Engineer (DSE)** coding assessments on a phone (360px–430px) or desktop browser.

## Features

### Mobile-First Layout & Ergonomics
- Designed for `360px–430px` screens first, scaling cleanly to tablet and desktop (`>= 1024px`).
- Thumb-friendly sticky bottom navigation bar (`Modules`, `Game Lab`, `DSA Sheet`, `Test Day`) plus a scrollable top module pill switcher.
- Large tap targets (`44px–54px` minimum height) on buttons, accordions, checkboxes, filter pills, and controls.
- Zero horizontal page overflow (`overflow-x: clip`; code blocks, visual matrices, and DP tables scroll cleanly inside their own containers).
- Compact-by-default collapsible accordions (`Rules`, `Brute vs. Optimal`, `Step Tracer`, `3-Level Hints`, `Python 3 Code`, plus collapsed topic cards in the DSA sheet).

### 1. Practical Game & State-Space Modules (Python 3)
1. **Turn-Based Resource & Round Games** — *Office Coffee Machine* (`//` and `%` batch round skipping on $10^9+$ counts)
2. **Boss / Quest Progression Games** — *RPG Monster Defeat* (sorting by required power + greedy state tracking)
3. **Grid & Path-Choice Games** — *Grid Path* (row-by-row strictly greater transitions + modulo $10^9 + 7$ rolling DP)
4. **Scheduling & Cooldown / Rest-Day Games** — *Freelance Gigs with Rest Days* (`start`-time sorting, `end + R + 1`, `bisect_left`, bottom-up DP)
5. **Constraint & Counting Games**
   - **5A: Unique Birthday Gift** (`mod 10000` divisibility DP)
   - **5B: Bitwise Subsequence** (`(a & b) * 2 < (a | b)` index DP with live binary inspector)
   - **5C: Secret Locker Codes** (`|cur - prev| >= G` transition DP `mod 10^9 + 7`)

### 2. Topic & Difficulty Practice Tracker (`Leetcode DSA Complete Sheet.pdf`)
- All **18 topics** and exact difficulty tiers (`Easy`, `Medium`, `Hard`, `Medium / Hard`) covering **319 items**:
  - `Arrays`, `Dynamic Programming`, `Strings`, `Maths`, `Greedy`, `DFS`, `Tree`, `Hash Table`, `Binary Search`, `BFS`, `Two Pointer`, `Backtracking`, `Stack`, `Design`, `Graph`, `Linked List`, `Heap`, and `Sliding Window`.
- Filter by **Topic**, **Difficulty Tier**, **Completion Status (`All` / `To Do` / `Completed`)**, or search keyword.
- Tap any item to open its direct LeetCode link (when present in the PDF), check it off in `localStorage`, or open a **Pattern & Hint Card** with a copyable Python 3 starter template and a shortcut to the matching Game Lab module.

### 3. Mobile-Friendly Interactive Study Tools
- **One-Tap Presets + Prev/Next Step Tracer**: Watch variables, tank gauges, monster fights, grid cells, DP arrays, and binary operations step-by-step.
- **3-Tap Progressive Hints + Copyable Python 3 Code**: Reveal **Hint 1 (Idea)** → **Hint 2 (State/Formula)** → **Hint 3 (Full Python 3 Code)** with one-tap **Copy Code**.
- **Quick Test-Day Card**: Fast checklist covering constraints/modulo (`10000` vs `10^9 + 7`), bottom-up DP/math over slow loops, edge cases, and interactive pre-submit checkboxes.

---

## Prerequisites

- **Node.js** `v18+` (verified on `v22.18.0`) and **npm**
- **Python 3** (required only for running the `verify:labs` solution checker)

---

## Setup & Run Locally

1. Open a terminal in the project folder:
   ```bash
   cd E:\Infosis\python3-game-lab
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite (default: `http://127.0.0.1:5173/`).
   - **Testing on a phone on the same Wi-Fi**: run `npm run dev -- --host` and visit your PC's LAN IP at port `5173`.
   - **Testing mobile layout in Chrome/Edge DevTools**: Press `F12` → toggle Device Toolbar (`Ctrl+Shift+M`) → select `390 x 844` (or `360 x 740`).

---

## Verification Scripts

- **Verify Python 3 game solutions, Step Tracers, edge cases, and all 18 DSA Sheet topics/links**:
  ```bash
  npm run verify:labs
  ```
- **Typecheck and build for production**:
  ```bash
  npm run build
  ```
- **Preview production build**:
  ```bash
  npm run preview
  ```

---

## Publish to GitHub & GitHub Pages

This project includes a relative Vite `base: './'` configuration and a GitHub Actions workflow in `.github/workflows/deploy.yml` so it builds and publishes cleanly under any repository name on GitHub Pages.

1. Create a new empty repository on GitHub (for example, `python3-game-dsa-lab`).
2. Add your GitHub remote and push the `main` branch:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages**, set **Source** to **GitHub Actions**, and wait ~1 minute for the **Deploy to GitHub Pages** workflow to publish your live mobile-ready URL (`https://<your-username>.github.io/<your-repo>/`).

