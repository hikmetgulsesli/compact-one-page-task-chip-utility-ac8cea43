import type {
  CompactOnePageTaskChipUtilityActions,
  CompactOnePageTaskChipUtilityItem,
} from "../compact-one-page-task-chip-utility/compact-one-page-task-chip-utility.types";

/**
 * ACT_SELECT_RECORD (Short Operations - Compact One Page Task Chip Utility)
 *
 * Loads an existing item into the editor draft and opens the Short Editor
 * overlay. Selecting "edit" on a chip is the only way ACT_SELECT_RECORD
 * reaches the editor — creation uses ACT_CREATE_RECORD.
 */
export interface ActSelectRecordInput {
  item: CompactOnePageTaskChipUtilityItem;
  setDraftItem: (next: CompactOnePageTaskChipUtilityItem) => void;
  openEditor: () => void;
  actions: CompactOnePageTaskChipUtilityActions;
}

export function actSelectRecord(input: ActSelectRecordInput): void {
  const { item, setDraftItem, openEditor, actions } = input;
  setDraftItem({ ...item, labels: [...item.labels] });
  actions.selectItem(item.id);
  openEditor();
}