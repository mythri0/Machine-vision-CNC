import React from 'react';
import { Download } from 'lucide-react';
import { exportToCSV, platformService } from '../services/platformService';
import { EmptyState, PageHeader } from '../components/ui/Common';

export const AnalyticsReports: React.FC = () => {
  const mtl = platformService.getMTLRecords();
  const mdl = platformService.getMDLRecords();
  const validations = platformService.getValidationItems();

  const operatorTasks = mtl.filter((t) => t.responsibleEntity === 'Operator').length;
  const machineTasks = mtl.filter((t) => t.responsibleEntity === 'Machine').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics & Reports"
        subtitle="Traceable engineering analytics and CSV export-ready reports. Only validated/blueprint records are charted; missing operational telemetry is shown as empty states."
        badge="Export Ready"
        actions={
          <div className="flex gap-2">
            <button
              onClick={() => exportToCSV('cnc-mtl-report.csv', mtl as unknown as Record<string, unknown>[])}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0F2942] hover:bg-[#1E4E8C] text-white text-xs font-medium"
            >
              <Download className="w-3.5 h-3.5" /> Export MTL CSV
            </button>
            <button
              onClick={() => exportToCSV('cnc-mdl-report.csv', mdl as unknown as Record<string, unknown>[])}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#2563EB] hover:bg-[#1E4E8C] text-white text-xs font-medium"
            >
              <Download className="w-3.5 h-3.5" /> Export MDL CSV
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Task Distribution */}
        <div className="bg-white border border-slate-200 rounded-md p-5 space-y-3">
          <h3 className="text-sm font-bold text-[#0F2942]">Operator vs. Machine Task Distribution (MTL)</h3>
          <div className="space-y-2 text-xs">
            <div>
              <div className="flex justify-between mb-1">
                <span>Operator Tasks</span>
                <span className="font-mono font-bold">{operatorTasks} / {mtl.length}</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded overflow-hidden">
                <div className="h-full bg-[#2563EB]" style={{ width: `${(operatorTasks / mtl.length) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span>Machine-Executed Tasks</span>
                <span className="font-mono font-bold">{machineTasks} / {mtl.length}</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded overflow-hidden">
                <div className="h-full bg-[#0F2942]" style={{ width: `${(machineTasks / mtl.length) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Validation Summary */}
        <div className="bg-white border border-slate-200 rounded-md p-5 space-y-3">
          <h3 className="text-sm font-bold text-[#0F2942]">Input Validation Summary</h3>
          <div className="grid grid-cols-3 gap-3 text-center text-xs">
            <div className="p-3 rounded bg-blue-50 border border-blue-200">
              <div className="text-lg font-bold text-[#0F2942]">
                {validations.filter((v) => v.currentStatus === 'Valid').length}
              </div>
              <div className="text-slate-600">Valid</div>
            </div>
            <div className="p-3 rounded bg-amber-50 border border-amber-200">
              <div className="text-lg font-bold text-amber-900">
                {validations.filter((v) => v.currentStatus === 'Needs Review').length}
              </div>
              <div className="text-amber-800">Needs Review</div>
            </div>
            <div className="p-3 rounded bg-red-50 border border-red-200">
              <div className="text-lg font-bold text-red-900">
                {validations.filter((v) => v.currentStatus === 'Missing Input').length}
              </div>
              <div className="text-red-800">Missing Input</div>
            </div>
          </div>
        </div>
      </div>

      {/* Empty State for Live Production KPIs */}
      <EmptyState
        title="Live Production OEE, Downtime & Confirmed Defect Rates — Awaiting Validated Data"
        description="Per platform integrity rules, operational KPIs and cost savings are not fabricated. Connect shop-floor PLC/vision streams and calibrated metrology logs to populate live charts."
      />
    </div>
  );
};
