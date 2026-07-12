import type {
  CompactOnePageTaskChipUtilityActions,
  CompactOnePageTaskChipUtilityItem,
} from "../compact-one-page-task-chip-utility/compact-one-page-task-chip-utility.types";

/**
 * ACT_CREATE_RECORD (Short Operations - Compact One Page Task Chip Utility)
 *
 * Initializes a fresh draft record and opens the Short Editor overlay. The
 * draft is transient; persistence only happens when ACT_SAVE_RECORD fires.
 */
export interface ActCreateRecordInput {
  items: CompactOnePageTaskChipUtilityItem[];
  setDraftItem: (next: CompactOnePageTaskChipUtilityItem) => void;
  openEditor: () => void;
  actions: CompactOnePageTaskChipUtilityActions;
}

export function actCreateRecord(input: ActCreateRecordInput): void {
  const { items, setDraftItem, openEditor, actions } = input;
  const now = Date.now();
  const baseId = `draft-chip-${now.toString(36)}`;
  const draft: CompactOnePageTaskChipUtilityItem = {
    id: baseId,
    title: `New task ${items.length + 1}`,
    description: "",
    status: "todo",
    labels: [],
    createdAt: now,
    updatedAt: now,
    archived: false,
  };
  setDraftItem(draft);
  actions.selectItem(null);
  openEditor();
}