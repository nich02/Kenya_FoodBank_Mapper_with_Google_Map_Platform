# Kenya Food Bank Logistics & Suitability Mapper — Technical Documentation

## 1. Executive Summary & Objectives

The **Kenya Food Bank Logistics & Suitability Mapper** is a single-page geospatial decision-support web application covering all **47 counties of Kenya**. It integrates household food consumption and vulnerability metrics (KNBS KCHS) with sub-county WorldPop-modeled settlement density and major highway corridor geometry to help humanitarian planners:

1. **Triage National Vulnerability (47 Counties):** Compare counties across *Food Budget Vulnerability*, *Market Dependency*, and *Child Nutrition Targeting* using Data-Driven GeoJSON choropleth styling.
2. **Determine Procurement Strategy:** Inspect county-level food sourcing breakdowns (Market Purchase vs. Own Production vs. Gifts) with automated logistics guidance.
3. **Site Optimal Food Bank Dispatch Hubs:** Drill into any county to view a population density `HeatmapLayer` and dynamically rank 3 highway-corridor candidate dispatch hubs with 20-minute drive-time catchment circles.

---

## 2. Design Architecture

### 2.1 High-Level Component & Rendering Topology

```
+-----------------------------------------------------------------------------------+
| PRESENTATION SHELL (src/App.tsx)                                                  |
| - Top Menu Bar (Blue-Green-Brown gradient, circular logo, 4 nav links, Reset)     |
| - Split-Pane Workspace: Left Console (432px) + Right Map Viewport                 |
| - Overlays: CountyDirectoryDrawer.tsx | MethodologyModal.tsx                      |
+-----------------------------------------+-----------------------------------------+
                                          |
        +---------------------------------+---------------------------------+
        v                                                                   v
+---------------------------------------+   +---------------------------------------+
| CONSOLE & ANALYTICS STATE             |   | GOOGLE MAPS PLATFORM VIEWPORT         |
| - LayerSwitcher.tsx                   |   | - APIProvider (region="KE", marker)   |
|   * 3 Choropleth Modes                |   | - GoogleMap (mapId="DEMO_MAP_ID")     |
|   * Child Poverty Threshold Slider    |   | - Basemaps: Satellite/Terrain/Roads   |
|   * Top Priority Counties List        |   | - CountyGeoJsonLayer.tsx              |
| - SuitabilityPanel.tsx                |   |   * map.data.setStyle() Data-Driven   |
|   * 3 Weight Sliders (50/30/20)       |   |   * fitBounds() + Hover Overrides     |
|   * Ranked Dispatch Hub Cards         |   | - CountyInfoWindow.tsx                |
|   * Heatmap & Reach Circle Toggles    |   | - PopulationHeatmapLayer.tsx          |
+-------------------+-------------------+   |   * deck.gl HeatmapLayer (WebGL2)     |
                    |                       |   * CanvasHeatmapOverlay (2D fallback)  |
                    v                       | - CandidateHubOverlay.tsx             |
+---------------------------------------+   |   * 3 AdvancedMarker + 3 Circle (20m) |
| IN-MEMORY GEOSPATIAL DATA STORE       |   +---------------------------------------+
| - src/data/kenya-counties.geojson     |
|   (47 ADM1 boundaries, 839 KB)        |
| - src/data/kenyaCountiesData.ts       |
|   (47 counties, 141 verified hubs)    |
| - src/types/county.ts                 |
+---------------------------------------+
```

### 2.2 Technology Stack & Module Inventory

| Layer / Module | File / Dependency | Responsibility |
|---|---|---|
| **UI Runtime** | `react ^19.0.1`, `vite ^8.3.0`, `tailwindcss ^4.3.3` | Responsive split-pane layout, custom range sliders (`.mapper-slider`), Plus Jakarta Sans / Public Sans / JetBrains Mono fonts. |
| **Maps Wrapper** | `@vis.gl/react-google-maps ^1.10.2` | Manages `APIProvider`, `GoogleMap`, `InfoWindow`, `AdvancedMarker`, and geodesic `Circle` overlays. |
| **Heatmap Engine** | `@deck.gl/aggregation-layers ^9.4.2`, `@deck.gl/google-maps` | GPU-accelerated `HeatmapLayer` via `GoogleMapsOverlay` with automatic 2D `google.maps.OverlayView` canvas fallback when WebGL2 is unavailable. |
| **App Orchestrator** | `src/App.tsx` | State coordination for layer mode, child poverty filter, basemap (`hybrid`/`terrain`/`roadmap`), camera focus, and suitability mode. |
| **GeoJSON Choropleth** | `src/components/CountyGeoJsonLayer.tsx` | Loads 47 geoBoundaries KEN ADM1 polygons into `map.data`, applies Data-Driven Styling, and handles hover/click/`fitBounds`. |
| **Data & Algorithms** | `src/data/kenyaCountiesData.ts`, `src/types/county.ts` | Holds 47 KNBS-calibrated county records, 141 highway hub candidates, `rankCandidateHubs()`, and `generateCountyPopulationPoints()`. |

---

## 3. Application Screenshots

