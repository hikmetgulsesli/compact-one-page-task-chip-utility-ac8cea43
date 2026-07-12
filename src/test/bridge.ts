import type { CompactOnePageTaskChipUtilityBridge } from "../features/compact-one-page-task-chip-utility/compact-one-page-task-chip-utility.types";

/**
 * Test bridge for the compact one-page task chip utility. Reads the live
 * `window.app` snapshot that the shell installs during ACT_APP_STATE_BOOTSTRAP
 * so downstream suites can assert against a single source of truth without
 * importing React internals.
 *
 * The helper deliberately tolerates a missing bridge (returns `null`) so test
 * setups that have not yet mounted the provider don't fail noisily.
 */
export function readCompactOnePageTaskChipUtilityBridge(): CompactOnePageTaskChipUtilityBridge | null {
  if (typeof globalThis === "undefined") return null;
  const candidate = (globalThis as { app?: { compactOnePageTaskChipUtility?: CompactOnePageTaskChipUtilityBridge } }).app
    ?.compactOnePageTaskChipUtility;
  return candidate ?? null;
}

export function installCompactOnePageTaskChipUtilityBridge(
  bridge: CompactOnePageTaskChipUtilityBridge,
): void {
  if (typeof globalThis === "undefined") return;
  const target = globalThis as unknown as {
    app?: Record<string, unknown>;
  };
  const next = { ...(target.app ?? {}), compactOnePageTaskChipUtility: bridge };
  target.app = next;
}

export function clearCompactOnePageTaskChipUtilityBridge(): void {
  if (typeof globalThis === "undefined") return;
  const target = globalThis as unknown as {
    app?: Record<string, unknown>;
  };
  if (!target.app) return;
  const { compactOnePageTaskChipUtility: _ignored, ...rest } = target.app;
  void _ignored;
  target.app = rest;
}