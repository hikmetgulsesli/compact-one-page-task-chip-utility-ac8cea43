// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Empty and Error Recovery - Compact One Page Task Chip Utility
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeCheck, BadgeHelp, BarChart3, Download, FilterX, ListChecks, PackageSearch, Plus, Search, Settings, Trash2, Trophy, WifiOff, X } from "lucide-react";


export type EmptyAndErrorRecoveryCompactOnePageTaskChipUtilityActionId = "analytics-1" | "inventory-2-2" | "archive-3" | "create-new-4" | "new-record-5" | "retry-connection-6" | "view-local-cache-7" | "clear-all-filters-8" | "create-first-task-9" | "review-archive-10" | "tasks-1" | "metrics-2" | "archive-3-2" | "clear-cache-4" | "export-json-5" | "settings-6";

export interface EmptyAndErrorRecoveryCompactOnePageTaskChipUtilityProps {
  actions?: Partial<Record<EmptyAndErrorRecoveryCompactOnePageTaskChipUtilityActionId, () => void>>;

}

export function EmptyAndErrorRecoveryCompactOnePageTaskChipUtility({ actions }: EmptyAndErrorRecoveryCompactOnePageTaskChipUtilityProps) {
  return (
    <>
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-gutter h-14 bg-surface dark:bg-on-background border-b border-outline-variant dark:border-outline md:pl-[calc(220px+12px)] transition-colors duration-300">
      <div className="flex items-center gap-4">
      <span className="md:hidden font-headline-sm text-headline-sm font-bold text-primary dark:text-primary-fixed">TaskFlow</span>
      </div>
      <div className="flex items-center gap-2">
      <div className="hidden md:flex items-center gap-1 border border-outline-variant rounded-full px-3 py-1 bg-surface-container-low mr-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-colors">
      <Search className="text-[18px] text-outline" aria-hidden={true} focusable="false" />
      <input className="bg-transparent border-none focus:ring-0 text-body-sm font-body-sm text-on-surface w-48 placeholder-outline" placeholder="Search..." type="text" />
      </div>
      <button className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-surface-container-low dark:hover:bg-tertiary-container transition-colors text-on-surface-variant dark:text-outline-variant" type="button" aria-label="Analytics" data-action-id="analytics-1" onClick={actions?.["analytics-1"]}>
      <BarChart3 className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-surface-container-low dark:hover:bg-tertiary-container transition-colors text-on-surface-variant dark:text-outline-variant" type="button" aria-label="Inventory 2" data-action-id="inventory-2-2" onClick={actions?.["inventory-2-2"]}>
      <PackageSearch className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-surface-container-low dark:hover:bg-tertiary-container transition-colors text-on-surface-variant dark:text-outline-variant" type="button" aria-label="Archive" data-action-id="archive-3" onClick={actions?.["archive-3"]}>
      <BadgeHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="ml-2 bg-primary text-on-primary font-label-md text-label-md px-4 py-1.5 rounded-DEFAULT hover:bg-primary/90 transition-colors hidden sm:block" type="button" data-action-id="create-new-4" onClick={actions?.["create-new-4"]}>
                      Create New
                  </button>
      </div>
      </nav>
      {/* SideNavBar (Desktop) */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-sidebar_width bg-surface-container-low dark:bg-on-background border-r border-outline-variant dark:border-outline flex-col py-container_padding space-y-4 z-40 pt-20">
      <div className="px-4 mb-4">
      <h1 className="font-headline-sm text-headline-sm font-bold text-primary dark:text-primary-fixed tracking-tight">TaskFlow</h1>
      <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">Task Utility • V2.4.0</p>
      </div>
      <div className="px-4 mb-6">
      <button className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary font-label-md text-label-md px-4 py-2 rounded-DEFAULT hover:bg-primary/90 transition-colors" type="button" data-action-id="new-record-5" onClick={actions?.["new-record-5"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" />
                      New Record
                  </button>
      </div>
      <nav className="flex-1 px-2 space-y-1">
      <a className="flex items-center gap-3 px-3 py-2 text-primary dark:text-primary-fixed border-l-2 border-primary pl-2 bg-surface-container-highest/50 rounded-r-DEFAULT opacity-80 transition-opacity" href="#" data-action-id="tasks-1" onClick={(event) => { event.preventDefault(); actions?.["tasks-1"]?.(); }}>
      <ListChecks className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Tasks</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 text-on-surface-variant dark:text-outline-variant pl-2 hover:bg-surface-container-highest dark:hover:bg-tertiary-container transition-colors rounded-r-DEFAULT border-l-2 border-transparent" href="#" data-action-id="metrics-2" onClick={(event) => { event.preventDefault(); actions?.["metrics-2"]?.(); }}>
      <Trophy className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Metrics</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 text-on-surface-variant dark:text-outline-variant pl-2 hover:bg-surface-container-highest dark:hover:bg-tertiary-container transition-colors rounded-r-DEFAULT border-l-2 border-transparent" href="#" data-action-id="archive-3-2" onClick={(event) => { event.preventDefault(); actions?.["archive-3-2"]?.(); }}>
      <PackageSearch className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Archive</span>
      </a>
      </nav>
      <div className="px-2 mt-auto space-y-1 pt-4 border-t border-outline-variant/30">
      <a className="flex items-center gap-3 px-3 py-2 text-on-surface-variant dark:text-outline-variant pl-2 hover:bg-surface-container-highest transition-colors rounded-r-DEFAULT border-l-2 border-transparent" href="#" data-action-id="clear-cache-4" onClick={(event) => { event.preventDefault(); actions?.["clear-cache-4"]?.(); }}>
      <Trash2 className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Clear Cache</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 text-on-surface-variant dark:text-outline-variant pl-2 hover:bg-surface-container-highest transition-colors rounded-r-DEFAULT border-l-2 border-transparent" href="#" data-action-id="export-json-5" onClick={(event) => { event.preventDefault(); actions?.["export-json-5"]?.(); }}>
      <Download className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Export JSON</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 text-on-surface-variant dark:text-outline-variant pl-2 hover:bg-surface-container-highest transition-colors rounded-r-DEFAULT border-l-2 border-transparent" href="#" data-action-id="settings-6" onClick={(event) => { event.preventDefault(); actions?.["settings-6"]?.(); }}>
      <Settings className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Settings</span>
      </a>
      </div>
      </aside>
      {/* Main Workspace */}
      <main className="flex-1 md:ml-sidebar_width pt-20 px-container_padding pb-container_padding flex flex-col items-center justify-center min-h-screen">
      <div className="w-full max-w-5xl mb-6">
      <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2">System Status &amp; Recovery</h2>
      <p className="font-body-md text-body-md text-on-surface-variant">Manage view states, resolve sync issues, and clear aggressive filters.</p>
      </div>
      {/* Bento Grid of Empty/Error States */}
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-chip_gap grid-rows-[auto_auto]">
      {/* Large Card: Network Error (Focus) */}
      <div className="md:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden h-[400px]">
      <div className="absolute inset-0 bg-gradient-to-br from-error-container/20 to-transparent pointer-events-none"></div>
      <div className="w-16 h-16 rounded-full bg-error-container flex items-center justify-center mb-6 text-error relative z-10 shadow-sm">
      <WifiOff className="text-[32px]" aria-hidden={true} focusable="false" />
      </div>
      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2 relative z-10">Data Load Failed</h3>
      <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto mb-8 relative z-10">
                          We're unable to securely sync your task flow with the server. Please check your connection or wait a moment while we automatically retry.
                      </p>
      <div className="flex items-center gap-4 relative z-10">
      <button className="bg-primary text-on-primary font-label-md text-label-md px-6 py-2 rounded-DEFAULT hover:bg-primary/90 hover:shadow-[0_2px_8px_rgba(0,0,0,0.15)] transition-colors" type="button" data-action-id="retry-connection-6" onClick={actions?.["retry-connection-6"]}>
                              Retry Connection
                          </button>
      <button className="bg-transparent border border-outline-variant text-secondary font-label-md text-label-md px-6 py-2 rounded-DEFAULT hover:bg-surface-container-low transition-colors" type="button" data-action-id="view-local-cache-7" onClick={actions?.["view-local-cache-7"]}>
                              View Local Cache
                          </button>
      </div>
      </div>
      {/* Medium Card: Filtered Away */}
      <div className="md:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col items-center justify-center text-center h-[400px]">
      <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center mb-4 text-on-surface-variant">
      <FilterX className="text-[24px]" aria-hidden={true} focusable="false" />
      </div>
      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">No Tasks Match Filters</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant mb-6">
                          Your current view configuration is hiding all active records. Try removing some parameters to see results.
                      </p>
      <div className="w-full bg-surface-container-low rounded-lg p-3 mb-6 text-left border border-outline-variant/50">
      <p className="font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-widest">Active Filters</p>
      <div className="flex flex-wrap gap-2">
      <span className="inline-flex items-center gap-1 bg-surface-container-lowest border border-outline-variant px-2 py-1 rounded text-label-sm font-label-sm text-on-surface">
                                  Status: Blocked <X className="text-[14px] cursor-pointer hover:text-error" aria-hidden={true} focusable="false" />
      </span>
      <span className="inline-flex items-center gap-1 bg-surface-container-lowest border border-outline-variant px-2 py-1 rounded text-label-sm font-label-sm text-on-surface">
                                  Priority: P1 <X className="text-[14px] cursor-pointer hover:text-error" aria-hidden={true} focusable="false" />
      </span>
      </div>
      </div>
      <button className="bg-surface-container-highest text-on-surface font-label-md text-label-md px-4 py-1.5 rounded-DEFAULT hover:bg-surface-dim transition-colors w-full" type="button" data-action-id="clear-all-filters-8" onClick={actions?.["clear-all-filters-8"]}>
                          Clear All Filters
                      </button>
      </div>
      {/* Medium Card: Inbox Zero / No Data */}
      <div className="md:col-span-12 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
      <div className="flex items-start gap-4">
      <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center shrink-0 text-primary">
      <BadgeCheck className="text-[24px]" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1">Queue Empty</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xl">
                                  All pending tasks have been completed or archived. Your workspace is entirely clear. Take a break, or begin drafting your next sequence of operations to maintain momentum.
                              </p>
      </div>
      </div>
      <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
      <button className="bg-primary flex items-center justify-center gap-2 text-on-primary font-label-md text-label-md px-5 py-2 rounded-DEFAULT hover:bg-primary/90 hover:shadow-sm transition-colors w-full sm:w-auto" type="button" data-action-id="create-first-task-9" onClick={actions?.["create-first-task-9"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" />
                              Create First Task
                          </button>
      <button className="bg-transparent text-secondary font-label-md text-label-md px-4 py-2 rounded-DEFAULT hover:bg-surface-container-low transition-colors w-full sm:w-auto" type="button" data-action-id="review-archive-10" onClick={actions?.["review-archive-10"]}>
                              Review Archive
                          </button>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
