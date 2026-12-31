import React from 'react';
import { ShieldAlert, UserCheck } from 'lucide-react';
import { platformService } from '../services/platformService';
import { PageHeader } from '../components/ui/Common';

export const HumanResponsibility: React.FC = () => {
  const records = platformService.getHumanResponsibilities();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Human Responsibility Matrix"
        subtitle="Separates human operator activities, required machine states, and safety interlocks from automated CNC machine cycles."
        badge="Safety & Role Separation"
      />

      <div className="p-4 rounded-md bg-blue-50/70 border border-blue-200 flex items-start gap-3 text-xs text-slate-700">
        <UserCheck className="w-5 h-5 text-[#1E4E8C] shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-[#0F2942]">Core Principle: </span>
          Operators are never assumed responsible for automated machine-level events (such as spindle servo faults or tool-tip thermal wear during an enclosed cycle). Human tasks are explicitly bound to safe machine states.
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-3 px-4 font-semibold">Activity ID</th>
                <th className="py-3 px-4 font-semibold">Activity</th>
                <th className="py-3 px-4 font-semibold">Responsible Role</th>
                <th className="py-3 px-4 font-semibold">Machine State</th>
                <th className="py-3 px-4 font-semibold">Input Required</th>
                <th className="py-3 px-4 font-semibold">Expected Output</th>
                <th className="py-3 px-4 font-semibold">Safety Considerations</th>
                <th className="py-3 px-4 font-semibold">Related Task / Stage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-semibold text-[#1E4E8C]">{r.activityId}</td>
                  <td className="py-3 px-4 font-medium text-[#0F2942]">{r.activity}</td>
                  <td className="py-3 px-4 text-slate-700">{r.responsibleRole}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 font-medium">
                      {r.machineState}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-600">{r.inputRequired}</td>
                  <td className="py-3 px-4 text-slate-700">{r.expectedOutput}</td>
                  <td className="py-3 px-4 text-amber-900 bg-amber-50/40">
                    <div className="flex items-start gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span>{r.safetyConsiderations}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    <div className="font-mono text-[11px] text-[#2563EB]">{r.relatedMachineTaskId}</div>
                    <div>{r.relatedProcessStage}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
