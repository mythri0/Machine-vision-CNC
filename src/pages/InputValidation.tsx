import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { platformService } from '../services/platformService';
import { PageHeader, StatusBadge } from '../components/ui/Common';

export const InputValidation: React.FC = () => {
  const items = platformService.getValidationItems();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Input Requirements & Validation Centre"
        subtitle="Ten dedicated validators governing machine, job, process, video, camera, operator, material, tooling, product, and evidence inputs."
        badge="10 Validators"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((v) => (
          <div key={v.id} className="bg-white border border-slate-200 rounded-md p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-mono text-slate-500">{v.id} • {v.category}</span>
                <h3 className="text-sm font-bold text-[#0F2942]">{v.validatorName}</h3>
              </div>
              <StatusBadge status={v.currentStatus} />
            </div>

            <div className="text-xs space-y-1.5">
              <div>
                <span className="font-semibold text-slate-700">Required Fields: </span>
                <span className="text-slate-600">{v.requiredFields.join(', ')}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-700">Rules: </span>
                <span className="text-slate-600">{v.validationRules.join('; ')}</span>
              </div>
              {v.missingFields.length > 0 && (
                <div className="text-red-700">
                  <span className="font-semibold">Missing: </span>
                  {v.missingFields.join(', ')}
                </div>
              )}
              <div className="p-2.5 rounded bg-slate-50 border border-slate-200 text-slate-700">
                <div><span className="font-semibold">Status Note:</span> {v.errorExplanation}</div>
                <div className="mt-1"><span className="font-semibold">Action:</span> {v.recommendedCorrection}</div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Can Analysis Proceed?</span>
              {v.canProceed ? (
                <span className="inline-flex items-center gap-1 font-semibold text-blue-700">
                  <CheckCircle2 className="w-4 h-4" /> Yes
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                  <XCircle className="w-4 h-4" /> Blocked until resolved
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
