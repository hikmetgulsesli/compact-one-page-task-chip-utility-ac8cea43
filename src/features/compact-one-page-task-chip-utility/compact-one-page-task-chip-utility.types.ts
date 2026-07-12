/**
 * Compact One Page Task Chip Utility - shared domain types.
 *
 * The feature organizes tasks as compact "chips" on a single page. US-001 owns
 * the shared shell, navigation state, selected entity, storage status, last
 * error, active panel, and item counts. Screen-owner stories consume these
 * types without redefining the underlying model.
 */

export type CompactOnePageTaskChipUtilityItemStatus =
  | "todo"
  | "in_progress"
  | "done";

export interface CompactOnePageTaskChipUtilityItem {
  /** Stable identifier used by selection and persistence layers. */
  id: string;
  /** Short user-facing label shown inside the chip. */
  title: string;
  /** Optional longer description; may render as a tooltip or expanded row. */
  description?: string;
  /** Workflow status. Drives default filters and chip coloring. */
  status: CompactOnePageTaskChipUtilityItemStatus;
  /** Free-form labels for grouping/categorization. */
  labels: string[];
  /** Unix ms timestamp; set on create. */
  createdAt: number;
  /** Unix ms timestamp; updated on every mutation. */
  updatedAt: number;
  /** Soft-delete flag; archived chips are hidden by default. */
  archived: boolean;
}

export type CompactOnePageTaskChipUtilitySurfaceId =
  | "SURF_SHORT_OPERATIONS"
  | "SURF_SHORT_EDITOR"
  | "SURF_SETTINGS_AND_PREFERENCES"
  | "SURF_EMPTY_AND_ERROR_RECOVERY";

export type CompactOnePageTaskChipUtilityPanelId =
  | "panel-editor"
  | "panel-settings"
  | "panel-empty"
  | null;

export type CompactOnePageTaskChipUtilityStorageStatus =
  | "idle"
  | "loading"
  | "ready"
  | "corrupted";

/**
 * Shared shell state owned by US-001. Screen-owner stories MUST treat this as
 * the authoritative source of navigation, selection, and persistence hints.
 */
export interface CompactOnePageTaskChipUtilityState {
  activeSurface: CompactOnePageTaskChipUtilitySurfaceId;
  activePanel: CompactOnePageTaskChipUtilityPanelId;
  selectedItemId: string | null;
  itemCount: number;
  storageStatus: CompactOnePageTaskChipUtilityStorageStatus;
  lastError: string | null;
  hydrated: boolean;
}

/**
 * Stable action surface exposed to screen-owner stories. Implementations live
 * in the store; this interface defines the contract downstream stories depend
 * on without reaching into internal reducers.
 */
export interface CompactOnePageTaskChipUtilityActions {
  navigate: (surface: CompactOnePageTaskChipUtilitySurfaceId) => void;
  selectItem: (id: string | null) => void;
  openPanel: (panel: CompactOnePageTaskChipUtilityPanelId) => void;
  recordError: (message: string | null) => void;
  refreshStorage: () => void;
  reset: () => void;
}

export interface CompactOnePageTaskChipUtilityBridge {
  state: CompactOnePageTaskChipUtilityState;
  actions: CompactOnePageTaskChipUtilityActions;
  items: CompactOnePageTaskChipUtilityItem[];
}

export const COMPACT_ONE_PAGE_TASK_CHIP_UTILITY_STORAGE_KEY =
  "compact-one-page-task-chip-utility.v1";

export const COMPACT_ONE_PAGE_TASK_CHIP_UTILITY_DEFAULT_SURFACE: CompactOnePageTaskChipUtilitySurfaceId =
  "SURF_SHORT_OPERATIONS";