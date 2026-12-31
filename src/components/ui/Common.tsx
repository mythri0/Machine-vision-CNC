import React from 'react';
import { HelpCircle, Info } from 'lucide-react';
import type { ValidationStatus } from '../../types/cnc';

export const StatusBadge: React.FC<{ status: ValidationStatus | string }> = ({ status }) => {
  const styles: Record<string, string> = {
    Valid: 'bg-blue-50 text-blue-800 border-blue-200',
    'Approved Blueprint': 'bg-blue-50 text-blue-800 border-blue-200',
    'Blueprint Ready': 'bg-blue-50 text-blue-800 border-blue-200',
    'Blueprint Populated': 'bg-blue-50 text-blue-800 border-blue-200',
    'Specialist Study': 'bg-indigo-50 text-indigo-800 border-indigo-200',
    Confirmed: 'bg-blue-50 text-blue-800 border-blue-200',
    'Needs Review': 'bg-amber-50 text-amber-800 border-amber-200',
    'Pending Review': 'bg-amber-50 text-amber-800 border-amber-200',
    'Validation Gate': 'bg-amber-50 text-amber-800 border-amber-200',
    Invalid: 'bg-red-50 text-red-800 border-red-200',
    'Missing Input': 'bg-red-50 text-red-800 border-red-200',
    'Not Evaluated': 'bg-slate-100 text-slate-700 border-slate-300',
    'Not Yet Collected': 'bg-slate-100 text-slate-700 border-slate-300',
    'Awaiting Validated Data': 'bg-slate-100 text-slate-700 border-slate-300',
    'Awaiting Backend': 'bg-slate-100 text-slate-700 border-slate-300',
    Illustrative: 'bg-sky-50 text-sky-800 border-sky-200',
    'Illustrative Reference': 'bg-sky-50 text-sky-800 border-sky-200',
    'Illustrative Blueprint': 'bg-sky-50 text-sky-800 border-sky-200',
  };

  const cls = styles[status] || 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium border rounded ${cls}`}>
      {status}
    </span>
  );
};

export const PageHeader: React.FC<{
  title: string;
  subtitle: string;
  badge?: string;
  actions?: React.ReactNode;
}> = ({ title, subtitle, badge, actions }) => (
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
    <div>
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F2942]">{title}</h1>
        {badge && <StatusBadge status={badge} />}
      </div>
      <p className="mt-1 text-sm text-slate-600 max-w-3xl">{subtitle}</p>
    </div>
    {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
  </div>
);

export const InfoTooltip: React.FC<{ text: string }> = ({ text }) => (
  <span className="group relative inline-flex items-center ml-1.5 cursor-help">
    <HelpCircle className="w-3.5 h-3.5 text-slate-400 hover:text-[#2563EB]" />
    <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2.5 text-xs text-white bg-[#0F2942] rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50">
      {text}
    </span>
  </span>
);

export const EmptyState: React.FC<{
  title: string;
  description: string;
}> = ({ title, description }) => (
  <div className="flex flex-col items-center justify-center py-10 px-6 text-center bg-slate-50 border border-dashed border-slate-300 rounded-md">
    <Info className="w-7 h-7 text-slate-400 mb-2" />
    <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
    <p className="text-xs text-slate-500 mt-1 max-w-md">{description}</p>
  </div>
);
