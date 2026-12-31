import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, GitCommit } from 'lucide-react';
import { platformService } from '../services/platformService';
import type { ProcessStage } from '../types/cnc';
import { PageHeader, StatusBadge } from '../components/ui/Common';

export const ProcessFlow: React.FC = () => {
  const [stages, setStages] = useState<ProcessStage[]>(platformService.getProcessStages());
  const [selectedStage, setSelectedStage] = useState<ProcessStage>(stages[0]);

  const toggleValidation = (id: string) => {
    setStages((prev) =>
      prev.map((s) => (s.id === id ? { ...s, validated: !s.validated } : s))
    );
    if (selectedStage.id === id) {
      setSelectedStage((prev) => ({ ...prev, validated: !prev.validated }));
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Process Flow"
        subtitle="Interactive shop-floor process map for CNC Lathe (JOB-2026-001). Click any stage to inspect dependencies, decision points, and delay risks, or toggle validation."
        badge="Editable Blueprint"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Process Sequence List */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-md p-5 space-y-3">
          <h3 className="text-sm font-bold text-[#0F2942] mb-2">Process Stages (10-Step Sequence)</h3>
          <div className="space-y-2">
            {stages.map((stage) => {
              const isSelected = stage.id === selectedStage.id;
              return (
                <button
                  key={stage.id}
                  onClick={() => setSelectedStage(stage)}
                  className={`w-full text-left p-3 rounded border transition-colors flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-blue-50/70 border-[#2563EB]'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-[#0F2942] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {stage.sequence}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#0F2942] truncate">{stage.name}</div>
                      <div className="text-[11px] text-slate-500 truncate">
                        Entity: {stage.responsibleEntity}
                        {stage.decisionPoint ? ' • Decision Gate' : ''}
                      </div>
                    </div>
                  </div>
                  <StatusBadge status={stage.validated ? 'Valid' : 'Needs Review'} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Stage Inspector */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-md p-5 space-y-4 h-fit sticky top-20">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div>
              <span className="text-xs font-mono text-slate-500">{selectedStage.id}</span>
              <h3 className="text-base font-bold text-[#0F2942]">{selectedStage.name}</h3>
            </div>
            <StatusBadge status={selectedStage.validated ? 'Valid' : 'Needs Review'} />
          </div>

          <p className="text-xs text-slate-700 leading-relaxed">{selectedStage.description}</p>

          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded bg-slate-50 border border-slate-200">
              <div className="font-semibold text-[#0F2942] flex items-center gap-1.5">
                <GitCommit className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Dependencies</span>
              </div>
              <p className="text-slate-600 mt-1">
                {selectedStage.dependencies.length > 0
                  ? selectedStage.dependencies.join(', ')
                  : 'None (Initial Stage)'}
              </p>
            </div>

            {selectedStage.decisionPoint && (
              <div className="p-3 rounded bg-blue-50 border border-blue-200">
                <div className="font-semibold text-[#0F2942] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Decision Point</span>
                </div>
                <p className="text-slate-700 mt-1">{selectedStage.decisionPoint}</p>
              </div>
            )}

            {selectedStage.potentialDelayPoint && (
              <div className="p-3 rounded bg-amber-50 border border-amber-200">
                <div className="font-semibold text-amber-900 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-700" />
                  <span>Potential Delay Point</span>
                </div>
                <p className="text-amber-800 mt-1">{selectedStage.potentialDelayPoint}</p>
              </div>
            )}
          </div>

          <button
            onClick={() => toggleValidation(selectedStage.id)}
            className="w-full py-2 px-4 rounded bg-[#0F2942] hover:bg-[#1E4E8C] text-white text-xs font-semibold transition-colors"
          >
            {selectedStage.validated ? 'Mark Stage as Needs Review' : 'Validate Process Stage'}
          </button>
        </div>
      </div>
    </div>
  );
};
