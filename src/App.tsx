import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CompactOnePageTaskChipUtilityStoreProvider,
  useCompactOnePageTaskChipUtilityStore,
} from "./features/compact-one-page-task-chip-utility/compact-one-page-task-chip-utility.store";
import { ShortEditorCompactOnePageTaskChipUtility } from "./screens/ShortEditorCompactOnePageTaskChipUtility";
import { ShortOperationsCompactOnePageTaskChipUtility } from "./screens/ShortOperationsCompactOnePageTaskChipUtility";
import { actCancelEdit } from "./features/surf-short-editor/act_cancel_edit";
import { actSaveRecord } from "./features/surf-short-editor/act_save_record";
import {
  actCreateRecord,
} from "./features/surf-short-operations/act_create_record";
import { actRetryLoad } from "./features/surf-short-operations/act_retry_load";
import {
  actSearchRecords,
  deriveVisibleShortOperationsItems,
  type ShortOperationsSearchFilter,
} from "./features/surf-short-operations/act_search_records";
import { actSelectRecord } from "./features/surf-short-operations/act_select_record";
import type {
  CompactOnePageTaskChipUtilityItem,
} from "./features/compact-one-page-task-chip-utility/compact-one-page-task-chip-utility.types";

/**
 * App shell for the Compact One Page Task Chip Utility.
 *
 * The shell owns application bootstrap (ACT_APP_STATE_BOOTSTRAP) and the
 * reachability routing between the Short Operations primary surface and the
 * Short Editor overlay panel. US-002 contributes the action wiring for both
 * owned screens plus the transient editor state (draft, search filter,
 * retry/save pulses). Diagnostic state stays on `window.app` / `globalThis.app`
 * (off-screen) so it never pushes, covers, or overflows the rendered surface.
 */
export default function App() {
  return (
    <CompactOnePageTaskChipUtilityStoreProvider>
      <AppShellBridge />
      <AppShellViewport />
    </CompactOnePageTaskChipUtilityStoreProvider>
  );
}

function AppShellBridge() {
  const { state, actions, items } = useCompactOnePageTaskChipUtilityStore();

  useEffect(() => {
    if (typeof globalThis === "undefined") return;
    const target = globalThis as unknown as {
      app?: Record<string, unknown>;
    };
    target.app = {
      ...(target.app ?? {}),
      compactOnePageTaskChipUtility: { state, actions, items },
    };
    return () => {
      if (target.app) {
        const { compactOnePageTaskChipUtility: _omit, ...rest } = target.app;
        target.app = rest;
      }
    };
  }, [state, actions, items]);

  return null;
}

