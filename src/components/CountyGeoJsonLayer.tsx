import { useEffect, useRef } from 'react';
import { useMap } from '@vis.gl/react-google-maps';
import type { FeatureCollection, Geometry } from 'geojson';
import {
  KENYA_COUNTIES_BY_ID,
  getFeatureBoundingBox,
} from '../data/kenyaCountiesData';
import type { CountyMetrics, MapLayerMode } from '../types/county';

interface CountyGeoJsonLayerProps {
  geojson: FeatureCollection<Geometry>;
  activeMode: MapLayerMode;
  childPovertyThreshold: number;
  selectedCountyId: string | null;
  suitabilityCountyId: string | null;
  resetSignal: number;
  onSelectCounty: (
    county: CountyMetrics,
    position: google.maps.LatLngLiteral
  ) => void;
  onHoverCounty: (county: CountyMetrics | null) => void;
}

function getChoroplethStyle(
  county: CountyMetrics | undefined,
  mode: MapLayerMode,
  childThreshold: number,
  isSelected: boolean,
  suitabilityCountyId: string | null
): google.maps.Data.StyleOptions {
  if (!county) {
    return {
      fillColor: '#94A3B8',
      fillOpacity: 0.25,
      strokeColor: '#475569',
      strokeWeight: 1,
    };
  }

  // When a county is in Build-Site Suitability mode, keep its interior clear for the WorldPop HeatmapLayer
  if (suitabilityCountyId) {
    const isTarget = county.id === suitabilityCountyId;
    return {
      fillColor: isTarget ? '#DC2626' : '#0F172A',
      fillOpacity: isTarget ? 0.08 : 0.18,
      strokeColor: isTarget ? '#EF4444' : '#CBD5E1',
      strokeWeight: isTarget ? 3 : 0.9,
      strokeOpacity: isTarget ? 1 : 0.65,
      zIndex: isTarget ? 20 : 1,
      clickable: true,
    };
  }

  let fillColor = '#14B8A6';
  let fillOpacity = 0.44;

  if (mode === 'food_vulnerability') {
    const share = county.food_share_pct;
    if (share > 65) {
      fillColor = '#DC2626';
      fillOpacity = 0.64;
    } else if (share >= 60) {
      fillColor = '#F97316';
      fillOpacity = 0.52;
    } else if (share >= 55) {
      fillColor = '#FBBF24';
      fillOpacity = 0.44;
    } else {
      fillColor = '#14B8A6';
      fillOpacity = 0.34;
    }
  } else if (mode === 'market_dependency') {
    const pur = county.purchase_pct;
    if (pur > 90) {
      fillColor = '#EA580C';
      fillOpacity = 0.66;
    } else if (pur >= 80) {
      fillColor = '#F59E0B';
      fillOpacity = 0.52;
    } else if (pur >= 70) {
      fillColor = '#FCD34D';
      fillOpacity = 0.42;
    } else {
      fillColor = '#10B981';
      fillOpacity = 0.36;
    }
  } else {
    // Child Nutrition Targeting (Annex Table E.2)
    const cp = county.child_poverty_pct;
    if (cp < childThreshold) {
      fillColor = '#CBD5E1';
      fillOpacity = 0.14;
    } else if (cp >= 70) {
      fillColor = '#9F1239';
      fillOpacity = 0.72;
    } else if (cp >= 50) {
      fillColor = '#E11D48';
      fillOpacity = 0.6;
    } else if (cp >= 35) {
      fillColor = '#EC4899';
      fillOpacity = 0.48;
    } else {
      fillColor = '#8B5CF6';
      fillOpacity = 0.4;
    }
  }

  return {
    fillColor,
    fillOpacity,
    strokeColor: isSelected ? '#FFFFFF' : '#F8FAFC',
    strokeWeight: isSelected ? 2.8 : 1.1,
    strokeOpacity: isSelected ? 1 : 0.78,
    zIndex: isSelected ? 12 : 2,
    clickable: true,
  };
}

