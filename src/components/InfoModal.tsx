import { X, ExternalLink } from 'lucide-react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InfoModal = ({ isOpen, onClose }: InfoModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-800 rounded-xl max-w-3xl w-full max-h-[80vh] overflow-y-auto shadow-2xl border border-gray-700">
        <div className="sticky top-0 bg-gray-800 border-b border-gray-700 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">About This Tool</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Concept */}
          <section>
            <h3 className="text-lg font-semibold text-white mb-3">The Concept: Only 100 Metrics Matter</h3>
            <div className="text-sm text-gray-300 space-y-2">
              <p>
                This interactive mindmap is based on the principle that <strong>only ~100 canonical metrics</strong> explain about 90% of what's happening in your business.
              </p>
              <p>
                Instead of drowning in thousands of metrics, focus on a small, well-defined core that decomposes your business into actionable levers.
              </p>
            </div>
          </section>

          {/* Key Principles */}
          <section className="bg-gray-900 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-white mb-3">Key Principles</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex gap-3">
                <span className="text-blue-400 font-bold">1.</span>
                <div>
                  <strong className="text-white">Decomposition:</strong> Break down top-level metrics (like Revenue) into their core drivers using equations. For example: Revenue = Users × Spend per User.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-400 font-bold">2.</span>
                <div>
                  <strong className="text-white">Hierarchy:</strong> Each metric decomposes into 3-4 key drivers. Go deep enough to understand, but not so deep that you lose actionability.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-400 font-bold">3.</span>
                <div>
                  <strong className="text-white">Canonical Core:</strong> Keep your core metrics stable, documented, and trusted. One definition, one owner, one source of truth.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-400 font-bold">4.</span>
                <div>
                  <strong className="text-white">Importance Levels:</strong> Not all metrics are equal. Focus on critical metrics that have the most impact on your business outcomes.
                </div>
              </li>
            </ul>
          </section>

          {/* How to Use */}
          <section>
            <h3 className="text-lg font-semibold text-white mb-3">How to Use This Tool</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span><strong className="text-white">Click nodes</strong> to expand/collapse and explore the metric hierarchy</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span><strong className="text-white">Zoom and pan</strong> using mouse wheel and drag to navigate large trees</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span><strong className="text-white">Check importance</strong> by color: Red (Critical), Amber (High), Blue (Medium), Gray (Low)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span><strong className="text-white">Brainstorm KPIs</strong> by identifying which metrics truly drive your business goals</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span><strong className="text-white">Ask the question:</strong> Do what we try to optimize and measure actually matter?</span>
              </li>
            </ul>
          </section>

          {/* Example Decomposition */}
          <section className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-blue-400 mb-3">Example: Profit Decomposition</h3>
            <div className="font-mono text-xs text-blue-200 space-y-1">
              <div>Profit = Revenue - Cost</div>
              <div className="ml-4">Revenue = User Count × Spend per User</div>
              <div className="ml-8">User Count = Acquisition + Retention</div>
              <div className="ml-8">Spend per User = ARPU + Ad Revenue</div>
              <div className="ml-4">Cost = UA Cost + Operating Cost + Infrastructure Cost</div>
            </div>
            <p className="text-xs text-blue-200/80 mt-3">
              Each level reveals actionable levers you can pull to improve the parent metric.
            </p>
          </section>

          {/* Source */}
          <section>
            <h3 className="text-lg font-semibold text-white mb-3">Inspired By</h3>
            <a
              href="https://opinionatedintelligence.substack.com/p/only-100-metrics-matter"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Only 100 Metrics Matter - by Chandra Narayanan</span>
            </a>
            <p className="text-xs text-gray-400 mt-2">
              This visualization helps business leaders apply the "Only 100 Metrics Matter" framework to their own organizations.
            </p>
          </section>
        </div>

        <div className="sticky bottom-0 bg-gray-800 border-t border-gray-700 px-6 py-4">
          <button
            onClick={onClose}
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
          >
            Got it, let's explore!
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
