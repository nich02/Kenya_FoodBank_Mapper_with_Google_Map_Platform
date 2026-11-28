import { InfoWindow } from '@vis.gl/react-google-maps';
import { ArrowRight, MapPin } from 'lucide-react';
import {
  getLogisticsTip,
  getSeverityTier,
  type CountyMetrics,
} from '../types/county';

interface CountyInfoWindowProps {
  county: CountyMetrics;
  position: google.maps.LatLngLiteral;
  onClose: () => void;
  onFindBuildSites: (county: CountyMetrics) => void;
}

export function CountyInfoWindow({
  county,
  position,
  onClose,
  onFindBuildSites,
}: CountyInfoWindowProps) {
  const severity = getSeverityTier(county);
  const logisticsTip = getLogisticsTip(county);

  const badgeStyle =
    severity.tier === 'severe'
      ? 'bg-red-50 text-red-700 border-red-200'
      : severity.tier === 'elevated'
        ? 'bg-amber-50 text-amber-800 border-amber-200'
        : 'bg-teal-50 text-teal-800 border-teal-200';

  const foodShareBarColor =
    county.food_share_pct >= 65
      ? 'bg-red-600'
      : county.food_share_pct >= 58
        ? 'bg-amber-500'
        : 'bg-teal-600';

  return (
    <InfoWindow
      position={position}
      maxWidth={370}
      onCloseClick={onClose}
      headerContent={
        <div className="flex items-center justify-between gap-3 pr-2">
          <div>
            <h3 className="text-[15px] font-bold text-slate-900 leading-tight font-display">
              {county.displayName} County
            </h3>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {county.region} · HQ: {county.capital}
            </div>
          </div>
          <span
            className={`px-2 py-0.5 text-[11px] font-semibold border rounded-md whitespace-nowrap shrink-0 ${badgeStyle}`}
          >
            {severity.label}
          </span>
        </div>
      }
    >
      <div className="px-4 pb-4 pt-2 w-[332px] max-w-full space-y-3.5 text-slate-800">
        {/* Food Sourcing Breakdown (Table 3.1) */}
        <section className="space-y-1.5">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-semibold text-slate-900">
              Food Sourcing Breakdown
            </span>
            <span className="text-[11px] text-slate-500">Table 3.1</span>
          </div>

          {/* Horizontal Stacked Bar */}
          <div
            className="h-3 w-full rounded-md overflow-hidden flex bg-slate-100 border border-slate-200/80"
            role="img"
            aria-label={`Purchase ${county.purchase_pct}%, Own Production ${county.own_prod_pct}%, Gift ${county.gift_pct}%`}
          >
            <div
              style={{ width: `${county.purchase_pct}%` }}
              className="bg-orange-500 h-full"
              title={`Purchase / Stock: ${county.purchase_pct}%`}
            />
            <div
              style={{ width: `${county.own_prod_pct}%` }}
              className="bg-emerald-600 h-full"
              title={`Own Production: ${county.own_prod_pct}%`}
            />
            <div
              style={{ width: `${county.gift_pct}%` }}
              className="bg-slate-400 h-full"
              title={`Gifts / Other: ${county.gift_pct}%`}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-600 tabular-nums">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-xs bg-orange-500 inline-block" />
              Purchase <strong className="text-slate-900">{county.purchase_pct}%</strong>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-xs bg-emerald-600 inline-block" />
              Own Prod <strong className="text-slate-900">{county.own_prod_pct}%</strong>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-xs bg-slate-400 inline-block" />
              Gift <strong className="text-slate-900">{county.gift_pct}%</strong>
            </span>
          </div>

          <p className="text-[11.5px] leading-snug text-slate-700 bg-slate-50 border border-slate-200/80 rounded-lg px-2.5 py-1.5">
            {logisticsTip}
          </p>
        </section>

        <div className="border-t border-slate-100" />

        {/* Household Budget Stress (Table 3.2) */}
        <section className="space-y-1.5">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-semibold text-slate-900">
              Household Budget Stress
            </span>
            <span className="text-[11px] text-slate-500">Table 3.2</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11.5px]">
            <div className="bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-200/70">
              <div className="text-slate-500 text-[10.5px]">
                Mean Monthly Food
              </div>
              <div className="font-mono-tabular font-semibold text-slate-900 mt-0.5">
                KSh {county.mean_food_spend_ksh.toLocaleString()}
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-200/70">
              <div className="text-slate-500 text-[10.5px]">
                Mean Total Spending
              </div>
              <div className="font-mono-tabular font-semibold text-slate-900 mt-0.5">
                KSh {county.mean_total_spend_ksh.toLocaleString()}
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[11.5px] mb-1">
              <span className="text-slate-600">Food Expenditure Share</span>
              <span className="font-mono-tabular font-bold text-slate-900">
                {county.food_share_pct.toFixed(1)}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full ${foodShareBarColor}`}
                style={{ width: `${Math.min(100, county.food_share_pct)}%` }}
              />
            </div>
          </div>
        </section>

        <div className="border-t border-slate-100" />

        {/* Child Poverty Rate (Annex E.2) */}
        <section className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[12px] font-semibold text-slate-900">
              Child Poverty Rate
            </div>
            <div className="text-[11px] text-slate-500">
              Annex E.2 · School-feeding priority
            </div>
          </div>
          <div className="text-right">
            <span
              className={`text-[16px] font-mono-tabular font-bold ${
                county.child_poverty_pct >= 50
                  ? 'text-rose-700'
                  : 'text-slate-900'
              }`}
            >
              {county.child_poverty_pct.toFixed(1)}%
            </span>
          </div>
        </section>

        {/* Action Button */}
        <button
          type="button"
          onClick={() => onFindBuildSites(county)}
          className="w-full py-2.5 px-3.5 rounded-lg bg-teal-700 hover:bg-teal-800 active:bg-teal-900 text-white text-[12.5px] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span>Find Food Bank Build Sites in This County</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        </button>
      </div>
    </InfoWindow>
  );
}
