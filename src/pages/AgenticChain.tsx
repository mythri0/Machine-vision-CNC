import React, { useState } from 'react';
import { ArrowRight, Bot, CheckCircle2, Info } from 'lucide-react';
import { platformService } from '../services/platformService';
import type { AgentNode } from '../types/cnc';
import { PageHeader, StatusBadge } from '../components/ui/Common';

export const AgenticChain: React.FC = () => {
  const agents = platformService.getAgentChain();
  const [selectedAgent, setSelectedAgent] = useState<AgentNode>(agents[0]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ten-Agentic Chain Architecture"
        subtitle="Connected 10-agent manufacturing intelligence pipeline. Click any agent node to inspect its inputs, outputs, dependencies, and validation checkpoint."
        badge="Architecture Prototype"
      />

      <div className="p-4 rounded-md bg-blue-50/70 border border-blue-200 flex items-start gap-3 text-xs text-slate-700">
        <Info className="w-5 h-5 text-[#1E4E8C] shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-[#0F2942]">Prototype Notice: </span>
          This page demonstrates the 10-agent orchestration architecture and data contracts. Live AI inference is not executing in the frontend; backend LLM/vision services will plug into these agent interfaces.
        </div>
      </div>

      {/* Connected 10-Node Grid */}
      <div className="bg-white border border-slate-200 rounded-md p-5">
        <h3 className="text-sm font-bold text-[#0F2942] mb-4">Agent Pipeline (1 → 10)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {agents.map((ag) => {
            const isSelected = ag.id === selectedAgent.id;
            return (
              <button
                key={ag.id}
                onClick={() => setSelectedAgent(ag)}
                className={`text-left p-3.5 rounded-md border transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#0F2942] text-white border-[#0F2942] shadow-sm'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-[#2563EB]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-mono font-bold ${isSelected ? 'text-blue-200' : 'text-[#2563EB]'}`}>
                      AGENT {ag.number}
                    </span>
                    <Bot className={`w-4 h-4 ${isSelected ? 'text-blue-200' : 'text-slate-400'}`} />
                  </div>
                  <div className="text-xs font-bold mt-1 leading-snug">{ag.name}</div>
                </div>
                <div className="mt-3 pt-2 border-t border-current/10 flex items-center justify-between text-[10px]">
                  <span className={isSelected ? 'text-slate-300' : 'text-slate-500'}>
                    Deps: {ag.dependencies.length ? ag.dependencies.join(',') : 'None'}
                  </span>
                  <ArrowRight className="w-3 h-3 opacity-60" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Agent Inspector */}
      <div className="bg-white border border-slate-200 rounded-md p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
          <div>
            <span className="text-xs font-mono text-[#2563EB] font-bold">
              {selectedAgent.id} • Agent {selectedAgent.number} of 10
            </span>
            <h3 className="text-lg font-bold text-[#0F2942]">{selectedAgent.name}</h3>
          </div>
          <StatusBadge status={selectedAgent.status} />
        </div>

        <p className="text-xs text-slate-700">{selectedAgent.role} {selectedAgent.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded bg-slate-50 border border-slate-200">
            <div className="font-bold text-[#0F2942] mb-1.5">Inputs</div>
            <ul className="list-disc list-inside text-slate-700 space-y-1">
              {selectedAgent.inputs.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>

          <div className="p-3.5 rounded bg-slate-50 border border-slate-200">
            <div className="font-bold text-[#0F2942] mb-1.5">Outputs</div>
            <ul className="list-disc list-inside text-slate-700 space-y-1">
              {selectedAgent.outputs.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>

          <div className="p-3.5 rounded bg-blue-50/60 border border-blue-200">
            <div className="font-bold text-[#0F2942] mb-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
              <span>Validation Checkpoint</span>
            </div>
            <p className="text-slate-700">{selectedAgent.checkpoint}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
