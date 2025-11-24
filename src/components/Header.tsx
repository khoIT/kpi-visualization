import { Network, Info } from 'lucide-react';

interface HeaderProps {
  onToggleInfo: () => void;
}

const Header = ({ onToggleInfo }: HeaderProps) => {
  return (
    <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Network className="w-8 h-8 text-blue-500" />
          <div>
            <h1 className="text-xl font-bold text-white">
              KPI Metrics Mindmap
            </h1>
            <p className="text-sm text-gray-400">
              Interactive visualization for business metric decomposition
            </p>
          </div>
        </div>
        <button
          onClick={onToggleInfo}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <Info className="w-4 h-4" />
          <span className="text-sm font-medium">About</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
