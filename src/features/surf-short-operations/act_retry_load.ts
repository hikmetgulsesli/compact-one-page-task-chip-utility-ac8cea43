import type {
  CompactOnePageTaskChipUtilityActions,
} from "../compact-one-page-task-chip-utility/compact-one-page-task-chip-utility.types";

/**
 * ACT_RETRY_LOAD (Short Operations - Compact One Page Task Chip Utility)
 *
 * Re-reads the persisted collection and clears any previous error. The
 * retry stamp is bumped so any "retrying…" UI feedback can subscribe to it.
 */
export interface ActRetryLoadInput {
  actions: CompactOnePageTaskChipUtilityActions;
  setRetryStamp: (next: number) => void;
}

export function actRetryLoad(input: ActRetryLoadInput): void {
  const { actions, setRetryStamp } = input;
  setRetryStamp(Date.now());
  actions.refreshStorage();
  actions.recordError(null);
}