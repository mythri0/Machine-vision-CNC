import {
  AGENT_CHAIN,
  HUMAN_RESPONSIBILITIES,
  JOBS,
  KG_EDGES,
  KG_NODES,
  MACHINES,
  MATERIALS,
  MDL_RECORDS,
  MTL_RECORDS,
  PROCESS_STAGES,
  TOOLING,
  VALIDATION_ITEMS,
  VIDEO_RECORDS,
} from '../data/cncData';

/**
 * Service interface for the CNC Manufacturing Intelligence Platform.
 * Currently backed by local demonstration blueprint data.
 * Designed for drop-in replacement with REST/GraphQL/Knowledge Graph backend APIs.
 */
export const platformService = {
  getMachines: () => MACHINES,
  getJobs: () => JOBS,
  getProcessStages: () => PROCESS_STAGES,
  getHumanResponsibilities: () => HUMAN_RESPONSIBILITIES,
  getMaterials: () => MATERIALS,
  getTooling: () => TOOLING,
  getMTLRecords: () => MTL_RECORDS,
  getMDLRecords: () => MDL_RECORDS,
  getVideoRecords: () => VIDEO_RECORDS,
  getValidationItems: () => VALIDATION_ITEMS,
  getAgentChain: () => AGENT_CHAIN,
  getKnowledgeGraph: () => ({ nodes: KG_NODES, edges: KG_EDGES }),
};

export function exportToCSV(filename: string, rows: Record<string, unknown>[]) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csvContent = [
    headers.join(','),
    ...rows.map((row) =>
      headers
        .map((h) => {
          const val = row[h];
          const str = Array.isArray(val) ? val.join('; ') : String(val ?? '');
          return `"${str.replace(/"/g, '""')}"`;
        })
        .join(',')
    ),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