function AppShellViewport() {
  const { state, actions, items, setItems } = useCompactOnePageTaskChipUtilityStore();

  // Transient US-002 state — kept local because the persistence contract
  // only requires PRD-essential values to survive across reloads. Draft
  // edits, the active filter mode, and the retry/save pulses are
  // intentionally session-scoped.
  const [draftItem, setDraftItem] = useState<CompactOnePageTaskChipUtilityItem | null>(null);
  const [searchFilter, setSearchFilter] = useState<ShortOperationsSearchFilter>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [retryStamp, setRetryStamp] = useState<number>(0);

  const openEditor = useCallback(() => {
    actions.openPanel("panel-editor");
  }, [actions]);

  const closeEditor = useCallback(() => {
    actions.openPanel(null);
    actions.selectItem(null);
    setDraftItem(null);
  }, [actions]);

  const handleCreate = useCallback(() => {
    actCreateRecord({ items, setDraftItem, openEditor, actions });
  }, [items, openEditor, actions]);

  const handleSelect = useCallback(
    (item: CompactOnePageTaskChipUtilityItem) => {
      actSelectRecord({ item, setDraftItem, openEditor, actions });
    },
    [openEditor, actions, setDraftItem],
  );

  const handleSearch = useCallback(
    (filter: ShortOperationsSearchFilter) => {
      actSearchRecords({
        filter,
        setSearchFilter,
        setSearchQuery,
        recordError: actions.recordError,
      });
    },
    [actions.recordError, setSearchFilter, setSearchQuery],
  );

  const handleRetry = useCallback(() => {
    actRetryLoad({ actions, setRetryStamp });
  }, [actions]);

  const handleSave = useCallback(() => {
    actSaveRecord({
      draftItem,
      currentItems: items,
      setItems,
      closeEditor,
      recordError: actions.recordError,
    });
  }, [draftItem, items, setItems, closeEditor, actions.recordError]);

  const handleCancel = useCallback(() => {
    actCancelEdit({ setDraftItem, closeEditor, recordError: actions.recordError });
  }, [closeEditor, actions.recordError]);

  const handleTasksNavigation = useCallback(() => {
    actions.navigate("SURF_SHORT_OPERATIONS");
    actions.openPanel(null);
  }, [actions]);

  const handleMetricsNavigation = useCallback(() => {
    actions.navigate("SURF_SETTINGS_AND_PREFERENCES");
    actions.openPanel(null);
  }, [actions]);

  const handleStatusChip = useCallback(
    (id: "in-progress-2" | "to-do-3" | "done-4") => {
      setDraftItem((prev) => {
        if (!prev) return prev;
        const nextStatus: CompactOnePageTaskChipUtilityItem["status"] =
          id === "in-progress-2" ? "in_progress" : id === "to-do-3" ? "todo" : "done";
        return { ...prev, status: nextStatus, updatedAt: Date.now() };
      });
    },
    [],
  );

  const handleCloseLabel = useCallback(() => {
    setDraftItem((prev) => {
      if (!prev || !prev.labels || prev.labels.length === 0) return prev;
      return { ...prev, labels: prev.labels.slice(0, -1), updatedAt: Date.now() };
    });
  }, []);

  const visibleItems = useMemo(
    () => deriveVisibleShortOperationsItems(items, searchFilter, searchQuery),
    [items, searchFilter, searchQuery],
  );

  const operationsActions = useMemo(
    () => ({
      "menu-1": () => undefined,
      "analytics-2": () => undefined,
      "inventory-2-3": () => undefined,
      "archive-4": () => undefined,
      "create-new-5": handleCreate,
      "new-record-6": handleCreate,
      "all-7": () => handleSearch("all"),
      "active-8": () => handleSearch("active"),
      "done-9": () => handleSearch("done"),
      "retry-10": handleRetry,
      "new-11": handleCreate,
      "edit-12": () => {
        const item = visibleItems[0];
        if (item) handleSelect(item);
      },
      "edit-13": () => {
        const item = visibleItems[1];
        if (item) handleSelect(item);
      },
      "edit-14": () => {
        const item = visibleItems[2];
        if (item) handleSelect(item);
      },
      "edit-15": () => {
        const item = visibleItems[3];
        if (item) handleSelect(item);
      },
      "edit-16": () => {
        const item = visibleItems[4];
        if (item) handleSelect(item);
      },
      "visibility-17": () => undefined,
      "visibility-18": () => undefined,
      "visibility-19": () => undefined,
      "tasks-1": handleTasksNavigation,
      "metrics-2": handleMetricsNavigation,
      "archive-3": () => undefined,
      "clear-cache-4": () => undefined,
      "export-json-5": () => undefined,
      "settings-6": () => undefined,
    }),
    [handleCreate, handleSearch, handleRetry, handleSelect, visibleItems, handleTasksNavigation, handleMetricsNavigation],
  );

  const editorActions = useMemo(
    () => ({
      "close-panel-1": closeEditor,
      "in-progress-2": () => handleStatusChip("in-progress-2"),
      "to-do-3": () => handleStatusChip("to-do-3"),
      "done-4": () => handleStatusChip("done-4"),
      "close-5": handleCloseLabel,
      "cancel-6": handleCancel,
      "save-changes-7": handleSave,
    }),
    [closeEditor, handleStatusChip, handleCloseLabel, handleCancel, handleSave],
  );

  const editorOpen = state.activePanel === "panel-editor";

  return (
    <div
      data-setfarm-root="compact-one-page-task-chip-utility"
      data-testid="setfarm-app-root"
      className="relative flex min-h-screen w-full overflow-hidden"
      data-search-filter={searchFilter}
      data-retry-stamp={retryStamp}
      data-editor-open={editorOpen ? "true" : "false"}
    >
      <ShortOperationsCompactOnePageTaskChipUtility actions={operationsActions} />
      {editorOpen ? (
        <ShortEditorCompactOnePageTaskChipUtility actions={editorActions} />
      ) : null}
    </div>
  );
}