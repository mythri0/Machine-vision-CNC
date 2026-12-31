export type NavPageId =
  | 'overview'
  | 'machines'
  | 'jobs'
  | 'process-flow'
  | 'human-responsibility'
  | 'material-tooling'
  | 'mtl'
  | 'mdl'
  | 'machine-vision'
  | 'agentic-chain'
  | 'knowledge-graph'
  | 'validation'
  | 'analytics';

export type ValidationStatus =
  | 'Valid'
  | 'Invalid'
  | 'Needs Review'
  | 'Missing Input'
  | 'Not Evaluated';

export type DefectOriginLevel =
  | 'Machine Level'
  | 'Operator Level'
  | 'Process Level'
  | 'Product Level';

export type DefectClassificationState =
  | 'Potential Defect / Failure Mode'
  | 'Video-Observed Anomaly'
  | 'Measured Result'
  | 'Confirmed Nonconformity';

export type ResponsibleEntity = 'Machine' | 'Operator' | 'Both';

export interface MachineProfile {
  id: string;
  code: string;
  name: string;
  category: string;
  subtypes?: string[];
  purpose: string;
  technicalDistinction: string;
  typicalApplications: string[];
  mainComponents: string[];
  typicalJobExample: string;
  operationStages: string[];
  operatorResponsibilities: string[];
  materialsAndToolingSummary: string;
  visionOpportunities: string[];
  requiredInputs: string[];
  validationChecks: string[];
  analysisCoverageStatus: 'Blueprint Populated' | 'Specialist Study' | 'Awaiting Validated Data';
  isSpecialistGearStudy?: boolean;
  gearStudyDetails?: {
    studyTitle: string;
    focusAreas: string[];
    kinematicNotes: string;
    toothGeometryChecks: string[];
  };
  updatedAt: string;
}

export interface OperationRecord {
  id: string;
  jobId: string;
  sequence: number;
  name: string;
  objective: string;
  machineInvolvement: string;
  operatorInvolvement: string;
  input: string;
  expectedOutput: string;
  inspectionRequirement: string;
}

export interface JobRecord {
  id: string;
  machineId: string;
  machineName: string;
  title: string;
  objective: string;
  workpiece: string;
  setupRequirements: string;
  operations: OperationRecord[];
  status: 'Illustrative Blueprint' | 'Awaiting Validated Data';
  updatedAt: string;
}

export interface ProcessStage {
  id: string;
  machineId: string;
  sequence: number;
  name: string;
  description: string;
  dependencies: string[];
  decisionPoint?: string;
  potentialDelayPoint?: string;
  responsibleEntity: ResponsibleEntity;
  validated: boolean;
}

export interface HumanResponsibilityRecord {
  id: string;
  activityId: string;
  machineId: string;
  activity: string;
  responsibleRole: string;
  machineState: 'Idle / Stopped' | 'Setup Mode' | 'Running (Auto)' | 'Paused / Intervention';
  inputRequired: string;
  expectedOutput: string;
  safetyConsiderations: string;
  relatedMachineTaskId: string;
  relatedProcessStage: string;
}

export interface MaterialRecord {
  id: string;
  materialId: string;
  materialType: string;
  workpieceDescription: string;
  dimensions: string;
  specification: string;
  jobAssociation: string;
  validationStatus: ValidationStatus;
}

export interface ToolingRecord {
  id: string;
  toolId: string;
  toolType: string;
  toolDescription: string;
  machineAssociation: string;
  operationAssociation: string;
  fixture: string;
  consumable: string;
  toolConditionEvidence: string;
  validationStatus: ValidationStatus;
}

export interface MTLRecord {
  id: string;
  taskId: string;
  machineType: string;
  machineId: string;
  jobId: string;
  processStage: string;
  taskName: string;
  taskDescription: string;
  taskSequence: number;
  responsibleEntity: ResponsibleEntity;
  requiredInputs: string;
  expectedOutput: string;
  relatedTooling: string;
  relatedMaterial: string;
  relatedPotentialDefects: string[];
  evidenceStatus: 'Not Yet Collected' | 'Illustrative Reference' | 'Validated';
  reviewStatus: 'Pending Review' | 'Approved Blueprint' | 'Needs Clarification';
  updatedAt: string;
}

export interface MDLRecord {
  id: string;
  defectId: string;
  machineType: string;
  machineId: string;
  defectName: string;
  description: string;
  originLevel: DefectOriginLevel;
  classificationState: DefectClassificationState;
  possibleCause: string;
  affectedTask: string;
  originStage: string;
  detectionStage: string;
  detectionMethod: string;
  potentialImpact: string;
  evidenceReference: string;
  validationStatus: ValidationStatus;
  updatedAt: string;
}

export interface VisionObservation {
  id: string;
  timestamp: string;
  level: DefectOriginLevel;
  eventTitle: string;
  description: string;
  confidenceLabel: 'Illustrative' | 'Needs Calibration' | 'High (Simulated)';
  humanReviewStatus: 'Pending Review' | 'Confirmed' | 'Dismissed';
  evidenceRef: string;
}

export interface VideoRecord {
  id: string;
  machineId: string;
  machineName: string;
  title: string;
  duration: string;
  resolution: string;
  frameRate: string;
  cameraPosition: string;
  visibilityCheck: ValidationStatus;
  lightingCheck: ValidationStatus;
  calibrationNote: string;
  observations: VisionObservation[];
}

export interface ValidationItem {
  id: string;
  validatorName: string;
  category: string;
  requiredFields: string[];
  validationRules: string[];
  currentStatus: ValidationStatus;
  missingFields: string[];
  errorExplanation: string;
  recommendedCorrection: string;
  canProceed: boolean;
}

export interface AgentNode {
  id: string;
  number: number;
  name: string;
  role: string;
  inputs: string[];
  outputs: string[];
  dependencies: number[];
  status: 'Blueprint Ready' | 'Awaiting Backend' | 'Validation Gate';
  checkpoint: string;
  description: string;
}

export interface KGNode {
  id: string;
  label: string;
  type:
    | 'Machine'
    | 'Machine Component'
    | 'Job'
    | 'Operation'
    | 'Process'
    | 'Task'
    | 'Operator'
    | 'Material'
    | 'Tool'
    | 'Fixture'
    | 'Defect'
    | 'Observation'
    | 'Video'
    | 'Evidence'
    | 'Validation'
    | 'Agent'
    | 'Report';
  machineId?: string;
  jobId?: string;
  summary: string;
}

export interface KGEdge {
  id: string;
  source: string;
  target: string;
  relationship: string;
}
