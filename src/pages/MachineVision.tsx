import React, { useState } from 'react';
import { AlertTriangle, Camera, Clock, Eye, Upload } from 'lucide-react';
import { platformService } from '../services/platformService';
import type { DefectOriginLevel } from '../types/cnc';
import { PageHeader, StatusBadge } from '../components/ui/Common';

export const MachineVision: React.FC = () => {
  const videos = platformService.getVideoRecords();
  const [selectedVideo] = useState(videos[0]);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const levels: DefectOriginLevel[] = [
    'Machine Level',
    'Operator Level',
    'Process Level',
    'Product Level',
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Machine Vision Workspace"
        subtitle="Enclosure video inspection, visibility & lighting checks, timestamped event timeline, and four-level visual observation panels."
        badge="Illustrative Vision"
      />

      {/* Calibration Warning */}
      <div className="p-4 rounded-md bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Metrology &amp; Calibration Rule: </span>
          {selectedVideo.calibrationNote}
        </div>
      </div>

      {/* Video Upload & Metadata */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-md p-5 space-y-4">
          <h3 className="text-sm font-bold text-[#0F2942] flex items-center gap-2">
            <Upload className="w-4 h-4 text-[#2563EB]" />
            <span>Video Source &amp; Upload</span>
          </h3>
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-md p-6 bg-slate-50 hover:border-[#2563EB] cursor-pointer transition-colors">
            <Camera className="w-7 h-7 text-slate-400 mb-2" />
            <span className="text-xs font-semibold text-[#0F2942]">
              {uploadedFileName ? `Selected: ${uploadedFileName}` : 'Select CNC Enclosure Video (.mp4, .mov)'}
            </span>
            <span className="text-[11px] text-slate-500 mt-1">
              Prototype UI — local file selection only (no backend upload)
            </span>
            <input type="file" accept="video/*" onChange={handleFileChange} className="hidden" />
          </label>

          <div className="space-y-2 text-xs pt-2 border-t border-slate-200">
            <div className="flex justify-between">
              <span className="text-slate-500">Active Source:</span>
              <span className="font-semibold text-[#0F2942]">{selectedVideo.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Machine:</span>
              <span className="font-medium text-slate-800">{selectedVideo.machineName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Duration / FPS:</span>
              <span className="font-mono text-slate-800">{selectedVideo.duration} @ {selectedVideo.frameRate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Resolution:</span>
              <span className="font-mono text-slate-800">{selectedVideo.resolution}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Camera Position:</span>
              <span className="text-slate-800 text-right max-w-[200px]">{selectedVideo.cameraPosition}</span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-slate-500">Visibility / Lighting:</span>
              <div className="flex gap-1.5">
                <StatusBadge status={selectedVideo.visibilityCheck} />
                <StatusBadge status={selectedVideo.lightingCheck} />
              </div>
            </div>
          </div>
        </div>

        {/* Timestamped Event Timeline */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-md p-5 space-y-4">
          <h3 className="text-sm font-bold text-[#0F2942] flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#2563EB]" />
            <span>Timestamped Event Timeline &amp; Visual Evidence</span>
          </h3>
          <div className="space-y-2.5">
            {selectedVideo.observations.map((obs) => (
              <div key={obs.id} className="p-3 rounded border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#2563EB]">{obs.timestamp}</span>
                    <span className="text-xs font-bold text-[#0F2942]">{obs.eventTitle}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">{obs.description}</p>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Level: <span className="font-medium text-slate-700">{obs.level}</span> • Evidence:{' '}
                    <span className="font-mono">{obs.evidenceRef}</span>
                  </div>
                </div>
                <div className="flex sm:flex-col items-end gap-1.5 shrink-0">
                  <StatusBadge status={obs.confidenceLabel} />
                  <StatusBadge status={obs.humanReviewStatus} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Four Distinct Analysis Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {levels.map((lvl) => {
          const items = selectedVideo.observations.filter((o) => o.level === lvl);
          return (
            <div key={lvl} className="bg-white border border-slate-200 rounded-md p-5">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
                <h4 className="text-sm font-bold text-[#0F2942] uppercase tracking-wider flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[#2563EB]" />
                  <span>{lvl}</span>
                </h4>
                <span className="text-xs font-mono text-slate-500">{items.length} observation(s)</span>
              </div>
              {items.length > 0 ? (
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item.id} className="text-xs p-2.5 rounded bg-slate-50 border border-slate-200">
                      <div className="font-semibold text-[#0F2942]">
                        [{item.timestamp}] {item.eventTitle}
                      </div>
                      <p className="text-slate-600 mt-0.5">{item.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500">No observations recorded at this level.</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
