import { useState } from 'react';
import MindMap from './components/MindMap';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import InfoModal from './components/InfoModal';
import { metricsData } from './data/metricsData';
import { MetricNode } from './types';

function App() {
  const [selectedNode, setSelectedNode] = useState<MetricNode | null>(null);
  const [showInfoModal, setShowInfoModal] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-gray-900">
      <Header onToggleInfo={() => setShowInfoModal(true)} />
      
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1">
          <MindMap 
            data={metricsData} 
            onNodeSelect={(node) => setSelectedNode(node)}
          />
        </div>
        <Sidebar selectedNode={selectedNode} />
      </div>

      <InfoModal 
        isOpen={showInfoModal} 
        onClose={() => setShowInfoModal(false)} 
      />
    </div>
  );
}

export default App;
