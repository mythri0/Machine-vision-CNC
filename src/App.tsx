import { useState } from 'react';
import { Layout } from './components/Layout';
import { AgenticChain } from './pages/AgenticChain';
import { AnalyticsReports } from './pages/AnalyticsReports';
import { ExecutiveOverview } from './pages/ExecutiveOverview';
import { HumanResponsibility } from './pages/HumanResponsibility';
import { InputValidation } from './pages/InputValidation';
import { JobOperationAnalysis } from './pages/JobOperationAnalysis';
import { KnowledgeGraph } from './pages/KnowledgeGraph';
import { MachineDefectList } from './pages/MachineDefectList';
import { MachineLibrary } from './pages/MachineLibrary';
import { MachineTaskList } from './pages/MachineTaskList';
import { MachineVision } from './pages/MachineVision';
import { MaterialTooling } from './pages/MaterialTooling';
import { ProcessFlow } from './pages/ProcessFlow';
import type { NavPageId } from './types/cnc';

export function App() {
  const [activePage, setActivePage] = useState<NavPageId>('overview');

  const renderPage = () => {
    switch (activePage) {
      case 'overview':
        return <ExecutiveOverview onNavigate={setActivePage} />;
      case 'machines':
        return <MachineLibrary />;
      case 'jobs':
        return <JobOperationAnalysis />;
      case 'process-flow':
        return <ProcessFlow />;
      case 'human-responsibility':
        return <HumanResponsibility />;
      case 'material-tooling':
        return <MaterialTooling />;
      case 'mtl':
        return <MachineTaskList />;
      case 'mdl':
        return <MachineDefectList />;
      case 'machine-vision':
        return <MachineVision />;
      case 'agentic-chain':
        return <AgenticChain />;
      case 'knowledge-graph':
        return <KnowledgeGraph />;
      case 'validation':
        return <InputValidation />;
      case 'analytics':
        return <AnalyticsReports />;
      default:
        return <ExecutiveOverview onNavigate={setActivePage} />;
    }
  };

  return (
    <Layout activePage={activePage} onNavigate={setActivePage}>
      {renderPage()}
    </Layout>
  );
}

export default App;
