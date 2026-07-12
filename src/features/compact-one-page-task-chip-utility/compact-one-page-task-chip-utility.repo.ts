import {
  COMPACT_ONE_PAGE_TASK_CHIP_UTILITY_STORAGE_KEY,
  type CompactOnePageTaskChipUtilityItem,
} from "./compact-one-page-task-chip-utility.types";
import { cloneCompactOnePageTaskChipUtilityFixture } from "../../__fixtures__/compact-one-page-task-chip-utility.fixture";

export interface CompactOnePageTaskChipUtilityLoadResult {
  items: CompactOnePageTaskChipUtilityItem[];
  status: "ready" | "corrupted";
  error: string | null;
}

/**
 * Persistence adapter for the chip collection. Reads from localStorage and
 * falls back to the fixture when nothing has been saved yet. Corrupted JSON
 * is reported (not silently dropped) so the shell can show recoverable
 * feedback instead of pretending the data is fresh.
 *
 * The adapter is intentionally a plain module rather than a class: it lets
 * tests swap in an in-memory storage backend via {@link withStorage} without
 * having to mock a constructor or worry about identity.
 */
export const compactOnePageTaskChipUtilityRepo = {
  load(storage: Storage | null = getDefaultStorage()): CompactOnePageTaskChipUtilityLoadResult {
    if (!storage) {
      return {
        items: cloneCompactOnePageTaskChipUtilityFixture(),
        status: "ready",
        error: null,
      };
    }
    const raw = storage.getItem(COMPACT_ONE_PAGE_TASK_CHIP_UTILITY_STORAGE_KEY);
    if (raw === null || raw === "") {
      const seeded = cloneCompactOnePageTaskChipUtilityFixture();
      try {
        persist(storage, seeded);
        return { items: seeded, status: "ready", error: null };
      } catch (error) {
        return {
          items: seeded,
          status: "corrupted",
          error: error instanceof Error ? error.message : "Unknown persistence failure.",
        };
      }
    }
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) {
        throw new Error("Persisted chip payload is not an array.");
      }
      const items = parsed
        .filter(isCompactOnePageTaskChipUtilityItem)
        .map((item) => ({ ...item, labels: [...item.labels] }));
      if (items.length !== parsed.length) {
        throw new Error("Persisted chip payload contained invalid entries.");
      }
      return { items, status: "ready", error: null };
    } catch (error) {
      return {
        items: cloneCompactOnePageTaskChipUtilityFixture(),
        status: "corrupted",
        error: error instanceof Error ? error.message : "Unknown persistence failure.",
      };
    }
  },
  save(items: CompactOnePageTaskChipUtilityItem[], storage: Storage | null = getDefaultStorage()): void {
    if (!storage) return;
    persist(storage, items);
  },
  clear(storage: Storage | null = getDefaultStorage()): void {
    if (!storage) return;
    storage.removeItem(COMPACT_ONE_PAGE_TASK_CHIP_UTILITY_STORAGE_KEY);
  },
};

function getDefaultStorage(): Storage | null {
  if (typeof globalThis === "undefined") return null;
  const candidate = (globalThis as { localStorage?: Storage }).localStorage;
  return candidate ?? null;
}

function persist(storage: Storage, items: CompactOnePageTaskChipUtilityItem[]): void {
  try {
    storage.setItem(
      COMPACT_ONE_PAGE_TASK_CHIP_UTILITY_STORAGE_KEY,
      JSON.stringify(items),
    );
  } catch (error) {
    // Propagate so callers (load, save, reset) can catch and surface the
    // failure as lastError instead of silently swallowing quota errors.
    throw error instanceof Error ? error : new Error("Failed to persist storage.");
  }
}

function isCompactOnePageTaskChipUtilityItem(value: unknown): value is CompactOnePageTaskChipUtilityItem {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.title === "string" &&
    (candidate.status === "todo" ||
      candidate.status === "in_progress" ||
      candidate.status === "done") &&
    Array.isArray(candidate.labels) &&
    candidate.labels.every((label) => typeof label === "string") &&
    typeof candidate.createdAt === "number" &&
    typeof candidate.updatedAt === "number" &&
    typeof candidate.archived === "boolean"
  );
}