
# Kenya Food Bank Logistics & Suitability Mapper

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)
![Google Maps Platform](https://img.shields.io/badge/Google%20Maps%20Platform-JS%20API%20%7C%20deck.gl-4285F4?logo=googlemaps&logoColor=white)
![Scope](https://img.shields.io/badge/Spatial%20Scope-47%20Counties%20%7C%20141%20Hubs-0F766E)

> **A two-stage geospatial decision-support platform uniting 47-county KNBS household vulnerability indicators, WorldPop-modeled settlement density heatmaps, and multi-criteria highway dispatch hub siting across Kenya.**

---

## The Problem

Humanitarian food-bank planners, supply-chain coordinators, and school-feeding nutrition teams frequently operate across fragmented datasets when allocating limited food aid:
* **Disconnected planning layers:** National hunger statistics and sub-county warehouse siting are rarely evaluated inside a single interactive workflow.
* **One-size-fits-all procurement:** High food-price vulnerability looks different in pastoral ASAL counties reliant on purchased food versus agricultural counties with local surplus potential.
* **Slow manual siting:** Identifying optimal last-mile distribution hubs along trunk highway corridors—and quantifying 20-minute drive-time population reach—traditionally requires heavy desktop GIS cycles.

---

## The Solution

The **Kenya Food Bank Logistics & Suitability Mapper** delivers a zero-latency, client-side Single Page Application (SPA) with a split-pane analytics console and an interactive Google Maps + `deck.gl` viewport. It connects macro vulnerability triage directly to micro dispatch-hub siting in two continuous stages:

1. **Stage 1 — National Triage (47 Counties):** Compare all 47 Kenyan counties across three data-driven choropleth lenses—**Food Budget Vulnerability**, **Market Dependency**, and **Child Nutrition Targeting**—to pinpoint acute humanitarian need and decide between **direct food distribution** versus **local agricultural surplus procurement**.
2. **Stage 2 — Sub-County Dispatch Hub Siting (141 Highway Sites):** Drill into any county to inspect its **WorldPop-modeled population density heatmap** and evaluate **3 verified highway-corridor candidate dispatch hubs** with **20-minute drive-time catchments** (12.5–18.5 km radius) and live **multi-criteria weight sliders**.
### You can test the working Google Maps Platform App using this link: https://kenya-food-bank-logistics-suitability-mapper.ai.studio/

<img width="945" height="652" alt="image" src="https://github.com/user-attachments/assets/39419d31-40d7-4dc4-a1cc-308a5538e91d" />

---

## System Architecture & Component Topology

All 47 county indicators, 141 candidate highway hubs, and simplified geoBoundaries `KEN ADM1` polygons (839 KB GeoJSON) are bundled and indexed in memory for instantaneous filtering, Data-Driven Styling, and real-time score recalculation.

```text
Presentation & Navigation Shell (App.tsx)
 ├── Top Menu Bar (Blue-Green-Brown + Logo + Reset National View)
 ├── Left Analytics Console (432px Split-Pane)
 └── Modals & Drawers (47-County Directory + Methodology & PDF Export)
              │
    ┌─────────┴─────────────────────────────────┐
    ▼                                           ▼
State & Analytics Engine                 Google Maps Platform Viewport
 ├── LayerSwitcher.tsx                   (@vis.gl/react-google-maps)
 │    (3 Modes + Child Pov. Slider)       ├── Satellite / Terrain / Roads Basemaps
 ├── SuitabilityPanel.tsx                 ├── CountyGeoJsonLayer.tsx (map.data.setStyle)
 │    (Weight Sliders + Hub Ranking)      ├── CountyInfoWindow.tsx (Tables 3.1/3.2/E.2)
 └── CountyDirectoryDrawer.tsx &          ├── PopulationHeatmapLayer.tsx
      MethodologyModal.tsx                │    ├── Primary: deck.gl HeatmapLayer (WebGL2)
              │                           │    └── Fallback: CanvasHeatmapOverlay (2D)
              ▼                           └── CandidateHubOverlay.tsx
In-Memory Geospatial Data Store                ├── 3 Ranked AdvancedMarker Pins (#1/#2/#3)
 ├── kenya-counties.geojson (47 ADM1)          └── 20-Min Drive-Time Circles (12.5–18.5 km)
 └── kenyaCountiesData.ts (KNBS + 141 Hubs)


<img width="1022" height="532" alt="image" src="https://github.com/user-attachments/assets/317d3a00-61f3-45a7-8f68-38265bd8f86f" />

```

### Technology Stack

| Layer / Module | Package / File | Core Responsibility |
| :--- | :--- | :--- |
| **UI Framework** | `react ^19.0.1`, `vite ^8.3.0`, `tailwindcss ^4.3.3` | Responsive split-pane console, custom range sliders (`.mapper-slider`), Plus Jakarta Sans / Public Sans / JetBrains Mono typography. |
| **Maps SDK Wrapper** | `@vis.gl/react-google-maps ^1.10.2` | Manages Google Maps JS API lifecycle (`APIProvider`, `Map`, `InfoWindow`, `AdvancedMarker`, `Circle`) with `region="KE"`. |
| **WebGL2 Heatmap** | `@deck.gl/aggregation-layers ^9.4.2`, `@deck.gl/google-maps` | GPU-accelerated `HeatmapLayer` via `GoogleMapsOverlay` with automatic 2D `OverlayView` canvas fallback if WebGL2 is absent. |
| **Domain Orchestrator** | `src/App.tsx` | Coordinates active layer mode, child poverty threshold, basemap selection, county selection, camera focus, and suitability state. |
| **Spatial & Data Engine** | `src/data/kenyaCountiesData.ts`, `src/types/county.ts` | Stores 47 KNBS-calibrated county records, 141 verified highway hubs, `rankCandidateHubs()`, and `generateCountyPopulationPoints()`. |
| **Choropleth Renderer** | `src/components/CountyGeoJsonLayer.tsx` | Loads 47 ADM1 boundaries into `map.data`, applies Data-Driven Styling via `setStyle()`, and handles hover/click/`fitBounds`. |

---

## Core Functionalities & Decision Rules

* **Three-Mode Choropleth Switcher:**
  * **Food Budget Vulnerability** (*KNBS Table 3.2 — `food_share_pct`*): `>65%` Severe (13 counties), `60–65%` High, `55–60%` Watch, `<55%` Moderate.
  * **Market Dependency** (*KNBS Table 3.1 — `purchase_pct`*): `>90%` Critical (6 counties), `80–90%` High, `70–80%` Mixed, `<70%` Farm-Led.
  * **Child Nutrition Targeting** (*KNBS Annex Table E.2 — `child_poverty_pct`*): Interactive `0%–80%` threshold slider (defaults to `≥50%`, highlighting 18 counties).
* **County InfoWindow & Procurement Logic:**
  * **Severe Need** (18/47 counties nationally): `food_share_pct ≥ 65` OR `child_poverty_pct ≥ 50`.
  * **High Market Dependency** (`purchase_pct > 85%`): *"Prioritize direct food distribution."*
  * **Surplus Local Production** (`own_prod_pct > 20%`): *"Source surplus locally."*
  * **Mixed Sourcing** (all other counties): *"Combine regional procurement with buffer stocks."*
* **47-County Vulnerability Directory Drawer:** Searchable by county, HQ, or region; toggle between **Severe Need (18)** and **All 47**; one-click **Locate Hubs** jump triggers.
* **Interactive Build-Site Suitability Mode:** Masks surrounding counties, clears the target county interior (`fillOpacity: 0.08`, 3 px red border), overlays the toggleable WorldPop settlement heatmap, and ranks 3 highway hubs (`#1` Teal, `#2` Sky, `#3` Slate) with live **20-minute reach** circles.

---

## Methodology & Scoring Formulas

### Multi-Criteria Hub Suitability Score
Every county includes 3 candidate dispatch hubs along primary Kenyan trunk highways (`A1`, `A2`, `A3`, `A14`, `A104`, `A109`, and `B1–B9` corridors). Each hub carries normalized `0–100` sub-scores for Population Density (`popDensityScore`), Highway Access (`highwayAccessScore`), and Distance Gap from Existing Hubs (`hubDistanceScore`). Given user slider weights `(W_pop, W_hwy, W_hub)`:

```text
W_total = W_pop + W_hwy + W_hub
w_pop = W_pop / W_total (default 0.50)
w_hwy = W_hwy / W_total (default 0.30)
w_hub = W_hub / W_total (default 0.20)

CompositeScore = round((popDensityScore × w_pop + highwayAccessScore × w_hwy + hubDistanceScore × w_hub) × 10) / 10
```

* If all sliders are set to zero, weights gracefully revert to the **50% / 30% / 20%** baseline.
* The 20-minute drive-time reach radius (`driveRadiusMeters`) ranges from **12,500 m** in dense urban corridors (e.g., Nairobi/Mombasa) up to **18,500 m** along open arterial trunk highways.

### WorldPop Cluster Generation & Polygon Verification
* Uses a deterministic **Mulberry32 PRNG** seeded by `county.code × 7919 + 42` with **Box-Muller Gaussian sampling** around the county HQ (44 points) and each of the 3 hub towns (38 points each), plus up to 45 low-weight rural background points.
* Every generated point and all **141 candidate hub coordinates** are validated via ray-casting (`isPointInGeoFeature()`) against outer rings and interior holes of `Polygon`/`MultiPolygon` geometries (`Outside hubs: 0`).
* Dual-path heatmap rendering uses `deck.gl` `HeatmapLayer` (`radiusPixels: 42`, `intensity: 1.4`, `threshold: 0.08`) when WebGL2 is available, falling back seamlessly to a 2D radial-gradient canvas `OverlayView`.

---

## Getting Started

### Prerequisites
* Node.js 18+
* Google Maps Platform API key (`VITE_GOOGLE_MAPS_API_KEY`) with Maps JavaScript API enabled

### Environment Setup
Create a `.env` file in the root directory:
```env
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### Development, Verification & Build
```bash
# Install dependencies
npm install

# Run locally with Vite
npm run dev

# Type-check with TypeScript (tsc --noEmit)
npm run lint

# Build production bundle into dist/
npm run build
```

*Includes global `window.gm_authFailure` and `gmp-quota-exceeded` listeners in `src/main.tsx` to surface a clear recovery banner in `App.tsx` if API quota limits are reached.*

---

## Author

**Nicholas Musau** — Google Developer Expert (Earth Engine) | Sustainable Finance & Climate Risk Portfolio Analyst  
[LinkedIn](https://linkedin.com/in/nicholas-musau)
````[cite: 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39]

Let me know if you'd like a shorter LinkedIn post to share alongside this repo!
