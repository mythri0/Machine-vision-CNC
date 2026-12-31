import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bot,
  Briefcase,
  CheckSquare,
  ChevronRight,
  Cpu,
  Eye,
  GitBranch,
  LayoutDashboard,
  ListChecks,
  Menu,
  Network,
  ShieldCheck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import type { NavPageId } from '../types/cnc';

export interface NavItem {
  id: NavPageId;
  label: string;
  shortCode: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Executive Overview', shortCode: 'A', icon: LayoutDashboard },
  { id: 'machines', label: 'Machine Library', shortCode: 'B', icon: Cpu },
  { id: 'jobs', label: 'Job & Operation Analysis', shortCode: 'C', icon: Briefcase },
  { id: 'process-flow', label: 'Process Flow', shortCode: 'D', icon: GitBranch },
  { id: 'human-responsibility', label: 'Human Responsibility', shortCode: 'E', icon: Users },
  { id: 'material-tooling', label: 'Material & Tooling', shortCode: 'F', icon: Wrench },
  { id: 'mtl', label: 'Machine Task List (MTL)', shortCode: 'G', icon: ListChecks },
  { id: 'mdl', label: 'Machine Defect List (MDL)', shortCode: 'H', icon: AlertTriangle },
  { id: 'machine-vision', label: 'Machine Vision', shortCode: 'I', icon: Eye },
  { id: 'agentic-chain', label: 'Agentic Chain', shortCode: 'J', icon: Bot },
  { id: 'knowledge-graph', label: 'Knowledge Graph', shortCode: 'K', icon: Network },
  { id: 'validation', label: 'Input Requirements & Validation', shortCode: 'L', icon: ShieldCheck },
  { id: 'analytics', label: 'Analytics & Reports', shortCode: 'M', icon: BarChart3 },
];

interface LayoutProps {
  activePage: NavPageId;
  onNavigate: (page: NavPageId) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ activePage, onNavigate, children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentNav = NAV_ITEMS.find((n) => n.id === activePage) || NAV_ITEMS[0];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#0F2942] text-slate-100">
      <div className="px-5 py-5 border-b border-[#1E4E8C]/60">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-[#2563EB] flex items-center justify-center shrink-0">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-wide text-white leading-tight">
              CNC INTELLIGENCE
            </div>
            <div className="text-[11px] text-blue-200 font-medium">
              Agentic Vision Platform
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-2.5 space-y-0.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activePage;
          return (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setMobileOpen(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded transition-colors text-left ${
                isActive
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-slate-300 hover:bg-[#1E4E8C]/50 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate flex-1">{item.label}</span>
              <span className="text-[10px] opacity-60 font-mono">{item.shortCode}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#1E4E8C]/60 text-[11px] text-slate-300 bg-[#0B1F33]">
        <div className="flex items-center gap-1.5 font-semibold text-blue-200 mb-1">
          <CheckSquare className="w-3.5 h-3.5" />
          <span>Prototype Blueprint v1.0</span>
        </div>
        <p className="text-slate-400 leading-relaxed">
          Demonstrates architecture &amp; data model. Backend AI inference not yet connected.
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F8FAFC]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/50" onClick={() => setMobileOpen(false)} />
          <div className="relative w-64 max-w-full h-full z-10">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-3 right-3 text-slate-300 hover:text-white p-1"
              aria-label="Close navigation"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Breadcrumb Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 truncate">
              <span className="font-semibold text-[#0F2942]">Platform</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="font-medium text-[#2563EB] truncate">{currentNav.label}</span>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded bg-sky-50 text-sky-800 border border-sky-200 font-medium">
              Demonstration Blueprint Data
            </span>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
