import {
  ArrowLeft,
  Navigation,
  RotateCcw,
  Route,
  Users,
  Warehouse,
} from 'lucide-react';
import {
  getSeverityTier,
  type CountyMetrics,
  type RankedCandidateHub,
  type SuitabilityWeights,
} from '../types/county';

interface SuitabilityPanelProps {
  county: CountyMetrics;
  rankedHubs: RankedCandidateHub[];
  selectedHubId: string | null;
  weights: SuitabilityWeights;
  showHeatmap: boolean;
  showDriveCircles: boolean;
  onWeightsChange: (weights: SuitabilityWeights) => void;
  onSelectHub: (hub: RankedCandidateHub) => void;
  onToggleHeatmap: () => void;
  onToggleDriveCircles: () => void;
  onClose: () => void;
}

export function SuitabilityPanel({
  county,
  rankedHubs,
  selectedHubId,
  weights,
  showHeatmap,
  showDriveCircles,
  onWeightsChange,
  onSelectHub,
  onToggleHeatmap,
  onToggleDriveCircles,
  onClose,
}: SuitabilityPanelProps) {
  const severity = getSeverityTier(county);
  const totalWeight =
    weights.populationDensity + weights.highwayAccess + weights.distanceFromHubs;
  const pctPop =
    totalWeight > 0
      ? Math.round((weights.populationDensity / totalWeight) * 100)
      : 50;
  const pctHwy =
    totalWeight > 0
      ? Math.round((weights.highwayAccess / totalWeight) * 100)
      : 30;
  const pctHub = totalWeight > 0 ? Math.max(0, 100 - pctPop - pctHwy) : 20;

  const isDefaultWeights =
    weights.populationDensity === 50 &&
    weights.highwayAccess === 30 &&
    weights.distanceFromHubs === 20;

  return (
    <div className="space-y-4">
      {/* County Header & Overlay Toggles */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-blue-700 hover:text-blue-900 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to 47-County Layer Controls</span>
        </button>

        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[15.5px] font-bold text-slate-900 tracking-tight font-sans">
              {county.displayName} Build-Site Suitability
            </h3>
            <p className="text-[11.5px] text-slate-500 mt-0.5">
              WorldPop cluster density &amp; major highway dispatch hubs
            </p>
          </div>
          <span
            className={`px-2 py-0.5 text-[11px] font-semibold border rounded-md whitespace-nowrap shrink-0 ${
              severity.tier === 'severe'
                ? 'bg-red-50 text-red-700 border-red-200'
                : severity.tier === 'elevated'
                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-200'
            }`}
          >
            {severity.label}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleHeatmap}
            className={`flex-1 py-1.5 px-2.5 text-[11.5px] font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              showHeatmap
                ? 'bg-red-50 border-red-200 text-red-800'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            {showHeatmap ? 'Heatmap: On' : 'Heatmap: Off'}
          </button>
          <button
            type="button"
            onClick={onToggleDriveCircles}
            className={`flex-1 py-1.5 px-2.5 text-[11.5px] font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              showDriveCircles
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            {showDriveCircles ? '20-Min Reach: On' : '20-Min Reach: Off'}
          </button>
        </div>
      </div>

      {/* Multi-Criteria Ranking Weight Sliders */}
      <section className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-[12.5px] font-semibold text-slate-900">
            Suitability Weight Sliders
          </h4>
          {!isDefaultWeights && (
            <button
              type="button"
              onClick={() =>
                onWeightsChange({
                  populationDensity: 50,
                  highwayAccess: 30,
                  distanceFromHubs: 20,
                })
              }
              className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset 50/30/20
            </button>
          )}
        </div>

        <div className="space-y-2.5">
          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="text-slate-700 font-medium">
                Population Density (WorldPop)
              </span>
              <span className="font-mono-tabular font-semibold text-slate-900">
                {pctPop}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={weights.populationDensity}
              onChange={(e) =>
                onWeightsChange({
                  ...weights,
                  populationDensity: Number(e.target.value),
                })
              }
              aria-label="Population Density weight"
              className="w-full mapper-slider"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="text-slate-700 font-medium">
                Highway Access Corridor
              </span>
              <span className="font-mono-tabular font-semibold text-slate-900">
                {pctHwy}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={weights.highwayAccess}
              onChange={(e) =>
                onWeightsChange({
                  ...weights,
                  highwayAccess: Number(e.target.value),
                })
              }
              aria-label="Highway Access weight"
              className="w-full mapper-slider"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="text-slate-700 font-medium">
                Distance from Existing Hubs
              </span>
              <span className="font-mono-tabular font-semibold text-slate-900">
                {pctHub}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={weights.distanceFromHubs}
              onChange={(e) =>
                onWeightsChange({
                  ...weights,
                  distanceFromHubs: Number(e.target.value),
                })
              }
              aria-label="Distance from Existing Hubs weight"
              className="w-full mapper-slider"
            />
          </div>
        </div>
      </section>

      {/* Ranked Candidate Dispatch Hubs */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h4 className="text-[12.5px] font-semibold text-slate-900">
            Ranked Candidate Dispatch Hubs
          </h4>
          <span className="text-[11px] text-slate-500">20-min drive reach</span>
        </div>

        <div className="space-y-2.5">
          {rankedHubs.map((hub) => {
            const isSelected = hub.id === selectedHubId;
            const rankBadge =
              hub.rank === 1
                ? 'bg-emerald-700 text-white'
                : hub.rank === 2
                  ? 'bg-blue-700 text-white'
                  : 'bg-slate-600 text-white';

            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => onSelectHub(hub)}
                className={`w-full text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/40'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center font-mono-tabular text-[12px] font-bold shrink-0 mt-0.5 ${rankBadge}`}
                    >
                      {hub.rank}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-slate-900 leading-snug">
                        {hub.name}
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                        <Route className="w-3 h-3 shrink-0 text-slate-400" />
                        <span className="truncate">{hub.corridor}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-[15px] font-mono-tabular font-bold text-slate-900">
                      {hub.compositeScore.toFixed(1)}
                    </div>
                    <div className="text-[10px] text-slate-500">Score</div>
                  </div>
                </div>

                <div className="mt-2.5 pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px]">
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <Users className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span className="font-mono-tabular font-semibold text-slate-900">
                      {hub.estimatedResidentsServed.toLocaleString()}
                    </span>
                    <span className="text-slate-500 text-[10.5px]">served</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-700 justify-end">
                    <Navigation className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                    <span className="font-mono-tabular">
                      {(hub.driveRadiusMeters / 1000).toFixed(1)} km reach
                    </span>
                  </div>
                </div>

                <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-500">
                  <Warehouse className="w-3 h-3 text-slate-400 shrink-0" />
                  <span>
                    {hub.nearestHubKm} km from {hub.nearestExistingHub}
                  </span>
                </div>

                <div className="mt-2 grid grid-cols-3 gap-2 text-[10.5px] text-slate-600">
                  <div>
                    <div className="flex justify-between font-mono-tabular mb-0.5">
                      <span>Pop</span>
                      <span>{hub.popDensityScore}</span>
                    </div>
                    <div className="h-1 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-rose-600"
                        style={{ width: `${hub.popDensityScore}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-mono-tabular mb-0.5">
                      <span>Hwy</span>
                      <span>{hub.highwayAccessScore}</span>
                    </div>
                    <div className="h-1 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-blue-600"
                        style={{ width: `${hub.highwayAccessScore}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-mono-tabular mb-0.5">
                      <span>Gap</span>
                      <span>{hub.hubDistanceScore}</span>
                    </div>
                    <div className="h-1 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-emerald-600"
                        style={{ width: `${hub.hubDistanceScore}%` }}
                      />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
