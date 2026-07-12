// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Settings and Preferences - Compact One Page Task Chip Utility
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, Check, CheckCircle2, Database, Download, Kanban, ListChecks, ListFilter, PackageSearch, Pencil, Plus, RefreshCw, Save, Search, Settings, Trash2, Trophy, X } from "lucide-react";


export type SettingsAndPreferencesCompactOnePageTaskChipUtilityActionId = "search-1" | "create-new-2" | "new-record-3" | "retry-load-4" | "save-preferences-5" | "close-6" | "edit-7" | "delete-8" | "edit-9" | "delete-10" | "add-new-filter-11" | "clear-cache-12" | "export-json-13" | "tasks-1" | "metrics-2" | "archive-3" | "clear-cache-4" | "export-json-5" | "settings-6";

export interface SettingsAndPreferencesCompactOnePageTaskChipUtilityProps {
  actions?: Partial<Record<SettingsAndPreferencesCompactOnePageTaskChipUtilityActionId, () => void>>;

}

export function SettingsAndPreferencesCompactOnePageTaskChipUtility({ actions }: SettingsAndPreferencesCompactOnePageTaskChipUtilityProps) {
  return (
    <>
      {/* TopNavBar (Mobile Only) */}
      <nav className="md:hidden flex justify-between items-center px-gutter h-14 w-full bg-surface dark:bg-on-background fixed top-0 z-50 border-b border-outline-variant dark:border-outline">
      <div className="flex items-center gap-2">
      <span className="font-headline-sm text-headline-sm font-bold text-primary dark:text-primary-fixed">TaskFlow</span>
      </div>
      <div className="flex items-center gap-3">
      <button className="text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low dark:hover:bg-tertiary-container p-2 rounded-full transition-colors flex items-center justify-center" type="button" aria-label="Search" data-action-id="search-1" onClick={actions?.["search-1"]}>
      <Search aria-hidden={true} focusable="false" />
      </button>
      <button className="bg-primary text-on-primary font-label-md text-label-md px-4 py-1.5 rounded flex items-center gap-1 hover:opacity-90 transition-opacity" type="button" data-action-id="create-new-2" onClick={actions?.["create-new-2"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" /> Create New
                  </button>
      </div>
      </nav>
      {/* SideNavBar (Desktop Only) */}
      <aside className="hidden md:flex flex-col h-full py-container_padding space-y-4 bg-surface-container-low dark:bg-on-background fixed left-0 top-0 w-sidebar_width border-r border-outline-variant dark:border-outline z-40">
      <div className="px-container_padding pb-4 border-b border-outline-variant/30 flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold font-label-md text-label-md">TU</div>
      <div>
      <h1 className="font-headline-sm text-headline-sm font-bold text-primary dark:text-primary-fixed leading-tight">Task Utility</h1>
      <p className="font-label-sm text-label-sm text-on-surface-variant">V2.4.0</p>
      </div>
      </div>
      <div className="px-container_padding pt-2">
      <button className="w-full bg-primary text-on-primary font-label-md text-label-md py-2 rounded flex items-center justify-center gap-2 hover:opacity-90 transition-opacity active:scale-95" type="button" data-action-id="new-record-3" onClick={actions?.["new-record-3"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" /> New Record
                  </button>
      </div>
      <nav className="flex-1 px-container_padding space-y-1 mt-4 overflow-y-auto">
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant dark:text-outline-variant pl-2 hover:bg-surface-container-highest dark:hover:bg-tertiary-container transition-colors group" href="#" data-action-id="tasks-1" onClick={(event) => { event.preventDefault(); actions?.["tasks-1"]?.(); }}>
      <ListChecks className="group-hover:text-primary transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Tasks</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant dark:text-outline-variant pl-2 hover:bg-surface-container-highest dark:hover:bg-tertiary-container transition-colors group" href="#" data-action-id="metrics-2" onClick={(event) => { event.preventDefault(); actions?.["metrics-2"]?.(); }}>
      <Trophy className="group-hover:text-primary transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Metrics</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant dark:text-outline-variant pl-2 hover:bg-surface-container-highest dark:hover:bg-tertiary-container transition-colors group" href="#" data-action-id="archive-3" onClick={(event) => { event.preventDefault(); actions?.["archive-3"]?.(); }}>
      <PackageSearch className="group-hover:text-primary transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Archive</span>
      </a>
      </nav>
      <div className="px-container_padding pt-4 border-t border-outline-variant/30 space-y-1">
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant dark:text-outline-variant pl-2 hover:bg-surface-container-highest dark:hover:bg-tertiary-container transition-colors group" href="#" data-action-id="clear-cache-4" onClick={(event) => { event.preventDefault(); actions?.["clear-cache-4"]?.(); }}>
      <Trash2 className="group-hover:text-error transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Clear Cache</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant dark:text-outline-variant pl-2 hover:bg-surface-container-highest dark:hover:bg-tertiary-container transition-colors group" href="#" data-action-id="export-json-5" onClick={(event) => { event.preventDefault(); actions?.["export-json-5"]?.(); }}>
      <Download className="group-hover:text-primary transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Export JSON</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-primary dark:text-primary-fixed border-l-2 border-primary pl-2 bg-surface-container-highest dark:bg-tertiary-container opacity-80 transition-opacity" href="#" data-action-id="settings-6" onClick={(event) => { event.preventDefault(); actions?.["settings-6"]?.(); }}>
      <Settings aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md font-bold">Settings</span>
      </a>
      </div>
      </aside>
      {/* Main Content Canvas */}
      <main className="flex-1 md:ml-sidebar_width mt-14 md:mt-0 p-container_padding md:p-6 lg:p-8 flex justify-center w-full">
      <div className="max-w-3xl w-full">
      <header className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
      <h2 className="font-headline-sm text-[24px] leading-tight font-bold text-on-background mb-1">Settings &amp; Preferences</h2>
      <p className="font-body-md text-on-surface-variant">Configure your default views and density settings.</p>
      </div>
      <div className="flex gap-2">
      <button className="px-4 py-2 bg-surface-container-highest border border-outline-variant/50 rounded font-label-md text-label-md text-on-surface hover:bg-surface-variant transition-colors flex items-center gap-2" type="button" data-action-id="retry-load-4" onClick={actions?.["retry-load-4"]}>
      <RefreshCw className="text-[18px]" aria-hidden={true} focusable="false" />
                              Retry Load
                          </button>
      <button className="px-5 py-2 bg-primary text-on-primary rounded font-label-md text-label-md shadow-sm hover:opacity-90 active:scale-95 transition-colors flex items-center gap-2" id="savePreferencesBtn" type="button" data-action-id="save-preferences-5" onClick={actions?.["save-preferences-5"]}>
      <Save className="text-[18px]" aria-hidden={true} focusable="false" />
                              Save Preferences
                          </button>
      </div>
      </header>
      <div className="hidden mb-6 bg-surface-container-highest border border-primary/20 p-4 rounded-lg flex items-center gap-3 transform transition-colors duration-300 translate-y-[-10px] opacity-0" id="successToast">
      <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
      <Check className="text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h4 className="font-label-md text-label-md text-on-background">Preferences Saved</h4>
      <p className="font-body-sm text-on-surface-variant">Your configuration has been updated successfully.</p>
      </div>
      <button className="ml-auto text-on-surface-variant hover:text-on-background" type="button" aria-label="Close" data-action-id="close-6" onClick={actions?.["close-6"]}>
      <X className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      <div className="space-y-6">
      {/* Density Section */}
      <section className="bg-surface-lowest rounded-xl border border-outline-variant/40 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
      <div className="p-5 border-b border-outline-variant/30 bg-surface-container-lowest flex items-center gap-3">
      <div className="w-8 h-8 rounded bg-secondary-container text-on-secondary-container flex items-center justify-center">
      <BadgeHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      <h3 className="font-label-md text-[14px] text-on-background font-bold uppercase tracking-wider">Density &amp; Layout</h3>
      </div>
      <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <label className="relative flex cursor-pointer rounded-lg border bg-surface-container-lowest p-4 shadow-sm focus:outline-none border-primary ring-1 ring-primary transition-colors">
      <input defaultChecked={true} className="sr-only" name="density" type="radio" defaultValue="compact" />
      <span className="flex flex-1">
      <span className="flex flex-col">
      <span className="block font-label-md text-label-md text-on-background mb-1">Compact (Default)</span>
      <span className="block font-body-sm text-on-surface-variant">Maximum information density. 32px height chips, tight 4px grid.</span>
      </span>
      </span>
      <CheckCircle2 className="text-primary ml-4" aria-hidden={true} focusable="false" />
      </label>
      <label className="relative flex cursor-pointer rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-4 shadow-sm focus:outline-none hover:bg-surface-container-low transition-colors">
      <input className="sr-only" name="density" type="radio" defaultValue="standard" />
      <span className="flex flex-1">
      <span className="flex flex-col">
      <span className="block font-label-md text-label-md text-on-background mb-1">Standard</span>
      <span className="block font-body-sm text-on-surface-variant">Relaxed spacing. 40px height chips, wider gutters.</span>
      </span>
      </span>
      <CheckCircle2 className="text-outline-variant ml-4 hidden" aria-hidden={true} focusable="false" />
      </label>
      </div>
      </div>
      </section>
      {/* Default Views Section */}
      <section className="bg-surface-lowest rounded-xl border border-outline-variant/40 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
      <div className="p-5 border-b border-outline-variant/30 bg-surface-container-lowest flex items-center gap-3">
      <div className="w-8 h-8 rounded bg-secondary-container text-on-secondary-container flex items-center justify-center">
      <Kanban className="text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      <h3 className="font-label-md text-[14px] text-on-background font-bold uppercase tracking-wider">Default Views &amp; Filters</h3>
      </div>
      <div className="p-6 space-y-5">
      <div>
      <label className="block font-label-md text-label-md text-on-background mb-2" htmlFor="startup_view">Startup View</label>
      <select className="mt-1 block w-full pl-3 pr-10 py-2 text-body-sm border border-outline-variant/60 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm rounded-md bg-surface-container-lowest" id="startup_view">
      <option>My Tasks (Active)</option>
      <option>Team Kanban Board</option>
      <option>Metrics Dashboard</option>
      <option>Recent Activity</option>
      </select>
      <p className="mt-2 font-body-sm text-[12px] text-on-surface-variant">Choose which view opens when you launch TaskFlow.</p>
      </div>
      <div className="border-t border-outline-variant/30 pt-5">
      <h4 className="font-label-md text-label-md text-on-background mb-3">Saved Filters</h4>
      <div className="space-y-3">
      <div className="flex items-center justify-between p-3 border border-outline-variant/40 rounded bg-surface-bright">
      <div className="flex items-center gap-3">
      <ListFilter className="text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-body-sm text-on-background">High Priority, Unassigned</span>
      </div>
      <div className="flex gap-2">
      <button className="text-primary hover:bg-primary-container/20 p-1 rounded transition-colors" title="Edit" type="button" data-action-id="edit-7" onClick={actions?.["edit-7"]}>
      <Pencil className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="text-error hover:bg-error-container/50 p-1 rounded transition-colors" title="Delete" type="button" data-action-id="delete-8" onClick={actions?.["delete-8"]}>
      <Trash2 className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      <div className="flex items-center justify-between p-3 border border-outline-variant/40 rounded bg-surface-bright">
      <div className="flex items-center gap-3">
      <ListFilter className="text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-body-sm text-on-background">Q3 Deliverables</span>
      </div>
      <div className="flex gap-2">
      <button className="text-primary hover:bg-primary-container/20 p-1 rounded transition-colors" title="Edit" type="button" data-action-id="edit-9" onClick={actions?.["edit-9"]}>
      <Pencil className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="text-error hover:bg-error-container/50 p-1 rounded transition-colors" title="Delete" type="button" data-action-id="delete-10" onClick={actions?.["delete-10"]}>
      <Trash2 className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      <button className="mt-2 flex items-center gap-2 font-label-md text-label-md text-primary hover:text-primary-fixed-variant transition-colors" type="button" data-action-id="add-new-filter-11" onClick={actions?.["add-new-filter-11"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" /> Add New Filter
                                      </button>
      </div>
      </div>
      </div>
      </section>
      {/* Advanced Data Management */}
      <section className="bg-surface-lowest rounded-xl border border-outline-variant/40 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
      <div className="p-5 border-b border-outline-variant/30 bg-surface-container-lowest flex items-center gap-3">
      <div className="w-8 h-8 rounded bg-error-container text-on-error-container flex items-center justify-center">
      <Database className="text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      <h3 className="font-label-md text-[14px] text-on-background font-bold uppercase tracking-wider">Advanced Actions</h3>
      </div>
      <div className="p-6">
      <div className="flex flex-col sm:flex-row gap-4">
      <div className="flex-1 p-4 border border-outline-variant/40 rounded-lg flex flex-col">
      <div className="flex items-center gap-2 mb-2">
      <Trash2 className="text-on-surface-variant text-[20px]" aria-hidden={true} focusable="false" />
      <h4 className="font-label-md text-label-md text-on-background">Clear Local Cache</h4>
      </div>
      <p className="font-body-sm text-on-surface-variant text-[12px] mb-4 flex-1">Free up space and resolve rendering issues by clearing cached structural data.</p>
      <button className="self-start px-4 py-1.5 border border-outline-variant/60 rounded font-label-md text-label-md text-on-surface hover:bg-surface-container-high transition-colors" type="button" data-action-id="clear-cache-12" onClick={actions?.["clear-cache-12"]}>
                                          Clear Cache
                                      </button>
      </div>
      <div className="flex-1 p-4 border border-outline-variant/40 rounded-lg flex flex-col">
      <div className="flex items-center gap-2 mb-2">
      <Download className="text-primary text-[20px]" aria-hidden={true} focusable="false" />
      <h4 className="font-label-md text-label-md text-on-background">Export Data</h4>
      </div>
      <p className="font-body-sm text-on-surface-variant text-[12px] mb-4 flex-1">Download your configuration and task records as a raw JSON payload.</p>
      <button className="self-start px-4 py-1.5 border border-primary text-primary rounded font-label-md text-label-md hover:bg-primary-container/10 transition-colors" type="button" data-action-id="export-json-13" onClick={actions?.["export-json-13"]}>
                                          Export JSON
                                      </button>
      </div>
      </div>
      </div>
      </section>
      </div>
      </div>
      </main>
      
    </>
  );
}
