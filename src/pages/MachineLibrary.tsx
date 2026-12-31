import React, { useState } from 'react';
import { Award, CheckCircle, Cpu, Search } from 'lucide-react';
import { platformService } from '../services/platformService';
import type { MachineProfile } from '../types/cnc';
import { PageHeader, StatusBadge } from '../components/ui/Common';

export const MachineLibrary: React.FC = () => {
  const machines = platformService.getMachines();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedMachine, setSelectedMachine] = useState<MachineProfile>(machines[0]);

  const categories = ['All', ...Array.from(new Set(machines.map((m) => m.category)))];

  const filtered = machines.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.purpose.toLowerCase().includes(search.toLowerCase()) ||
      m.code.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'All' || m.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="CNC Machine Library"
        subtitle="Complete engineering profiles for all ten primary CNC machine types, including the specialist CNC Gear Cutting analysis and EDM subtypes (Wire-Cut & Sinker/Ram)."
        badge="10 Machine Types"
      />

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 bg-white p-4 border border-slate-200 rounded-md">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search machines by name, code, or purpose..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded focus:outline-none focus:border-[#2563EB]"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 text-xs border border-slate-300 rounded bg-white focus:outline-none focus:border-[#2563EB]"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              Category: {c}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Machine List */}
        <div className="lg:col-span-4 space-y-2">
          {filtered.map((m) => {
            const isSelected = m.id === selectedMachine.id;
            return (
              <button
                key={m.id}
                onClick={() => setSelectedMachine(m)}
                className={`w-full text-left p-3.5 rounded-md border transition-colors ${
                  isSelected
                    ? 'bg-[#0F2942] text-white border-[#0F2942]'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-[#2563EB]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-mono ${isSelected ? 'text-blue-200' : 'text-slate-500'}`}>
                    {m.code}
                  </span>
                  {m.isSpecialistGearStudy && (
                    <span className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-200 border border-indigo-400/30">
                      <Award className="w-3 h-3" /> Specialist
                    </span>
                  )}
                </div>
                <div className="text-sm font-bold mt-0.5">{m.name}</div>
                <div className={`text-xs mt-0.5 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                  {m.category}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Machine Engineering Profile */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-md p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-[#2563EB]" />
                <span className="text-xs font-mono text-slate-500">{selectedMachine.code}</span>
                <StatusBadge status={selectedMachine.analysisCoverageStatus} />
              </div>
              <h2 className="text-xl font-bold text-[#0F2942] mt-1">{selectedMachine.name}</h2>
              <p className="text-xs text-slate-600 mt-1">{selectedMachine.purpose}</p>
            </div>
          </div>

          {/* Technical Distinction & Subtypes */}
          <div className="p-3.5 rounded bg-blue-50/60 border border-blue-200 text-xs">
            <span className="font-bold text-[#0F2942]">Technical Distinction: </span>
            <span className="text-slate-700">{selectedMachine.technicalDistinction}</span>
            {selectedMachine.subtypes && (
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="font-semibold text-[#1E4E8C]">Subtypes:</span>
                {selectedMachine.subtypes.map((st) => (
                  <span key={st} className="px-2 py-0.5 bg-white border border-blue-200 rounded text-[#0F2942] font-medium">
                    {st}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Specialist Gear Study Section */}
          {selectedMachine.isSpecialistGearStudy && selectedMachine.gearStudyDetails && (
            <div className="p-4 rounded bg-indigo-50/70 border border-indigo-200 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-indigo-950">
                <Award className="w-4 h-4 text-indigo-700" />
                <span>{selectedMachine.gearStudyDetails.studyTitle}</span>
              </div>
              <p className="text-xs text-indigo-900">{selectedMachine.gearStudyDetails.kinematicNotes}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div>
                  <div className="font-semibold text-indigo-950 mb-1">Focus Areas:</div>
                  <ul className="list-disc list-inside text-indigo-900 space-y-0.5">
                    {selectedMachine.gearStudyDetails.focusAreas.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="font-semibold text-indigo-950 mb-1">Tooth Geometry Checks:</div>
                  <ul className="list-disc list-inside text-indigo-900 space-y-0.5">
                    {selectedMachine.gearStudyDetails.toothGeometryChecks.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Profile Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
            <div>
              <h3 className="font-bold text-[#0F2942] uppercase tracking-wider mb-2">Main Components</h3>
              <ul className="space-y-1 text-slate-700">
                {selectedMachine.mainComponents.map((c) => (
                  <li key={c} className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-[#0F2942] uppercase tracking-wider mb-2">Typical Applications</h3>
              <ul className="list-disc list-inside space-y-1 text-slate-700">
                {selectedMachine.typicalApplications.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <div className="mt-3 p-2.5 bg-slate-50 border border-slate-200 rounded">
                <span className="font-semibold text-[#0F2942]">Typical Job Example: </span>
                <span className="text-slate-600">{selectedMachine.typicalJobExample}</span>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-[#0F2942] uppercase tracking-wider mb-2">Operation Stages</h3>
              <ol className="list-decimal list-inside space-y-1 text-slate-700">
                {selectedMachine.operationStages.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="font-bold text-[#0F2942] uppercase tracking-wider mb-2">Operator Responsibilities</h3>
              <ul className="list-disc list-inside space-y-1 text-slate-700">
                {selectedMachine.operatorResponsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-[#0F2942] uppercase tracking-wider mb-2">Machine-Vision Opportunities</h3>
              <ul className="list-disc list-inside space-y-1 text-slate-700">
                {selectedMachine.visionOpportunities.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-[#0F2942] uppercase tracking-wider mb-2">Required Inputs &amp; Validation</h3>
              <div className="space-y-2">
                <div>
                  <span className="font-semibold text-slate-800">Inputs: </span>
                  <span className="text-slate-600">{selectedMachine.requiredInputs.join('; ')}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-800">Checks: </span>
                  <span className="text-slate-600">{selectedMachine.validationChecks.join('; ')}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-800">Materials &amp; Tooling: </span>
                  <span className="text-slate-600">{selectedMachine.materialsAndToolingSummary}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
