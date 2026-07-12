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
  // The generated Short Editor form is uncontrolled and renders with
  // `defaultValue`/no `value` binding, so user edits are not pushed back into
  // React state. Retrieve the latest values directly from the DOM by element
  // ID before persisting so the saved record reflects what the user actually
  // typed instead of the initial draft payload. Fall back to the draft values
  // when the inputs are not in the DOM (e.g. during unit tests that do not
  // mount the editor). Mirrors the gemini-code-assist PR review fix on
  // PRRT_kwDOTWLD1c6QNQs0 so the saved record always reflects the user's
  // current input.
  const hasDocument = typeof document !== "undefined";
  const titleInput = hasDocument
    ? (document.getElementById("task-title") as HTMLInputElement | null)
    : null;
  const descTextarea = hasDocument
    ? (document.getElementById("task-desc") as HTMLTextAreaElement | null)
    : null;
  const title = titleInput
    ? titleInput.value.trim() || draftItem.title
    : draftItem.title;
  const description = descTextarea
    ? descTextarea.value.trim() || ""
    : draftItem.description ?? "";
  if (!title) {
    recordError("Task title is required.");
    return;
  }
  const updatedDraft = { ...draftItem, title, description };
  const now = Date.now();
  const existingIndex = currentItems.findIndex((item) => item.id === draftItem.id);
  let nextItems: CompactOnePageTaskChipUtilityItem[];
  if (existingIndex >= 0) {
    nextItems = currentItems.map((item, index) =>
      index === existingIndex ? { ...updatedDraft, updatedAt: now } : item,
    );
  } else {
    nextItems = [
      ...currentItems,
      { ...updatedDraft, createdAt: draftItem.createdAt || now, updatedAt: now },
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