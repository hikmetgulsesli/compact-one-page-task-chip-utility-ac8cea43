import type {
  CompactOnePageTaskChipUtilityActions,
  CompactOnePageTaskChipUtilityItem,
} from "../compact-one-page-task-chip-utility/compact-one-page-task-chip-utility.types";

/**
 * ACT_SAVE_RECORD (Short Editor - Compact One Page Task Chip Utility)
 *
 * Persists the current draft into the shared item collection. The store's
 * `setItems` adapter handles localStorage persistence; we only update the
 * item count via the store and clear the transient draft so the editor can
 * close. Errors are surfaced through the shared `recordError` action so the
 * shell can react consistently.
 */
export interface ActSaveRecordInput {
  draftItem: CompactOnePageTaskChipUtilityItem | null;
  currentItems: CompactOnePageTaskChipUtilityItem[];
  setItems: (items: CompactOnePageTaskChipUtilityItem[]) => void;
  closeEditor: () => void;
  recordError: CompactOnePageTaskChipUtilityActions["recordError"];
}

export function actSaveRecord(input: ActSaveRecordInput): void {
  const { draftItem, currentItems, setItems, closeEditor, recordError } = input;
  if (!draftItem) {
    recordError("Nothing to save: the editor draft is empty.");
    return;
  }
  const now = Date.now();
  const existingIndex = currentItems.findIndex((item) => item.id === draftItem.id);
  let nextItems: CompactOnePageTaskChipUtilityItem[];
  if (existingIndex >= 0) {
    nextItems = currentItems.map((item, index) =>
      index === existingIndex ? { ...draftItem, updatedAt: now } : item,
    );
  } else {
    nextItems = [
      ...currentItems,
      { ...draftItem, createdAt: draftItem.createdAt || now, updatedAt: now },
    ];
  }
  try {
    setItems(nextItems);
    closeEditor();
    recordError(null);
  } catch (error) {
    recordError(error instanceof Error ? error.message : "Failed to save the task record.");
  }
}