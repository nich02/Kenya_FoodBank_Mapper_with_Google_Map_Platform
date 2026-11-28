import { X } from 'lucide-react';

interface MethodologyModalProps {
  onClose: () => void;
}

export function MethodologyModal({ onClose }: MethodologyModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/35 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[600px] bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Data Sources and Suitability Methodology"
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-[16px] font-bold text-slate-900 font-display">
            Data Sources &amp; Siting Methodology
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close methodology dialog"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-[13px] text-slate-700 leading-relaxed max-h-[75vh] overflow-y-auto">
          <div>
            <h3 className="text-[13.5px] font-semibold text-slate-900 mb-1">
              1. County Vulnerability Indicators (KNBS KCHS)
            </h3>
            <p>
              County indicators reflect Kenya National Bureau of Statistics
              (KNBS) household consumption and poverty classifications across
              all 47 counties:
            </p>
            <ul className="list-disc pl-5 mt-1.5 space-y-1 text-[12.5px] text-slate-600">
              <li>
                <strong className="text-slate-800">Table 3.1 (Food Sourcing):</strong>{' '}
                Household share of food acquired from market purchases/stocks,
                own agricultural production, and gifts/transfers.
              </li>
              <li>
                <strong className="text-slate-800">Table 3.2 (Budget Stress):</strong>{' '}
                Mean monthly food expenditure (KSh), total consumption (KSh),
                and food expenditure share (%). Counties above{' '}
                <span className="font-mono-tabular font-semibold">65%</span>{' '}
                are flagged as severe budget vulnerability.
              </li>
              <li>
                <strong className="text-slate-800">Annex Table E.2 (Child Poverty):</strong>{' '}
                County-level overall child poverty rates guiding school-feeding
                and child nutrition targeting.
              </li>
            </ul>
          </div>

          <div className="border-t border-slate-100 pt-3.5">
            <h3 className="text-[13.5px] font-semibold text-slate-900 mb-1">
              2. WorldPop Cluster Density &amp; Highway Corridor Siting
            </h3>
            <p className="text-[12.5px] text-slate-600">
              Within each county, candidate food bank dispatch hubs are
              positioned at major settlement clusters along primary trunk
              highways (A1, A2, A3, A14, A104, A109, B1–B9 corridors). The
              20-minute drive-time reach circles model 12.5–18.5 km road-grade
              catchments based on urban congestion vs. open highway speeds.
            </p>
          </div>

          <div className="border-t border-slate-100 pt-3.5">
            <h3 className="text-[13.5px] font-semibold text-slate-900 mb-1">
              3. Weighted Multi-Criteria Ranking Formula
            </h3>
            <p className="text-[12.5px] text-slate-600">
              Candidate hubs are scored dynamically using normalized weights
              for Population Density (default 50%), Highway Access (default
              30%), and Distance from Existing Regional Hubs (default 20%).
              Administrative polygons are sourced from geoBoundaries KEN ADM1.
            </p>
          </div>
        </div>

        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <a
              href="/technical-documentation.html"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-[12.5px] font-semibold transition-colors"
            >
              Full Technical Docs
            </a>
            <a
              href="/Kenya_Food_Bank_Technical_Documentation.pdf"
              download="Kenya_Food_Bank_Technical_Documentation.pdf"
              className="px-3 py-1.5 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-[12.5px] font-semibold transition-colors"
            >
              Export PDF Report
            </a>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[12.5px] font-medium cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
