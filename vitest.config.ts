import { defineConfig } from "vitest/config";

// `npm test` runs these with coverage on (`vitest run --coverage`), so CI
// and scripts/check.sh fail when coverage drops below the thresholds;
// `npx vitest` watches without it. The playground has its own Vite config
// (playground/vite.config.ts) and isn't tested.
export default defineConfig({
  test: {
    // Only the package's own tests: not copies of them in .claude/worktrees/
    // or scratch files in .logs/.
    include: ["src/**/*.test.{ts,tsx}"],
    coverage: {
      provider: "v8",
      // Every source file, including any no test imports yet.
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.test.{ts,tsx}"],
      // Gitignored and lint-ignored, like the check logs; open
      // .logs/coverage/index.html for the line-by-line report.
      reportsDirectory: ".logs/coverage",
      reporter: ["text", "html"],
      // A floor, not the current numbers (decision 0013): some code doesn't
      // need a test of its own, so coverage may move above it without the
      // thresholds following. New behaviour still gets tests. SlotHover.tsx
      // is the known gap: its handlers only run in a browser (as do the
      // useEffects; what they call, escapeHidesTip, listenForKeyDown and
      // JobMenuFocus.tsx's watchFocus, is tested).
      thresholds: { statements: 80, branches: 80, functions: 80, lines: 80 },
    },
  },
});
