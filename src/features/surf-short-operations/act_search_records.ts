import type {
  CompactOnePageTaskChipUtilityActions,
  CompactOnePageTaskChipUtilityItem,
} from "../compact-one-page-task-chip-utility/compact-one-page-task-chip-utility.types";

export type ShortOperationsSearchFilter = "all" | "active" | "done";

/**
 * ACT_SEARCH_RECORDS (Short Operations - Compact One Page Task Chip Utility)
 *
 * Updates the transient search/filter mode and query string. The derived
 * result set is computed locally and used by the operations surface to
 * decide which chips render under the active filter pill.
 */
export interface ActSearchRecordsInput {
  filter: ShortOperationsSearchFilter;
  setSearchFilter: (next: ShortOperationsSearchFilter) => void;
  setSearchQuery: (next: string) => void;
  recordError: CompactOnePageTaskChipUtilityActions["recordError"];
}

export function actSearchRecords(input: ActSearchRecordsInput): void {
  const { filter, setSearchFilter, setSearchQuery, recordError } = input;
  setSearchFilter(filter);
  setSearchQuery("");
  recordError(null);
}

export function deriveVisibleShortOperationsItems(
  items: CompactOnePageTaskChipUtilityItem[],
  filter: ShortOperationsSearchFilter,
  query: string,
): CompactOnePageTaskChipUtilityItem[] {
  const normalized = query.trim().toLowerCase();
  return items.filter((item) => {
    if (item.archived && filter !== "all") return false;
    if (filter === "active" && item.status === "done") return false;
    if (filter === "done" && item.status !== "done") return false;
    if (!normalized) return true;
    return (
      item.title.toLowerCase().includes(normalized) ||
      item.labels.some((label) => label.toLowerCase().includes(normalized))
    );
  });
}