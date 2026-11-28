import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  getSeverityTier,
  isSevereNeedCounty,
  type CountyMetrics,
} from '../types/county';

interface CountyDirectoryDrawerProps {
  counties: CountyMetrics[];
  initialFilter: 'all' | 'severe';
  onClose: () => void;
  onInspectCounty: (county: CountyMetrics) => void;
  onFindBuildSites: (county: CountyMetrics) => void;
}

export function CountyDirectoryDrawer({
  counties,
  initialFilter,
  onClose,
  onInspectCounty,
  onFindBuildSites,
}: CountyDirectoryDrawerProps) {
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'severe'>(initialFilter);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return counties
      .filter((c) => {
        if (filterMode === 'severe' && !isSevereNeedCounty(c)) return false;
        if (!q) return true;
        return (
          c.displayName.toLowerCase().includes(q) ||
          c.region.toLowerCase().includes(q) ||
          c.capital.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.food_share_pct - a.food_share_pct);
  }, [counties, filterMode, query]);

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-slate-900/25 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] h-full bg-white border-l border-slate-200 shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="47-County Food Security Directory"
      >
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-[16px] font-bold text-slate-900 font-display">
              47-County Vulnerability Directory
            </h2>
            <p className="text-[12px] text-slate-500 mt-0.5">
              Sorted by Household Food Expenditure Share (KNBS Table 3.2)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close directory"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search county, HQ, or region..."
              className="w-full pl-8 pr-3 py-1.5 text-[12.5px] bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-teal-600"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            <button
              type="button"
              onClick={() => setFilterMode('severe')}
              className={`px-2.5 py-1 text-[11.5px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filterMode === 'severe'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Severe Need ({counties.filter(isSevereNeedCounty).length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-2.5 py-1 text-[11.5px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filterMode === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All 47
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-[13px] text-slate-500">
              No counties match your search filter.
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-white border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                <tr>
                  <th className="py-2.5 pl-5 pr-2">County</th>
                  <th className="py-2.5 px-2 text-right">Food Share</th>
                  <th className="py-2.5 px-2 text-right">Purchase</th>
                  <th className="py-2.5 px-2 text-right">Child Pov.</th>
                  <th className="py-2.5 pl-2 pr-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[12.5px]">
                {filtered.map((county) => {
                  const sev = getSeverityTier(county);
                  return (
                    <tr
                      key={county.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-2.5 pl-5 pr-2">
                        <button
                          type="button"
                          onClick={() => {
                            onInspectCounty(county);
                            onClose();
                          }}
                          className="text-left group cursor-pointer"
                        >
                          <div className="font-semibold text-slate-900 group-hover:text-teal-700">
                            {county.displayName}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {county.region} · {sev.label}
                          </div>
                        </button>
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono-tabular font-semibold text-slate-900">
                        <span
                          className={
                            county.food_share_pct >= 65
                              ? 'text-red-700'
                              : 'text-slate-800'
                          }
                        >
                          {county.food_share_pct.toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono-tabular text-slate-700">
                        <span
                          className={
                            county.purchase_pct > 90
                              ? 'text-orange-700 font-semibold'
                              : ''
                          }
                        >
                          {county.purchase_pct}%
                        </span>
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono-tabular text-slate-700">
                        <span
                          className={
                            county.child_poverty_pct >= 50
                              ? 'text-rose-700 font-semibold'
                              : ''
                          }
                        >
                          {county.child_poverty_pct.toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-2.5 pl-2 pr-5 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            onFindBuildSites(county);
                            onClose();
                          }}
                          className="px-2.5 py-1 text-[11px] font-medium rounded-md border border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-100 cursor-pointer whitespace-nowrap"
                        >
                          Locate Hubs
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
