import type {
  CompactOnePageTaskChipUtilityActions,
  CompactOnePageTaskChipUtilityItem,
} from "../compact-one-page-task-chip-utility/compact-one-page-task-chip-utility.types";

/**
 * ACT_CANCEL_EDIT (Short Editor - Compact One Page Task Chip Utility)
 *
 * Discards the transient draft and closes the editor overlay. No state from
 * the draft is persisted; the shared item collection remains untouched.
 */
export interface ActCancelEditInput {
  setDraftItem: (next: CompactOnePageTaskChipUtilityItem | null) => void;
  closeEditor: () => void;
  recordError: CompactOnePageTaskChipUtilityActions["recordError"];
}

export function actCancelEdit(input: ActCancelEditInput): void {
  const { setDraftItem, closeEditor, recordError } = input;
  setDraftItem(null);
  closeEditor();
  recordError(null);
}