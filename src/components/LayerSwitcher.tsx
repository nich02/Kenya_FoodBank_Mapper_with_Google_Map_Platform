import { Layers, MapPin, SlidersHorizontal } from 'lucide-react';
import type { CountyMetrics, MapLayerMode } from '../types/county';

interface LayerSwitcherProps {
  activeMode: MapLayerMode;
  onModeChange: (mode: MapLayerMode) => void;
  childPovertyThreshold: number;
  onThresholdChange: (value: number) => void;
  matchingChildCount: number;
  severeCount: number;
  highMarketCount: number;
  topPriorityCounties: CountyMetrics[];
  onInspectCounty: (county: CountyMetrics) => void;
}

export function LayerSwitcher({
  activeMode,
  onModeChange,
  childPovertyThreshold,
  onThresholdChange,
  matchingChildCount,
  severeCount,
  highMarketCount,
  topPriorityCounties,
  onInspectCounty,
}: LayerSwitcherProps) {
  return (
    <div className="space-y-4">
      {/* Layer Switcher Section */}
      <section aria-label="Map data layers" className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-700 shrink-0" />
            <h3 className="text-[13px] font-semibold text-slate-900 tracking-tight">
              Choropleth Layer Switcher
            </h3>
          </div>
          <span className="text-[11px] font-mono-tabular text-slate-500">
            47 Counties
          </span>
        </div>

        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => onModeChange('food_vulnerability')}
            className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
              activeMode === 'food_vulnerability'
                ? 'bg-red-50/80 border-red-200 text-slate-900'
                : 'bg-slate-50/60 border-slate-200/80 hover:bg-slate-100/70 text-slate-700'
            }`}
          >
            <div className="min-w-0">
              <div className="text-[13px] font-semibold leading-tight">
                Food Budget Vulnerability
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Table 3.2 · Food share &gt;65% in red
              </div>
            </div>
            <span className="text-[11.5px] font-mono-tabular font-semibold text-red-700 whitespace-nowrap shrink-0">
              {severeCount} severe
            </span>
          </button>

          <button
            type="button"
            onClick={() => onModeChange('market_dependency')}
            className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
              activeMode === 'market_dependency'
                ? 'bg-orange-50/80 border-orange-200 text-slate-900'
                : 'bg-slate-50/60 border-slate-200/80 hover:bg-slate-100/70 text-slate-700'
            }`}
          >
            <div className="min-w-0">
              <div className="text-[13px] font-semibold leading-tight">
                Market Dependency
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Table 3.1 · Purchases &gt;90% in orange
              </div>
            </div>
            <span className="text-[11.5px] font-mono-tabular font-semibold text-orange-700 whitespace-nowrap shrink-0">
              {highMarketCount} high
            </span>
          </button>

          <button
            type="button"
            onClick={() => onModeChange('child_nutrition')}
            className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
              activeMode === 'child_nutrition'
                ? 'bg-rose-50/80 border-rose-200 text-slate-900'
                : 'bg-slate-50/60 border-slate-200/80 hover:bg-slate-100/70 text-slate-700'
            }`}
          >
            <div className="min-w-0">
              <div className="text-[13px] font-semibold leading-tight">
                Child Nutrition Targeting
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Annex E.2 · Child poverty threshold
              </div>
            </div>
            <span className="text-[11.5px] font-mono-tabular font-semibold text-rose-700 whitespace-nowrap shrink-0">
              {matchingChildCount}/47
            </span>
          </button>
        </div>

        {activeMode === 'child_nutrition' && (
          <div className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg">
            <div className="flex items-center justify-between text-[12px] mb-1.5">
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <SlidersHorizontal className="w-3.5 h-3.5 text-rose-700" />
                Child Poverty Threshold
              </span>
              <span className="font-mono-tabular font-semibold text-rose-700">
                &ge; {childPovertyThreshold}% ({matchingChildCount} counties)
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={80}
              step={5}
              value={childPovertyThreshold}
              onChange={(e) => onThresholdChange(Number(e.target.value))}
              aria-label="Filter counties above child poverty threshold percentage"
              className="w-full mapper-slider"
            />
            <div className="flex justify-between text-[10px] font-mono-tabular text-slate-400 mt-1">
              <span>0% (All)</span>
              <span>40%</span>
              <span>50% Severe</span>
              <span>80%</span>
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="px-3 py-2.5 border border-slate-200 rounded-lg bg-white">
          <LegendForMode mode={activeMode} />
        </div>
      </section>

      {/* Priority Severe Counties Quick Jump */}
      <section className="space-y-2 pt-1 border-t border-slate-200">
        <div className="flex items-center justify-between">
          <h3 className="text-[12.5px] font-semibold text-slate-900">
            Highest-Stress Counties (Quick Inspect)
          </h3>
          <span className="text-[11px] text-slate-500">Click to open</span>
        </div>

        <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden bg-white">
          {topPriorityCounties.map((county) => (
            <button
              key={county.id}
              type="button"
              onClick={() => onInspectCounty(county)}
              className="w-full px-3 py-2 text-left hover:bg-slate-50 transition-colors flex items-center justify-between gap-2 cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0">
                <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" />
                <span className="text-[12.5px] font-semibold text-slate-900 truncate">
                  {county.displayName}
                </span>
                <span className="text-[11px] text-slate-500 truncate">
                  {county.capital}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono-tabular shrink-0">
                <span className="text-red-700 font-semibold">
                  {county.food_share_pct.toFixed(1)}% food
                </span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-700">
                  {county.child_poverty_pct.toFixed(0)}% child
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function LegendForMode({ mode }: { mode: MapLayerMode }) {
  if (mode === 'food_vulnerability') {
    return (
      <div className="space-y-1.5">
        <div className="text-[11px] font-medium text-slate-600">
          Household Food Expenditure Share (Table 3.2)
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-slate-700">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-[#DC2626] shrink-0" />
            <span className="font-mono-tabular">&gt;65% Severe</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-[#F97316] shrink-0" />
            <span className="font-mono-tabular">60–65% High</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-[#FBBF24] shrink-0" />
            <span className="font-mono-tabular">55–60% Watch</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-[#14B8A6] shrink-0" />
            <span className="font-mono-tabular">&lt;55% Moderate</span>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'market_dependency') {
    return (
      <div className="space-y-1.5">
        <div className="text-[11px] font-medium text-slate-600">
          Food Acquired via Purchases (Table 3.1)
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-slate-700">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-[#EA580C] shrink-0" />
            <span className="font-mono-tabular">&gt;90% Critical</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-[#F59E0B] shrink-0" />
            <span className="font-mono-tabular">80–90% High</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-[#FCD34D] shrink-0" />
            <span className="font-mono-tabular">70–80% Mixed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-[#10B981] shrink-0" />
            <span className="font-mono-tabular">&lt;70% Farm-Led</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      <div className="text-[11px] font-medium text-slate-600">
        Child Overall Poverty Rate (Annex Table E.2)
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-slate-700">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-xs bg-[#9F1239] shrink-0" />
          <span className="font-mono-tabular">&ge;70% Extreme</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-xs bg-[#E11D48] shrink-0" />
          <span className="font-mono-tabular">50–70% Severe</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-xs bg-[#EC4899] shrink-0" />
          <span className="font-mono-tabular">35–50% Elevated</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-xs bg-[#CBD5E1] shrink-0" />
          <span className="font-mono-tabular">Below Filter</span>
        </div>
      </div>
    </div>
  );
}