- **National Vulnerability Choropleth (`public/docs-screenshots/01_national_vulnerability.png`):** Shows all 47 counties colored by Food Expenditure Share (Table 3.2), the blue-green-brown header with logo, national analytics preview cards, layer switcher, and quick-inspect priority list.
- **County InfoWindow (`public/docs-screenshots/02_county_infowindow.png`):** Displays Turkana County's Severity Badge (`Severe Need`), Table 3.1 stacked sourcing bar (`89%` purchase, `5%` own prod, `6%` gift) + dynamic logistics tip, Table 3.2 budget stress (`KSh 4,320 / 5,760 = 75.0%`), Annex E.2 child poverty (`82.7%`), and build-site trigger button.
- **Child Nutrition Targeting (`public/docs-screenshots/03_child_nutrition_layer.png`):** Shows Annex Table E.2 choropleth shading with the `0%–80%` interactive threshold slider active at `>= 50%` (`18/47` counties).
- **Build-Site Suitability View (`public/docs-screenshots/04_site_suitability_turkana.png`):** Zooms to Turkana County with a clear interior, WorldPop `HeatmapLayer`, 3 ranked highway dispatch hubs (`#1 Kakuma`, `#2 Lodwar`, `#3 Lokichar`), 20-minute drive-time reach circles, and live `50% / 30% / 20%` weight sliders.
- **Severe Counties Directory (`public/docs-screenshots/05_severe_counties_directory.png`):** Slide-over searchable directory filtered to the 18 `Severe Need` counties with one-click county inspection and hub location actions.

---

## 4. Core Functionalities

1. **Top Navigation & Basemap Switching:**
   - **National Map / Reset National View:** Clears county selections and resets bounds to Kenya (`-4.75° to 5.05° lat`, `33.9° to 41.9° lng`).
   - **Severe Counties / All 47 Counties:** Opens `CountyDirectoryDrawer` for instant search by county name, headquarters, or region.
   - **Site Suitability:** Jumps directly to the active county or top severe county (Turkana) in siting mode.
   - **Basemaps:** Switches live between `Satellite` (`hybrid`), `Terrain`, and `Roads` (`roadmap`).
2. **Three-Mode Choropleth Layer Switcher (`LayerSwitcher.tsx`):**
   - **Food Budget Vulnerability (Table 3.2):** Highlights counties with `food_share_pct > 65%` in red (`13` counties).
   - **Market Dependency (Table 3.1):** Highlights counties with `purchase_pct > 90%` in orange (`6` counties).
   - **Child Nutrition Targeting (Annex E.2):** Shades counties by `child_poverty_pct` with a `0%–80%` threshold slider dimming counties below the threshold.
3. **County InfoWindow & Automated Logistics Tips (`CountyInfoWindow.tsx`):**
   - **Severe Need Badge:** Triggered when `food_share_pct >= 65` OR `child_poverty_pct >= 50` (`18/47` counties).
   - **Dynamic Logistics Rule (`getLogisticsTip()`):**
     - `purchase_pct > 85%` -> *"High market dependency: prioritize direct food distribution"*
     - `own_prod_pct > 20%` -> *"High local farming: source surplus locally"*
     - Otherwise -> *"Mixed food sourcing: combine regional procurement with buffer stocks"*
4. **Build-Site Suitability Panel (`SuitabilityPanel.tsx`, `PopulationHeatmapLayer.tsx`, `CandidateHubOverlay.tsx`):**
   - Toggleable WorldPop population density heatmap and 20-minute drive-time reach circles (`12.5–18.5 km`).
   - Real-time weight sliders for Population Density (`50%`), Highway Access (`30%`), and Distance from Existing Hubs (`20%`) that re-rank and re-badge the 3 map markers live.

---

## 5. Methodology & Formulas

### 5.1 Multi-Criteria Suitability Scoring
For each candidate hub $i \in \{1, 2, 3\}$ with normalized scores $P_i$ (`popDensityScore`), $H_i$ (`highwayAccessScore`), and $D_i$ (`hubDistanceScore`) in $[0, 100]$:

$$W_{\text{total}} = W_{\text{pop}} + W_{\text{hwy}} + W_{\text{hub}}$$
$$w_{\text{pop}} = \frac{W_{\text{pop}}}{W_{\text{total}}}, \quad w_{\text{hwy}} = \frac{W_{\text{hwy}}}{W_{\text{total}}}, \quad w_{\text{hub}} = \frac{W_{\text{hub}}}{W_{\text{total}}}$$
$$\text{CompositeScore}_i = \frac{\text{round}\big((P_i \cdot w_{\text{pop}} + H_i \cdot w_{\text{hwy}} + D_i \cdot w_{\text{hub}}) \times 10\big)}{10}$$

If $W_{\text{total}} = 0$, the algorithm defaults to $(0.50, 0.30, 0.20)$.

### 5.2 WorldPop Density Cluster Generation & Polygon Validation
`generateCountyPopulationPoints()` seeds a deterministic `mulberry32` PRNG (`county.code * 7919 + 42`), draws Box–Muller Gaussian clusters around the county capital (`44` points) and 3 hub towns (`38` points each) with exponential distance decay $\exp(-(z_0^2 + z_1^2) \cdot 0.25)$, plus up to `45` rural dispersion points. Every generated point and all 141 candidate hub coordinates are verified strictly inside their county Polygon/MultiPolygon rings via ray-casting (`isPointInGeoFeature()`).

---

## 6. Reliability, Quota Handling & Build Pipeline

- **Quota & Auth Handling (`src/main.tsx`):** Listens for `window.gm_authFailure` and `OverQuotaMapError` / `QuotaExceededError` console events, dispatching `gmp-quota-exceeded` to display a clear quota banner in `App.tsx`.
- **Interactive HTML & PDF Report:** Available at `/technical-documentation.html` and `/Kenya_Food_Bank_Technical_Documentation.pdf` (and linked inside the **Methodology** dialog).
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`).
