import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { platformService } from '../services/platformService';
import { InfoTooltip, PageHeader, StatusBadge } from '../components/ui/Common';

export const MachineTaskList: React.FC = () => {
  const records = platformService.getMTLRecords();
  const [search, setSearch] = useState('');
  const [machineFilter, setMachineFilter] = useState('All');
  const [entityFilter, setEntityFilter] = useState('All');

  const machines = ['All', ...Array.from(new Set(records.map((r) => r.machineType)))];

  const filtered = records.filter((r) => {
    const matchesSearch =
      r.taskName.toLowerCase().includes(search.toLowerCase()) ||
      r.taskId.toLowerCase().includes(search.toLowerCase()) ||
      r.processStage.toLowerCase().includes(search.toLowerCase());
    const matchesMachine = machineFilter === 'All' || r.machineType === machineFilter;
    const matchesEntity = entityFilter === 'All' || r.responsibleEntity === entityFilter;
    return matchesSearch && matchesMachine && matchesEntity;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Machine Task List (MTL)"
        subtitle="Structured operational task breakdown distinguishing machine-executed cycles from human operator tasks."
        badge="MTL Blueprint"
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 bg-white p-4 border border-slate-200 rounded-md">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Task ID, name, or process stage..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded focus:outline-none focus:border-[#2563EB]"
          />
        </div>
        <select
          value={machineFilter}
          onChange={(e) => setMachineFilter(e.target.value)}
          className="px-3 py-2 text-xs border border-slate-300 rounded bg-white"
        >
          {machines.map((m) => (
            <option key={m} value={m}>Machine: {m}</option>
          ))}
        </select>
        <select
          value={entityFilter}
          onChange={(e) => setEntityFilter(e.target.value)}
          className="px-3 py-2 text-xs border border-slate-300 rounded bg-white"
        >
          <option value="All">Entity: All</option>
          <option value="Machine">Entity: Machine</option>
          <option value="Operator">Entity: Operator</option>
          <option value="Both">Entity: Both</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-3 px-4 font-semibold">Task ID</th>
                <th className="py-3 px-4 font-semibold">Machine &amp; Job</th>
                <th className="py-3 px-4 font-semibold">Stage / Seq</th>
                <th className="py-3 px-4 font-semibold">Task Name &amp; Description</th>
                <th className="py-3 px-4 font-semibold">
                  Entity
                  <InfoTooltip text="Distinguishes automated CNC machine execution from human operator tasks." />
                </th>
                <th className="py-3 px-4 font-semibold">Inputs → Expected Output</th>
                <th className="py-3 px-4 font-semibold">Tooling &amp; Material</th>
                <th className="py-3 px-4 font-semibold">Evidence / Review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-semibold text-[#1E4E8C]">{r.taskId}</td>
                  <td className="py-3 px-4">
                    <div className="font-medium text-[#0F2942]">{r.machineType}</div>
                    <div className="text-[11px] font-mono text-slate-500">{r.jobId}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-slate-800">{r.processStage}</div>
                    <div className="text-[11px] text-slate-500">Seq #{r.taskSequence}</div>
                  </td>
                  <td className="py-3 px-4 max-w-xs">
                    <div className="font-bold text-[#0F2942]">{r.taskName}</div>
                    <div className="text-[11px] text-slate-600 mt-0.5">{r.taskDescription}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${
                        r.responsibleEntity === 'Machine'
                          ? 'bg-indigo-50 text-indigo-800 border-indigo-200'
                          : 'bg-sky-50 text-sky-800 border-sky-200'
                      }`}
                    >
                      {r.responsibleEntity}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    <span className="text-slate-500">{r.requiredInputs}</span> →{' '}
                    <span className="font-medium text-[#0F2942]">{r.expectedOutput}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    <div>{r.relatedTooling}</div>
                    <div className="text-[11px] font-mono">{r.relatedMaterial}</div>
                  </td>
                  <td className="py-3 px-4 space-y-1">
                    <div><StatusBadge status={r.evidenceStatus} /></div>
                    <div><StatusBadge status={r.reviewStatus} /></div>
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
