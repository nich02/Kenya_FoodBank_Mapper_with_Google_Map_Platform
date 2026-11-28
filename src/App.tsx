import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  useApiLoadingStatus,
  APILoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import type { FeatureCollection, Geometry } from 'geojson';
import { Compass, Globe2 } from 'lucide-react';
import rawKenyaGeoJson from './data/kenya-counties.geojson?raw';
import {
  KENYA_COUNTIES_BY_ID,
  KENYA_COUNTIES_LIST,
  generateCountyPopulationPoints,
  rankCandidateHubs,
} from './data/kenyaCountiesData';
import {
  isSevereNeedCounty,
  type CountyMetrics,
  type MapLayerMode,
  type RankedCandidateHub,
  type SuitabilityWeights,
} from './types/county';
import { LayerSwitcher } from './components/LayerSwitcher';
import { CountyGeoJsonLayer } from './components/CountyGeoJsonLayer';
import { CountyInfoWindow } from './components/CountyInfoWindow';
import { PopulationHeatmapLayer } from './components/PopulationHeatmapLayer';
import { CandidateHubOverlay } from './components/CandidateHubOverlay';
import { SuitabilityPanel } from './components/SuitabilityPanel';
import { CountyDirectoryDrawer } from './components/CountyDirectoryDrawer';
import { MethodologyModal } from './components/MethodologyModal';
import { MapHoverReadout } from './components/MapHoverReadout';

const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

const KENYA_CENTER = { lat: 0.45, lng: 37.8 };

const DEFAULT_WEIGHTS: SuitabilityWeights = {
  populationDensity: 50,
  highwayAccess: 30,
  distanceFromHubs: 20,
};

type BasemapId = 'hybrid' | 'terrain' | 'roadmap';

function MapCameraController({
  focusPosition,
}: {
  focusPosition: { lat: number; lng: number; zoom?: number } | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map || !focusPosition) return;
    map.panTo({ lat: focusPosition.lat, lng: focusPosition.lng });
    if (focusPosition.zoom !== undefined) {
      map.setZoom(focusPosition.zoom);
    }
  }, [map, focusPosition]);

  return null;
}

function MapStatusOverlay() {
  const status = useApiLoadingStatus();
  if (
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-50/95 p-6">
        <div className="max-w-md bg-white border border-slate-200 rounded-xl p-6 text-center shadow-sm">
          <h2 className="text-[16px] font-bold text-slate-900 font-sans">
            Google Maps Failed to Load
          </h2>
          <p className="text-[13px] text-slate-600 mt-2 leading-relaxed">
            Unable to initialize the Google Maps JavaScript API. Please verify
            that your Maps API key is active and permitted for this domain.
          </p>
        </div>
      </div>
    );
  }
  return null;
}

