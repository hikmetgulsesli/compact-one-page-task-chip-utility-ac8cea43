import { useEffect } from "react";
import { CompactOnePageTaskChipUtilityStoreProvider, useCompactOnePageTaskChipUtilityStore } from "./features/compact-one-page-task-chip-utility/compact-one-page-task-chip-utility.store";
import { ShortOperationsCompactOnePageTaskChipUtility } from "./screens/ShortOperationsCompactOnePageTaskChipUtility";

/**
 * App shell for the Compact One Page Task Chip Utility.
 *
 * The shell owns application bootstrap (ACT_APP_STATE_BOOTSTRAP). It mounts
 * the primary product surface as the visual viewport root so generated
 * screens retain full mobile and desktop coverage. Diagnostic state lives on
 * `window.app` / `globalThis.app` (off-screen) so it never pushes, covers,
 * or overflows the rendered surface.
 */
export default function App() {
  return (
    <CompactOnePageTaskChipUtilityStoreProvider>
      <AppShellBridge />
      <AppShellViewport />
    </CompactOnePageTaskChipUtilityStoreProvider>
  );
}

function AppShellBridge() {
  const { state, actions, items } = useCompactOnePageTaskChipUtilityStore();

  useEffect(() => {
    if (typeof globalThis === "undefined") return;
    const target = globalThis as unknown as {
      app?: Record<string, unknown>;
    };
    target.app = {
      ...(target.app ?? {}),
      compactOnePageTaskChipUtility: { state, actions, items },
    };
    return () => {
      if (target.app) {
        const { compactOnePageTaskChipUtility: _omit, ...rest } = target.app;
        target.app = rest;
      }
    };
  }, [state, actions, items]);

  return null;
}

function AppShellViewport() {
  return (
    <div
      data-setfarm-root="compact-one-page-task-chip-utility"
      data-testid="setfarm-app-root"
      className="h-full w-full"
    >
      <ShortOperationsCompactOnePageTaskChipUtility />
    </div>
  );
}