import { useEffect, useMemo } from 'react';
import { useMap } from '@vis.gl/react-google-maps';
import { GoogleMapsOverlay } from '@deck.gl/google-maps';
import { HeatmapLayer } from '@deck.gl/aggregation-layers';
import type { WeightedPopulationPoint } from '../types/county';

interface PopulationHeatmapLayerProps {
  points: WeightedPopulationPoint[];
  visible: boolean;
}

function checkWebGL2Support(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGL2RenderingContext && canvas.getContext('webgl2')
    );
  } catch {
    return false;
  }
}

/**
 * Renders the WorldPop population density HeatmapLayer using deck.gl + GoogleMapsOverlay
 * when WebGL2 is available, with a smooth Canvas OverlayView fallback for headless
 * environments without GPU/WebGL2 support.
 */
export function PopulationHeatmapLayer({
  points,
  visible,
}: PopulationHeatmapLayerProps) {
  const map = useMap();
  const hasWebGL2 = useMemo(() => checkWebGL2Support(), []);

  // Primary path: deck.gl HeatmapLayer via GoogleMapsOverlay
  const overlay = useMemo(() => {
    if (!hasWebGL2) return null;
    try {
      return new GoogleMapsOverlay({ interleaved: false });
    } catch {
      return null;
    }
  }, [hasWebGL2]);

  useEffect(() => {
    if (!map || !overlay) return;
    overlay.setMap(map);
    return () => {
      overlay.setMap(null);
    };
  }, [map, overlay]);

  useEffect(() => {
    if (!overlay) return;
    if (!visible || points.length === 0) {
      overlay.setProps({ layers: [] });
      return;
    }

    const heatmapLayer = new HeatmapLayer<WeightedPopulationPoint>({
      id: 'worldpop-density-heatmap',
      data: points,
      getPosition: (d) => [d.lng, d.lat],
      getWeight: (d) => d.weight,
      radiusPixels: 42,
      intensity: 1.4,
      threshold: 0.08,
      opacity: 0.72,
      colorRange: [
        [254, 249, 195, 40],
        [253, 224, 71, 130],
        [251, 146, 60, 175],
        [239, 68, 68, 210],
        [185, 28, 28, 235],
        [127, 29, 29, 250],
      ],
    });

    overlay.setProps({ layers: [heatmapLayer] });
  }, [overlay, points, visible]);

  // Fallback path for environments without WebGL2 (e.g., headless testing)
  useEffect(() => {
    if (!map || overlay || !visible || points.length === 0) return;

    class CanvasHeatmapOverlay extends google.maps.OverlayView {
      private canvas: HTMLCanvasElement | null = null;

      onAdd() {
        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'absolute';
        this.canvas.style.pointerEvents = 'none';
        const panes = this.getPanes();
        panes?.overlayLayer.appendChild(this.canvas);
      }

      draw() {
        const projection = this.getProjection();
        const div = map?.getDiv();
        if (!projection || !this.canvas || !div) return;

        const width = div.clientWidth;
        const height = div.clientHeight;
        this.canvas.width = width;
        this.canvas.height = height;

        const bounds = map?.getBounds();
        if (!bounds) return;
        const ne = projection.fromLatLngToDivPixel(bounds.getNorthEast());
        const sw = projection.fromLatLngToDivPixel(bounds.getSouthWest());
        if (!ne || !sw) return;

        this.canvas.style.left = `${sw.x}px`;
        this.canvas.style.top = `${ne.y}px`;

        const ctx = this.canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, width, height);

        for (const pt of points) {
          const px = projection.fromLatLngToDivPixel(
            new google.maps.LatLng(pt.lat, pt.lng)
          );
          if (!px) continue;
          const x = px.x - sw.x;
          const y = px.y - ne.y;
          const radius = 26 + Math.min(20, pt.weight * 2);
          const alpha = Math.min(0.32, 0.08 + pt.weight * 0.025);
          const grad = ctx.createRadialGradient(x, y, 2, x, y, radius);
          grad.addColorStop(0, `rgba(220, 38, 38, ${alpha})`);
          grad.addColorStop(0.5, `rgba(249, 115, 22, ${alpha * 0.65})`);
          grad.addColorStop(1, 'rgba(253, 224, 71, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      onRemove() {
        if (this.canvas?.parentNode) {
          this.canvas.parentNode.removeChild(this.canvas);
        }
        this.canvas = null;
      }
    }

    const fallbackOverlay = new CanvasHeatmapOverlay();
    fallbackOverlay.setMap(map);

    return () => {
      fallbackOverlay.setMap(null);
    };
  }, [map, overlay, points, visible]);

  return null;
}
