import { getSeverityTier, type CountyMetrics, type MapLayerMode } from '../types/county';

interface MapHoverReadoutProps {
  county: CountyMetrics | null;
  activeMode: MapLayerMode;
}

export function MapHoverReadout({ county, activeMode }: MapHoverReadoutProps) {
  if (!county) {
    return (
      <div className="pointer-events-none absolute bottom-4 left-4 z-10 hidden sm:block bg-white/95 backdrop-blur-sm border border-slate-200 rounded-lg px-3.5 py-2 shadow-sm text-[12px] text-slate-600">
        Click any of Kenya&apos;s 47 counties to inspect food sourcing, budget stress, and build-site suitability.
      </div>
    );
  }

  const severity = getSeverityTier(county);
  const metricText =
    activeMode === 'food_vulnerability'
      ? `Food Share ${county.food_share_pct.toFixed(1)}%`
      : activeMode === 'market_dependency'
        ? `Market Purchase ${county.purchase_pct}%`
        : `Child Poverty ${county.child_poverty_pct.toFixed(1)}%`;

  return (
    <div className="pointer-events-none absolute bottom-4 left-4 z-10 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-lg px-3.5 py-2 shadow-sm flex items-center gap-2.5 text-[12px]">
      <span className="font-semibold text-slate-900">
        {county.displayName} County
      </span>
      <span className="text-slate-300" aria-hidden="true">
        ·
      </span>
      <span className="font-mono-tabular font-medium text-slate-800">
        {metricText}
      </span>
      <span className="text-slate-300" aria-hidden="true">
        ·
      </span>
      <span
        className={`font-medium ${
          severity.tier === 'severe'
            ? 'text-red-700'
            : severity.tier === 'elevated'
              ? 'text-amber-700'
              : 'text-teal-700'
        }`}
      >
        {severity.label}
      </span>
    </div>
  );
}
