import type { CompactOnePageTaskChipUtilityItem } from "../features/compact-one-page-task-chip-utility/compact-one-page-task-chip-utility.types";

/**
 * Deterministic fixture used by the shell when storage is empty or corrupted.
 * Keeping the fixture flat avoids import-time side effects; the store seeds
 * from it on first hydration.
 */
export const COMPACT_ONE_PAGE_TASK_CHIP_UTILITY_FIXTURE: CompactOnePageTaskChipUtilityItem[] = [
  {
    id: "fixture-chip-alpha",
    title: "Sketch chip layout",
    description: "Outline the visual density for the compact one-page view.",
    status: "in_progress",
    labels: ["design", "layout"],
    createdAt: 1718000000000,
    updatedAt: 1718003600000,
    archived: false,
  },
  {
    id: "fixture-chip-bravo",
    title: "Wire navigation state",
    description: "Expose activeSurface/selectedItem via the shared shell.",
    status: "todo",
    labels: ["shell", "state"],
    createdAt: 1718000100000,
    updatedAt: 1718000100000,
    archived: false,
  },
  {
    id: "fixture-chip-charlie",
    title: "Persist local preferences",
    description: "Save filters and counts to localStorage with corruption recovery.",
    status: "done",
    labels: ["persistence"],
    createdAt: 1718000200000,
    updatedAt: 1718007300000,
    archived: false,
  },
  {
    id: "fixture-chip-delta",
    title: "Archive retired chips",
    description: "Soft-delete older items and surface them in the archive view.",
    status: "done",
    labels: ["archive"],
    createdAt: 1717999900000,
    updatedAt: 1718000400000,
    archived: true,
  },
];

export function cloneCompactOnePageTaskChipUtilityFixture(): CompactOnePageTaskChipUtilityItem[] {
  return COMPACT_ONE_PAGE_TASK_CHIP_UTILITY_FIXTURE.map((item) => ({ ...item, labels: [...item.labels] }));
}