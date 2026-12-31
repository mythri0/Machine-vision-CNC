import React, { useState } from 'react';
import { platformService } from '../services/platformService';
import { InfoTooltip, PageHeader, StatusBadge } from '../components/ui/Common';

export const MachineDefectList: React.FC = () => {
  const records = platformService.getMDLRecords();
  const [levelFilter, setLevelFilter] = useState('All');
  const [stateFilter, setStateFilter] = useState('All');

  const filtered = records.filter((r) => {
    const matchesLevel = levelFilter === 'All' || r.originLevel === levelFilter;
    const matchesState = stateFilter === 'All' || r.classificationState === stateFilter;
    return matchesLevel && matchesState;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Machine Defect List (MDL)"
        subtitle="Four-level defect taxonomy (Machine, Operator, Process, Product) distinguishing potential failure modes from video-observed anomalies, measured results, and confirmed nonconformities."
        badge="MDL Blueprint"
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-3 bg-white p-4 border border-slate-200 rounded-md">
        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
          className="px-3 py-2 text-xs border border-slate-300 rounded bg-white"
        >
          <option value="All">Origin Level: All (4 Levels)</option>
          <option value="Machine Level">1. Machine Level</option>
          <option value="Operator Level">2. Operator Level</option>
          <option value="Process Level">3. Process Level</option>
          <option value="Product Level">4. Product Level</option>
        </select>

        <select
          value={stateFilter}
          onChange={(e) => setStateFilter(e.target.value)}
          className="px-3 py-2 text-xs border border-slate-300 rounded bg-white"
        >
          <option value="All">Classification State: All</option>
          <option value="Potential Defect / Failure Mode">Potential Defect / Failure Mode</option>
          <option value="Video-Observed Anomaly">Video-Observed Anomaly</option>
          <option value="Measured Result">Measured Result</option>
          <option value="Confirmed Nonconformity">Confirmed Nonconformity</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-3 px-4 font-semibold">Defect ID</th>
                <th className="py-3 px-4 font-semibold">Defect Name &amp; Cause</th>
                <th className="py-3 px-4 font-semibold">Origin Level</th>
                <th className="py-3 px-4 font-semibold">
                  Classification State
                  <InfoTooltip text="A potential defect is never automatically marked as observed or confirmed without validated evidence." />
                </th>
                <th className="py-3 px-4 font-semibold">Origin → Detection Stage</th>
                <th className="py-3 px-4 font-semibold">Detection Method</th>
                <th className="py-3 px-4 font-semibold">Evidence &amp; Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-semibold text-[#1E4E8C]">
                    {r.defectId}
                    <div className="text-[11px] font-sans text-slate-500 font-normal">{r.machineType}</div>
                  </td>
                  <td className="py-3 px-4 max-w-xs">
                    <div className="font-bold text-[#0F2942]">{r.defectName}</div>
                    <div className="text-[11px] text-slate-600 mt-0.5">{r.possibleCause}</div>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-800">{r.originLevel}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-300 text-slate-800 font-medium text-[11px]">
                      {r.classificationState}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    <div>Origin: <span className="font-medium">{r.originStage}</span></div>
                    <div>Detected: <span className="font-medium">{r.detectionStage}</span></div>
                  </td>
                  <td className="py-3 px-4 text-slate-600">{r.detectionMethod}</td>
                  <td className="py-3 px-4 space-y-1">
                    <div className="text-[11px] text-slate-600">{r.evidenceReference}</div>
                    <StatusBadge status={r.validationStatus} />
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
