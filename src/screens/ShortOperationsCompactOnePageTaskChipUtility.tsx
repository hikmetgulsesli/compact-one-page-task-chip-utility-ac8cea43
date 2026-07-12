// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Short Operations - Compact One Page Task Chip Utility
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, BarChart3, Bolt, Check, CheckCheck, CheckCircle2, Download, Eye, ListChecks, Menu, PackageSearch, Pencil, Play, Plus, RefreshCw, Search, Settings, Trash2, Trophy } from "lucide-react";


export type ShortOperationsCompactOnePageTaskChipUtilityActionId = "menu-1" | "analytics-2" | "inventory-2-3" | "archive-4" | "create-new-5" | "new-record-6" | "all-7" | "active-8" | "done-9" | "retry-10" | "new-11" | "edit-12" | "edit-13" | "edit-14" | "edit-15" | "edit-16" | "visibility-17" | "visibility-18" | "visibility-19" | "tasks-1" | "metrics-2" | "archive-3" | "clear-cache-4" | "export-json-5" | "settings-6";

export interface ShortOperationsCompactOnePageTaskChipUtilityProps {
  actions?: Partial<Record<ShortOperationsCompactOnePageTaskChipUtilityActionId, () => void>>;

}

export function ShortOperationsCompactOnePageTaskChipUtility({ actions }: ShortOperationsCompactOnePageTaskChipUtilityProps) {
  return (
    <>
      {/* TopNavBar (Shared Component Execution) */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-gutter h-[56px] bg-surface border-b border-outline-variant flat no shadows transition-colors">
      {/* Search Bar: on_left */}
      <div className="flex items-center gap-4 flex-1">
      <div className="flex items-center gap-2">
      {/* Mobile Menu Trigger */}
      <button className="md:hidden p-1 text-on-surface-variant hover:bg-surface-container-low rounded transition-colors flex items-center justify-center" type="button" aria-label="Menu" data-action-id="menu-1" onClick={actions?.["menu-1"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      {/* Brand Logo */}
      <span className="font-headline-sm text-headline-sm font-bold text-primary">TaskFlow</span>
      </div>
      {/* Global Search */}
      <div className="hidden md:flex items-center ml-4 relative w-64 group">
      <Search className="absolute left-2 text-outline-variant group-focus-within:text-primary text-[18px]" aria-hidden={true} focusable="false" />
      <input className="w-full h-8 pl-8 pr-3 bg-surface-container-lowest border border-outline rounded focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none font-body-sm text-body-sm text-on-surface placeholder:text-outline transition-colors" placeholder="Search tasks..." type="text" />
      </div>
      </div>
      {/* Trailing Actions */}
      <div className="flex items-center gap-2">
      <button className="text-on-surface-variant hover:bg-surface-container-low transition-colors p-1.5 rounded-full flex items-center justify-center" type="button" aria-label="Analytics" data-action-id="analytics-2" onClick={actions?.["analytics-2"]}>
      <BarChart3 className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="text-on-surface-variant hover:bg-surface-container-low transition-colors p-1.5 rounded-full flex items-center justify-center" type="button" aria-label="Inventory 2" data-action-id="inventory-2-3" onClick={actions?.["inventory-2-3"]}>
      <PackageSearch className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="text-on-surface-variant hover:bg-surface-container-low transition-colors p-1.5 rounded-full flex items-center justify-center" type="button" aria-label="Archive" data-action-id="archive-4" onClick={actions?.["archive-4"]}>
      <BadgeHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <div className="w-px h-6 bg-outline-variant mx-1 hidden sm:block"></div>
      {/* Trailing Primary Action */}
      <button className="hidden sm:flex items-center gap-1 bg-primary text-on-primary font-label-md text-label-md px-3 h-8 rounded hover:bg-primary-container hover:text-on-primary-container transition-colors" type="button" data-action-id="create-new-5" onClick={actions?.["create-new-5"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" />
                      Create New
                  </button>
      </div>
      </nav>
      <div className="flex h-screen pt-[56px] overflow-hidden">
      {/* SideNavBar (Shared Component Execution) */}
      <aside className="hidden md:flex flex-col h-full py-container_padding space-y-4 fixed left-0 top-[56px] w-sidebar_width bg-surface-container-low border-r border-outline-variant flat no shadows z-40 transition-colors">
      {/* Header section */}
      <div className="px-4 mb-6 flex flex-col gap-3">
      <div className="flex items-center gap-3">
      <img alt="User Profile" className="w-10 h-10 rounded-full object-cover border border-outline-variant shadow-sm" data-alt="A minimalist, high-end professional headshot of a corporate user, flat white background, subtle soft studio lighting, sharp focus, corporate modern aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9NCgygFinh9bHH_03F1eCNKz48LdEJXmgdC7pgnWqYMwpZxEuGtBOK6QyzJRUEJzX8NNHQQZvaCobxUs03308bX-HZuxRWpf0YnSgiW5HFihAyEIEIShh1nePawvAgooozjSDs6aFX3hTOZrLPxJK_yZJtj3XIfkT6iYOeUX0T_MYCnKToWlM4GLbpKRPbA4oapbS6j_YuZmqmKpzmsx4e6dbp0QUP4dWS5ZbZO6hZIHhmgJreGLiW7QhxLex2Y8QXtFwq-FM5NKP" />
      <div>
      <div className="font-label-md text-label-md text-on-surface font-bold">Task Utility</div>
      <div className="font-label-sm text-label-sm text-on-surface-variant">V2.4.0</div>
      </div>
      </div>
      <button className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary font-label-md text-label-md px-4 py-2 rounded shadow-sm hover:opacity-90 transition-opacity" type="button" data-action-id="new-record-6" onClick={actions?.["new-record-6"]}>
      <BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" />
                          New Record
                      </button>
      </div>
      {/* Primary Navigation */}
      <nav className="flex-1 px-2 space-y-1">
      {/* ACTIVE TAB: Tasks */}
      <a className="flex items-center gap-3 px-2 py-2 rounded-lg bg-surface-container-highest text-primary font-bold border-l-2 border-primary pl-2 opacity-80 transition-opacity" href="#" data-action-id="tasks-1" onClick={(event) => { event.preventDefault(); actions?.["tasks-1"]?.(); }}>
      <ListChecks className="text-[20px] fill" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Tasks</span>
      </a>
      {/* INACTIVE TABS */}
      <a className="flex items-center gap-3 px-2 py-2 rounded-lg text-on-surface-variant pl-2 hover:bg-surface-container-highest transition-colors" href="#" data-action-id="metrics-2" onClick={(event) => { event.preventDefault(); actions?.["metrics-2"]?.(); }}>
      <Trophy className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Metrics</span>
      </a>
      <a className="flex items-center gap-3 px-2 py-2 rounded-lg text-on-surface-variant pl-2 hover:bg-surface-container-highest transition-colors" href="#" data-action-id="archive-3" onClick={(event) => { event.preventDefault(); actions?.["archive-3"]?.(); }}>
      <PackageSearch className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Archive</span>
      </a>
      </nav>
      {/* Footer Tabs */}
      <div className="px-2 space-y-1 mt-auto pb-4 border-t border-outline-variant pt-4">
      <a className="flex items-center gap-3 px-2 py-2 rounded-lg text-on-surface-variant pl-2 hover:bg-surface-container-highest transition-colors" href="#" data-action-id="clear-cache-4" onClick={(event) => { event.preventDefault(); actions?.["clear-cache-4"]?.(); }}>
      <Trash2 className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Clear Cache</span>
      </a>
      <a className="flex items-center gap-3 px-2 py-2 rounded-lg text-on-surface-variant pl-2 hover:bg-surface-container-highest transition-colors" href="#" data-action-id="export-json-5" onClick={(event) => { event.preventDefault(); actions?.["export-json-5"]?.(); }}>
      <Download className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Export JSON</span>
      </a>
      <a className="flex items-center gap-3 px-2 py-2 rounded-lg text-on-surface-variant pl-2 hover:bg-surface-container-highest transition-colors" href="#" data-action-id="settings-6" onClick={(event) => { event.preventDefault(); actions?.["settings-6"]?.(); }}>
      <Settings className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Settings</span>
      </a>
      </div>
      </aside>
      {/* Main Content Area */}
      <main className="flex-1 md:ml-sidebar_width bg-surface overflow-y-auto w-full flex flex-col p-container_padding space-y-6">
      {/* Toolbar & Metrics Context */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
      {/* Page Title */}
      <div>
      <h1 className="font-headline-sm text-headline-sm text-on-surface mb-1">Short Operations</h1>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Manage and monitor high-velocity task flows.</p>
      </div>
      {/* Quick Actions & Filters */}
      <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center bg-surface-container-low rounded p-1 border border-outline-variant">
      <button className="px-3 py-1 rounded bg-surface-container-lowest text-primary shadow-[0_2px_4px_rgba(0,0,0,0.04)] font-label-sm text-label-sm font-bold" type="button" data-action-id="all-7" onClick={actions?.["all-7"]}>All</button>
      <button className="px-3 py-1 rounded text-on-surface-variant hover:bg-surface-container-highest font-label-sm text-label-sm transition-colors" type="button" data-action-id="active-8" onClick={actions?.["active-8"]}>Active</button>
      <button className="px-3 py-1 rounded text-on-surface-variant hover:bg-surface-container-highest font-label-sm text-label-sm transition-colors" type="button" data-action-id="done-9" onClick={actions?.["done-9"]}>Done</button>
      </div>
      <button className="flex items-center gap-1 font-label-md text-label-md text-secondary hover:bg-surface-container-highest px-3 h-8 rounded transition-colors" type="button" data-action-id="retry-10" onClick={actions?.["retry-10"]}>
      <RefreshCw className="text-[16px]" aria-hidden={true} focusable="false" />
                              Retry
                          </button>
      {/* Mobile specific primary action, since top nav hides it on small screens */}
      <button className="sm:hidden flex items-center gap-1 bg-primary text-on-primary font-label-md text-label-md px-3 h-8 rounded shadow-sm" type="button" data-action-id="new-11" onClick={actions?.["new-11"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" />
                              New
                          </button>
      </div>
      </div>
      {/* Bento Layout for Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter flex-1 items-start content-start">
      {/* Summary Metrics Bar (Bento top row) */}
      <div className="col-span-1 lg:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-gutter mb-2">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div>
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-1">Total Items</div>
      <div className="font-headline-sm text-headline-sm text-on-surface">2,408</div>
      </div>
      <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
      <BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.02)] border-l-2 border-l-primary">
      <div>
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-1">Active Queue</div>
      <div className="font-headline-sm text-headline-sm text-primary">142</div>
      </div>
      <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
      <Bolt className="text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div>
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-1">Completed</div>
      <div className="font-headline-sm text-headline-sm text-secondary">2,150</div>
      </div>
      <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center text-secondary">
      <CheckCircle2 className="text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div>
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-1">Archived</div>
      <div className="font-headline-sm text-headline-sm text-outline">116</div>
      </div>
      <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-outline">
      <PackageSearch className="text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      </div>
      {/* Main Active Task Grid (Dense) */}
      <div className="col-span-1 lg:col-span-8 bg-surface-container-low border border-outline-variant rounded-lg p-4 min-h-[400px]">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-outline-variant">
      <h2 className="font-label-md text-label-md text-on-surface font-bold flex items-center gap-2">
      <span className="w-2 h-2 rounded-full bg-primary block"></span>
                                  Active Operations
                              </h2>
      <span className="font-label-sm text-label-sm text-primary bg-primary-fixed text-on-primary-fixed px-2 py-0.5 rounded">High Velocity</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-chip_gap">
      {/* Task Chip: Active */}
      <div className="h-[32px] bg-surface-container-lowest border border-primary text-on-surface font-body-sm text-body-sm rounded flex items-center justify-between px-2 w-full hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-shadow group">
      <div className="flex items-center gap-2 truncate">
      <Play className="text-[16px] text-primary" aria-hidden={true} focusable="false" />
      <span className="truncate">OP-4821: Re-index</span>
      </div>
      <button className="text-outline-variant hover:text-primary transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100" type="button" aria-label="Edit" data-action-id="edit-12" onClick={actions?.["edit-12"]}>
      <Pencil className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      {/* Task Chip: Active */}
      <div className="h-[32px] bg-surface-container-lowest border border-primary text-on-surface font-body-sm text-body-sm rounded flex items-center justify-between px-2 w-full hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-shadow group">
      <div className="flex items-center gap-2 truncate">
      <Play className="text-[16px] text-primary" aria-hidden={true} focusable="false" />
      <span className="truncate">OP-4822: Sync DB</span>
      </div>
      <button className="text-outline-variant hover:text-primary transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100" type="button" aria-label="Edit" data-action-id="edit-13" onClick={actions?.["edit-13"]}>
      <Pencil className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      {/* Task Chip: Active */}
      <div className="h-[32px] bg-surface-container-lowest border border-primary text-on-surface font-body-sm text-body-sm rounded flex items-center justify-between px-2 w-full hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-shadow group">
      <div className="flex items-center gap-2 truncate">
      <Play className="text-[16px] text-primary" aria-hidden={true} focusable="false" />
      <span className="truncate">OP-4823: Flush Cache</span>
      </div>
      <button className="text-outline-variant hover:text-primary transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100" type="button" aria-label="Edit" data-action-id="edit-14" onClick={actions?.["edit-14"]}>
      <Pencil className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      {/* Task Chip: Active */}
      <div className="h-[32px] bg-surface-container-lowest border border-primary text-on-surface font-body-sm text-body-sm rounded flex items-center justify-between px-2 w-full hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-shadow group">
      <div className="flex items-center gap-2 truncate">
      <Play className="text-[16px] text-primary" aria-hidden={true} focusable="false" />
      <span className="truncate">OP-4824: Process Queue</span>
      </div>
      <button className="text-outline-variant hover:text-primary transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100" type="button" aria-label="Edit" data-action-id="edit-15" onClick={actions?.["edit-15"]}>
      <Pencil className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      {/* Task Chip: Active */}
      <div className="h-[32px] bg-surface-container-lowest border border-primary text-on-surface font-body-sm text-body-sm rounded flex items-center justify-between px-2 w-full hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-shadow group">
      <div className="flex items-center gap-2 truncate">
      <Play className="text-[16px] text-primary" aria-hidden={true} focusable="false" />
      <span className="truncate">OP-4825: Validate Auth</span>
      </div>
      <button className="text-outline-variant hover:text-primary transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100" type="button" aria-label="Edit" data-action-id="edit-16" onClick={actions?.["edit-16"]}>
      <Pencil className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      </div>
      {/* Secondary Track (Done & Archived) */}
      <div className="col-span-1 lg:col-span-4 flex flex-col gap-gutter h-full">
      {/* Done Box */}
      <div className="bg-surface-bright border border-outline-variant rounded-lg p-4 flex-1">
      <div className="flex items-center justify-between mb-3">
      <h3 className="font-label-md text-label-md text-on-surface-variant font-bold flex items-center gap-2">
      <CheckCheck className="text-[18px]" aria-hidden={true} focusable="false" />
                                      Recently Completed
                                  </h3>
      </div>
      <div className="flex flex-col gap-2">
      {/* Task Chip: Done */}
      <div className="h-[32px] bg-surface-variant border border-outline-variant text-on-surface opacity-60 font-body-sm text-body-sm rounded flex items-center justify-between px-2 w-full group">
      <div className="flex items-center gap-2 truncate line-through">
      <Check className="text-[16px]" aria-hidden={true} focusable="false" />
      <span className="truncate">OP-4818: Compile Assets</span>
      </div>
      <button className="text-secondary hover:text-on-surface transition-colors" type="button" aria-label="Visibility" data-action-id="visibility-17" onClick={actions?.["visibility-17"]}>
      <Eye className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      {/* Task Chip: Done */}
      <div className="h-[32px] bg-surface-variant border border-outline-variant text-on-surface opacity-60 font-body-sm text-body-sm rounded flex items-center justify-between px-2 w-full group">
      <div className="flex items-center gap-2 truncate line-through">
      <Check className="text-[16px]" aria-hidden={true} focusable="false" />
      <span className="truncate">OP-4819: Deploy Staging</span>
      </div>
      <button className="text-secondary hover:text-on-surface transition-colors" type="button" aria-label="Visibility" data-action-id="visibility-18" onClick={actions?.["visibility-18"]}>
      <Eye className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      {/* Task Chip: Done */}
      <div className="h-[32px] bg-surface-variant border border-outline-variant text-on-surface opacity-60 font-body-sm text-body-sm rounded flex items-center justify-between px-2 w-full group">
      <div className="flex items-center gap-2 truncate line-through">
      <Check className="text-[16px]" aria-hidden={true} focusable="false" />
      <span className="truncate">OP-4820: Migrate Data</span>
      </div>
      <button className="text-secondary hover:text-on-surface transition-colors" type="button" aria-label="Visibility" data-action-id="visibility-19" onClick={actions?.["visibility-19"]}>
      <Eye className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      </div>
      {/* Archive Box */}
      <div className="bg-surface-container-lowest border border-dashed border-outline-variant rounded-lg p-4 flex-1">
      <div className="flex items-center justify-between mb-3">
      <h3 className="font-label-md text-label-md text-secondary font-bold flex items-center gap-2">
      <BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" />
                                      Archived Batch
                                  </h3>
      </div>
      <div className="flex flex-col gap-2">
      {/* Task Chip: Archive */}
      <div className="h-[32px] bg-transparent border border-dashed border-outline text-secondary font-body-sm text-body-sm rounded flex items-center justify-between px-2 w-full group">
      <div className="flex items-center gap-2 truncate">
      <BadgeHelp className="text-[16px]" aria-hidden={true} focusable="false" />
      <span className="truncate">Batch-A12: Logs</span>
      </div>
      </div>
      {/* Task Chip: Archive */}
      <div className="h-[32px] bg-transparent border border-dashed border-outline text-secondary font-body-sm text-body-sm rounded flex items-center justify-between px-2 w-full group">
      <div className="flex items-center gap-2 truncate">
      <BadgeHelp className="text-[16px]" aria-hidden={true} focusable="false" />
      <span className="truncate">Batch-A11: Old Media</span>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </main>
      </div>
    </>
  );
}