export default function App() {
  const geojson = useMemo(
    () => JSON.parse(rawKenyaGeoJson) as FeatureCollection<Geometry>,
    []
  );

  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [activeMode, setActiveMode] =
    useState<MapLayerMode>('food_vulnerability');
  const [childPovertyThreshold, setChildPovertyThreshold] = useState(50);
  const [basemap, setBasemap] = useState<BasemapId>('hybrid');

  const [hoveredCounty, setHoveredCounty] = useState<CountyMetrics | null>(
    null
  );
  const [infoWindowState, setInfoWindowState] = useState<{
    county: CountyMetrics;
    position: google.maps.LatLngLiteral;
  } | null>(null);

  const [suitabilityCounty, setSuitabilityCounty] =
    useState<CountyMetrics | null>(null);
  const [weights, setWeights] = useState<SuitabilityWeights>(DEFAULT_WEIGHTS);
  const [selectedHubId, setSelectedHubId] = useState<string | null>(null);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showDriveCircles, setShowDriveCircles] = useState(true);

  const [focusPosition, setFocusPosition] = useState<{
    lat: number;
    lng: number;
    zoom?: number;
  } | null>(null);
  const [resetSignal, setResetSignal] = useState(0);

  const [directoryOpen, setDirectoryOpen] = useState<null | 'all' | 'severe'>(
    null
  );
  const [methodologyOpen, setMethodologyOpen] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const severeNeedCount = useMemo(
    () => KENYA_COUNTIES_LIST.filter(isSevereNeedCounty).length,
    []
  );

  const severeFoodShareCount = useMemo(
    () => KENYA_COUNTIES_LIST.filter((c) => c.food_share_pct > 65).length,
    []
  );

  const highMarketCount = useMemo(
    () => KENYA_COUNTIES_LIST.filter((c) => c.purchase_pct > 90).length,
    []
  );

  const matchingChildCount = useMemo(
    () =>
      KENYA_COUNTIES_LIST.filter(
        (c) => c.child_poverty_pct >= childPovertyThreshold
      ).length,
    [childPovertyThreshold]
  );

  const topPriorityCounties = useMemo(
    () =>
      [...KENYA_COUNTIES_LIST]
        .sort((a, b) => b.food_share_pct - a.food_share_pct)
        .slice(0, 6),
    []
  );

  const rankedHubs = useMemo(() => {
    if (!suitabilityCounty) return [];
    return rankCandidateHubs(suitabilityCounty, weights);
  }, [suitabilityCounty, weights]);

  const heatmapPoints = useMemo(() => {
    if (!suitabilityCounty) return [];
    return generateCountyPopulationPoints(suitabilityCounty, geojson);
  }, [suitabilityCounty, geojson]);

  const effectiveSelectedHubId = useMemo(() => {
    if (!suitabilityCounty || rankedHubs.length === 0) return null;
    if (selectedHubId && rankedHubs.some((h) => h.id === selectedHubId)) {
      return selectedHubId;
    }
    return rankedHubs[0].id;
  }, [suitabilityCounty, rankedHubs, selectedHubId]);

  const activeTopHub = useMemo(() => {
    if (rankedHubs.length === 0) return null;
    return (
      rankedHubs.find((h) => h.id === effectiveSelectedHubId) ?? rankedHubs[0]
    );
  }, [rankedHubs, effectiveSelectedHubId]);

  const handleSelectCounty = useCallback(
    (county: CountyMetrics, position: google.maps.LatLngLiteral) => {
      setInfoWindowState({ county, position });
    },
    []
  );

  const handleFindBuildSites = useCallback((county: CountyMetrics) => {
    setInfoWindowState(null);
    setSuitabilityCounty(county);
    setWeights(DEFAULT_WEIGHTS);
    const initialRanked = rankCandidateHubs(county, DEFAULT_WEIGHTS);
    setSelectedHubId(initialRanked[0]?.id ?? null);
    setShowHeatmap(true);
    setShowDriveCircles(true);
  }, []);

  const handleExitSuitability = useCallback(() => {
    setSuitabilityCounty(null);
    setSelectedHubId(null);
    setFocusPosition(null);
    setResetSignal((s) => s + 1);
  }, []);

  const handleResetNationalView = useCallback(() => {
    setSuitabilityCounty(null);
    setSelectedHubId(null);
    setInfoWindowState(null);
    setFocusPosition(null);
    setResetSignal((s) => s + 1);
  }, []);

  const handleSelectHub = useCallback((hub: RankedCandidateHub) => {
    setSelectedHubId(hub.id);
    setFocusPosition({ lat: hub.lat, lng: hub.lng });
  }, []);

  const handleInspectFromDirectory = useCallback((county: CountyMetrics) => {
    setSuitabilityCounty(null);
    setSelectedHubId(null);
    setInfoWindowState({ county, position: county.center });
    setFocusPosition({
      lat: county.center.lat,
      lng: county.center.lng,
      zoom: 7,
    });
  }, []);

  const handleJumpToTopSevereSite = useCallback(() => {
    const defaultTarget =
      suitabilityCounty ??
      KENYA_COUNTIES_BY_ID['Turkana'] ??
      KENYA_COUNTIES_LIST.find(isSevereNeedCounty) ??
      KENYA_COUNTIES_LIST[0];
    if (defaultTarget) {
      handleFindBuildSites(defaultTarget);
    }
  }, [suitabilityCounty, handleFindBuildSites]);

  const activeLayerSummary = useMemo(() => {
    if (suitabilityCounty) {
      return `Site Suitability Analysis Active: ${suitabilityCounty.displayName} County (3 Highway Dispatch Hubs)`;
    }
    if (activeMode === 'food_vulnerability') {
      return `Food Budget Vulnerability Layer Active — ${severeFoodShareCount} counties above 65% food spend`;
    }
    if (activeMode === 'market_dependency') {
      return `Market Dependency Layer Active — ${highMarketCount} counties above 90% purchase reliance`;
    }
    return `Child Nutrition Targeting Active — ${matchingChildCount} counties at or above ${childPovertyThreshold}% child poverty`;
  }, [
    suitabilityCounty,
    activeMode,
    severeFoodShareCount,
    highMarketCount,
    matchingChildCount,
    childPovertyThreshold,
  ]);

  return (
    <div className="min-h-screen h-screen flex flex-col bg-[#EEF2F7] text-slate-900 overflow-hidden font-sans">
      {/* Tier 1/2 Quota Banner for Auto-Provisioned Demo/GHP Keys */}
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Top Menu Bar: Blue, Green, Brown palette with larger Sans typography */}
      <header className="h-16 shrink-0 bg-gradient-to-r from-[#1E40AF] via-[#15803D] to-[#78350F] border-b-2 border-[#92400E] px-6 flex items-center justify-between gap-8 z-30 font-sans shadow-sm">
        {/* Zone 1: Brand logo & wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleResetNationalView();
          }}
          className="flex items-center gap-3 text-[20px] font-bold tracking-tight text-white font-sans whitespace-nowrap shrink-0 hover:text-amber-100 transition-colors"
        >
          <img
            src="/favicon.ico"
            alt="Kenya Food Bank Mapper logo"
            className="w-11 h-11 rounded-full object-cover bg-white p-0.5 border border-white/80 shrink-0 shadow-xs"
          />
          <span>Kenya Food Bank Mapper</span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[16px] font-semibold text-white/95 font-sans"
        >
          <button
            type="button"
            onClick={handleResetNationalView}
            className={`px-2 py-1 rounded-md hover:bg-white/15 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              !suitabilityCounty ? 'underline underline-offset-4 decoration-2' : ''
            }`}
          >
            National Map
          </button>
          <button
            type="button"
            onClick={() => setDirectoryOpen('severe')}
            className="px-2 py-1 rounded-md hover:bg-white/15 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Severe Counties
          </button>
          <button
            type="button"
            onClick={handleJumpToTopSevereSite}
            className={`px-2 py-1 rounded-md hover:bg-white/15 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              suitabilityCounty ? 'underline underline-offset-4 decoration-2' : ''
            }`}
          >
            Site Suitability
          </button>
          <button
            type="button"
            onClick={() => setMethodologyOpen(true)}
            className="px-2 py-1 rounded-md hover:bg-white/15 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Methodology
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handleResetNationalView}
            className="px-4 py-2 text-[14.5px] font-semibold font-sans text-white bg-[#92400E] hover:bg-[#78350F] border border-amber-200/40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            Reset National View
          </button>
        </div>
      </header>

      {/* Main Split-Pane Platform Workspace (Top Section Layout) */}
      <main className="flex-1 min-h-0 p-3 lg:p-4 flex flex-col overflow-hidden">
        <div className="flex-1 min-h-0 bg-white border border-slate-200/90 rounded-2xl shadow-sm overflow-hidden flex flex-col lg:flex-row">
          {/* Left Control & Analytics Console Column */}
          <aside
            aria-label="Food Security & Suitability Console"
            className="w-full lg:w-[432px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col max-h-[48vh] lg:max-h-full overflow-hidden"
          >
            {/* Top Primary Action Bar (mirrors blue top-left action button in layout) */}
            <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3">
              {suitabilityCounty ? (
                <button
                  type="button"
                  onClick={handleExitSuitability}
                  className="px-3.5 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-[12.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Return to 47-County Map
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleJumpToTopSevereSite}
                  className="px-3.5 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-[12.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Analyze Top Severe County
                </button>
              )}

              <button
                type="button"
                onClick={() => setDirectoryOpen('all')}
                className="text-[12px] font-semibold text-slate-700 hover:text-blue-700 whitespace-nowrap cursor-pointer"
              >
                All 47 Counties
              </button>
            </div>

            {/* Scrollable Console Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Console Heading & Active Layer Status Strip */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-emerald-700 shrink-0" />
                  <h2 className="text-[14px] font-bold text-slate-900 font-sans">
                    Logistics &amp; Vulnerability Console
                  </h2>
                </div>

                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-[12px] font-medium text-emerald-900 border-t-2 border-t-emerald-600">
                  {activeLayerSummary}
                </div>
              </div>

              {/* Geospatial Analytics Preview: 3-column metric strip */}
              <section
                aria-label="Geospatial Analytics Preview"
                className="border border-slate-200 rounded-xl p-3 bg-white space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold text-slate-800">
                    Geospatial Analytics Preview
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {suitabilityCounty
                      ? suitabilityCounty.displayName
                      : 'Kenya National'}
                  </span>
                </div>

                {suitabilityCounty && activeTopHub ? (
                  <div className="grid grid-cols-3 gap-2">
                    <div className="border border-slate-200 rounded-lg px-2.5 py-2 bg-slate-50/50">
                      <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">
                        20m Reach
                      </div>
                      <div className="text-[15px] font-mono-tabular font-bold text-slate-900 mt-0.5">
                        {activeTopHub.estimatedResidentsServed.toLocaleString()}
                      </div>
                    </div>
                    <div className="border border-slate-200 rounded-lg px-2.5 py-2 bg-slate-50/50">
                      <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">
                        Food Share
                      </div>
                      <div className="text-[15px] font-mono-tabular font-bold text-blue-700 mt-0.5">
                        {suitabilityCounty.food_share_pct.toFixed(1)}%
                      </div>
                    </div>
                    <div className="border border-slate-200 rounded-lg px-2.5 py-2 bg-slate-50/50">
                      <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">
                        Child Pov.
                      </div>
                      <div className="text-[15px] font-mono-tabular font-bold text-emerald-700 mt-0.5">
                        {suitabilityCounty.child_poverty_pct.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    <div className="border border-slate-200 rounded-lg px-2.5 py-2 bg-slate-50/50">
                      <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">
                        Severe Need
                      </div>
                      <div className="text-[15px] font-mono-tabular font-bold text-slate-900 mt-0.5">
                        {severeNeedCount} / 47
                      </div>
                    </div>
                    <div className="border border-slate-200 rounded-lg px-2.5 py-2 bg-slate-50/50">
                      <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">
                        Market &gt;90%
                      </div>
                      <div className="text-[15px] font-mono-tabular font-bold text-blue-700 mt-0.5">
                        {highMarketCount} counties
                      </div>
                    </div>
                    <div className="border border-slate-200 rounded-lg px-2.5 py-2 bg-slate-50/50">
                      <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">
                        Child Filter
                      </div>
                      <div className="text-[15px] font-mono-tabular font-bold text-emerald-700 mt-0.5">
                        {matchingChildCount} / 47
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* Dynamic Mode Controls: National Layer Switcher OR County Build-Site Suitability */}
              {suitabilityCounty ? (
                <SuitabilityPanel
                  county={suitabilityCounty}
                  rankedHubs={rankedHubs}
                  selectedHubId={effectiveSelectedHubId}
                  weights={weights}
                  showHeatmap={showHeatmap}
                  showDriveCircles={showDriveCircles}
                  onWeightsChange={setWeights}
                  onSelectHub={handleSelectHub}
                  onToggleHeatmap={() => setShowHeatmap((v) => !v)}
                  onToggleDriveCircles={() => setShowDriveCircles((v) => !v)}
                  onClose={handleExitSuitability}
                />
              ) : (
                <LayerSwitcher
                  activeMode={activeMode}
                  onModeChange={setActiveMode}
                  childPovertyThreshold={childPovertyThreshold}
                  onThresholdChange={setChildPovertyThreshold}
                  matchingChildCount={matchingChildCount}
                  severeCount={severeFoodShareCount}
                  highMarketCount={highMarketCount}
                  topPriorityCounties={topPriorityCounties}
                  onInspectCounty={handleInspectFromDirectory}
                />
              )}
            </div>
          </aside>

          {/* Right Map Viewport Column */}
          <section
            aria-label="Interactive Kenya Map Viewport"
            className="flex-1 flex flex-col min-w-0 min-h-[380px] bg-slate-100"
          >
            {/* Map Header Bar (mirrors "Watershed Basin Analysis - Satellite Imagery Layer") */}
            <div className="px-4 py-2.5 bg-white border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <Globe2 className="w-4 h-4 text-slate-600 shrink-0" />
                <span className="text-[13px] font-semibold text-slate-800 truncate">
                  {suitabilityCounty
                    ? `${suitabilityCounty.displayName} County Build-Site Suitability — ${
                        basemap === 'hybrid'
                          ? 'Satellite Imagery Layer'
                          : basemap === 'terrain'
                            ? 'Terrain Layer'
                            : 'Road Network Layer'
                      }`
                    : `Kenya 47-County Food Security Mapping — ${
                        basemap === 'hybrid'
                          ? 'Satellite Imagery Layer'
                          : basemap === 'terrain'
                            ? 'Terrain Layer'
                            : 'Road Network Layer'
                      }`}
                </span>
              </div>

              <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg border border-slate-200 shrink-0">
                <button
                  type="button"
                  onClick={() => setBasemap('hybrid')}
                  className={`px-2.5 py-1 text-[11.5px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    basemap === 'hybrid'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Satellite
                </button>
                <button
                  type="button"
                  onClick={() => setBasemap('terrain')}
                  className={`px-2.5 py-1 text-[11.5px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    basemap === 'terrain'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Terrain
                </button>
                <button
                  type="button"
                  onClick={() => setBasemap('roadmap')}
                  className={`px-2.5 py-1 text-[11.5px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    basemap === 'roadmap'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Roads
                </button>
              </div>
            </div>

            {/* Full-Viewport Google Map Canvas */}
            <div className="flex-1 relative min-h-0">
              {!GOOGLE_MAPS_API_KEY ? (
                <div className="w-full h-full flex items-center justify-center bg-slate-100 p-6">
                  <div className="max-w-md bg-white border border-slate-200 rounded-xl p-6 text-center shadow-sm">
                    <h2 className="text-[16px] font-bold text-slate-900 font-sans">
                      Google Maps Configuration Required
                    </h2>
                    <p className="text-[13px] text-slate-600 mt-2">
                      The Google Maps API key environment variable is not yet
                      available. Enable Google Maps in the AI Studio setup panel
                      and reload the preview.
                    </p>
                  </div>
                </div>
              ) : (
                <APIProvider
                  apiKey={GOOGLE_MAPS_API_KEY}
                  language="en"
                  region="KE"
                  libraries={['marker']}
                >
                  <MapStatusOverlay />
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    defaultCenter={KENYA_CENTER}
                    defaultZoom={6}
                    mapTypeId={basemap}
                    gestureHandling="greedy"
                    mapTypeControl={false}
                    streetViewControl={false}
                    fullscreenControl={true}
                    clickableIcons={false}
                    internalUsageAttributionIds={[
                      'gmp_mcp_codeassist_v1_aistudio',
                    ]}
                    className="w-full h-full"
                    onClick={() => setInfoWindowState(null)}
                  >
                    <MapCameraController focusPosition={focusPosition} />

                    <CountyGeoJsonLayer
                      geojson={geojson}
                      activeMode={activeMode}
                      childPovertyThreshold={childPovertyThreshold}
                      selectedCountyId={
                        infoWindowState?.county.id ??
                        suitabilityCounty?.id ??
                        null
                      }
                      suitabilityCountyId={suitabilityCounty?.id ?? null}
                      resetSignal={resetSignal}
                      onSelectCounty={handleSelectCounty}
                      onHoverCounty={setHoveredCounty}
                    />

                    {infoWindowState && (
                      <CountyInfoWindow
                        county={infoWindowState.county}
                        position={infoWindowState.position}
                        onClose={() => setInfoWindowState(null)}
                        onFindBuildSites={handleFindBuildSites}
                      />
                    )}

                    {suitabilityCounty && (
                      <>
                        <PopulationHeatmapLayer
                          points={heatmapPoints}
                          visible={showHeatmap}
                        />
                        <CandidateHubOverlay
                          rankedHubs={rankedHubs}
                          selectedHubId={effectiveSelectedHubId}
                          showDriveCircles={showDriveCircles}
                          onSelectHub={handleSelectHub}
                        />
                      </>
                    )}
                  </GoogleMap>

                  <MapHoverReadout
                    county={hoveredCounty}
                    activeMode={activeMode}
                  />
                </APIProvider>
              )}
            </div>
          </section>
        </div>
      </main>

      {directoryOpen && (
        <CountyDirectoryDrawer
          counties={KENYA_COUNTIES_LIST}
          initialFilter={directoryOpen}
          onClose={() => setDirectoryOpen(null)}
          onInspectCounty={handleInspectFromDirectory}
          onFindBuildSites={handleFindBuildSites}
        />
      )}

      {methodologyOpen && (
        <MethodologyModal onClose={() => setMethodologyOpen(false)} />
      )}
    </div>
  );
}
