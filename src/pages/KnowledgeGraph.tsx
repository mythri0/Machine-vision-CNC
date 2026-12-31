import React, { useState } from 'react';
import { Network, Search } from 'lucide-react';
import { platformService } from '../services/platformService';
import type { KGNode } from '../types/cnc';
import { PageHeader } from '../components/ui/Common';

export const KnowledgeGraph: React.FC = () => {
  const { nodes, edges } = platformService.getKnowledgeGraph();
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'all' | 'defect' | 'evidence'>('all');
  const [selectedNode, setSelectedNode] = useState<KGNode>(nodes[0]);

  const filteredNodes = nodes.filter((n) => {
    const matchesSearch =
      n.label.toLowerCase().includes(search.toLowerCase()) ||
      n.type.toLowerCase().includes(search.toLowerCase());
    if (viewMode === 'defect') {
      return matchesSearch && ['Machine', 'Defect', 'Observation', 'Task', 'Report'].includes(n.type);
    }
    if (viewMode === 'evidence') {
      return matchesSearch && ['Video', 'Observation', 'Evidence', 'Validation', 'Agent'].includes(n.type);
    }
    return matchesSearch;
  });

  const connectedEdges = edges.filter(
    (e) => e.source === selectedNode.id || e.target === selectedNode.id
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manufacturing Knowledge Graph"
        subtitle="Structured entity-relationship model connecting machines, operations, tasks, materials, tooling, defects, and visual evidence."
        badge="Graph Model Ready"
      />

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 bg-white p-4 border border-slate-200 rounded-md">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search entities by label or type..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded focus:outline-none focus:border-[#2563EB]"
          />
        </div>
        <div className="flex gap-2">
          {[
            { id: 'all', label: 'All Entities' },
            { id: 'defect', label: 'Defect View' },
            { id: 'evidence', label: 'Evidence Traceability' },
          ].map((v) => (
            <button
              key={v.id}
              onClick={() => setViewMode(v.id as 'all' | 'defect' | 'evidence')}
              className={`px-3 py-2 text-xs font-medium rounded border ${
                viewMode === v.id
                  ? 'bg-[#0F2942] text-white border-[#0F2942]'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Node Explorer */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-md p-5">
          <h3 className="text-sm font-bold text-[#0F2942] mb-3 flex items-center gap-2">
            <Network className="w-4 h-4 text-[#2563EB]" />
            <span>Graph Entities ({filteredNodes.length})</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filteredNodes.map((node) => {
              const isSelected = node.id === selectedNode.id;
              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`text-left p-3 rounded border transition-colors ${
                    isSelected
                      ? 'bg-[#0F2942] text-white border-[#0F2942]'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-[#2563EB]'
                  }`}
                >
                  <div className={`text-[10px] font-mono uppercase ${isSelected ? 'text-blue-200' : 'text-[#2563EB]'}`}>
                    {node.type}
                  </div>
                  <div className="text-xs font-bold mt-0.5">{node.label}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Entity Details & Relationships */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-md p-5 space-y-4 h-fit sticky top-20">
          <div className="pb-3 border-b border-slate-200">
            <span className="text-[11px] font-mono uppercase text-[#2563EB] font-bold">
              {selectedNode.type}
            </span>
            <h3 className="text-base font-bold text-[#0F2942] mt-0.5">{selectedNode.label}</h3>
            <p className="text-xs text-slate-600 mt-1">{selectedNode.summary}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-[#0F2942] uppercase tracking-wider mb-2">
              Connected Relationships ({connectedEdges.length})
            </h4>
            <div className="space-y-2 text-xs">
              {connectedEdges.map((edge) => {
                const src = nodes.find((n) => n.id === edge.source)?.label || edge.source;
                const tgt = nodes.find((n) => n.id === edge.target)?.label || edge.target;
                return (
                  <div key={edge.id} className="p-2.5 rounded bg-slate-50 border border-slate-200">
                    <span className="font-semibold text-[#0F2942]">{src}</span>{' '}
                    <span className="px-1.5 py-0.5 mx-1 rounded bg-blue-100 text-[#1E4E8C] font-mono text-[11px]">
                      {edge.relationship}
                    </span>{' '}
                    <span className="font-semibold text-[#0F2942]">{tgt}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
