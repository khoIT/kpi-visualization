import { Info, Target, Users, TrendingUp } from 'lucide-react';
import { MetricNode } from '../types';

interface SidebarProps {
  selectedNode: MetricNode | null;
}

const Sidebar = ({ selectedNode }: SidebarProps) => {
  const getImportanceColor = (importance?: string) => {
    switch (importance) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-amber-500';
      case 'medium': return 'bg-blue-500';
      case 'low': return 'bg-gray-500';
      default: return 'bg-gray-600';
    }
  };

  const getImportanceText = (importance?: string) => {
    return importance ? importance.charAt(0).toUpperCase() + importance.slice(1) : 'Unknown';
  };

  return (
    <div className="w-80 bg-gray-800 border-l border-gray-700 p-6 overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-2">Metric Details</h2>
        <p className="text-sm text-gray-400">
          Click on any metric node to view details
        </p>
      </div>

      {selectedNode ? (
        <div className="space-y-6">
          {/* Metric Name */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">
              {selectedNode.name}
            </h3>
            {selectedNode.description && (
              <p className="text-sm text-gray-300">{selectedNode.description}</p>
            )}
          </div>

          {/* Importance Level */}
          <div className="bg-gray-900 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-400">Importance</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${getImportanceColor(selectedNode.importance)}`}>
                {getImportanceText(selectedNode.importance)}
              </span>
            </div>
          </div>

          {/* Formula */}
          {selectedNode.formula && (
            <div className="bg-gray-900 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-400">Formula</span>
              </div>
              <code className="text-sm text-green-400 font-mono">
                {selectedNode.formula}
              </code>
            </div>
          )}

          {/* Owner */}
          {selectedNode.owner && (
            <div className="bg-gray-900 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-400">Owner</span>
              </div>
              <p className="text-sm text-white">{selectedNode.owner}</p>
            </div>
          )}

          {/* Children Count */}
          {selectedNode.children && selectedNode.children.length > 0 && (
            <div className="bg-gray-900 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Info className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-400">Sub-metrics</span>
              </div>
              <p className="text-sm text-white">
                {selectedNode.children.length} child metric{selectedNode.children.length !== 1 ? 's' : ''}
              </p>
              <div className="mt-3 space-y-1">
                {selectedNode.children.map((child) => (
                  <div key={child.id} className="text-xs text-gray-400 flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${getImportanceColor(child.importance)}`} />
                    {child.name}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Context from Article */}
          <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-semibold text-blue-400 mb-1">
                  Why This Matters
                </h4>
                <p className="text-xs text-blue-200/80">
                  This metric is part of your canonical core. Focus on metrics that explain 90% of what's happening in your business. Use decomposition to understand the drivers and identify actionable levers.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-64 text-gray-500">
          <Info className="w-12 h-12 mb-4 opacity-50" />
          <p className="text-center text-sm">
            Select a metric from the mindmap to view detailed information
          </p>
        </div>
      )}

      {/* Legend */}
      <div className="mt-8 pt-6 border-t border-gray-700">
        <h4 className="text-sm font-semibold text-gray-400 mb-3">Importance Legend</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-xs text-gray-300">Critical - Top priority metrics</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="text-xs text-gray-300">High - Important drivers</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="text-xs text-gray-300">Medium - Supporting metrics</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-gray-500" />
            <span className="text-xs text-gray-300">Low - Nice to have</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
