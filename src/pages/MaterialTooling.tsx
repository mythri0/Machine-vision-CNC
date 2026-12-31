import React from 'react';
import { platformService } from '../services/platformService';
import { PageHeader, StatusBadge } from '../components/ui/Common';

export const MaterialTooling: React.FC = () => {
  const materials = platformService.getMaterials();
  const tooling = platformService.getTooling();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Material & Tooling Register"
        subtitle="Structured engineering registers for raw workpiece materials, cutting tools, fixtures, consumables, and condition evidence."
        badge="Illustrative Blueprint"
      />

      {/* Material Register */}
      <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <h3 className="text-sm font-bold text-[#0F2942]">Material Register</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-2.5 px-4 font-semibold">Material ID</th>
                <th className="py-2.5 px-4 font-semibold">Material Type</th>
                <th className="py-2.5 px-4 font-semibold">Workpiece Description</th>
                <th className="py-2.5 px-4 font-semibold">Dimensions</th>
                <th className="py-2.5 px-4 font-semibold">Specification</th>
                <th className="py-2.5 px-4 font-semibold">Job Association</th>
                <th className="py-2.5 px-4 font-semibold">Validation Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {materials.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-semibold text-[#1E4E8C]">{m.materialId}</td>
                  <td className="py-3 px-4 font-medium text-[#0F2942]">{m.materialType}</td>
                  <td className="py-3 px-4 text-slate-700">{m.workpieceDescription}</td>
                  <td className="py-3 px-4 font-mono text-slate-600">{m.dimensions}</td>
                  <td className="py-3 px-4 text-slate-700">{m.specification}</td>
                  <td className="py-3 px-4 font-mono text-slate-600">{m.jobAssociation}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={m.validationStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tooling Register */}
      <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <h3 className="text-sm font-bold text-[#0F2942]">Tooling &amp; Fixture Register</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-2.5 px-4 font-semibold">Tool ID</th>
                <th className="py-2.5 px-4 font-semibold">Tool Type</th>
                <th className="py-2.5 px-4 font-semibold">Description</th>
                <th className="py-2.5 px-4 font-semibold">Machine &amp; Operation</th>
                <th className="py-2.5 px-4 font-semibold">Fixture</th>
                <th className="py-2.5 px-4 font-semibold">Cutting Fluid / Consumable</th>
                <th className="py-2.5 px-4 font-semibold">Condition Evidence</th>
                <th className="py-2.5 px-4 font-semibold">Validation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tooling.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-semibold text-[#1E4E8C]">{t.toolId}</td>
                  <td className="py-3 px-4 font-medium text-[#0F2942]">{t.toolType}</td>
                  <td className="py-3 px-4 text-slate-700">{t.toolDescription}</td>
                  <td className="py-3 px-4 text-slate-700">
                    <div className="font-medium">{t.machineAssociation}</div>
                    <div className="text-[11px] text-slate-500">{t.operationAssociation}</div>
                  </td>
                  <td className="py-3 px-4 text-slate-700">{t.fixture}</td>
                  <td className="py-3 px-4 text-slate-600">{t.consumable}</td>
                  <td className="py-3 px-4 text-slate-600">{t.toolConditionEvidence}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={t.validationStatus} />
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