export function CountyGeoJsonLayer({
  geojson,
  activeMode,
  childPovertyThreshold,
  selectedCountyId,
  suitabilityCountyId,
  resetSignal,
  onSelectCounty,
  onHoverCounty,
}: CountyGeoJsonLayerProps) {
  const map = useMap();
  const loadedRef = useRef(false);

  // Keep latest callbacks in refs to avoid re-attaching GeoJSON listeners on every render
  const onSelectRef = useRef(onSelectCounty);
  const onHoverRef = useRef(onHoverCounty);
  onSelectRef.current = onSelectCounty;
  onHoverRef.current = onHoverCounty;

  // Load GeoJSON features once into map.data
  useEffect(() => {
    if (!map) return;

    if (!loadedRef.current) {
      map.data.addGeoJson(geojson, { idPropertyName: 'shapeName' });
      loadedRef.current = true;
    }

    const clickListener = map.data.addListener(
      'click',
      (event: google.maps.Data.MouseEvent) => {
        const shapeName = event.feature.getProperty('shapeName') as string;
        const county = KENYA_COUNTIES_BY_ID[shapeName];
        if (!county) return;

        const pos = event.latLng
          ? { lat: event.latLng.lat(), lng: event.latLng.lng() }
          : county.center;
        onSelectRef.current(county, pos);
      }
    );

    const mouseoverListener = map.data.addListener(
      'mouseover',
      (event: google.maps.Data.MouseEvent) => {
        const shapeName = event.feature.getProperty('shapeName') as string;
        const county = KENYA_COUNTIES_BY_ID[shapeName] ?? null;
        onHoverRef.current(county);
        map.data.overrideStyle(event.feature, {
          strokeWeight: 2.8,
          strokeColor: '#FFFFFF',
          zIndex: 15,
        });
      }
    );

    const mouseoutListener = map.data.addListener('mouseout', () => {
      onHoverRef.current(null);
      map.data.revertStyle();
    });

    return () => {
      google.maps.event.removeListener(clickListener);
      google.maps.event.removeListener(mouseoverListener);
      google.maps.event.removeListener(mouseoutListener);
      map.data.forEach((f) => map.data.remove(f));
      loadedRef.current = false;
    };
  }, [map, geojson]);

  // Apply Data-Driven Styling whenever mode, threshold, selection, or suitability state changes
  useEffect(() => {
    if (!map) return;

    map.data.setStyle((feature: google.maps.Data.Feature) => {
      const shapeName = feature.getProperty('shapeName') as string;
      const county = KENYA_COUNTIES_BY_ID[shapeName];
      return getChoroplethStyle(
        county,
        activeMode,
        childPovertyThreshold,
        shapeName === selectedCountyId,
        suitabilityCountyId
      );
    });
  }, [
    map,
    activeMode,
    childPovertyThreshold,
    selectedCountyId,
    suitabilityCountyId,
  ]);

  // Zoom to county bounds when entering Site Suitability mode
  useEffect(() => {
    if (!map || !suitabilityCountyId) return;
    const feature = geojson.features.find(
      (f) => f.properties?.shapeName === suitabilityCountyId
    );
    if (!feature) return;

    const bbox = getFeatureBoundingBox(feature);
    const bounds = new google.maps.LatLngBounds(
      { lat: bbox.south, lng: bbox.west },
      { lat: bbox.north, lng: bbox.east }
    );
    map.fitBounds(bounds, { top: 32, right: 32, bottom: 32, left: 32 });
  }, [map, suitabilityCountyId, geojson]);

  // Reset camera to full Kenya national bounds when triggered
  useEffect(() => {
    if (!map || resetSignal === 0) return;
    const kenyaBounds = new google.maps.LatLngBounds(
      { lat: -4.75, lng: 33.9 },
      { lat: 5.05, lng: 41.9 }
    );
    map.fitBounds(kenyaBounds, { top: 24, right: 24, bottom: 24, left: 24 });
  }, [map, resetSignal]);

  return null;
}
