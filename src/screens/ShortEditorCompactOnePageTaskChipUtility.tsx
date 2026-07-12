// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Short Editor - Compact One Page Task Chip Utility
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { FilePenLine, Info, X } from "lucide-react";


export type ShortEditorCompactOnePageTaskChipUtilityActionId = "close-panel-1" | "in-progress-2" | "to-do-3" | "done-4" | "close-5" | "cancel-6" | "save-changes-7";

export interface ShortEditorCompactOnePageTaskChipUtilityProps {
  actions?: Partial<Record<ShortEditorCompactOnePageTaskChipUtilityActionId, () => void>>;

}

export function ShortEditorCompactOnePageTaskChipUtility({ actions }: ShortEditorCompactOnePageTaskChipUtilityProps) {
  return (
    <>
      {/* Ambient Background Context (Simulating main app view beneath the side panel) */}
      <div className="absolute inset-0 p-container_padding flex flex-col gap-4 opacity-40 grayscale pointer-events-none">
      <header className="flex justify-between items-center border-b border-outline-variant pb-2">
      <div className="font-headline-sm text-headline-sm text-primary">TaskFlow Workspace</div>
      </header>
      <div className="grid grid-cols-3 gap-gutter h-full">
      <div className="bg-surface-container-lowest border border-outline-variant rounded p-4"></div>
      <div className="bg-surface-container-lowest border border-outline-variant rounded p-4"></div>
      <div className="bg-surface-container-lowest border border-outline-variant rounded p-4"></div>
      </div>
      </div>
      {/* Background Overlay (Focus state) */}
      <div className="absolute inset-0 bg-on-surface/5 backdrop-blur-[1px] z-10 transition-opacity"></div>
      {/* Short Editor - Side Panel Utility */}
      <aside className="absolute right-0 top-0 h-full w-full max-w-[420px] bg-surface-container-lowest border-l border-outline-variant shadow-[-8px_0_32px_rgba(0,0,0,0.04)] z-20 flex flex-col transform transition-transform duration-300">
      {/* Header */}
      <header className="flex justify-between items-center px-container_padding py-3 border-b border-outline-variant bg-surface-container-lowest shrink-0">
      <div className="flex items-center gap-2">
      <FilePenLine className="text-primary text-[20px]" aria-hidden={true} focusable="false" />
      <h2 className="font-headline-sm text-headline-sm text-on-surface">Edit Task Record</h2>
      </div>
      <button className="text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest p-1 rounded transition-colors" title="Close Panel" type="button" data-action-id="close-panel-1" onClick={actions?.["close-panel-1"]}>
      <X className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      </header>
      {/* Unsaved Feedback Banner */}
      <div className="bg-surface-variant/50 border-b border-outline-variant px-container_padding py-2 flex items-center gap-2 shrink-0">
      <Info className="text-secondary text-[16px]" aria-hidden={true} focusable="false" />
      <span className="font-label-sm text-label-sm text-secondary">You have unsaved changes</span>
      </div>
      {/* Scrollable Form Area */}
      <div className="flex-1 overflow-y-auto p-container_padding flex flex-col gap-6">
      {/* Field: Title (Required) */}
      <div className="flex flex-col gap-unit">
      <div className="flex justify-between items-end">
      <label className="font-label-md text-label-md text-on-surface" htmlFor="task-title">Task Title <span className="text-error">*</span></label>
      </div>
      <input className="h-8 w-full bg-surface-container-lowest border border-outline-variant rounded px-2 font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/10 focus:outline-none transition-colors" id="task-title" placeholder="Enter task designation..." type="text" defaultValue="Review Q3 Performance Metrics" />
      {/* Validation Placeholder (Hidden by default, shown for demo structure) */}
      <span className="font-label-sm text-label-sm text-error hidden">Title is required</span>
      </div>
      {/* Field: Status (Required - Using Task Chips pattern) */}
      <div className="flex flex-col gap-unit">
      <label className="font-label-md text-label-md text-on-surface">Status <span className="text-error">*</span></label>
      <div className="flex gap-chip_gap mt-1">
      {/* Active Chip */}
      <button className="h-8 px-3 rounded bg-surface-container-lowest border border-primary font-body-sm text-body-sm text-on-surface flex items-center gap-1 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-colors" type="button" data-action-id="in-progress-2" onClick={actions?.["in-progress-2"]}>
      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                              In Progress
                          </button>
      {/* Inactive Chips */}
      <button className="h-8 px-3 rounded bg-surface-container-lowest border border-outline-variant font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1 hover:bg-surface-container-low transition-colors" type="button" data-action-id="to-do-3" onClick={actions?.["to-do-3"]}>
      <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
                              To Do
                          </button>
      <button className="h-8 px-3 rounded bg-surface-container-lowest border border-outline-variant font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1 hover:bg-surface-container-low transition-colors" type="button" data-action-id="done-4" onClick={actions?.["done-4"]}>
      <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
                              Done
                          </button>
      </div>
      </div>
      {/* Field: Description (Optional) */}
      <div className="flex flex-col gap-unit">
      <div className="flex justify-between items-end">
      <label className="font-label-md text-label-md text-on-surface" htmlFor="task-desc">Description</label>
      <span className="font-label-sm text-label-sm text-outline">Optional</span>
      </div>
      <textarea className="w-full bg-surface-container-lowest border border-outline-variant rounded p-2 font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/10 focus:outline-none transition-colors resize-y" id="task-desc" placeholder="Provide detailed context, links, or sub-tasks..." rows={5}></textarea>
      </div>
      {/* Field: Tags/Labels (Optional) */}
      <div className="flex flex-col gap-unit">
      <label className="font-label-md text-label-md text-on-surface">Labels</label>
      <div className="flex items-center gap-2 border border-outline-variant rounded p-1 bg-surface-container-lowest focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 transition-colors">
      <div className="bg-surface-container-low border border-outline-variant rounded px-2 py-0.5 flex items-center gap-1">
      <span className="font-label-sm text-label-sm text-on-surface-variant">Analytics</span>
      <button className="text-outline hover:text-on-surface" type="button" aria-label="Close" data-action-id="close-5" onClick={actions?.["close-5"]}><X className="text-[14px]" aria-hidden={true} focusable="false" /></button>
      </div>
      <input className="flex-1 bg-transparent border-none focus:ring-0 font-body-sm text-body-sm h-6 px-1 placeholder:text-outline" placeholder="Add label..." type="text" />
      </div>
      </div>
      </div>
      {/* Footer Actions */}
      <footer className="p-container_padding border-t border-outline-variant bg-surface-container-lowest flex justify-end gap-chip_gap shrink-0">
      <button className="h-8 px-4 rounded font-label-md text-label-md text-on-surface-variant bg-transparent hover:bg-surface-container-low transition-colors" data-action="ACT_CANCEL_EDIT" type="button" data-action-id="cancel-6" onClick={actions?.["cancel-6"]}>
                      Cancel
                  </button>
      <button className="h-8 px-5 rounded font-label-md text-label-md text-on-primary bg-primary hover:bg-on-primary-fixed-variant transition-colors shadow-sm" data-action="ACT_SAVE_RECORD" type="button" data-action-id="save-changes-7" onClick={actions?.["save-changes-7"]}>
                      Save Changes
                  </button>
      </footer>
      </aside>
    </>
  );
}
