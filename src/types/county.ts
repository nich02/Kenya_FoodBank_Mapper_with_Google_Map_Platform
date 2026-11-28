export type MapLayerMode =
  | 'food_vulnerability'
  | 'market_dependency'
  | 'child_nutrition';

export interface CandidateHubSite {
  id: string;
  name: string;
  town: string;
  corridor: string;
  lat: number;
  lng: number;
  /** 0-100 score representing local WorldPop population density cluster intensity */
  popDensityScore: number;
  /** 0-100 score representing major paved highway access & arterial connectivity */
  highwayAccessScore: number;
  /** 0-100 score representing distance gap from existing regional food bank depots */
  hubDistanceScore: number;
  nearestExistingHub: string;
  nearestHubKm: number;
  /** 20-minute drive-time reach radius in meters (varies by road corridor grade) */
  driveRadiusMeters: number;
  estimatedResidentsServed: number;
}

export interface RankedCandidateHub extends CandidateHubSite {
  compositeScore: number;
  rank: 1 | 2 | 3;
}

export interface CountyMetrics {
  /** Exact key matching GeoJSON properties.shapeName */
  id: string;
  displayName: string;
  code: number;
  region: string;
  capital: string;
  population2022: number;
  /** Table 3.1: Household food consumption source (%) */
  purchase_pct: number;
  own_prod_pct: number;
  gift_pct: number;
  /** Table 3.2: Monthly food spending & share */
  mean_food_spend_ksh: number;
  mean_total_spend_ksh: number;
  food_share_pct: number;
  /** Annex Table E.2: Overall child poverty rate (%) */
  child_poverty_pct: number;
  /** Default focal center inside polygon */
  center: { lat: number; lng: number };
  /** 3 candidate food bank dispatch hubs along major highways */
  hubSites: [CandidateHubSite, CandidateHubSite, CandidateHubSite];
}

export interface SuitabilityWeights {
  populationDensity: number;
  highwayAccess: number;
  distanceFromHubs: number;
}

export interface WeightedPopulationPoint {
  lat: number;
  lng: number;
  weight: number;
}

export function isSevereNeedCounty(county: CountyMetrics): boolean {
  return county.food_share_pct >= 65 || county.child_poverty_pct >= 50;
}

export function getSeverityTier(county: CountyMetrics): {
  label: string;
  tier: 'severe' | 'elevated' | 'moderate';
} {
  if (county.food_share_pct >= 65 || county.child_poverty_pct >= 50) {
    return { label: 'Severe Need', tier: 'severe' };
  }
  if (county.food_share_pct >= 57 || county.child_poverty_pct >= 36) {
    return { label: 'Elevated Need', tier: 'elevated' };
  }
  return { label: 'Moderate Need', tier: 'moderate' };
}

export function getLogisticsTip(county: CountyMetrics): string {
  if (county.purchase_pct > 85) {
    return 'High market dependency: prioritize direct food distribution';
  }
  if (county.own_prod_pct > 20) {
    return 'High local farming: source surplus locally';
  }
  return 'Mixed food sourcing: combine regional procurement with buffer stocks';
}
