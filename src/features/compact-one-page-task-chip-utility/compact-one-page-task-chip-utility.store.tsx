import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import {
  COMPACT_ONE_PAGE_TASK_CHIP_UTILITY_DEFAULT_SURFACE,
  type CompactOnePageTaskChipUtilityActions,
  type CompactOnePageTaskChipUtilityBridge,
  type CompactOnePageTaskChipUtilityItem,
  type CompactOnePageTaskChipUtilityPanelId,
  type CompactOnePageTaskChipUtilityState,
  type CompactOnePageTaskChipUtilitySurfaceId,
} from "./compact-one-page-task-chip-utility.types";
import { compactOnePageTaskChipUtilityRepo } from "./compact-one-page-task-chip-utility.repo";

interface CompactOnePageTaskChipUtilityContextValue extends CompactOnePageTaskChipUtilityBridge {
  setItems: (items: CompactOnePageTaskChipUtilityItem[]) => void;
}

const CompactOnePageTaskChipUtilityContext = createContext<CompactOnePageTaskChipUtilityContextValue | null>(
  null,
);

type Action =
  | { type: "hydrate"; items: CompactOnePageTaskChipUtilityItem[]; status: CompactOnePageTaskChipUtilityState["storageStatus"]; error: string | null }
  | { type: "set-items"; items: CompactOnePageTaskChipUtilityItem[] }
  | { type: "navigate"; surface: CompactOnePageTaskChipUtilitySurfaceId }
  | { type: "select"; id: string | null }
  | { type: "open-panel"; panel: CompactOnePageTaskChipUtilityPanelId }
  | { type: "record-error"; message: string | null }
  | { type: "reset" };

interface InternalState {
  items: CompactOnePageTaskChipUtilityItem[];
  state: CompactOnePageTaskChipUtilityState;
}

const INITIAL_INTERNAL_STATE: InternalState = {
  items: [],
  state: {
    activeSurface: COMPACT_ONE_PAGE_TASK_CHIP_UTILITY_DEFAULT_SURFACE,
    activePanel: null,
    selectedItemId: null,
    itemCount: 0,
    storageStatus: "idle",
    lastError: null,
    hydrated: false,
  },
};

function reducer(internal: InternalState, action: Action): InternalState {
  switch (action.type) {
    case "hydrate": {
      return {
        items: action.items,
        state: {
          ...internal.state,
          itemCount: action.items.length,
          storageStatus: action.status,
          lastError: action.error,
          hydrated: true,
        },
      };
    }
    case "set-items": {
      compactOnePageTaskChipUtilityRepo.save(action.items);
      return {
        items: action.items,
        state: {
          ...internal.state,
          itemCount: action.items.length,
        },
      };
    }
    case "navigate": {
      return {
        ...internal,
        state: {
          ...internal.state,
          activeSurface: action.surface,
          activePanel: action.surface === "SURF_EMPTY_AND_ERROR_RECOVERY" ? "panel-empty" : null,
        },
      };
    }
    case "select": {
      return {
        ...internal,
        state: { ...internal.state, selectedItemId: action.id },
      };
    }
    case "open-panel": {
      return {
        ...internal,
        state: { ...internal.state, activePanel: action.panel },
      };
    }
    case "record-error": {
      return {
        ...internal,
        state: { ...internal.state, lastError: action.message },
      };
    }
    case "reset": {
      compactOnePageTaskChipUtilityRepo.clear();
      const items = compactOnePageTaskChipUtilityRepo.load().items;
      return {
        items,
        state: {
          ...INITIAL_INTERNAL_STATE.state,
          itemCount: items.length,
          storageStatus: "ready",
          hydrated: true,
        },
      };
    }
    default: {
      return internal;
    }
  }
}

export interface CompactOnePageTaskChipUtilityStoreProviderProps {
  children: ReactNode;
  /** Optional storage override for tests. Defaults to globalThis.localStorage. */
  storage?: Storage | null;
}

export function CompactOnePageTaskChipUtilityStoreProvider({
  children,
  storage,
}: CompactOnePageTaskChipUtilityStoreProviderProps) {
  const [internal, dispatch] = useReducer(reducer, INITIAL_INTERNAL_STATE);

  useEffect(() => {
    const result = compactOnePageTaskChipUtilityRepo.load(storage);
    dispatch({ type: "hydrate", items: result.items, status: result.status, error: result.error });
  }, [storage]);

  useEffect(() => {
    if (internal.state.storageStatus !== "corrupted") return;
    compactOnePageTaskChipUtilityRepo.save(internal.items, storage);
  }, [internal.state.storageStatus, internal.items, storage]);

  const navigate = useCallback((surface: CompactOnePageTaskChipUtilitySurfaceId) => {
    dispatch({ type: "navigate", surface });
  }, []);

  const selectItem = useCallback((id: string | null) => {
    dispatch({ type: "select", id });
  }, []);

  const openPanel = useCallback((panel: CompactOnePageTaskChipUtilityPanelId) => {
    dispatch({ type: "open-panel", panel });
  }, []);

  const recordError = useCallback((message: string | null) => {
    dispatch({ type: "record-error", message });
  }, []);

  const refreshStorage = useCallback(() => {
    const result = compactOnePageTaskChipUtilityRepo.load(storage);
    dispatch({ type: "hydrate", items: result.items, status: result.status, error: result.error });
  }, [storage]);

  const reset = useCallback(() => {
    dispatch({ type: "reset" });
  }, []);

  const setItems = useCallback((items: CompactOnePageTaskChipUtilityItem[]) => {
    dispatch({ type: "set-items", items });
  }, []);

  const actions = useMemo<CompactOnePageTaskChipUtilityActions>(
    () => ({ navigate, selectItem, openPanel, recordError, refreshStorage, reset }),
    [navigate, selectItem, openPanel, recordError, refreshStorage, reset],
  );

  const value = useMemo<CompactOnePageTaskChipUtilityContextValue>(
    () => ({ state: internal.state, actions, items: internal.items, setItems }),
    [internal.state, internal.items, actions, setItems],
  );

  return (
    <CompactOnePageTaskChipUtilityContext.Provider value={value}>
      {children}
    </CompactOnePageTaskChipUtilityContext.Provider>
  );
}

export function useCompactOnePageTaskChipUtilityStore(): CompactOnePageTaskChipUtilityContextValue {
  const context = useContext(CompactOnePageTaskChipUtilityContext);
  if (!context) {
    throw new Error(
      "useCompactOnePageTaskChipUtilityStore must be used within a CompactOnePageTaskChipUtilityStoreProvider.",
    );
  }
  return context;
}

export function useCompactOnePageTaskChipUtilityBridge(): CompactOnePageTaskChipUtilityBridge {
  const { state, actions, items } = useCompactOnePageTaskChipUtilityStore();
  return { state, actions, items };
}