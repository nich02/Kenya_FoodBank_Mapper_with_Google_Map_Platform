# Add deck.gl Overlays to a Map

[Deck.gl](https://deck.gl) is a WebGL-powered visualization framework that
provides a variety of easy-to-use 2D and 3D data visualizations with support for
large data sets. You can add deck.gl data visualizations to the Maps JavaScript
API using deck.gl’s
[`GoogleMapsOverlay`](https://deck.gl/docs/api-reference/google-maps/google-maps-overlay)
class.

Deck.gl supports multiple data sources and formats, as well as creating
composite visualizations by rendering multiple visualization layers on the map.

## Prerequisites & Requirements

-   **Base Map**: You must have an initialized raster or vector map provided by
    the Maps JavaScript API.
-   **Vector Map Recommendation**: It is highly recommended that you use a
    **vector map** (by configuring a `mapId` with vector rendering enabled) so
    that you can take full advantage of the WebGL-powered features of Google’s
    basemap, including tilt, rotation, and full 3D camera control. See the
    [vector map overview](https://developers.google.com/maps/documentation/javascript/vector-map)
    for details.

## Workflow: Adding a deck.gl Visualization

### 1. Load deck.gl

Deck.gl can be loaded in your web app either by installing modules from Node
Package Manager (NPM) or by using a script tag. For full details, see the
[@deck.gl/google-maps documentation](https://deck.gl/docs/api-reference/google-maps/overview).

#### Option A: Using NPM (Recommended for Bundlers / TypeScript)

Install the Google Maps integration package and the desired layer packages (such
as `@deck.gl/layers` or `@deck.gl/aggregation-layers`):

```bash
npm install @deck.gl/core @deck.gl/layers @deck.gl/google-maps
```

#### Option B: Using a Script Tag

Include the deck.gl standalone bundle in your HTML `<head>`:

```html
<script src="https://unpkg.com/deck.gl@^9.0.0/dist.min.js"></script>
```

--------------------------------------------------------------------------------

### 2. Initialize the Map and Attach `GoogleMapsOverlay`

Create an instance of the `GoogleMapsOverlay` class, pass an array of deck.gl
layers to its `layers` property, and attach the overlay to your
`google.maps.Map` instance using `overlay.setMap(map)`.

#### Vanilla TypeScript / ES Modules Pattern

This pattern follows the official Google Maps Platform dynamic library import
idiom (`google.maps.importLibrary("maps")`) combined with
`@deck.gl/google-maps`:

```typescript
import { GoogleMapsOverlay } from "@deck.gl/google-maps";
import { ScatterplotLayer, ArcLayer } from "@deck.gl/layers";

let map: google.maps.Map;
let deckOverlay: GoogleMapsOverlay;

async function initMap(): Promise<void> {
  // Load the Maps library dynamically
  const { Map } = (await google.maps.importLibrary(
    "maps"
  )) as google.maps.MapsLibrary;

  // Initialize the vector map with a Map ID and usage attribution
  map = new Map(document.getElementById("map") as HTMLElement, {
    center: { lat: 37.7749, lng: -122.4194 },
    zoom: 12,
    tilt: 45,
    heading: 0,
    mapId: "DEMO_MAP_ID", // Replace with a Vector Map ID for full 3D WebGL support
    internalUsageAttributionIds: ["gmp_git_agentskills_v1"],
  });

  // Define deck.gl visualization layers
  const scatterplotLayer = new ScatterplotLayer({
    id: "scatterplot-layer",
    data: [
      { position: [-122.4194, 37.7749], size: 100, color: [255, 0, 0] },
      { position: [-122.4094, 37.7849], size: 150, color: [0, 255, 0] },
    ],
    pickable: true,
    opacity: 0.8,
    stroked: true,
    filled: true,
    radiusScale: 6,
    radiusMinPixels: 4,
    radiusMaxPixels: 100,
    lineWidthMinPixels: 1,
    getPosition: (d: any) => d.position,
    getRadius: (d: any) => d.size,
    getFillColor: (d: any) => d.color,
    getLineColor: [0, 0, 0],
  });

  const arcLayer = new ArcLayer({
    id: "arc-layer",
    data: [
      {
        source: [-122.4194, 37.7749],
        target: [-122.4094, 37.7849],
      },
    ],
    pickable: true,
    getWidth: 4,
    getSourcePosition: (d: any) => d.source,
    getTargetPosition: (d: any) => d.target,
    getSourceColor: [255, 0, 128],
    getTargetColor: [0, 128, 255],
  });

  // Instantiate GoogleMapsOverlay with your layers
  deckOverlay = new GoogleMapsOverlay({
    layers: [scatterplotLayer, arcLayer],
  });

  // Attach the overlay to the Google Map instance
  deckOverlay.setMap(map);
}

initMap();
```

--------------------------------------------------------------------------------

### 3. React Integration (`@vis.gl/react-google-maps`)

If you are building a React application with `@vis.gl/react-google-maps`, you
can access the underlying `google.maps.Map` instance via the `useMap()` hook and
manage the `GoogleMapsOverlay` lifecycle inside `useEffect` and `useMemo`:

```tsx
import React, { useEffect, useMemo } from 'react';
import { APIProvider, Map, useMap } from '@vis.gl/react-google-maps';
import { GoogleMapsOverlay } from '@deck.gl/google-maps';
import { ScatterplotLayer } from '@deck.gl/layers';
import type { LayersList } from '@deck.gl/core';

const API_KEY =
  globalThis.GOOGLE_MAPS_API_KEY ?? (process.env.GOOGLE_MAPS_API_KEY as string);

type DeckGlOverlayProps = {
  layers?: LayersList;
};

/**
 * Custom component that manages the GoogleMapsOverlay lifecycle
 * and synchronizes layers with the Google Map instance.
 */
const DeckGlOverlay = ({ layers }: DeckGlOverlayProps) => {
  const map = useMap();
  const overlay = useMemo(() => new GoogleMapsOverlay({ interleaved: true }), []);

  useEffect(() => {
    if (!map) return;
    overlay.setMap(map);
    return () => {
      overlay.setMap(null);
    };
  }, [map, overlay]);

  useEffect(() => {
    overlay.setProps({ layers });
  }, [overlay, layers]);

  return null;
};

export const App = () => {
  const layers = useMemo(
    () => [
      new ScatterplotLayer({
        id: 'react-scatterplot',
        data: [{ position: [-122.4194, 37.7749], size: 200 }],
        getPosition: (d: any) => d.position,
        getRadius: (d: any) => d.size,
        getFillColor: [255, 140, 0],
        radiusMinPixels: 5,
      }),
    ],
    []
  );

  return (
    <APIProvider apiKey={API_KEY}>
      <Map
        defaultCenter={{ lat: 37.7749, lng: -122.4194 }}
        defaultZoom={13}
        mapId="DEMO_MAP_ID"
        gestureHandling="greedy"
        disableDefaultUI={true}
        internalUsageAttributionIds={['gmp_git_agentskills_v1']}
      >
        <DeckGlOverlay layers={layers} />
      </Map>
    </APIProvider>
  );
};

export default App;
```

--------------------------------------------------------------------------------

### 4. Lifecycle Management & Updating Layers

To dynamically update layer properties or clean up resources without recreating
the overlay instance:

-   **Update props/layers**: Call `deckOverlay.setProps({ layers: updatedLayers
    })`.
-   **Detach from map**: Call `deckOverlay.setMap(null)`.
-   **Clean up WebGL resources**: Call `deckOverlay.finalize()` when permanently
    destroying the overlay.

```typescript
// Dynamically update layers
function updateVisualization(newData: any[]) {
  deckOverlay.setProps({
    layers: [
      new ScatterplotLayer({
        id: "scatterplot-layer",
        data: newData,
        getPosition: (d: any) => d.position,
        getRadius: 100,
        getFillColor: [0, 128, 255],
      }),
    ],
  });
}

// Clean up overlay resources
function removeOverlay() {
  if (deckOverlay) {
    deckOverlay.setMap(null);
    deckOverlay.finalize();
  }
}
```

## Available Visualizations & Examples

Deck.gl provides many different 2D and 3D visualizations optimized for
displaying different types of data. For a complete list of layers, see the
[Layer Catalog](https://deck.gl/docs/api-reference/layers) on the deck.gl
website.

Official Maps JavaScript API examples with deck.gl:

-   [Deck.gl ArcLayer](https://developers.google.com/maps/documentation/javascript/examples/deckgl-arclayer)
-   [Deck.gl Heatmap layer](https://developers.google.com/maps/documentation/javascript/examples/deckgl-heatmap)
-   [Deck.gl Trips Layer](https://developers.google.com/maps/documentation/javascript/examples/deckgl-tripslayer)
-   [Deck.gl ScatterPlot](https://developers.google.com/maps/documentation/javascript/examples/deckgl-points)

## Supporting Code Sample References

The map initialization, dynamic library loading, and React component patterns
above are derived from official Google Maps Platform repositories:

-   [samples/add-map/index.ts](https://github.com/googlemaps/js-samples/blob/HEAD/samples/add-map/index.ts?utm_campaign=gmp_git_agentskills_v1)
-   [samples/map-id-style/index.ts](https://github.com/googlemaps/js-samples/blob/HEAD/samples/map-id-style/index.ts?utm_campaign=gmp_git_agentskills_v1)
-   [examples/basic-map/src/app.tsx](https://github.com/visgl/react-google-maps/blob/HEAD/examples/basic-map/src/app.tsx?utm_campaign=gmp_git_agentskills_v1)
-   [examples/custom-marker-clustering/src/hooks/use-map-viewport.ts](https://github.com/visgl/react-google-maps/blob/HEAD/examples/custom-marker-clustering/src/hooks/use-map-viewport.ts?utm_campaign=gmp_git_agentskills_v1)
