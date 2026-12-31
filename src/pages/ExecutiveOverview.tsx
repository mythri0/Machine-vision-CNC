import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Cpu, Database, Eye, Layers, ShieldAlert } from 'lucide-react';
import { platformService } from '../services/platformService';
import type { NavPageId } from '../types/cnc';
import { PageHeader, StatusBadge } from '../components/ui/Common';

export const ExecutiveOverview: React.FC<{ onNavigate: (page: NavPageId) => void }> = ({
  onNavigate,
}) => {
  const machines = platformService.getMachines();
  const mtl = platformService.getMTLRecords();
  const mdl = platformService.getMDLRecords();
  const agents = platformService.getAgentChain();
  const validations = platformService.getValidationItems();
  const kg = platformService.getKnowledgeGraph();

  const validCount = validations.filter((v) => v.currentStatus === 'Valid').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Executive Overview"
        subtitle="Enterprise blueprint for CNC machine identification, job & process mapping, human-machine task separation, defect intelligence, and agentic machine-vision validation."
        badge="Illustrative Blueprint"
      />

      {/* First-Time Visitor Guide */}
      <div className="bg-white border border-slate-200 rounded-md p-5 shadow-xs">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded bg-[#0F2942] text-white shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h2 className="text-base font-bold text-[#0F2942]">
              How to Understand This Platform (First-Time Visitor Guide)
            </h2>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              This platform is designed for engineers, managers, analysts, and first-time visitors. It tells one connected story:
              <span className="font-semibold text-[#0F2942]">
                {' '}We identify the CNC machine → understand the manufacturing job → map the process → separate machine and human tasks → catalog materials &amp; tooling → classify potential and observed defects → validate machine-vision evidence → connect everything in a knowledge graph → coordinate 10 specialized AI agents.
              </span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mt-4">
              {[
                { step: '1. Machine & Job', desc: '10 CNC machine types + Job → Operation → Task hierarchy.', page: 'machines' as NavPageId },
                { step: '2. MTL & MDL', desc: 'Machine Task List (who does what) & Machine Defect List (4 levels).', page: 'mtl' as NavPageId },
                { step: '3. Vision & Validation', desc: 'Video checks with strict rules against uncalibrated claims.', page: 'machine-vision' as NavPageId },
                { step: '4. Agents & Graph', desc: '10-Agentic Chain & structured Knowledge Graph.', page: 'agentic-chain' as NavPageId },
              ].map((item) => (
                <button
                  key={item.step}
                  onClick={() => onNavigate(item.page)}
                  className="text-left p-3 rounded border border-slate-200 bg-slate-50 hover:border-[#2563EB] hover:bg-blue-50/40 transition-colors group"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-[#1E4E8C]">
                    <span>{item.step}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Key Blueprint Metrics (No Fabricated Operational KPIs) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-md p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <span>CNC Machine Categories</span>
            <Cpu className="w-4 h-4 text-[#2563EB]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0F2942]">{machines.length} Types</div>
          <p className="text-xs text-slate-500 mt-1">Includes Specialist Gear Study &amp; 2 EDM Subtypes</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-md p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <span>Proposed MTL Task Records</span>
            <Layers className="w-4 h-4 text-[#2563EB]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0F2942]">{mtl.length} Illustrative</div>
          <p className="text-xs text-slate-500 mt-1">Separates Machine vs. Operator responsibilities</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-md p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <span>Potential MDL Defect Records</span>
            <ShieldAlert className="w-4 h-4 text-[#2563EB]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0F2942]">{mdl.length} Classified</div>
          <p className="text-xs text-slate-500 mt-1">4-level taxonomy (Machine, Operator, Process, Product)</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-md p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <span>Agentic Chain Status</span>
            <CheckCircle2 className="w-4 h-4 text-[#1E4E8C]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0F2942]">{agents.length} Agents</div>
          <p className="text-xs text-slate-500 mt-1">Architecture Blueprint (Awaiting Backend Inference)</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-md p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <span>Knowledge Graph Coverage</span>
            <Database className="w-4 h-4 text-[#1E4E8C]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0F2942]">
            {kg.nodes.length} Nodes / {kg.edges.length} Edges
          </div>
          <p className="text-xs text-slate-500 mt-1">Structured entity-relationship model</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-md p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <span>Input Validation Summary</span>
            <Eye className="w-4 h-4 text-[#2563EB]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0F2942]">
            {validCount} / {validations.length} Valid
          </div>
          <p className="text-xs text-slate-500 mt-1">Remaining items: Needs Review or Missing Input</p>
        </div>
      </div>

      {/* Analysis Coverage by Machine & Latest Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-md p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-[#0F2942]">Analysis Coverage by CNC Machine</h3>
            <button
              onClick={() => onNavigate('machines')}
              className="text-xs font-medium text-[#2563EB] hover:underline"
            >
              Open Machine Library →
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-3 font-semibold">Code</th>
                  <th className="py-2 pr-3 font-semibold">Machine Type</th>
                  <th className="py-2 pr-3 font-semibold">Category</th>
                  <th className="py-2 font-semibold">Coverage Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {machines.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50">
                    <td className="py-2 pr-3 font-mono text-slate-600">{m.code}</td>
                    <td className="py-2 pr-3 font-medium text-[#0F2942]">{m.name}</td>
                    <td className="py-2 pr-3 text-slate-600">{m.category}</td>
                    <td className="py-2">
                      <StatusBadge status={m.analysisCoverageStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-md p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#0F2942] mb-3">Latest Analysis Activity</h3>
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded bg-slate-50 border border-slate-200">
                <div className="font-semibold text-[#0F2942]">CNC Gear Cutting Specialist Study</div>
                <p className="text-slate-600 mt-0.5">
                  Kinematic synchronization &amp; tooth exit burr traceability integrated into Machine Library.
                </p>
                <div className="text-[11px] text-slate-400 mt-1">Status: Specialist Study</div>
              </div>
              <div className="p-3 rounded bg-slate-50 border border-slate-200">
                <div className="font-semibold text-[#0F2942]">VID-001 Lathe Clip (Illustrative)</div>
                <p className="text-slate-600 mt-0.5">
                  4 timestamped observations logged. Swarf entanglement flagged for human review.
                </p>
                <div className="text-[11px] text-slate-400 mt-1">Status: Needs Review</div>
              </div>
              <div className="p-3 rounded bg-slate-50 border border-slate-200">
                <div className="font-semibold text-[#0F2942]">Live Shop-Floor Telemetry</div>
                <p className="text-slate-600 mt-0.5">
                  Not yet populated — awaiting validated backend &amp; PLC/camera stream integration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
