import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { platformService } from '../services/platformService';
import { PageHeader, StatusBadge } from '../components/ui/Common';

export const JobOperationAnalysis: React.FC = () => {
  const jobs = platformService.getJobs();
  const [selectedJobId, setSelectedJobId] = useState(jobs[0].id);
  const job = jobs.find((j) => j.id === selectedJobId) || jobs[0];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Job & Operation Analysis"
        subtitle="Traceable hierarchy: Machine → Job → Operation → Task → Expected Output."
        badge="Illustrative Blueprint"
      />

      {/* Job Selector */}
      <div className="flex flex-wrap gap-3">
        {jobs.map((j) => (
          <button
            key={j.id}
            onClick={() => setSelectedJobId(j.id)}
            className={`px-4 py-2.5 rounded-md border text-xs font-medium transition-colors text-left ${
              j.id === job.id
                ? 'bg-[#0F2942] text-white border-[#0F2942]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#2563EB]'
            }`}
          >
            <div className="font-mono text-[11px] opacity-75">{j.id}</div>
            <div className="font-bold">{j.title}</div>
          </button>
        ))}
      </div>

      {/* Job Summary Card */}
      <div className="bg-white border border-slate-200 rounded-md p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-mono text-slate-500">{job.id} • {job.machineName}</span>
            <h2 className="text-lg font-bold text-[#0F2942]">{job.title}</h2>
          </div>
          <StatusBadge status={job.status} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3 bg-slate-50 rounded border border-slate-200">
            <div className="font-semibold text-[#0F2942]">Job Objective</div>
            <p className="text-slate-600 mt-1">{job.objective}</p>
          </div>
          <div className="p-3 bg-slate-50 rounded border border-slate-200">
            <div className="font-semibold text-[#0F2942]">Workpiece</div>
            <p className="text-slate-600 mt-1">{job.workpiece}</p>
          </div>
          <div className="p-3 bg-slate-50 rounded border border-slate-200">
            <div className="font-semibold text-[#0F2942]">Setup Requirements</div>
            <p className="text-slate-600 mt-1">{job.setupRequirements}</p>
          </div>
        </div>
      </div>

      {/* Interactive Operation Sequence Diagram */}
      <div className="bg-white border border-slate-200 rounded-md p-5">
        <h3 className="text-sm font-bold text-[#0F2942] mb-4">Operation Sequence Flow</h3>
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 overflow-x-auto pb-2">
          {job.operations.map((op, idx) => (
            <React.Fragment key={op.id}>
              <div className="flex-1 min-w-[220px] p-3.5 rounded border border-slate-200 bg-slate-50">
                <div className="text-[11px] font-mono text-[#2563EB] font-bold">
                  {op.id} (Seq {op.sequence})
                </div>
                <div className="text-xs font-bold text-[#0F2942] mt-0.5">{op.name}</div>
                <p className="text-[11px] text-slate-600 mt-1">{op.expectedOutput}</p>
              </div>
              {idx < job.operations.length - 1 && (
                <ArrowRight className="w-5 h-5 text-slate-400 shrink-0 self-center rotate-90 md:rotate-0" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Detailed Operation Table */}
      <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <h3 className="text-sm font-bold text-[#0F2942]">Detailed Operation Register</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-2.5 px-4 font-semibold">Op ID</th>
                <th className="py-2.5 px-4 font-semibold">Operation</th>
                <th className="py-2.5 px-4 font-semibold">Machine Involvement</th>
                <th className="py-2.5 px-4 font-semibold">Operator Involvement</th>
                <th className="py-2.5 px-4 font-semibold">Input → Expected Output</th>
                <th className="py-2.5 px-4 font-semibold">Inspection Requirement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {job.operations.map((op) => (
                <tr key={op.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-semibold text-[#1E4E8C]">{op.id}</td>
                  <td className="py-3 px-4 font-medium text-[#0F2942]">
                    {op.name}
                    <div className="text-[11px] text-slate-500 font-normal mt-0.5">{op.objective}</div>
                  </td>
                  <td className="py-3 px-4 text-slate-700">{op.machineInvolvement}</td>
                  <td className="py-3 px-4 text-slate-700">{op.operatorInvolvement}</td>
                  <td className="py-3 px-4 text-slate-700">
                    <span className="text-slate-500">{op.input}</span> →{' '}
                    <span className="font-medium text-[#0F2942]">{op.expectedOutput}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-700">{op.inspectionRequirement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
