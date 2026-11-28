import { AdvancedMarker, Circle } from '@vis.gl/react-google-maps';
import type { RankedCandidateHub } from '../types/county';

interface CandidateHubOverlayProps {
  rankedHubs: RankedCandidateHub[];
  selectedHubId: string | null;
  showDriveCircles: boolean;
  onSelectHub: (hub: RankedCandidateHub) => void;
}

export function CandidateHubOverlay({
  rankedHubs,
  selectedHubId,
  showDriveCircles,
  onSelectHub,
}: CandidateHubOverlayProps) {
  return (
    <>
      {/* 20-Minute Drive-Time Reach Circles */}
      {showDriveCircles &&
        rankedHubs.map((hub) => {
          const isSelected = hub.id === selectedHubId;
          const isTop = hub.rank === 1;
          const strokeColor = isTop
            ? '#0F766E'
            : hub.rank === 2
              ? '#0369A1'
              : '#475569';
          const fillColor = isTop
            ? '#14B8A6'
            : hub.rank === 2
              ? '#0EA5E9'
              : '#64748B';

          return (
            <Circle
              key={`${hub.id}_circle`}
              center={{ lat: hub.lat, lng: hub.lng }}
              radius={hub.driveRadiusMeters}
              strokeColor={strokeColor}
              strokeOpacity={isSelected ? 0.95 : 0.7}
              strokeWeight={isSelected ? 2.5 : 1.5}
              fillColor={fillColor}
              fillOpacity={isSelected ? 0.22 : 0.11}
              clickable={true}
              onClick={() => onSelectHub(hub)}
            />
          );
        })}

      {/* 3 Candidate Dispatch Hub Markers */}
      {rankedHubs.map((hub) => {
        const isSelected = hub.id === selectedHubId;
        const badgeBg =
          hub.rank === 1
            ? 'bg-teal-700 border-white text-white'
            : hub.rank === 2
              ? 'bg-sky-700 border-white text-white'
              : 'bg-slate-700 border-white text-white';

        return (
          <AdvancedMarker
            key={hub.id}
            position={{ lat: hub.lat, lng: hub.lng }}
            zIndex={isSelected ? 50 : 40 - hub.rank}
            onClick={() => onSelectHub(hub)}
            title={`#${hub.rank} ${hub.name} (${hub.corridor})`}
          >
            <div
              className={`flex flex-col items-center cursor-pointer transition-transform duration-150 ${
                isSelected ? 'scale-110' : 'hover:scale-105'
              }`}
            >
              <div
                className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold shadow-md whitespace-nowrap mb-1 ${
                  isSelected
                    ? 'bg-slate-900 text-white border-white'
                    : 'bg-white/95 text-slate-900 border-slate-300'
                }`}
              >
                <span className="font-mono-tabular mr-1">#{hub.rank}</span>
                <span>{hub.town}</span>
              </div>
              <div
                className={`w-8 h-8 rounded-full border-2 shadow-lg flex items-center justify-center font-mono-tabular text-[13px] font-bold ${badgeBg} ${
                  isSelected ? 'ring-4 ring-teal-500/35' : ''
                }`}
              >
                {hub.rank}
              </div>
            </div>
          </AdvancedMarker>
        );
      })}
    </>
  );
}
